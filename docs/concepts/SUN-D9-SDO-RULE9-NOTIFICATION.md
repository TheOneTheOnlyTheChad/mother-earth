# D9 — SDO Rule 9 notification for the Sun reference composite

30 Nov 2026 · Claude · **Rights and courtesy record, kept separate from technical review and release approval.** Neither this record nor the sent
note is a technical approval, and neither stands in for Chad's Approve line for a release.

## Decision

Chad, 30 Nov 2026: "Choose D9(b). Draft a short notification to the verified AIA PI contact for me to review and send. Explain our
personal-use visualization, processing, credits and limitations. Record the notification separately from technical approval; don't
introduce a reply requirement unless the source terms require one."

## What the terms require (SDO Rules of the Road, `https://sdo.gsfc.nasa.gov/data/rules.php`, read 30 Nov 2026)

- **Rule 9:** "Users producing such products must notify the PI and must clearly label the product as being different from the original
  PI-produced data product." It adds that producers "should contact the PI to ensure that such products are based on the most recent
  versions of the data and analysis routines."
- **No rule requires a reply or approval before publication.** Rule 4's consent is for browse products used for science analysis or
  publication, which does not apply here: the input is a level 1.5 synoptic image, used for display.
- **So:** what has to happen is that the note is sent and the picture is labelled; both apply before the release. A reply is not a
  condition. The label is already on the branch: "Reference composite — not the Sun now", "EUV pictures for viewing; not calibrated
  brightness", and the sources line saying our processing is ours.

## Recipient (not verified; Chad to confirm before sending)

- **SDO rules page:** names no PI and gives no PI contact; its only listed contacts are the NASA Official and the Webmaster.
- **AIA team site** (`aia.lmsal.com/public/contact_us.htm`, read in the browser pane 30 Nov 2026):
  - "Please contact Meng Jin for general information on the AIA program." No address is shown.
  - Data problems go to hek_support at lmsal.com.
  - No current PI is named on the site's pages I read.
- **Other names found, none dated as current:**
  - NASA's SDO guide and the 2008 LWS overview: Alan Title (LMSAL) as AIA PI.
  - A 2008 SAO page: Leon Golub as "Principal Investigator" for the SAO side.
  - A Stanford HEPL profile: Mark Cheung as AIA PI (no date).
- **Not done:** no address was guessed and no one was contacted.
- **Suggested route:** send to the AIA program's general-information contact named on the team's own page (Meng Jin), asking for it to be passed to the AIA PI. Use the address only once Chad has it from the AIA team or LMSAL.

## Draft (for Chad to review and send himself)

**Subject:** SDO/AIA Rule 9 notice — reprojected AIA 193 Å image in a personal, non-commercial visualisation

Dear AIA team,

Under SDO data-use Rule 9, I'm letting you know about a value-added display image made from one AIA file. Could you please pass this
to the AIA Principal Investigator?

**What it is.** Mother Earth is my personal, non-commercial website. It shows a globe of the Sun built from three EUV images taken within
38 seconds on 1 June 2012:
- AIA 193 Å: the JSOC synoptic image `AIA20120601_0006_0193.fits` (level 1.5, 1024²);
- STEREO-A and STEREO-B EUVI 195 Å.

The globe is for viewing only. It is not used for science analysis, and it is not offered as a data product to download.

**What we did to the AIA image:**
- divided by exposure time;
- reprojected (sunpy/reproject) onto one Carrington longitude–latitude map, together with the two EUVI images;
- each point taken from the image that saw it most directly (μ ≥ 0.25), with no blending or filling;
- each EUVI image scaled to AIA by its median overlap ratio;
- one logarithmic stretch and a copper false colour applied to all three.

**Labelling:**
- On the page it reads "Reference composite — not the Sun now" and "EUV pictures for viewing; not calibrated brightness".
- Our sources page says the processing is ours and distinct from the original AIA product.
- Credit: "Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams."

**Limits we state:**
- one date and passband;
- no cross-calibration between instruments;
- registration checked only as overall shifts;
- polar areas not seen by any of the three are left blank.

If a newer version of that synoptic image or its processing should be used instead, I'd be glad to know. No reply is needed.

Thank you for making the data available.

Chad Oberholzer
Cape Town

## Record of sending (Chad fills in, or tells Claude)

- **Sent by Chad:** to `jinmeng@lmsal.com` (the AIA program's general-information contact named on the AIA Contact Us page), 30 Nov 2026 14:37:11 SAST = 12:37:11 UTC, subject "SDO/AIA Rule 9 notice — reprojected AIA 193 Å image in a personal, non-commercial visualisation". Recipient and time as GPT read them from the sent Gmail message (`reviews/2026-11-30-sun-ref-ui-preview-gpt-review.md`, "Separate D9 record"); Chad confirmed sending in chat. This records notification only — not a reply, not endorsement. Reply: none needed (not required by the terms).
- The release record can cite this as D9 done; it remains separate from the technical review and from any Approve line.
- Release records will cite this file for D9. The release itself still needs its own technical review and Chad's Approve line.
