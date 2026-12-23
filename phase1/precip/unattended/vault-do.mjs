/* ME-002 PROTOTYPE: the token store as one private Durable Object. NOT deployed. Reached only through the collector Worker's own binding: it has no address and no fetch handler.
 * Secrets: VAULT_KEY (32 random bytes, base64) and, only while Chad is entering tokens, EDL_SEED_A / EDL_SEED_B. */
import { DurableObject } from 'cloudflare:workers'; import { Vault } from './token-vault.mjs';
export class TokenVault extends DurableObject {
  constructor(ctx, env) { super(ctx, env); const kv = ctx.storage.kv; this.v = new Vault({ get: k => kv.get(k), put: (k, x) => kv.put(k, x), flush: () => ctx.storage.sync() }, Uint8Array.from(atob(env.VAULT_KEY), c => c.charCodeAt(0)), { now: () => Date.now(), fetch: (u, i) => fetch(u, i), sleep: ms => new Promise(r => setTimeout(r, ms)) }); }
  async #seeds() { for (const s of ['A', 'B']) { const t = this.env['EDL_SEED_' + s]; if (t) await this.v.seed(s, t); } }
  async take(not) { await this.#seeds(); return this.v.take(not); }
  report(slot, fp, how) { return this.v.report(slot, fp, how); }
  async renew() { await this.#seeds(); return this.v.renew(); }
  async health() { await this.#seeds(); return this.v.health(); }
}
