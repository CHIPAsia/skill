# Card authorization and refunds

Check method support before [creating the purchase](purchases.md). These endpoints move money. Use them in application code, and follow the [limits on what the agent runs](../SKILL.md#limits-on-what-the-agent-runs).

## Authorize and send once

For each charge, capture, release or refund, require an authorized operator or a valid merchant policy backed by customer consent where applicable. Record who approved what. Bind approval to the merchant, environment, order, purchase, operation, currency and exact amount in minor units. For a release, record the full hold amount. Check current eligibility and ownership on the server. Reject changed terms, expired approvals and invalid partial amounts. Never drop an amount to retry as a full operation.

Give each business action one durable, unique `action_id`, not a new ID per HTTP request. Enforce uniqueness for the business intent, such as one subscription period or one refund request. Serialize competing actions on the purchase and reserve the available balance in the same transaction. Block conflicting actions while the outcome is unclear.

Example for SQLite 3.38 or later. Scope the immutable approval to the correct merchant and environment. Store `expires_at` as integer Unix seconds. Check expiry in the claim itself. Bind the five values in the order shown. Only the worker that gets a row **and commits successfully** may send the approved request once. Disable transport retries.

```sql
UPDATE payment_actions SET state = 'sending'
WHERE action_id = ? AND state = 'approved' AND expires_at > unixepoch()
  AND purchase_id = ? AND operation = ? AND amount = ? AND currency = ?
RETURNING action_id;
```

A duplicate gets no row. Return the stored outcome instead of sending again. After a crash, timeout or pending response, keep the claim and [reconcile](payment-status.md) against verified gateway evidence. Never reset it to `approved`. An unchanged purchase status does not prove failure. If the result remains unknown, stop for merchant review. Require proof of non-execution and fresh authorization before a replacement attempt.

## Reserve or verify a card

Set `skip_capture: true` on a card purchase. A positive total can reserve funds (`hold`). A zero total verifies the card without collecting funds (`preauthorized`) and saves the card. Obtain consent first.

For a purchase in `hold`, choose one action:

- `POST /purchases/{id}/capture/` captures the hold. A partial capture with `{"amount": 100}` captures RM 1.00 for MYR and releases the remainder.
- `POST /purchases/{id}/release/` releases the hold without charging.

Wait for confirmation. HTTP 200 with `pending_capture` or `pending_release` is not completion. A successful capture produces `paid` and the `purchase.captured` event.

## Refund a paid purchase

Check `refund_availability` and `refundable_amount`. Send `POST /purchases/{id}/refund/`. For a partial refund, provide a positive integer `amount` in minor units within the refundable balance. Omitting `amount` requests a full refund. Never omit an invalid partial amount as a fallback.

An immediate refund returns a Payment. For `pending_refund`, wait for the verified `payment.refunded` event, which also carries a Payment. Match `related_to.id` to the original purchase and check `payment.amount` and `payment.currency` against the requested refund. Deduplicate by refund Payment ID. The purchase status alone cannot identify a particular partial refund.

[Collect operations and schemas](https://docs.chip-in.asia/openapi/chip-collect.yaml)
