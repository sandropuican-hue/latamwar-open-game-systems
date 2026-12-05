// Educational in-memory example. Production systems need atomic database writes.
export class CloudSaveStore {
  #saves = new Map();
  read(playerId) {
    const value = this.#saves.get(playerId);
    return value ? structuredClone(value) : { revision: 0, data: {} };
  }
  write(playerId, expectedRevision, data) {
    if (!playerId || !Number.isInteger(expectedRevision) || expectedRevision < 0)
      throw new TypeError("A playerId and non-negative expectedRevision are required");
    const current = this.#saves.get(playerId) ?? { revision: 0, data: {} };
    if (current.revision !== expectedRevision)
      return { ok: false, reason: "stale_revision", currentRevision: current.revision };
    const next = { revision: current.revision + 1, data: structuredClone(data) };
    this.#saves.set(playerId, next);
    return { ok: true, ...structuredClone(next) };
  }
}
