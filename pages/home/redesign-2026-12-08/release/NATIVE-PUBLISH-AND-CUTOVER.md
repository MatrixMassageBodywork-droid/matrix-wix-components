# Completed release — current live revision1672

**PUBLISHED / LIVE DESKTOP VERIFIED / MOBILE PREVIEW VERIFIED.** The owner approved the exact displayed design and requested publication. One native Publish and all three prepared embed updates completed. See `RELEASE-CURRENT-STATUS.json`, `../published-qa/PUBLIC-BROWSER-QA-RECEIPT.json` and `../published-qa/POSTPUBLISH-AGGREGATE-RECEIPT.json` for current evidence and limits. Do not repeat the steps below; they are the historical execution specification. The runtime remains pinned to2c0a0e740677d3e3ce5edefb19e0ecb4a63669c3.

---

# Homepage release execution — prepared, not executed

## Current authority and boundary

The accepted live baseline remains Wix revision **1660**. The new homepage source is saved on the draft branch at **2c0a0e740677d3e3ce5edefb19e0ecb4a63669c3**. Main was not changed. The final CDN receipt confirms HTTP200, JavaScript MIME and exact renderer SHA256 **b0601a93624ef722b86783cd4e02b2af726e049a8209654b7a2c71516d742efc** (71,610bytes).

This package prepares three Home-only Custom Embed HTML replacements; the embed cutover and native publication remain unexecuted. Native desktop and phone functional QA is complete within Wix Preview limits, and the final source and pin readbacks passed. Owner visual review and acceptance remain pending. Actual published component/footer height and anonymous public review delivery remain release checks. The two Sheet reference tabs have already received the verified Preview status update described below. Existing authorization is carried forward; the release-state guard records the required release facts without adding a new permission request.

## Exact source identities

- Site: `cdec8df6-d518-4859-9f1e-f06bf5346d41`; existing Wix Classic document `a276c9bf-bc17-4680-959b-a24ebe7370f6`.
- Page `ghmgt` / HOME; section `comp-mw5v1iyj`; custom element `comp-mw5v2dtc`, selector `#matrixHomePage`, tag `matrix-home-page`.
- Home controller expected SHA256: `7dfd2cadf7aefbde1c3cbefa1a8fa228522f801536d471138c5318623bb5159b`.
- Backend expected source: `backend/matrixGoogleReviews.web.js`, SHA256 `7b0b4100793f8ffbb4287ca60551998238ff5374c069a842c7d75f40fb94f4b1`.
- Native selected URL, preload href and deferred script src must all be the exact immutable URL in `CUSTOM-EMBED-RELEASE-MANIFEST.json`.
- Protected masterPage SHA256: `ad54d06f8272c1949c2191c4563ef350401ed4cef61b5a5292fcb510fd7532c8`.

## Before the one native Publish

1. In the existing Wix editor, stay on HOME. Use saved source readbacks from this installation; do not reinstall or copy an older buffer. Verify Home controller, backend and custom-element selected URL against the exact identities above. Source settings must retain the current tag and component.
2. Require the final combined desktop and mobile Preview receipt. Desktop: one H1, fading Matrix imagery/water motion or its controlled fallback, compact horizontal service rail, three reviews per set, and all controls responsive. Mobile: no horizontal page overflow, one review per set, readable hero, usable rail and FAQ expansion. Pause, keyboard focus, reduced motion, offscreen/hidden states and navigation must behave as specified. Keep review content out of durable evidence; record counts/state only.
3. Verify the current native draft scope before site-wide Publish: only the authorized Home source/pin, review backend/packages and any explicitly approved Home layout setting. Preserve header, menu, masterPage, footer, all other page source pins, URLs, SEO settings, schema, campaign flags and customer data. If an unrelated pending draft change is found, stop before publishing and report its exact identity.
4. Verify that the immutable CDN receipt remains bound to the installed bytes. Read the current embed baseline through the connector immediately before cutover; the execution function does this itself. No Custom Embed change occurs during Preview.

## Publish and immediate embed cutover

Custom Embed updates affect the next public site render. They do **not** wait for editor Publish. The following steps are coordinated but are not atomic.

1. Click the existing editor **Publish** once. Capture native success and Site History revision/time. If it times out, inspect Site History/public revision before any retry. Do not treat Save or Preview as publication.
2. After the native Publish is confirmed, fill `RELEASE-EXECUTION-CONTEXT.json` with its actual revision and receipt plus the accepted final Preview receipt. Set its phase to `PUBLISH_CONFIRMED_READY_FOR_EMBED_CUTOVER`. Do not invent a revision.
   The prepared tool-arguments file embeds the original blocked context. Construct its `files` argument from the current manifest and newly completed context when executing; do not execute the stale bundled context or rerun `prepare_release_package.py`, which intentionally creates an unexecuted package.
3. Use the connected Wix API to execute the prepared function once with the manifest/context files. The function re-reads all six existing embeds and checks exact baseline HTML, revisions and settings before any write. A completely applied package returns read-only success; prior partial state or unknown drift returns a stop result.
4. Apply the three small saves in this exact order, reading each back before proceeding:

