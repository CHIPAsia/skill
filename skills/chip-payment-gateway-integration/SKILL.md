---
name: chip-payment-gateway-integration
description: Use for CHIP Collect (chip-in.asia) integrations, troubleshooting, code reviews and payment correctness audits. Trigger for CHIP, CHIP Collect, chip-in.asia, FPX, DuitNow QR, e-wallet, or card checkout in Malaysia, or "add payments" when the project uses CHIP. Not for CHIP Send payouts. Covers test payment links, checkout, purchase status, webhooks, refunds, saved cards, recurring charges, authorization, capture, clients and account statements.
---

# CHIP Collect

Use this skill to build, test and review code that collects payments, not for CHIP Send payouts. If the request is ambiguous, ask whether the merchant wants a test link or an application integration. For an existing platform, check the [official connectors and libraries](https://docs.chip-in.asia/chip-collect/overview/introduction) before building a custom integration.

## Limits on what the agent runs

Apply these limits to every tool, command, script and delegated task. You can write integration code. Do not run it against live accounts to test it.

- **Live account:** Only read authorized data with `GET` or start a specifically requested [statement export](references/reporting.md). Never change a live purchase, create a test link with a live key, or move money, even with approval in chat. For a live transaction, summarize the action, purchase ID, amount and currency for the merchant to verify in their authorized workflow. Do not provide a ready-to-run live command or script.
- **Test account:** Only perform requested operations through a trusted tool or environment explicitly configured for test credentials. A request for a test is not evidence of test mode. Before changing an existing purchase, retrieve it and require `is_test: true`.
- **Unknown or conflicting mode:** Do not send any writes, including statement exports or test links. Never create a purchase to discover the mode. Ask the merchant to configure test credentials locally, never to share a key.

## Choose a guide

For a code review or audit, start with the [integration audit](references/audit.md) and complete its checks for every payment path in scope. For other tasks, use the table below. Check the [Collect OpenAPI schema](https://docs.chip-in.asia/openapi/chip-collect.yaml) for the operation, required fields, response and errors before generating code. Use the exact paths, including trailing slashes. If you cannot verify a field, flag it rather than inventing it.

| Task | Read |
|---|---|
| Set up credentials or diagnose authentication | [Authentication](references/authentication.md) |
| Generate a dummy checkout link or test script, or verify credentials | [Testing](references/testing.md) |
| Discover payment methods, create checkout, cancel or invoice | [Purchases](references/purchases.md) |
| Confirm payment and reconcile pending or failed attempts | [Payment status](references/payment-status.md) |
| Configure webhooks or verify a success callback | [Webhooks](references/webhooks.md) |
| Write code to authorize, capture, release or refund | [Payment operations](references/operations.md) |
| Write code to manage clients, save cards or charge again | [Clients and recurring payments](references/recurring.md) |
| Check balance, turnover or statements | [Reporting](references/reporting.md) |
| Switch to production | [Go live](references/go-live.md) |
| Troubleshoot errors, missing webhooks or signature failures | [Troubleshooting](references/troubleshooting.md) |

Keep secret keys on the server. Use test mode for examples. Never treat a browser redirect, checkout URL or HTTP success code as proof of payment. For checkout integrations, implement server-side confirmation using the payment status and webhook guides.
