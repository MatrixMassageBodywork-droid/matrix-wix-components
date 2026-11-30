# MATRIX-PROMO-04 — Release checkpoint

**PUBLISHED / PUBLIC QA IN PROGRESS · FUNCTIONAL AUTOMATION LIVE VERIFIED**

Evidence snapshot updated 2026-11-30T12:05:52.320430-06:00. Runtime source: `ac5d7bb63396bda014d4ad6a2984d9a819192875`. Both spreadsheet streams update the actual public website automatically. Exact 1280/1440 desktop checks and final spreadsheet instructions pass. Published rendering on a genuine 390 CSS-pixel mobile device/viewing surface remains the sole outstanding public QA item; private native 320 mobile layout already passed.

## Published release and final state

Wix saved revision **1415** at **11:38 a.m. Central on November 30, 2026**, with release `QA_MODE=false` read back exactly (SHA-256 `e27fa908ebc14f27459ffa67239ed1e433607028aa006bddef596a0a5919c073`). Root published **1416** at **11:45 a.m. Central** and verified the deployment modal and initially empty public Cyber page. Both Google script modes were then read back **live**; the existing secret, single owner trigger and Google scopes remain unchanged. No secret value is stored here. The [prepublication reconciliation](PENDING-DRAFT-RECONCILIATION.json) records the authorized changes and protected inventory.

The final content state is **all banners OFF**. Control B2/B3 are false; Promotions rows 2, 3 and 4 are disabled. Row 3 is preserved. Row 4's dates are restored to November 30 (date serial 46356/46356). The **two approved Cyber offers remain included and live**: Massage + Head Spa **$175** and Facial + Head Spa **$135**, each 90 minutes, using `sms:+12629399325`.

| Final sheet readback | Verified value |
|---|---|
| Banner status | ALL BANNERS OFF / VERIFIED |
| Banner verified time | November 30, 11:58:01 a.m. Central |
| Banner revision | `a2467840-3de9-451c-9823-b95097afe498` |
| Cyber status | LIVE VERIFIED · 2 included · Nov 30, 11:47:22 AM |
| Final instruction/readback pass | November 30, 12:00:20 p.m. Central |

The [final guide receipt](FINAL-SHEET-GUIDE-LIVE-VERIFIED-2026-11-30.json) verifies **19 exact text cells**. Only the four new Guide rows 17–20 received peer formatting and row resizing. Existing instruction formatting and all other read cells were preserved; operational data and dynamic statuses were not written by that instruction update. The guide now explains ordinary edits, verification, independent Cyber Include checkboxes, scheduled banners and reuse next year.

## Ordinary spreadsheet edits → public results

| Ordinary Sheets UI action | Verified public result | Observed delay |
|---|---|---:|
| Cyber A6 checked → unchecked | LIVE VERIFIED with 1 offer; already-open public page showed the $175 Massage + Head Spa card. | 8.839 seconds |
| Cyber A6 restored to checked | Both $175/$135 cards; correct 90-minute/45+45 details and SMS destination. | 34.629 seconds |
| Approved banner row 4 enabled, then Control B3 ON | AUTOMATIC UPDATES ON / VERIFIED; banner appeared on already-open Home. | 19.347 seconds |
| Promotions C4:D4 set to November 29 | Already-open Gift Cards banner disappeared, section height 0; VERIFIED status. | 40.029 seconds |
| Promotions C4:D4 restored to November 30 | Banner appeared again. | Not separately timed |
| Control B3 OFF | Already-open Facials banner disappeared, section height 0, without reload. | 22.211 seconds |

These public changes used **no macro, reload or additional Wix publication**. Timings describe the observed tests. Banners linked to https://www.matrixmassage.net/cyber-monday-spa-deals-salem-wi; both Cyber cards used `sms:+12629399325`. Promotions B4 was then disabled through the Sheets UI.

