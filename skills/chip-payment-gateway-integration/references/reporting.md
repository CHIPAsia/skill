# Account reporting

Use server credentials and restrict financial data to authorized users. Check query parameters, date ranges, time zones and pagination in the [Collect schema](https://docs.chip-in.asia/openapi/chip-collect.yaml).

- `GET /account/json/balance/` returns company balance.
- `GET /account/json/turnover/` returns company turnover. Keep currencies separate. Neither report confirms payment of an individual order.

For a statement, send `POST /company_statements/` with the requested filters in the query and format and timezone in the JSON body, for example `{"format":"csv","timezone":"Asia/Kuala_Lumpur"}`. CHIP also supports `xlsx`.

Save the returned ID. List jobs with `GET /company_statements/` or poll `GET /company_statements/{id}/` with bounded backoff, for example starting at 2 seconds, doubling up to 30 seconds, and stopping after about 2 minutes or 10 attempts. Wait for `success` and a `download_url` before downloading. Protect the link and exported data. Use `POST /company_statements/{id}/cancel/` to cancel an eligible job.
