# Confirm payment

Use `GET /purchases/{id}/` with the purchase ID stored for the order. Use the same reconciliation logic for browser returns, [verified notifications](webhooks.md) and background checks. Reject mismatched IDs, brands, test/live modes, amounts or currencies. Before fulfillment, match `payment.amount` and `payment.currency` to the expected capture stored on the server. A partial capture can produce `paid` without covering the full `purchase.total`. Do not fulfill if payment details are missing or insufficient.

Check `status` on the Purchase. An event name such as `purchase.payment_failure` is not a status.

| Status | Action |
|---|---|
| `created`, `sent`, `viewed`, `overdue` | Not paid. An overdue purchase may still accept payment. |
| `error`, `blocked` | Investigate the failed attempt using `transaction_data`. Do not fulfill. |
| `cancelled`, `expired` | Payment is no longer possible on this purchase. |
| `hold`, `preauthorized`, `released` | Funds reserved, card verified without a charge, or funds released, respectively. None proves capture. |
| `pending_execute`, `pending_charge`, `pending_capture`, `pending_release`, `pending_refund` | Wait for the operation to finish. Recheck with bounded backoff. |
| `paid`, `cleared`, `settled` | Reconcile payment once. Check for manual marking before attributing funds to CHIP. |
| `refunded`, `chargeback` | Reconcile the reversal. A refund may be partial. |

Make the order transition and fulfillment scheduling atomic. Deduplicate by business operation, not just purchase ID, since a later refund can affect the same purchase. For stale, conflicting or unknown states, retrieve the current purchase and flag unresolved cases for review.

Source: `PurchaseStatus` in the [Collect schema](https://docs.chip-in.asia/openapi/chip-collect.yaml).
