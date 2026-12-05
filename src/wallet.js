// Educational in-memory example only. Never credit real purchases without verified server-side payment events.
export class DemoWallet {
  #balances = new Map();
  #references = new Set();
  balance(playerId) { return this.#balances.get(playerId) ?? 0; }
  credit(playerId, amount, paymentReference) {
    if (!playerId || !paymentReference) throw new TypeError("playerId and paymentReference are required");
    if (!Number.isSafeInteger(amount) || amount <= 0) throw new RangeError("amount must be a positive safe integer");
    if (this.#references.has(paymentReference))
      return { ok: false, reason: "duplicate_reference", balance: this.balance(playerId) };
    this.#references.add(paymentReference);
    const balance = this.balance(playerId) + amount;
    this.#balances.set(playerId, balance);
    return { ok: true, balance };
  }
}
