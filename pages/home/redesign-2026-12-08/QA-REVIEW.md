# Independent Home controller and review-bridge review

**Result: locally verified; native SDK, permissions, cache and browser rendering remain untested by this review. No blocking defect found in the reviewed controller/wrapper.**

Reviewed at 2026-12-08T21:41:35.064881+00:00. Read-only local source review; the only file written by this task is this report. No website, account, package, Google or external-profile change was made.

## Reviewed sources

| File | SHA256 |
| --- | --- |
| `candidate/Home.ghmgt.js` | `5430cf9ac685a765a053f91dd51356819a0fc35a372e8245d9a8ce50bff9da7c` |
| `candidate/build-interactive.py` | `25da86b067cee98ed45d1bf4a9c2d6ee2ca4ed227342b44ebe48e4ce5bffe998` |
| `candidate/body.html` | `76b7a8ccc761b6bb601e59d6db04ab16c09d1edf43d758bfa273855ab7df205d` |

Baseline: `baseline/Home.native-before.js`, captured from the existing native page. The runtime is owned by the separate runtime agent; its final released file is `candidate/home-interactions.js`, SHA256 `584b8914e71e909b82eff487e1d338525528287f1623b50eb9312003f7bf8fd3`, with 13 focused checks reported by that agent. This review covers the controller-to-runtime boundary and builder wrapper. `candidate/renderer.js` was not present when reviewed, so built-artifact parity is not claimed; rebuild after the final runtime source is required.

## Preserved page behavior and content

- After replacing only the embedded `seoMarkup` body with a comparison marker and removing the two newly added imports/bridge, the controller matches the fresh native baseline exactly. Promotion import/initialization, all legacy link rewriting, Text/Button handling and the three section collapses are preserved.
- The candidate controller's embedded body exactly equals `candidate/body.html`.
- All 11 FAQ question/answer blocks match the native baseline after HTML entity decoding/whitespace normalization. No FAQ content change was found.
- Every candidate same-page hash link resolves to a real candidate ID.
- All existing service, booking, gift-card, offer and regional destination URLs remain. Some duplicate links are consolidated. The old direct Google directions button is replaced by the verified `/about-5#ma-visit` contact/directions section; the last-minute-appointments link and verified Google profile links are added. This review compares exact strings against the known baseline/mapping; it did not repeat network destination or Square catalog checks.
- The old static guest quote is absent from the candidate body. The candidate contains no 43-review content snapshot or fixed 5.0/43 metric claim.

## Review projection and expiry checks

A short in-memory execution of the actual controller and the exact wrapper extracted from `build-interactive.py` used the existing sanitized 43-card private research fixture. No names, comments or other Google content were copied into this report or another artifact.

Verified outcomes:

- All 43 cards map through; five remain rating-only.
- Each component record has exactly `name`, `stars`, `excerpt`, `hasComment`, `sourceUrl`. The attribute envelope contains only `records` and `expiresAt`; metrics, review IDs, replies, backend location/account data and raw errors do not cross this bridge.
- The controller validates the known source, schema, timestamp parsing, future-clock tolerance, expiry, maximum age, word limit, author, stars, rating-only flag and exact card source URL.
- The wrapper applies the 43 records, preserves the current review group on a fresh `visibilitychange`, clears records when the envelope is expired, and removes its visibility listener on disconnect.
- Both controller and wrapper schedule expiry clearing. The wrapper's wall-clock check also handles a suspended tab whose timeout did not run. It clears even if the controller retry has not executed yet.
- Runtime review text is assigned through text nodes; the profile destination has an exact-string allowlist. Every written card is labeled as an excerpt, and rating-only cards display the actual star value without a quote.

**Small pre-hash hardening recommendation:** include `expiresAt <= fetchedAt` in the controller's invalid-response condition. Current conditions reject stale or over-24-hour data, but a malformed envelope with `fetchedAt = now + 30 seconds` and `expiresAt = now + 10 seconds` passes. The approved backend always emits a positive exact one-day interval, so this is not a failure with current genuine data or a cache-extension issue. Parent was notified; source was not edited by this reviewer.

## Actual cache clocks and publication limits

The current published baseline is revision 1660 and does not have the new Google feed. The recorded ordinary Home response at `2026-12-08T21:17:56.578675Z` had `cf-cache-status: UPDATING`, `age: 2120`, and `cache-control: public,max-age=0,must-revalidate`. That is evidence of an existing HTML/edge-cache layer, not a measurement of Google review freshness. The historical static quote remains separate from the newly read Google dataset.

The proposed Google cache clock starts at an actual successful backend read and is returned as `fetchedAt`/`expiresAt`; it does not start at the research capture, Git save, editor Save, or site Publish. A cached response may be shared by later visitors within that window. A re-fetch is demand-driven after expiry, not a daily scheduled job. Actual Wix Preview/live cache behavior is not inferred from the mocked local check.

