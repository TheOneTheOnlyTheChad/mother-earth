# ME-002 · Alert proof with UptimeRobot — plan

**Rev 1 · 24 December 2026 · branch `precip-unattended-assessment` · for GPT's review, then Chad's go.** Chad chose this step on 24 December. The code is written and tested offline. Nothing is deployed, no monitor is created and no message has been sent.

## In short

**Use UptimeRobot, which already works. Show that a rain fault and its recovery reach Chad's phone and email, using made-up faults.** No NASA contact, no token, nothing on the globe, $0 expected.

- **Setup:** about 15 minutes with Chad at the Mac.
- **Test:** 80 minutes with only his phone.
- **Clean-up:** about 10 minutes at the Mac.

## Correction

The rev 2 assessment said we had no reliable alarm. **That was wrong.** The test that missed one of two failures on 23 November was Cloudflare's own email alarm. UptimeRobot is a separate service:

- On 6 November both a Down and an Up reached Chad's iPhone with the Mac closed.
- On 23 November its account showed eight working monitors, each with email and phone push on. It has not been read since 24 November.
- It runs outside Cloudflare, so it still notices if our Worker dies.

What is missing is a rain health check for it to watch.

## The two checks

UptimeRobot alerts **once** when something goes down and once when it recovers. It does not repeat. One shared check would therefore let a long login warning hide a picture that stopped later. So there are two:

| Address | Reports a problem when |
|---|---|
| `/health/rain-picture` | The picture is stale (8 hours) or unavailable (18 hours), there is none, or the job has not run for 2½ hours |
| `/health/rain-login` | A NASA token is refused, missing, expired, has no readable expiry, or has under 14 days left |

- A check that cannot read its data reports a problem, never "fine".
- Answers use fixed words. They show no token, date or error text.
- A renewal still being settled does not alert. The next download or two decides it.
- The rules are in `rain-health.mjs` and are meant to be the ones the real feed uses.

## The test

A throwaway Worker, `mother-earth-alerttest`, feeds made-up states to those rules by the clock. It has **no storage, secret, timer or outgoing request**. Its address is public while the test runs, because UptimeRobot has to reach it. Two temporary monitors watch it every five minutes, set like the existing eight.

| Minutes after start | Login check | Picture check | Chad should get |
|---|---|---|---|
| 0 | **Problem:** one login refused | Fine | 1. Login Down |
| 15 | Problem | **Problem:** picture stale | 2. Picture Down |
| 35 | Problem | Fine | 3. Picture Up |
| 50 | Fine | Fine | 4. Login Up |
| 55 | Fine | **The Worker crashes** | 5. Picture Down |
| 75 | Fine | Fine | 6. Picture Up |

Each fault lasts at least 20 minutes, about four polls. Message 2 shows that one open fault does not hide another. Message 5 covers the sender itself failing.

**Order on the day**, between 08:00 and 18:00 SAST:
1. Read the UptimeRobot account and the Cloudflare lists as they are.
2. Upload the Worker **not armed**: both checks stay healthy. Read it back.
3. Create "TEST rain picture DELETE" and "TEST rain login DELETE". Read back their settings. Both must show Up after two polls or more.
4. Chad confirms his phone is with him, with sound on. Only then is the start time filled in, five to ten minutes ahead, as the only change to the code. Read it back.
5. Chad screenshots each phone alert as he sees it. The emails keep their own times.
6. Save both monitors' logs and the Worker's log. Delete the monitors **first**, then the Worker. Read both accounts back against step 1.

**One run, no repeat.** If setup is not healthy, the test does not start. A real alert during the test is handled as real; the test monitors carry TEST in their names.

## Result rule

Twelve boxes: six messages, each by phone and by email. Each is **received** (with the time), **not received** (looked for and absent), or **no evidence**.

- **Pass:** all six messages received by phone and by email, each Down before its own Up, and UptimeRobot's log shows exactly those three incidents.
- **Partial:** anything missing is named. Chad then decides whether one channel is enough.
- **Fail:** any Down that reached him on neither channel before its recovery.

Target: a Down within 15 minutes of the fault. A longer time is a finding even if the message arrived. UptimeRobot's "sent" time never counts as received.

## What a pass would not show

- That the real feed's data reaches these checks. They are wired up and tested with the feed.
- Delivery at night, on another day or with the phone off.
- That an alert is acted on. **There is no reminder:** a missed alert stays missed, though the fault stays visible in the app. A real one stayed open for over seven hours on 19 November.
- UptimeRobot itself failing. Nothing watches the watcher.

If alerts fail, the page must still be honest: it ages the picture itself and shows stale or unavailable.

## Cost

$0 expected. The free plan allows 50 monitors and we use eight. In real use, two checks every five minutes come to about 18,000 requests a month, against 10 million included.

## Evidence

- `phase1/precip/unattended/rain-health.mjs`, `alert-test/` (schedule, entry file, configuration) and `rain-health.test.mjs`.
- **67/0**, including the exact bundle in the local Cloudflare runtime at each stage; eleven of eleven deliberate breaks fail. An early version would not start in that runtime, which refuses a Worker that exports a plain value. That is fixed.
- Bundle not armed: 3,015 B, `7cee19bd8965d525cc16d4ebb9a49761f15eb82ab87600ac468ecca9874b5320`, in `reviews/evidence/2026-12-24-precip-alert-proof/`.
- UptimeRobot history: `reviews/2026-11-06-hub-health.md` section 7 and `docs/concepts/EARTH-FROM-SPACE-INDEPENDENT-MONITORING-PROPOSAL.md` section 12.

## Asked of Chad, after GPT's review

One go covering: the temporary public Worker, the two temporary monitors, the six test messages to his own phone and email, and the clean-up. It would not cover a real rain check, the feed, a token, or any change to the existing eight monitors.
