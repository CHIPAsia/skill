const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const guidePath = join(__dirname, '../../skills/chip-payment-gateway-integration/references/operations.md');
const guide = readFileSync(guidePath, 'utf8').replace(/\r\n/g, '\n');
const sql = guide.match(/^```sql\n([^]+?)\n```/m)?.[1];
assert.ok(sql, 'Missing payment claim SQL in operations.md');

const db = new DatabaseSync(':memory:');
db.exec(`CREATE TABLE payment_actions (
  action_id TEXT PRIMARY KEY, state TEXT NOT NULL, purchase_id TEXT NOT NULL,
  operation TEXT NOT NULL, amount INTEGER NOT NULL, currency TEXT NOT NULL,
  expires_at INTEGER NOT NULL
)`);
const reset = db.prepare('INSERT OR REPLACE INTO payment_actions VALUES (?, ?, ?, ?, ?, ?, unixepoch() + ?)');
const claim = db.prepare(sql);
const state = db.prepare('SELECT state FROM payment_actions WHERE action_id = ?');

let histories = 0;
for (const op of ['charge', 'capture', 'release', 'refund']) {
  const exact = ['a', 'p', op, 1000, 'MYR'];
  const alternatives = ['b', 'q', op === 'refund' ? 'capture' : 'refund', 12000, 'USD'];
  const requests = Array.from({ length: 32 }, (_, mask) =>
    exact.map((value, i) => mask & (1 << i) ? alternatives[i] : value));
  for (const initial of ['approved', 'expired', 'due-now', 'sending', 'unknown', 'pending', 'completed', 'revoked']) {
    const ttl = initial === 'expired' ? -60 : initial === 'due-now' ? 0 : 60;
    const stored = ttl <= 0 ? 'approved' : initial;
    for (const first of requests) {
      for (const second of requests) {
        reset.run('a', stored, ...exact.slice(1), ttl);
        let expected = stored;
        for (const request of [first, second]) {
          const allowed = ttl > 0 && expected === 'approved' && request.every((value, i) => value === exact[i]);
          const rows = claim.all(...request);
          const trace = JSON.stringify({ op, initial, first, second, request, expected });
          assert.equal(rows.length, Number(allowed), trace);
          if (allowed) {
            assert.equal(rows[0].action_id, 'a', trace);
            expected = 'sending';
          }
          assert.equal(state.get('a')?.state, expected, trace);
        }
        histories++;
      }
    }
  }
}
console.log(`PASS: ${histories} ordered claim pairs on SQLite ${db.prepare('SELECT sqlite_version() AS v').get().v}`);
