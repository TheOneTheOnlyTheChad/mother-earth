# ME-002 · Alert proof with UptimeRobot — plan

**Rev 2 · 24 December 2026 · branch `precip-unattended-assessment` · for GPT's focused recheck, then Chad's go.** The code is written and tested offline. Nothing is deployed, no monitor is created and no message has been sent.

**Changed since rev 1 (GPT's REVISE at `50b6c4e5`):**
- **R1:** a renewal left hanging could hide a login about to expire. Its days left are now always checked.
- **R2:** the result rule could give PASS and FAIL for the same evidence. It is rewritten with one meaning of "recovery", a fixed order and a cutoff, and is written as code so the grade cannot be argued on the day.
- **Wording:** the last fault is the picture check failing, not a whole Worker outage.
- **Account:** GPT's fresh reading of UptimeRobot is included.

## In short

**Use UptimeRobot, which already works. Show that a rain fault and its recovery reach Chad's phone and email, using made-up faults.** No NASA contact, no token, nothing on the globe, $0 expected.

- **Setup:** about 15 minutes with Chad at the Mac.
- **Test:** 1 hour 45 minutes with only his phone.
- **Clean-up:** about 10 minutes at the Mac.

## Why UptimeRobot

- **Account today:** GPT read it on 24 December at about 05:33 SAST, changing nothing. It is on the Free plan with eight monitors, all Up. Each was opened: every five minutes, email and iPhone push selected, "No delay, no repeat". This proves the settings, not fresh delivery or any rain check.
- **Delivery so far:** on 6 November both a Down and an Up reached Chad's iPhone with the Mac closed.
- **Correction:** the assessment once said we had no reliable alarm. The test that missed one of two failures on 23 November was Cloudflare's own email alarm, not this service.
- It runs outside Cloudflare, so it does not depend on our Worker being able to report its own failure.

## The two checks

With the settings we use, UptimeRobot alerts **once** when something goes down and once when it recovers. Repeats are a paid feature. One shared check would therefore let a long login warning hide a picture that stopped later. So there are two:

| Address | Reports a problem when |
|---|---|
| `/health/rain-picture` | The picture is stale (8 hours) or unavailable (18 hours), there is none, or the job has not run for 2½ hours |
| `/health/rain-login` | A NASA token is refused, missing or expired, its expiry cannot be read, or it has under 14 days left |

- A check that cannot read its data reports a problem, never "fine".
- Answers use fixed words. They show no token, date or error text.
- **A renewal still being settled** is not a problem by itself. It is still a problem with under 14 days left or no readable expiry.
- The rules are in `rain-health.mjs` and are meant to be the ones the real feed uses. The limits are proposals until the feed is approved.

Both checks still depend on one watcher and one Worker. They are not two independent alarms.

## The test

A throwaway Worker, `mother-earth-alerttest`, feeds made-up states to those rules by the clock. It has **no storage, secret, timer or outgoing request**. Its address is public while the test runs, because UptimeRobot has to reach it. Two temporary monitors watch it.

| Minutes after start | Login check | Picture check | Chad should get |
|---|---|---|---|
| 0 | **Problem:** one login refused | Fine | 1. Login Down |
| 15 | Problem | **Problem:** picture stale | 2. Picture Down |
| 35 | Problem | Fine | 3. Picture Up |
| 50 | Fine | Fine | 4. Login Up |
| 55 | Fine | **Problem:** the check itself fails with an error | 5. Picture Down |
| 75 | Fine | Fine | 6. Picture Up |
| **105** | Fine | Fine | **Cutoff:** results are read now |

Message 2 shows that one open fault does not hide another. Message 5 shows the watcher noticing a check that breaks instead of answering. The login check keeps working then, so this is **not** a test of the whole Worker or Cloudflare going down.

**Order on the day**, between 08:00 and 18:00 SAST:
1. Read the UptimeRobot account and the Cloudflare lists as they are.
2. Upload the Worker **not armed**: both checks stay healthy. Read it back.
3. Create "TEST rain picture DELETE" and "TEST rain login DELETE". Read back each one's type, address, five-minute interval, enabled state, accepted status codes, and email and phone contacts for **both Down and Up**. Both must show Up after at least two polls.
4. Chad confirms his phone is with him, with sound on. Only then is the start time filled in, five to ten minutes ahead, as the only change to the code. Read it back.
5. Chad screenshots each phone alert when he sees it, with its arrival time showing if possible. Emails keep their own times.
6. At minute 105, look for all twelve messages. Save both monitors' logs and the Worker's log.
7. Delete the monitors **first**, then the Worker. Read both accounts back against step 1.

The existing eight monitors are not touched. **One run, no repeat and no extension.** If setup is not healthy, the test does not start. A real alert during the test is handled as real; the test monitors carry TEST in their names.

## Result rule

Twelve boxes: six messages, each by phone and by email.

**"Recovery" always means the check becoming healthy again**, at minute 35, 50 or 75, confirmed in the Worker's log. It never means the Up message arriving.

Three times are recorded separately: when UptimeRobot opened the incident, when it says it sent the message, and when Chad received it. **Only the last counts as received.** If the phone does not show an arrival time, the time he first saw it is used as "arrived by then".

The first line that fits is the result:

| Result | When |
|---|---|
| **FAIL** | For any fault, neither channel delivered a Down while the fault was on |
| **INCOMPLETE** | For any fault, we cannot show that a Down arrived while it was on; or UptimeRobot's log cannot be read |
| **PARTIAL** | Anything else is missing, unproven, out of order or after the cutoff on either channel, or the log does not show exactly the three expected incidents |
| **PASS, LATE** | All twelve arrived properly, but a fault's first Down took more than 15 minutes |
| **PASS** | All twelve arrived properly and in time |

- **15 minutes is a target, not a hard gate.** Missing it is always named in the result.
- **Only PASS closes the alert proof by itself.** PASS, LATE and PARTIAL need Chad's explicit acceptance, for example of one channel only. FAIL and INCOMPLETE leave it open.
- A message after the cutoff is written down but does not change the result.

| Example | Result |
|---|---|
| All twelve in time | PASS |
| A Down 17 minutes after the fault, still during it | PASS, LATE |
| Phone only, no email | PARTIAL |
| Down by email in time, by phone after recovery | PARTIAL |
| An Up at minute 100 | PASS |
| An Up after minute 105, or one box with no evidence | PARTIAL |
| A Down on neither channel | FAIL |
| **GPT's case:** Down at 40 and Up at 41, when the picture recovered at 35 | **FAIL** |
| A Down with no evidence on either channel | INCOMPLETE |

The rule is `alert-test/grade.mjs`, with 25 checks. One of them tries 3,456 combinations and finds no pass without a timely Down or with a missing box.

## What a pass would not show

- That the real feed's data reaches these checks. They are wired up and tested with the feed.
- A whole Worker or Cloudflare outage.
- Delivery at night, on another day or with the phone off.
- That an alert is acted on. **There is no reminder:** a missed alert stays missed, though the fault stays visible in the app. A real one stayed open for over seven hours on 19 November.
- UptimeRobot itself failing. Nothing watches the watcher.
- Exact timing. Polls are nominally five minutes apart, and UptimeRobot says it may check less often during a long outage.

If alerts fail, the page must still be honest: it ages the picture itself and shows stale or unavailable.

## Cost

$0 expected. The Free plan allows 50 monitors and we use eight. In real use, two checks every five minutes come to about 18,000 requests a month, against 10 million included.

## Evidence

In `phase1/precip/unattended/`: `rain-health.mjs`, `rain-health.test.mjs` and `alert-test/`. Output in `reviews/evidence/2026-12-24-precip-alert-proof-rev2/`.

- Health rules: **87/0**, including the exact bundle in the local Cloudflare runtime at each stage. With the reviewed head's rules the same suite gives **73/14**. Twelve of twelve deliberate breaks fail.
- Result rule: **25/0**.
- Bundle not armed: 3,041 B, `70f9560c43c9436172ee61e1788da492c8b2a400c9529690cd8a7d5bf8116fc8`.
- UptimeRobot: GPT's 24 December reading, relayed by Chad and not repeated by Claude; `reviews/2026-11-06-hub-health.md`; `docs/concepts/EARTH-FROM-SPACE-INDEPENDENT-MONITORING-PROPOSAL.md` section 12.
- GPT's review: `reviews/2026-12-24-precip-alert-proof-plan-review-gpt.md`.

## Asked of Chad, after GPT's recheck

One go covering: the temporary public Worker, the two temporary monitors, the six test messages to his own phone and email, and the clean-up. It would not cover a real rain check, the feed, a token, or any change to the existing eight monitors.
