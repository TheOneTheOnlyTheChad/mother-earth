/* ME-002 alert proof: the Worker's entry file. Only the handler is exported: Cloudflare's runtime refuses a Worker that also exports a plain value. */
import { answer } from './schedule.mjs';
export default { fetch: req => answer(req, Date.now()) };
