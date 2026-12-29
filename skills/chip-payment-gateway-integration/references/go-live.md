# Go live

- Complete [test checkout](testing.md) and exercise every operation the integration uses, including pending results and recovery after timeouts.
- Verify [payment reconciliation](payment-status.md) against the expected order, brand, currency, amount and environment. Test concurrent deliveries and confirm one fulfillment.
- Have the merchant configure [live credentials](authentication.md) in the production secret store. Confirm the Brand ID and enabled methods. Keep test scripts and secrets out of production.
- Have the merchant create live [webhooks](webhooks.md) separately. Check subscription events, public HTTPS routes, signing keys and any per-purchase success callback. Reject test purchases in production.
- Check that logs exclude credentials, payment details and customer payloads. Monitor failed deliveries and unresolved purchases. Define who reconciles them.
- Obtain merchant approval before deploying. The merchant makes any real charge, not the agent.
