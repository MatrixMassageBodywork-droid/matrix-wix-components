# Matrix Home Google review feed — prepared native contract

Status: **PREPARED / OFFLINE CONTRACT VERIFIED / NATIVE RUNTIME NOT TESTED / NOT INSTALLED / NOT PUBLISHED**.

This is a continuation of the existing Matrix Wix site, published revision 1660, with current source checkpoint `a90810198a6aa5f6f588015ea1b2e09e724e5a89`. It adds one Home-only read integration. It does not replace the site, reconnect Google, create an account, install a paid widget, change customer data, or modify business reviews.

## Verified source and completeness

The existing Wix Google Business Profile connection returned `VALID`. Its one imported location matches Matrix Massage & Bodywork in Salem, Wisconsin. A documented read-only List Reviews request on December 8, 2026 at 21:19:51.865 UTC returned 43 unique review records, `hasNext:false`, average rating 5, total review count 43. There are 38 written comments and five rating-only entries. Distinct review IDs with the same author name remain distinct.

The exact public profile link is `https://maps.google.com/maps?cid=13922054554836148682`, returned in Google location metadata as `mapsUri`. No individual review permalink was supplied; the implementation must not invent one. Existing Home and Massage page quotes are a separate historical source and must not be presented as this complete Google dataset.

The returned Google comments, names, IDs, and business replies are temporary private research evidence. They must not be committed to public Git, copied to a Sheet, or included in a durable project archive. The durable evidence consists of counts, timestamps, hashes, method/source URLs, and the code contract. The backend retrieves current data rather than embedding this snapshot.

## Exact backend candidate

- Native path: `backend/matrixGoogleReviews.web.js`.
- Local source: `candidate/matrixGoogleReviews.web.js`.
- SHA256: `7b0b4100793f8ffbb4287ca60551998238ff5374c069a842c7d75f40fb94f4b1`.
- Size: 4,771 bytes.
- Export: `getGoogleReviewCards()`; accepts no arguments.
- Required SDK packages: `@wix/gbp`, `@wix/essentials`.
- Native Velo import: `wix-web-module`.
- Runtime call: `auth.elevate(locations.listReviews)` with the fixed Matrix location, `NEWEST` order and page size 50. Internal paging is bounded to 20 pages; callers cannot provide a location, cursor, endpoint, credential, sorting rule, or cache bypass.
- Web method permission: `Permissions.Anyone`, limited to this public projection.
- Cache: tag `matrix-home-google-review-cards-v1`, TTL 86,400 seconds. Only the sanitized return object is cached. Raw responses, private review IDs, replies, or connection data are not returned or logged.

Google's API policy permits only limited temporary storage of content, with a maximum 30-day retention period. This design uses a maximum one-day method cache and no permanent review-content snapshot. This implementation choice does not waive Google's remaining attribution/content-use terms. No Google content is stored in a CMS or scheduled export.

### Returned object

`schemaVersion`, `sourceLabel`, `sourceUrl`, `fetchedAt`, `expiresAt`, Google-provided `averageRating` and `totalReviewCount`, and `reviews[]`.

Each review contains only `author`, `rating`, `excerpt`, `isExcerpt`, `ratingOnly`, `date`, and the fixed `sourceUrl`. Excerpts are faithful prefixes of at most 25 words, preferably ending at a complete sentence within that limit. Spelling and capitalization are retained. Rating-only entries have an empty excerpt. The generic name `Google reviewer` is reserved for a future anonymous/missing-name record. No business reply or private review ID is exposed.

## Home controller and runtime boundary

Import `getGoogleReviewCards` from `backend/matrixGoogleReviews.web` in the native Home controller. Call once asynchronously; review loading must not delay or break the hero, service navigation, booking, or promotions. External renderer JavaScript must not import a backend package directly.

Validate the envelope before mapping: correct schema/source, valid fetch/expiry dates, expiry later than now, cache interval at most 86,400 seconds, safe metrics if displayed, an array of safe records, integer stars 1–5, excerpt at most 25 words, and exact fixed source URL. Reject a malformed or expired envelope. The UI must clear/re-fetch on expiry, including a tab returning from suspension, rather than retaining stale content indefinitely. No localStorage or durable browser cache is required.

The agreed runtime API is `initMatrixHome(root).setReviews(records)`, receiving an array of exactly five fields:

| Backend card field | Runtime field |
| --- | --- |
| `author` | `name` |
| `rating` | `stars` |
| `excerpt` | `excerpt` |
| `!ratingOnly` | `hasComment` |
| `sourceUrl` | `sourceUrl` |

The runtime labels every written card **Google review excerpt**. Rating-only cards identify the actual star value without a quote. Names/excerpts must be assigned as plain text, never inserted as untrusted HTML. The profile CTA says **Read reviews on Google**, not “Read this full review.” With no valid feed, show the neutral profile link/empty state, no invented review, score, or count. No fixed 5.0/43 claim is embedded in the body. No review-schema change is included.

Carousel behavior: three cards on desktop, one on mobile; ten-second fade cycle; previous, next and pause controls; reduced-motion users get manual movement. Runtime owns this behavior. No automated “live sync” claim is made before the actual backend/frontend path passes native verification.

