# Matrix Home interaction runtime

## State

**LOCAL CANDIDATE SAVED / SYNTAX VERIFIED / 13 BEHAVIOR TESTS PASSED.** No live Wix, Git, Google Docs or Sheets change was made by this runtime task. Browser appearance, actual GPU rendering and native Wix integration remain for the parent’s Preview verification.

Runtime: `home-interactions.js`  
SHA-256: `584b8914e71e909b82eff487e1d338525528287f1623b50eb9312003f7bf8fd3`

Test harness: `home-interactions.test.cjs`  
SHA-256: `d41ac3d227bb3e0041d1e2f196114f1deee6e0a6d40da2d51295ed15dd6a49d9`

The syntax check (`node --check`) and final `node --test` execution both exited 0. The saved terminal receipt is `runtime-test-output.txt`: 13 tests, 13 passed, zero failed/skipped/todo.

## Integration contract

Call `initMatrixHome(root)` once after the body exists. It returns `{ setReviews(records), destroy() }`. `records` is an array, not the controller’s `{records, expiresAt}` wrapper. The parent wrapper validates freshness, clears expired results, and calls `destroy()` when the custom element disconnects or replaces its content. The runtime does not fetch or persist reviews and provides no fabricated/static review fallback.

`setReviews` accepts only `{name, stars, excerpt, hasComment, sourceUrl}`. It requires a nonblank string name, integer stars from 1 through 5, boolean `hasComment`, and the exact source URL `https://maps.google.com/maps?cid=13922054554836148682`. Text is created through DOM `textContent`; unrecognized fields are unused. Comments are defensively limited to 25 words and labeled “Google review excerpt.” Rating-only entries show their actual star count, such as “5-star Google rating.” Profile links say “Read reviews on Google.”

The root element’s measured width selects three review cards at 900 px and above, one below. CSS owns service-card dimensions; the runtime does not override their flex basis or choose service layout breakpoints.

## Required selectors and emitted hooks

| Area | Existing selectors | Runtime state/hooks |
| --- | --- | --- |
| Hero | `.hm-hero`, `[data-water-canvas]`, `[data-hero-slide]`, `[data-hero-toggle]` | Photo `.is-active`; inactive photos hidden; hero `data-motion-state`; canvas `data-water-state=loading/ready/fallback` |
| Services | `[data-service-rail]`, `[data-service-card]`, `[data-service-prev]`, `[data-service-next]`, `[data-service-toggle]` | Section `data-motion-state`; ordinary native scroll/snap preserved |
| Reviews | `[data-review-stage]`, `[data-review-prev]`, `[data-review-next]`, `[data-review-toggle]`, `[data-review-status]`, `[data-review-empty]` | Stage `.is-fading`; cards `.hm-review-card`; `.hm-review-stars`, `.hm-review-label`, `.hm-review-quote`, `.hm-review-rating-only`, `.hm-review-author`, `.hm-review-link` |

Motion state values are `paused`, `playing`, and `suspended`. Each toggle has its own visible label and accessible label. Review status is a polite live region only for manual navigation; automatic changes are not announced. Inactive cards are both `hidden` and `display:none`, with `aria-hidden=true`.

## Timing and resource behavior

- Hero photos advance after 9 seconds, using the parent’s 1.8-second opacity transition. A photo that is not loaded never replaces the visible photo with an empty frame. The GPU water texture moves independently.
- Service rail advances every 7 seconds. Native touch scrolling and scroll snap remain available; Previous/Next and rail Arrow/Home/End keyboard controls work.
- Reviews start each automatic fade on a 10-second cadence, with 450 ms fade out and 450 ms fade in. All valid records are reachable, including a partial final group.
- Reduced motion begins paused for all three systems. Focus pauses persist until explicit Play. Rail touch, wheel and manual navigation also pause it. Hover temporarily suspends service/review movement. Hidden documents and offscreen sections suspend automatic work.
- Water uses the approved Wix water asset, anonymous CORS image loading and a WebGL 1 texture-displacement shader. GPU startup is deferred until motion is allowed. Frames are limited to 30 fps, DPR to 1.5, dimensions to 1600 × 1000 and pixel area to 900,000.
- Shader/context/texture failure retains the static water and photo fallback. `destroy()` cancels timers and animation frames, disconnects observers, removes event listeners, clears pending image handlers, deletes GPU objects, and is idempotent.

## Focused verification coverage

The fake DOM/clock/observer/WebGL tests verify: all 43 records and five rating-only entries are reachable; container-width behavior at 899/900 px; inert review text and exact URL validation; empty data; review fade cadence and announcement policy; persistent focus pause and temporary hover suspension; pointer Pause versus focus ordering; service navigation; reduced-motion behavior; document/offscreen suspension; WebGL fallback; frame/resource bounds; and complete cleanup. They exercise behavior through the public runtime API and DOM events.

No blocker was found. These tests do not replace the parent’s visual/mobile/native Preview checks of CSS, real WebGL, images and Wix custom-element lifecycle.
