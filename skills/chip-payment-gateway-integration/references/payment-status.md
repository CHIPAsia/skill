# Confirm payment

Use `GET /purchases/{id}/` with the purchase ID stored for the order. Use the same reconciliation logic for browser returns, [verified notifications](webhooks.md) and background checks. Match the purchase ID, brand and test/live mode to the stored order before any fulfillment.

Check `status` on the Purchase. An event name such as `purchase.payment_failure` is not a status.

| Status | Action |
|---|---|
| `created`, `sent`, `viewed`, `overdue` | Not paid. An overdue purchase may still accept payment. |
| `error`, `blocked` | Investigate the failed attempt using `transaction_data`. Do not fulfill. |
| `cancelled`, `expired` | Payment is no longer possible on this purchase. |
| `hold`, `preauthorized`, `released` | Funds reserved, card verified without a charge, or funds released, respectively. None proves capture. |
| `pending_execute`, `pending_charge`, `pending_capture`, `pending_release`, `pending_refund` | Wait for the operation to finish. Recheck with bounded backoff. |
| `paid`, `cleared`, `settled` | Verify the payment source below before fulfillment. |
| `refunded`, `chargeback` | Reconcile the reversal. A refund may be partial. |

## Verify the payment source

[Mark as paid](https://docs.chip-in.asia/chip-collect/api-reference/purchases/mark-as-paid) sets `status: "paid"` without collecting funds. Read `marked_as_paid` at the **root of the Purchase**, alongside `status`.

| `marked_as_paid` | Decision |
|---|---|
| `true` | Exclude from automatic gateway fulfillment, even if the amount matches. Only a separate merchant-authorized process with evidence of offline payment may approve fulfillment. |
| `false` | Require `payment.amount` and `payment.currency` to match the expected capture stored on the server. A partial capture can be `paid` without covering the full invoice. |
| Missing, null or unexpected | Retrieve the full Purchase. If the source or capture details remain unclear, hold fulfillment for review. |

Make the order transition and fulfillment scheduling atomic. Deduplicate by business operation, not just purchase ID, since a later refund can affect the same purchase. For stale, conflicting or unknown states, retrieve the current purchase and flag unresolved cases for review.

Source: `PurchaseStatus` in the [Collect schema](https://docs.chip-in.asia/openapi/chip-collect.yaml).
