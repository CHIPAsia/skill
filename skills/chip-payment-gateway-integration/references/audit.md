# Audit a CHIP Collect integration

1. Trace each in-scope webhook, callback, browser return and poll from input to the code that marks an order paid or delivers goods. Include shared status helpers and database writes. Record the file and function for each decision. Treat comments as leads. Verify current behavior in executable code and label deployment settings unverified unless observed.

2. Read [Payment status](payment-status.md). For each path, simulate a paid purchase with `marked_as_paid: true` and otherwise valid fields; fail if it fulfils. Keep the ID, brand, amount and currency identical to a valid payment, and follow status-only helpers through to fulfillment.

   - **Fail** if the path would deliver goods or grant access as a gateway payment. Discarding the flag and accepting `paid` is a failure, not evidence that manual payments are irrelevant.
   - **Pass** if the path blocks automatic fulfillment or requires separate authorized reconciliation.
   - **Unverified** if the deciding code is unavailable. Cite the missing evidence. Distinguish a reachable polling path from assumptions about which notifications CHIP sends.

   Then check these cases on each path:

   | Case | Expected decision |
   |---|---|
   | Fully captured payment for the stored purchase and brand | Fulfill once. A different purchase ID or brand must not fulfill this order. |
   | `released` | Funds returned to the payer. Flag any paid or money-held set containing this status. |
   | `is_test` differs from the order's environment | Reject the mismatch. Distinguish key separation from an explicit mode check. |
   | `paid` with a partial capture or wrong currency | Compare `payment.amount` and `payment.currency` with the server-side expectation before full fulfillment. |

3. For notifications, read [Webhooks](webhooks.md). Check the signing key, raw-body verification and each event name and payload against the Collect schema. Trace duplicate delivery and a failed database write through the HTTP response. Check that retries cannot repeat fulfillment and that a success response means the work is durable.

4. For [money movement](operations.md#authorize-and-send-once), trace approval through the outbound request. Simulate a changed amount, concurrent submissions, a crash after commit and a timeout after gateway acceptance. Fail if changed terms reach CHIP, a retry can send twice, or unresolved funds become available again. For recurring charges, race two workers for the same billing period.

5. Mark each applicable check **pass**, **fail** or **unverified** per path. For failures, cite the condition, consequence and smallest fix. For unverified checks, name the missing evidence. If the user requests findings only, report just the risks after completing the checklist.
