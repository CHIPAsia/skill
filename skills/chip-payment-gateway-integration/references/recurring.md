# Clients and recurring payments

Use these endpoints in application code, and follow the [limits on what the agent runs](../SKILL.md#limits-on-what-the-agent-runs).

Use `POST /clients/` to create a Client and `GET /clients/` to list clients. Retrieve with `GET /clients/{id}/`, replace with `PUT /clients/{id}/` or edit fields with `PATCH /clients/{id}/`. Confirm intent before `DELETE /clients/{id}/`. Do not confuse a Client ID with a Purchase ID.

## Save and reuse a payment method

1. Obtain consent for storage and future charges. Check method support and [create the initial purchase](purchases.md). For an existing Client, replace `client` in the example with `client_id`. Never send both. On hosted checkout, a token is saved only when the purchase sets `force_recurring: true`; otherwise use Direct Post and submit `remember_card=on` with the card form. Use `force_recurring` only with explicit consent because it removes the payer's choice.
2. Retrieve the initial Purchase. Only if `is_recurring_token` is true, store its ID as the recurring token, linked to the correct customer and agreement. Never store card credentials.
3. Reserve the billing period once before creating a **new** purchase. Persist its ID and reuse it for reconciliation. If creation times out, do not create another purchase until the first outcome is known. Verify token ownership, consent and the billing period on the server. Bind the token and agreement to the [approved action](operations.md#authorize-and-send-once) and claim it before charging. Send `POST /purchases/{id}/charge/` with the new ID in the path and `{"recurring_token": "<initial purchase ID>"}` in the body.
4. Confirm the **new** purchase via `GET /purchases/{id}/` or a verified `purchase.paid` event. HTTP 200 alone does not prove payment. For `pending_charge`, [check the existing purchase](payment-status.md) rather than charging again. For `invalid_recurring_token`, verify the initial purchase and request a new authorization if needed.

## Inspect or revoke

List tokens with `GET /clients/{id}/recurring_tokens/`. Inspect one with `GET /clients/{client_id}/recurring_tokens/{purchase_id}/`.

To revoke, use `DELETE /clients/{client_id}/recurring_tokens/{purchase_id}/` or `POST /purchases/{id}/delete_recurring_token/` with the **initial** purchase ID. Stop scheduling charges and verify revocation before reporting success.

[Collect client and token operations](https://docs.chip-in.asia/openapi/chip-collect.yaml)
