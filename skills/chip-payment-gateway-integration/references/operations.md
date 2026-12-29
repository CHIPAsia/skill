# Card authorization and refunds

Check method support before [creating the purchase](purchases.md). These endpoints move money. Use them in application code, and follow the [limits on what the agent runs](../SKILL.md#limits-on-what-the-agent-runs).

In the code you write, allow only authenticated, authorized staff or a defined business rule to trigger each action. Check the order and amount on the server, and record who approved it. Serialize competing actions on the same purchase. If a request times out, [retrieve the purchase](payment-status.md) before deciding whether to retry.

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
