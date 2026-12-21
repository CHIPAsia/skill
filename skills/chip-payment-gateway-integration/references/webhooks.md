# Webhooks and success callbacks

Choose a notification channel and verify it with the corresponding trusted key. Do not use a key supplied by an incoming request.

| Channel | Setup | Verification key |
|---|---|---|
| Webhook | Configure in the portal or `POST /webhooks/` with `title`, `events` and `callback`. Subscribe to `purchase.paid` and `purchase.payment_failure` as needed. | That webhook's `public_key`, available from `GET /webhooks/{id}/` |
| Purchase success callback | Set `success_callback` when creating the purchase. It fires only on success: a successful payment, a successful capture of a held purchase, or a successful recurring charge. | Company key from `GET /public_key/`. JSON-decode the response string to obtain PEM. |

Use separate receiver routes or a trusted mapping for different keys. Keep test and live webhooks separate. For production, use public HTTPS URLs. CHIP accepts HTTP or HTTPS for callbacks but rejects explicit ports, including `:443`. Browser redirects are separate.

`success_callback` does not report failed payments, refunds or other events. Subscribe to webhooks for those, and always [confirm payment server-side](payment-status.md).

For local webhook testing, CHIP cannot reach `localhost`. Expose your receiver through a public HTTPS tunnel and register the tunnel URL without an explicit port, because CHIP rejects explicit ports, including `:443`. You can inspect deliveries with https://webhook.site first.

## Receive a delivery

1. Preserve the original request bytes. Base64-decode `X-Signature` and verify the raw bytes with RSA PKCS#1 v1.5 and SHA-256 using the platform's crypto library. Do not reserialize JSON.
2. Reject missing, malformed or invalid signatures before processing. CHIP's examples use HTTP 401. If a trusted key is temporarily unavailable, return a retryable server error.
3. Parse the verified body. For `purchase.*`, the body is the Purchase itself plus `event_type`. Read `id`, `status` and `is_test` at the top level. Other event families can deliver other objects.
4. [Reconcile the payment](payment-status.md) or durably enqueue it before returning HTTP 2xx. Acknowledge duplicates without repeating side effects. Expect retries after timeouts or non-2xx responses.

Minimal verification in Node.js, using the raw request body and the base64 `X-Signature` header:

```js
const crypto = require('crypto');

function isValidChipSignature(rawBody, signatureBase64, publicKeyPem) {
  if (!signatureBase64) return false;
  try {
    return crypto.verify('RSA-SHA256', rawBody, publicKeyPem, Buffer.from(signatureBase64, 'base64'));
  } catch {
    return false; // malformed signature or key
  }
}
```

Manage subscriptions with `GET /webhooks/` and `GET /webhooks/{id}/`. Use `PATCH /webhooks/{id}/` for partial updates, `PUT /webhooks/{id}/` for replacement and `DELETE /webhooks/{id}/` for removal.

[Signature verification examples](https://docs.chip-in.asia/chip-collect/overview/webhook-signatures) · [Delivery protocol](https://docs.chip-in.asia/chip-collect/overview/delivery-protocol)