| Order | Existing embed | Before revision | Exact replacement |
|---|---|---:|---|
| 1 | `f222d34c-8cac-4b08-af23-5b47c7451c20` — instant content2 | 3 | Deferred external script loading the final immutable renderer |
| 2 | `34f066d2-340b-4755-b4b3-3b537b1db21c` — faster images/footer | 8 | Exact7,553-character candidate HTML; only Home critical CSS interior changes |
| 3 | `efc38ff7-bf28-4170-8685-b2bff22bbe79` — instant content1 | 4 | Script preload for the same immutable renderer |

The old startup snippets require both stored body halves to define the static custom element. Replacing startup2 first removes that old registration path; the new renderer brings its own complete CSS. Critical CSS follows, then startup1 becomes a preload. Neither new startup snippet defines a class, duplicates the body or adds a handler. The renderer itself guards its one custom-element definition.

All three embed names, enabled state, `HEAD`, `loadOnce=false`, `ESSENTIAL` and Home-only page filter remain unchanged. `pageFilter` is read-only and is omitted from PATCH bodies, then checked in readback. The exact before HTML remains in this package. The three shared footer embeds are read-only guards and must remain byte-exact.

5. Save the compact API receipt. A transport error is followed by a persistence read, never a blind repeat. Stop on unknown state, changed scope, revision mismatch, missing entity or partial failure; provide the completed IDs and observed revisions for a bounded correction. Do not restore the whole site or remove footer layers. Do not repeat Publish to address an embed API problem.

## Public acceptance after cutover

Use ordinary Home and a fresh query URL. The connector/public-read agent can verify source and metadata; browser access is reserved for actual rendered behavior.

- The new published page selects the exact final renderer; bytes match the CDN receipt. Neither startup embed contains the old static class/body registration. Head preload and deferred script use the same final URL.
- The actual published Home controller and backend correspond to the saved sources. MasterPage and other protected pins remain unchanged. The shared footer embeds and the protected footer CSS block are exact.
- One H1; canonical, title, description and existing schema remain the captured Home values. Eleven visible FAQ blocks and their copy remain preserved. Retained booking/service URLs match the candidate inventory.
- Anonymous public review delivery succeeds without exposing private IDs/replies. Record only count, written/rating-only counts, TTL, card count and safe state. Current native test returned43/38/5 with24-hour TTL; do not require future totals to remain43 forever. Desktop uses3cards and mobile1; sets fade on10-second cadence. Pause/manual navigation work. Feed failure shows the Google profile link without invented reviews.
- Water/photos and service rail move as designed, then pause for controls, keyboard focus, reduced motion, hidden/offscreen states. A WebGL fallback is valid if the controlled water effect works; do not label real GPU rendering verified without observed evidence.
- Measure actual light-DOM host, native wrapper, section bottom and footer top after reviews load. The host minimum must be0 and grow with content. Check narrow phone width and an expanded FAQ. There must be no large6600px blank tail and no clipping. Preview iframe height alone is not public-height evidence. No unverified writable Wix height API or cross-frame workaround is permitted.
- Navigate Home → a retained service → Home. Confirm a single mounted runtime, working controls and fresh review state without duplicate timers/listeners. Header, logo and Contact & Visit footer continue to work.

Stop release acceptance on missing content, failed review access, broken links, clipping, an old startup renderer winning, or a protected-state difference. Capture exact evidence and prepare a targeted source correction; do not broaden into unrelated redesign.

## Reference tabs

**SAVED AND VERIFIED — do not rerun the prepared payload.** One 16-request batch updated 163 status and source-reference cells in the two existing tabs after final native desktop/phone functional QA. Both tabs now say `SAVED / VERIFIED / TESTED IN WIX PREVIEW / OWNER VISUAL REVIEW PENDING / NOT PUBLISHED`; the live homepage remains revision1660.

The authoritative current pointer is `HOME-REFERENCE-TABS-CURRENT-STATUS.json`. It references `final-preview-execution/HOME-REFERENCE-TABS-PREVIEW-STATUS-RECEIPT.json`, SHA256 `d09e702e62654cf71d8c95811de3a454bc96bc51487c570fa3294109dcb6ff4b`. Fresh readback verified every intended value, all 24 tab properties/order, pending edits, visual formatting, notes and validation. B2/B3 remain OFF; all 100 campaign enable cells remain false; the Home index remains `NOT CONNECTED`. Google added matching hyperlink metadata to the three updated source URL cells. No operational writer was invoked, and no Google review text, reviewer names or review IDs were stored.

The `HOME-REFERENCE-TABS.final-preview.pending-*` files and their `expected-values.json` are superseded preparation history. The actual executed payload is also evidence, not a task to repeat. Any later status update must start from the current receipt and fresh cells, preserving all non-target values. Publication must be recorded only after an actual accepted release.

## Primary API references

- Get: https://dev.wix.com/docs/api-reference/business-management/custom-embeds/get-custom-embed
- Update: https://dev.wix.com/docs/api-reference/business-management/custom-embeds/update-custom-embed
- Immediate live effect: https://dev.wix.com/docs/api-reference/business-management/custom-embeds/sample-flows
- Published-site custom code: https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
- Classic Preview iframe limitation: https://support.wix.com/en/article/wix-editor-adding-a-custom-element-to-your-site
