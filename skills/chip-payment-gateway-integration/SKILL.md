---
name: chip-payment-gateway-integration
description: Use for CHIP Collect (chip-in.asia) integrations, troubleshooting, code reviews and payment correctness audits. Trigger for CHIP, CHIP Collect, chip-in.asia, FPX, DuitNow QR, e-wallet, or card checkout in Malaysia, or "add payments" when the project uses CHIP. Not for CHIP Send payouts. Covers test payment links, checkout, purchase status, webhooks, refunds, saved cards, recurring charges, authorization, capture, clients and account statements.
---

# CHIP Collect

Use this skill for collecting payments, not CHIP Send payouts. If the request is ambiguous, ask whether the merchant wants a test link or an application integration. For an existing platform, check the [official connectors and libraries](https://docs.chip-in.asia/chip-collect/overview/introduction) before building a custom integration.

For a code review or audit, start with the [integration audit](references/audit.md) and complete its checks for every payment path in scope. For other tasks, use the table below. Check the [Collect OpenAPI schema](https://docs.chip-in.asia/openapi/chip-collect.yaml) for the operation, required fields, response and errors before generating code. Use the exact paths, including trailing slashes. If you cannot verify a field, flag it rather than inventing it.

| Task | Read |
|---|---|
| Set up credentials or diagnose authentication | [Authentication](references/authentication.md) |
| Generate a dummy checkout link or test script, or verify credentials | [Testing](references/testing.md) |
| Discover payment methods, create checkout, cancel or invoice | [Purchases](references/purchases.md) |
| Confirm payment and reconcile pending or failed attempts | [Payment status](references/payment-status.md) |
| Configure webhooks or verify a success callback | [Webhooks](references/webhooks.md) |
| Authorize, capture, release or refund | [Payment operations](references/operations.md) |
| Manage clients, tokenize cards or charge again | [Clients and recurring payments](references/recurring.md) |
| Check balance, turnover or statements | [Reporting](references/reporting.md) |
| Switch to production | [Go live](references/go-live.md) |
| Troubleshoot errors, missing webhooks or signature failures | [Troubleshooting](references/troubleshooting.md) |

Keep secret keys on the server. Use test mode for examples. Never treat a browser redirect, checkout URL or HTTP success code as proof of payment. For checkout integrations, implement server-side confirmation using the payment status and webhook guides.
