# Checkout and invoices

Use [server credentials](authentication.md). For payment method discovery, call `GET /payment_methods/` with `brand_id`, `currency` and the actual `amount` in minor units as query parameters. Omitting the optional amount can hide methods with minimums, including FPX and DuitNow QR. Check `available_payment_methods` before setting `payment_method_whitelist` or assuming card features are available.

## Hosted checkout

Calculate prices on the server from trusted order data. Send `POST /purchases/` with the merchant's Brand ID and customer details. For MYR, use integer sen. This example charges RM 1.00 in test mode when used with a test key. `quantity` defaults to one. If you set it, send a string.

```json
{
  "brand_id": "<CHIP_BRAND_ID>",
  "client": {"email": "test@example.com"},
  "purchase": {
    "currency": "MYR",
    "products": [{"name": "Test item", "price": 100}]
  }
}
```

On HTTP 201, store the returned `id` against the local order before sending the customer to `checkout_url`. Do not construct the URL. If creation times out, do not retry blindly: the Collect API has no endpoint that lists purchases, so a retry can create a duplicate. Send your local order ID in the purchase `reference` (or store it in your own order mapping) when creating the purchase, then look for that reference in the CHIP merchant portal or in [account statements](reporting.md). Create another purchase only after confirming the first attempt did not succeed.

Add these optional top-level fields only when the corresponding routes exist:

| Field | Destination |
|---|---|
| `success_redirect` | Customer's browser after success |
| `failure_redirect` | Customer's browser after a failed attempt |
| `cancel_redirect` | Customer's browser when they choose to return to the seller |
| `success_callback` | Merchant server receiving a [signed POST](webhooks.md) |

Use your own order mapping on return. CHIP does not promise to append an ID or status. [Confirm payment server-side](payment-status.md) even when the browser never returns.

For Direct Post, review the [purchase reference](https://docs.chip-in.asia/chip-collect/api-reference/purchases/create) and PCI obligations first. Submit card details directly to the returned `direct_post_url`, never through merchant servers or logs.

## Other purchase actions

Use these in application code, and follow the [limits on what the agent runs](../SKILL.md#limits-on-what-the-agent-runs).

- `POST /purchases/{id}/cancel/` cancels an eligible pending purchase. A browser return does not cancel it.
- `POST /purchases/{id}/resend_invoice/` resends an invoice.
- `POST /purchases/{id}/mark_as_paid/` records a manual payment. It does not collect funds. Use only for explicitly authorized manual reconciliation, never to resolve a missing notification.
