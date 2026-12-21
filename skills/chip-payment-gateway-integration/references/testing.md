# Test a payment link

Use [test credentials](authentication.md) and the [checkout request](purchases.md). No public server is needed to open a hosted checkout. Omit callbacks and redirects for this test.

If asked for a script, generate one in the project's language. Include the dependency setup, environment file name and run command. Load `CHIP_SECRET_KEY` and `CHIP_BRAND_ID` locally. Fail before sending if either is missing. Use a timeout, report sanitized errors and exit nonzero on failure.

1. Create the RM 1.00 test purchase. Require HTTP 201, `is_test: true`, an ID and a checkout URL. If the mode is wrong, stop without opening the link.
2. Print the test `checkout_url` for the merchant to open locally. Complete the simulated payment. For card testing, see the [test card instructions](https://docs.chip-in.asia/chip-collect/api-reference/purchases/create).
3. Retrieve the same purchase and [check its status](payment-status.md). A generated link only proves creation worked.
4. For a backend integration, test failure, browser return without payment, duplicate deliveries, invalid signatures and a successful payment with the browser closed. Confirm only one fulfillment.

[CHIP dummy payment guide](https://docs.chip-in.asia/chip-collect/overview/vibe-coding-guide)
