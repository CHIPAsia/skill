# Troubleshooting

Check the response body for CHIP's error codes before changing anything. Never print secret keys while debugging. For payment outcomes, use [payment status](payment-status.md); for delivery handling, use [webhooks](webhooks.md).

| Problem | Likely cause | Fix |
|---|---|---|
| `401 Unauthorized` | Wrong or missing API key, or a key from the other mode | Check the `Authorization: Bearer <secret key>` header. Confirm the key matches the intended test or live mode. |
| `400 Bad Request` on create | Missing required fields | Ensure `brand_id`, `client.email`, `purchase.currency` and at least one product are present. Check the error body for the field named. |
| Test script shows no `checkout_url` | Empty `.env` values, or the request failed | Fill in `CHIP_SECRET_KEY` and `CHIP_BRAND_ID` in `.env`. Fail before sending if either is missing, and report the HTTP status. |
| Webhook not received | Callback URL not public, or no subscription for that event | CHIP cannot reach `localhost`. Use a publicly reachable HTTPS URL and test delivery with https://webhook.site. Check the subscribed events with `GET /webhooks/`. |
| Signature mismatch | Body parsed or reserialized before verifying, or the wrong public key | Verify the raw request bytes. Use that webhook's `public_key`, or the JSON-decoded company key from `GET /public_key/` for `success_callback`. |
| Duplicate order updates | Callback retries or duplicate deliveries | Make processing idempotent. Check whether the operation already ran before applying it again. |
| `webhooks_callback_port` | `success_callback` or a webhook `callback` spells out a port | Remove the port. Only the default port works, and `:80` or `:443` is rejected too. Redirect URLs may use a custom port. |
| `webhooks_callback_scheme` | Callback URL uses a scheme other than `http` or `https` | Use an `http` or `https` URL; use public HTTPS in production. |
| `purchase_refund_error` or `purchase_capture_error` (HTTP 400) | The refund or capture failed during payment processing | Retrieve the purchase with `GET /purchases/{id}/`. `transaction_data.attempts[]` lists attempts newest first; read the error code and description in the matching attempt's `error`. [Check payment status](payment-status.md) before retrying. |
| `invalid_recurring_token` | The `recurring_token` is invalid, inactive or revoked | Retrieve the initial purchase named by the token and check `is_recurring_token` is `true`, or list the client's active tokens. Ask the customer for a new authorization if needed. See [recurring payments](recurring.md). |
