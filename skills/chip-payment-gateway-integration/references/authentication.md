# Authentication

Get the Secret Key from [API keys](https://portal.chip-in.asia/collect/developers/api-keys) and the Brand ID from [Brands](https://portal.chip-in.asia/collect/developers/brands). Select test mode for development. Test and live API keys are separate, but the same Brand ID is used for both test and live mode. Do not look for a separate test Brand ID. Do not infer the mode from a key prefix.

Use the project's secret manager or an ignored `.env` file. Preserve existing values. Commit only placeholders in `.env.example`:

```dotenv
CHIP_SECRET_KEY=
CHIP_BRAND_ID=
```

Have the merchant fill in secrets locally. Never put them in prompts, logs, browser code or mobile apps.

Append paths in these guides to `https://gate.chip-in.asia/api/v1`. Send `Authorization: Bearer <secret key>` on every API request and `Content-Type: application/json` for JSON bodies. On authentication failure, check the header and mode without printing the key.

Inbound [webhooks and success callbacks](webhooks.md) use public keys, not the bearer token.

[CHIP authentication](https://docs.chip-in.asia/chip-collect/overview/authentication)