The new controller calls the review method only in `wixWindowFrontend.rendering.env === 'browser'`. Consequently no review response is embedded in the server `seoMarkup`, public source pin or HTML cache. An old HTML/initializer cache may temporarily serve the old component after cutover; it does not reset the expiry on an already fetched review response. The prepared cutover contract must still remove the old startup registrations and use the same final immutable script in the component and two loader/preload embeds. A publish should not be assumed to invalidate the review cache without observing the returned timestamp.

At expiry, the controller clears the component and retries after 1.5 seconds. A temporary upstream/cache-boundary failure leaves the neutral state; it does not reuse expired Google content. Client-clock skew beyond the allowed tolerance can also yield the neutral state. A resumed page's wrapper checks wall time before restoring cards. Native acceptance must read actual timestamps, verify anonymous access, and distinguish a real cache hit from a repeated fetch.

## Remaining required gates

1. Rebuild and hash the final renderer after runtime completion and any approved controller guard change.
2. Verify exact native package inventory/import resolution, elevation and bound Google connection; then anonymous Preview response and safe shape.
3. Verify the intended single-initializer cutover, current selected source, native Home body, live controls, responsive layout and expiry behavior through the parent's defined execution/QA sequence.
4. Do not archive raw Google content. The earlier review-feed manifest's durable allowlist remains in force.

Parent correction: expiresAt <= fetchedAt rejection applied before final build. renderer.js generated with the released runtime; node --check passes for renderer and Home controller. Native verification remains pending.

## Native backend diagnostic follow-up

Parent reports `@wix/gbp` 1.0.44 and `@wix/essentials` 1.0.15 installed/read back, and the prior 4,767-byte backend installed exactly. Wix's Run UI synthesized one undefined argument from the rest-parameter signature; this reached the deliberate argument guard before any Google API call. It therefore proves neither SDK read failure nor SDK read success.

The approved narrow signature refinement changes only `async (...args) =>` to `async function ()` and `args.length` to `arguments.length`. Updated backend: 4,771 bytes, SHA256 `7b0b4100793f8ffbb4287ca60551998238ff5374c069a842c7d75f40fb94f4b1`. All 13 prior offline checks plus explicit undefined/null rejection pass at 2026-12-08T21:55:36.722Z. The public method still accepts no arguments, and its data/permission/cache contract is unchanged. Manifest and verification receipt point to the new candidate; no remote write was performed by this reviewer.

The Home controller now includes the recommended `expiresAt <= fetchedAt` rejection (SHA256 `5430cf9ac685a765a053f91dd51356819a0fc35a372e8245d9a8ce50bff9da7c`). This reviewer did not edit that controller.

### SDK context findings

The exact current List Reviews SDK article and schema confirm `locations.listReviews(locationId, options)` from `@wix/gbp`, the Manage SEO Settings scope and admin-method status. The package source for its installed dependency `@wix/auto_sdk_gbp_locations` 1.0.32 contains the matching listReviews request and SDK method. Its downloaded tarball SHA256 was `4278153957f5775fee0eafd6f59890d9cbed1dab1c09e8d131a67ba0ca84c38e`. These establish package/method availability; they do not establish permission success in native site runtime.

Official GBP **Connection** API documentation explicitly states that the Connection API is not mapped on site/Wix Code hosts. That restriction is important, but the candidate does not call Connection. The current **Locations** introduction and List Reviews method article do not state the same restriction. No authoritative evidence obtained here confirms that Locations.listReviews is unavailable in native backend context. General SDK backend elevation documentation does not override a product-specific host restriction, if one exists. A successful or safely diagnosed actual zero-argument native call remains required. Do not reconnect Google or alter permissions to test this.

Sources: https://dev.wix.com/docs/api-reference/business-management/google-business-profile/connection-v1/introduction ; https://dev.wix.com/docs/api-reference/business-management/google-business-profile/gbplocation-v1/introduction ; https://dev.wix.com/docs/api-reference/business-management/google-business-profile/gbplocation-v1/list-reviews?apiView=SDK ; https://registry.npmjs.org/@wix/auto_sdk_gbp_locations/1.0.32 .

### Blank/unresponsive iframe distinction

Source tracing shows no direct review-attribute/ready-event recursion: `matrix-ready` is emitted only by connectedCallback; `attributeChangedCallback` only applies records through setReviews and does not dispatch the ready event, replace the page body or reconnect the element. The controller deduplicates concurrent reads. A normal asynchronous SDK rejection clears the review attribute to an empty records array and should leave the rest of the Home body in place. An externally caused repeated reconnect could issue another read, but neither reviewed bridge nor wrapper creates that reconnect. The actual blank/unresponsive iframe cause is not verified by this backend review; runtime/observer diagnosis belongs to the runtime agent.
