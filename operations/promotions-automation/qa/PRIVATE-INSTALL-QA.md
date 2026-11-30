# MATRIX-PROMO-04 — Private installation and automation QA

**Status: source readbacks verified; six native placements installed; private ordinary-edit tests passed. NOT PUBLISHED.**

November 30, 2026 · FACIAL WEB SEO PW · Source commit `ac5d7bb63396bda014d4ad6a2984d9a819192875`

This receipt records the root agent’s observed Wix/Google Sheets UI evidence. The six source hashes and local source-preservation artifacts were prepared separately. No public release or public automatic-update success is claimed. The final Wix saved revision was not supplied in this evidence handoff.

## Six application source readbacks

All six installed sources matched exact expected text. The banner UI deliberately uses its private preview variant.

| Source | Installed SHA-256 |
|---|---|
| MatrixPromotions.gs | `4217b4b761e59f553cb44af2a8426f41a6deb052c7f464e2e81e98253d4484e4` |
| CyberMondayOffers.gs | `58f1689bf66034c5643627f44958bae0e27ecea0b6e04543d2f13407ddc811d5` |
| matrixPromoUi.js (`QA_MODE=true`) | `b2494553b66c26f5d2f7a3c00b051365e928c76108ffaa36a4d6b2ac75ac0143` |
| matrixPromoHttp.js | `f33c6bf37059139c505e013315520811b6591e08368118461f9aa3a1b2473d62` |
| cyberOffers.js | `773c857e434f8020a42a24f724115269e74ae9d56d003faf7772b6dcd096ae2c` |
| Cyber Monday Spa Deals — ktmcr | `695e60b771507964581f22a1aaf861eaf44835b9764079e83772c312fc6b24e0` |

The release banner UI remains `QA_MODE=false`, SHA-256 `e27fa908ebc14f27459ffa67239ed1e433607028aa006bddef596a0a5919c073`; restore and read back that variant before publication. **66 local source checks passed**: 34 banner/coordinator/UI/backend, 19 Cyber worker, eight Cyber backend and five Cyber polling checks.

## Six new native placements

Massage, Spa & Beauty, Facials, Gift Cards, Head Spa and Lashes each had all four mapped native IDs read back. Every new section was at desktop Y=134, Collapsed on load=true and Hidden=false. Home’s existing section was retained. Each native page’s source contains only the exact import and first-onReady initialization additions. All six updated source hashes were confirmed in CUA.

| Page | Page ID | Native ID prefix | Updated page-code SHA-256 |
|---|---|---|---|
| Massage | `anvbe` | `mpMassage` | `f0c3aa6feb7e9b2a0fd3185a9689b0c58fd93c4bd69ddea3472b85ac810708b7` |
| Spa & Beauty | `ualp6` | `mpBeauty` | `a4e05a4e63875bf65a0e4f4b2bf9d1f00e5654468359c184475c8f96832b16db` |
| Facials | `rrxx1` | `mpFacials` | `46916e8745bc5a69cdf711c551c45a9d799dc74ca66770df37328d173532de18` |
| Gift Cards | `t538a` | `mpGiftCards` | `acc6960d0b556328e5a56211ac40ae3dd5c6c33a90e04a2a3e317e537ab636c0` |
| Head Spa | `l21lg` | `mpHeadSpa` | `8b0a1fbd188f1ddee74d598e36b45ddbb1af0a07459afb43aae260c405fd895b` |
| Lashes | `xkw6l` | `mpLashes` | `2bed867f2b0f61e6c976998e05b20d73be608766df284003bc75a418c35223c0` |

For each prefix the verified IDs end in `Section`, `Headline`, `Message` and `Button`. Exact IDs, original hashes and inverse-patch guards are in `operations/promotions-automation/native-page-code/2026-11-30/PATCH-MANIFEST.json`. Full before/after source is archived for Facials and Gift Cards; the other four have root-verified hashes and exact guarded recipes.

## Mobile maximum-text fit — all seven pages

At an actual 320 CSS-pixel viewport, maximum headline/message/button text of 60/120/24 characters fitted on Home and all six new placements.

| Element | Verified geometry |
|---|---|
| Section | Height 343px |
| Headline | 22px font; width 288px; height 92.39px; Y=14px |
| Message | 16px font; width 288px; height 89.625px; Y=173px |
| Button | 230 × 48px; Y=273px |

## Ordinary spreadsheet edits — private end-to-end results

| Test | Observed result |
|---|---|
| Cyber Include A5, then A6 | One card, then two cards appeared in private Preview; prices $175/$135 and SMS destination `sms:+12629399325` verified. |
| Control B3 ON | Test banner appeared on all seven pages. |
| Invalid Promotions H3 destination | Update rejected; prior valid destination remained. |
| Restore Promotions H3 | Valid destination restored and synchronization verified. |
| Control B3 OFF with Facials already open | Banner disappeared after approximately 34 seconds, without a page reload; section height became 0 with no empty space. |

These were actual Google Sheets UI edits. They did not require a manual macro or another Wix publish. The 34-second observation is one measured private update, not a guaranteed future delivery time.

## Current boundary

The last reported private state has banner master OFF, an open Facials preview with zero banner height, and two Cyber preview cards. Banner `QA_MODE=true` remains a private-test setting. Publication, the final release-state readback and ordinary-edit proof on the actual public website remain pending. This receipt certifies the listed private checks only; remaining release acceptance evidence belongs in the final QA receipt.
