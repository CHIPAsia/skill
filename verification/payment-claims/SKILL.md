---
name: payment-claims
description: Use when changing CHIP Collect approval, retry, refund, capture, release or recurring charge guidance, especially the SQLite claim in operations.md.
metadata:
  internal: "true"
---

# Payment claims

One unexpired approval permits one claim with the exact approved terms. A second claim can charge a customer twice or refund more than the merchant approved.

Run this check from a source checkout with Node.js 26.15.1 and its built-in SQLite. No agent, dependencies or CHIP credentials are required. From the repository root:

```sh
node verification/payment-claims/check.cjs
```

## Coverage

Last synchronized at `c6434b9b8e2eabb5d99a6b9d0915be5899513add`. Compare that commit with the working tree for `skills/chip-payment-gateway-integration/references/operations.md` (Authorize and send once), its caller in `references/recurring.md` (Save and reuse a payment method), and this folder.

`check.cjs` runs the first SQL block in operations.md against one SQLite row with a unique action ID. It checks the returned ID and persisted state after each of two ordered attempts. Each of the five parameters has a matching and a mismatching value. It covers four operations and eight starting cases, including an expired approval and one due at the current second.

The bound assumes a trusted clock and serialized, committed SQLite statements. Starting in `sending` represents a retry after a committed claim. This does not simulate a crash, network delivery, separate database connections, two different action IDs, authorization outside the statement, or agent compliance.

## Diagnose a failure

Read the initial state and request pair in the assertion. Values are action ID, purchase ID, operation, amount in minor units and currency. For example, if both identical requests return a row, two workers could send the same payment. Check the SQL and fixture schema before deciding whether the guide or the check is wrong.

For an intended change, update the fixture and expected decisions against the new contract. In a scratch copy remove `AND state = 'approved'` from the SQL. Confirm that a duplicate claim fails the check. Restore the condition and rerun. Move the sync commit forward only after checking the coverage against the new revision.