## Deterministic native execution and acceptance

Only the following operations require native Wix editor/runtime access. Parent owns execution and publication authorization.

1. Verify the Matrix site and latest source/checkpoint. In Code/Packages, read the existing installed SDK inventory. Do not assume packages exist from the repository: current main has no site package manifest proving them.
2. Wix's official setup documentation requires installing SDK packages through the site's package manager before import. If absent, install only `@wix/gbp` and `@wix/essentials`, subject to the parent-approved draft scope. Public npm currently reports versions 1.0.44 and 1.0.15 respectively. Read back actual selected/installed versions; do not silently substitute an unavailable package. Preserve all existing dependencies.
3. In Backend, check for `matrixGoogleReviews.web.js`. If a file already exists, stop and capture it for reconciliation. Otherwise add exactly the candidate, save, reopen, and verify the entire source SHA256/byte count. This is the first save checkpoint.
4. Compile and run the native draft method. Verify imports resolve, backend elevation is accepted, and the existing bound Google connection is usable in native site context. A connector/admin read or mocked offline test does not prove this step. If authorization is requested or an elevation/connection error occurs, stop the affected integration and return the exact safe error; do not reconnect Google, add permissions or create credentials.
5. Inspect only the safe response shape. At this baseline expect 43 records, 38 comments, five rating-only entries, metrics 5/43, no private IDs/replies/account information, and a fetch/expiry interval of exactly one day. A legitimate changed Google count may be documented; do not force it back to 43. Capture only counts, field keys, timestamps and hashes in durable receipts.
6. Connect the Home controller's agreed mapping and expiry handling. Save/reopen that source as a separate checkpoint. Verify anonymous native Preview access works; an administrator function-runner result alone does not prove `Anyone` access. Confirm a feed error produces the neutral state and preserves the rest of Home.
7. Two identical anonymous requests within the TTL should return the same payload/fetchedAt while the cache is active. Inspect source for argument rejection before API invocation and for the exact cache tag/TTL. Record actual runtime behavior without claiming an unobserved cache hit.
8. Verify the renderer consumes the five-field array, displays real excerpts/stars/names, preserves rating-only cards, implements controls/reduced motion, and uses the verified profile URL. Do not log or save full review content as durable QA evidence.
9. Do not publish this isolated integration until parent acceptance. After authorized homepage publication, confirm anonymous live execution and the rendered feed/expiry path. If package resolution, elevated reading, anonymous access, or safe output fails, return evidence for a bounded correction instead of publishing a guessed workaround.

## Verification already completed

`BACKEND-OFFLINE-CONTRACT-RECEIPT.json` records 14 passing contract checks at 21:55:36.722 UTC. They cover completeness, rating-only output, distinct same-name reviews, faithful excerpt limits, field preservation, public projection, profile URL, fixed request, cache configuration, argument rejection, paging/deduplication, safe error handling, and repeated-cursor failure. The test mocks Wix SDK/elevation/webMethod behavior; native package resolution, authorization and cache execution remain untested.

## Official sources

- [Wix List Reviews SDK](https://dev.wix.com/docs/api-reference/business-management/google-business-profile/gbplocation-v1/list-reviews?apiView=SDK): `@wix/gbp`, `locations.listReviews(locationId, options)`; permission `gbp:location:v1:gbplocation:list_reviews`, Manage SEO Settings scope; Google page-size cap 50.
- [Install SDK packages](https://dev.wix.com/docs/api-reference/articles/sdk-setup-and-usage/install-sdk-packages): Wix sites use the package manager before importing SDK modules.
- [Elevate API call permissions for Wix websites](https://dev.wix.com/docs/develop-websites-sdk/code-your-site/authorization/elevate-api-call-permissions) and [auth](https://dev.wix.com/docs/sdk/core-modules/essentials/auth): backend-only `auth.elevate` from `@wix/essentials`.
- [Velo web modules](https://dev.wix.com/docs/velo/apis/wix-web-module/introduction): `.web.js` web methods and permissions.
- [Web method caching](https://dev.wix.com/docs/develop-websites/articles/best-practices/caching/implement-web-method-caching): required cache tags and TTL in seconds.
- [Google Business Profile API policies](https://developers.google.com/my-business/content/policies): temporary content-storage restrictions and other use requirements.
- [Wix Google profile review recipe](https://dev.wix.com/docs/api-reference/business-management/google-business-profile/skills/reply-to-google-reviews-and-add-photos-to-a-google-business-profile): existing connection/location and review read flow. Reply/photo mutations from that recipe were not used.


## Native Run signature compatibility refinement

The callback now uses literal `async function ()` with `arguments.length !== 0`. This preserves zero-argument-only behavior while allowing Wix’s native Run UI to recognize the signature without synthesizing an undefined argument for a rest parameter. All 13 prior checks plus an explicit undefined/null rejection check pass. Parent reports both SDK packages installed/read back at the recorded versions; the updated callback still needs its actual zero-argument native run. No account, permission, connection or secret change is included.
