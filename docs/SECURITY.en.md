# Security and limitations
These examples are educational and must not be connected directly to a live game or real payments.

Before production:
1. Verify identity and permissions server-side; never trust a client-supplied `playerId`.
2. Enforce unique reward claims in the database and execute claims transactionally.
3. Use atomic revision-checked writes for saves.
4. Keep an immutable ledger and a unique payment reference for each credit.
5. Credit payments only after verifying an authentic provider webhook: signature, status, amount, currency, order, and recipient.
6. Never publish private keys, tokens, credentials, `.env` files, personal data, or production dumps.
7. Use fictional accounts and data for tests.

In-memory examples do not guarantee cross-process atomicity or persistence after restart.
