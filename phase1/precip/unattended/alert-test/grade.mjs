/* ME-002 alert proof: the result rule, written down before the test. Minutes after T0. A box is
 *   { at }           the message arrived at this minute (the phone or mailbox shows its own arrival time)
 *   { seenBy }       first seen at this minute, arrival time not shown: it arrived then or earlier
 *   'absent'         looked for at or after the cutoff and not there
 *   'no evidence'    cannot be said either way
 * RECOVERY always means the check becoming healthy again on the schedule, confirmed in the Worker's log. It never means the arrival of the Up message. */
export const CUTOFF = 105, TARGET = 15;
export const EVENTS = [{ name: 'login', fault: 0, recovery: 50 }, { name: 'picture stale', fault: 15, recovery: 35 }, { name: 'picture handler', fault: 55, recovery: 75 }];
const by = b => b && (b.at ?? b.seenBy), got = b => Number.isFinite(by(b)) && by(b) <= CUTOFF;
/** Did this Down reach him while the fault was still on? yes, no, or unknown */
const useful = (b, e) => b === 'absent' || by(b) < e.fault ? 'no' : Number.isFinite(b?.at) ? (b.at < e.recovery ? 'yes' : 'no') : Number.isFinite(b?.seenBy) ? (b.seenBy < e.recovery ? 'yes' : 'unknown') : 'unknown';
/** boxes[i] = { down: { phone, email }, up: { phone, email } } in the order of EVENTS; log = { read, incidents, extra } from UptimeRobot. First match wins. */
export function grade(boxes, log) {
  const why = [], ch = ['phone', 'email'], u = EVENTS.map((e, i) => ch.map(c => useful(boxes[i].down[c], e)));
  EVENTS.forEach((e, i) => { if (u[i].every(x => x === 'no')) why.push(`${e.name}: no Down reached him during the fault`); }); if (why.length) return { result: 'FAIL', why };
  EVENTS.forEach((e, i) => { if (!u[i].includes('yes')) why.push(`${e.name}: cannot show a Down arrived during the fault`); }); if (!log?.read) why.push('UptimeRobot log not read'); if (why.length) return { result: 'INCOMPLETE', why };
  EVENTS.forEach((e, i) => ch.forEach((c, k) => { const { down, up } = boxes[i], D = down[c], P = up[c]; if (u[i][k] !== 'yes') why.push(`${e.name} Down by ${c}: ${D === 'absent' ? 'absent' : u[i][k] === 'no' ? 'arrived outside the fault' : 'arrival during the fault not shown'}`);
    if (!got(P)) why.push(`${e.name} Up by ${c}: ${P === 'absent' || by(P) > CUTOFF ? 'not there by the cutoff' : 'no evidence'}`); else if (Number.isFinite(P.at) && P.at < e.recovery) why.push(`${e.name} Up by ${c}: before the recovery`); else if (got(D) && by(D) > by(P)) why.push(`${e.name} by ${c}: Up before Down`); }));
  if (log.incidents !== 3 || log.extra) why.push(`UptimeRobot logged ${log.incidents} expected incidents and ${log.extra || 0} others`); if (why.length) return { result: 'PARTIAL', why };
  EVENTS.forEach((e, i) => { const first = Math.min(...ch.map(c => by(boxes[i].down[c]))) - e.fault; if (first > TARGET) why.push(`${e.name}: first Down ${first} minutes after the fault`); }); return { result: why.length ? 'PASS, LATE' : 'PASS', why };
}