The approved banner copy was “Cyber Monday Spa Deals in Salem, WI”; “Give your shoulders some attention, your skin a fresh start, or yourself an evening with nowhere else to be.”; CTA “Explore the offers”. The complete source row and final flags are retained in the guide receipt.

## Exact desktop acceptance — all seven banners

Home, Massage, Head Spa, Facials, Spa & Beauty, Lashes and Gift Cards each passed ON and OFF at both actual 1280 and 1440 widths: **14 ON plus 14 OFF checks**. Root verified matching iframe clientWidth and owner-document innerWidth, with transform none.

| Measurement | Actual 1280 | Actual 1440 |
|---|---:|---:|
| Banner section width × height, ON | 1265 × 190 | 1425 × 190 |
| Section position | x=0, y=134 | x=0, y=134 |
| Headline width × height | 880 × 39.203125 | 880 × 39.203125 |
| Headline x / relative y | 192.5 / 12 | 272.5 / 12 |
| Body width × height / relative y | 880 × 23.796875 / 61.203125 | 880 × 23.796875 / 61.203125 |
| CTA width × height | 230 × 48 | 230 × 48 |
| CTA x / relative y | 517.5 / 123 | 597.5 / 123 |
| OFF section height | 0 | 0 |
| Document scrollWidth; horizontal overflow | 1265; none | 1425; none |

Both public Cyber desktop widths showed two 485px-wide cards, reported heights 581.953125/583.484375, and SMS CTAs 186.90625 × 46. Document scrollWidths were 1265/1425 without overflow. The prior 1363px checks remain supporting evidence rather than substitutes for these exact-width results.

## Mobile scope — outstanding public check

Private native mobile Preview passed maximum headline/message/button text of 60/120/24 characters at an actual **320 CSS-pixel layout width** on all seven placements; installed mobile section height is 343px. The **390px desktop iframe attempt retained the desktop minimum-980 branch and is not mobile proof**. Native View Site on Mobile supplied a QR-only route.

Published rendering on a genuine **390 CSS-pixel mobile device/viewing surface remains NOT TESTED**. Record that surface width and the actual document layout width separately; preserve Wix's native mobile configuration. This outstanding device check is the reason the overall status remains PUBLIC QA IN PROGRESS.

## Protected content and evidence limits

Root verified exact public title/canonical matches and proper existing headings on Home, Gift Cards and Facials. Square booking links remain unchanged in preserved source. Visible Black Friday text occurrences were zero on Home and Gift Cards. All six native page-code changes retain every source byte except the exact import and initializer additions; before/after hashes are in the [native preservation manifest](../native-page-code/2026-11-30/PATCH-MANIFEST.json). Full source backups exist for Facials and Gift Cards; guarded recipes and root-verified hashes cover the other four.

The 66 local checks and unchanged [historical private QA receipt](PRIVATE-INSTALL-QA.md) establish additional source and private validation. Public expired-date exclusion was observed by an ordinary date edit; this receipt does not relabel that observation as a separate natural-midnight transition. Invalid-link preservation was proven locally and privately and was not separately repeated on public content.

## Evidence and repository boundary

Canonical project checkpoint: [CURRENT — Live Automatic Promotions — Release 1416](https://docs.google.com/document/d/1vs-FDZH6aLiqIuvitJohONfwFzTqZ7vG7GF3YcVIxNo).

[RELEASE-CHECKPOINT.json](RELEASE-CHECKPOINT.json) contains individual page/width records, measured delays, final statuses and source distinctions. Functional automation is **LIVE VERIFIED**. Overall acceptance remains **PUBLISHED / PUBLIC QA IN PROGRESS** until the genuine 390 mobile-device/surface evidence is recorded.

This evidence-only follow-up uses runtime source commit `ac5d7bb63396bda014d4ad6a2984d9a819192875` as its parent, with base tree `9c2b57cacadbdb02c643718e19cedf35f26640a5`. It records evidence and native source-preservation artifacts; it changes no runtime integration code and performs no Wix deployment. The resulting evidence commit SHA and exact remote readback are recorded in a separate postcommit receipt.
