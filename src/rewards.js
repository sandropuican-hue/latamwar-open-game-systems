// Educational in-memory example. Production systems need a database uniqueness constraint.
export class RewardClaims {
  #claims = new Set();
  claim(playerId, rewardId) {
    if (!playerId || !rewardId) throw new TypeError("playerId and rewardId are required");
    const key = `${playerId}:${rewardId}`;
    if (this.#claims.has(key)) return { ok: false, reason: "already_claimed" };
    this.#claims.add(key);
    return { ok: true, playerId, rewardId };
  }
}
