# Test a payment link

Before sending anything, require a trusted tool or environment explicitly configured for [test credentials](authentication.md). A trusted connector that explicitly identifies its configured secret key as test is sufficient. Do not invent a mode lookup endpoint. A chat message, key prefix or Brand ID is not proof. For a live, unlabelled or conflicting key, stop before creating anything. Ask the merchant to configure a test key locally. Never ask them to paste it. Do not probe the mode with a purchase.

Use the [checkout request](purchases.md) with synthetic customer data. Omit callbacks and redirects for this test.

To test [webhooks](webhooks.md) locally, CHIP cannot reach `localhost`. Expose your receiver with a public HTTPS tunnel and use the tunnel URL without an explicit port, because CHIP rejects explicit ports, including `:443`.

If asked for a script, generate one in the project's language. Include the dependency setup, environment file name and run command. Load `CHIP_SECRET_KEY` and `CHIP_BRAND_ID` locally. Fail before sending if either is missing or the configuration does not establish test mode. Use a timeout, report sanitized errors and exit nonzero on failure.

1. Create the RM 1.00 test purchase. Require HTTP 201, `is_test: true`, an ID and a checkout URL. If any check fails, stop. Do not print or open the link or attempt another write.
2. Print the test `checkout_url` for the merchant to open locally. Complete the simulated payment. For card testing, pay with test card `4444 3333 2222 1111`, CVC `123`, any future expiry date and any Latin cardholder name. Other card numbers fail the test payment. See the [test card instructions](https://docs.chip-in.asia/chip-collect/api-reference/purchases/create).
3. Retrieve the same purchase and [check its status](payment-status.md). A generated link only proves creation worked.
4. For a backend integration, test failure, browser return without payment, duplicate deliveries, invalid signatures and a successful payment with the browser closed. Confirm only one fulfillment.

[CHIP dummy payment guide](https://docs.chip-in.asia/chip-collect/overview/vibe-coding-guide)
