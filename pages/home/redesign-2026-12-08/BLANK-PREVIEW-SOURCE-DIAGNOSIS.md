# Blank Preview: bounded source diagnosis

## Scope and conclusion

Read-only review of `home-interactions.js`, the custom-element wrapper in `build-interactive.py`, generated `renderer.js`, and the Home review bridge in `Home.ghmgt.js`. No browser interaction or remote mutation. The runtime under review is SHA-256 `584b8914e71e909b82eff487e1d338525528287f1623b50eb9312003f7bf8fd3`.

**No intrinsic review/readiness/remount loop is present in these sources.** The code review does not establish the cause of the reported blank/unresponsive iframe.

## Actual lifecycle

1. `connectedCallback` exits if the runtime already exists. It inserts body/CSS only if `data-matrix-mounted` is not already true, creates the runtime, applies any review payload, and emits `matrix-ready` once for that connection.
2. The Home listener sends the current review payload and starts a backend fetch only when no payload is available. The in-flight promise deduplicates concurrent requests.
3. `reviews-data` is the only observed attribute. Identical old/new values are ignored. A changed value calls `applyReviewAttribute`; this does not dispatch `matrix-ready`, remount, call `connectedCallback`, or rewrite the complete body.
4. A valid unchanged raw payload does not call `setReviews` again. A changed valid payload rebuilds only the review stage. An invalid/failed/expired response empties only that stage.
5. Disconnection destroys the runtime and removes expiry/visibility listeners. A genuine subsequent reconnection can emit a new readiness event, but the reviewed code does not itself disconnect or replace the custom element.

The only runtime `while` loop removes the current review stage's first child until none remain. DOM `removeChild` makes forward progress. Animation loops each retain one requestAnimationFrame and one timer per system; cleanup and suspension are already covered by the 13 passing local behavior tests.

## Concrete hardening opportunity, not a proven root cause

Every motion `sync()` call assigns toggle text, disabled state, accessible label and region state even when values are unchanged. `resize()` also reassigns the service-button disabled states. Native ResizeObserver alone should settle because these no-op assignments need not change size. They do produce avoidable DOM mutations that a surrounding host observer could react to.

The minimal hardening would compare each current text/property/attribute value before assignment. A focused regression should trigger repeated same-size ResizeObserver and visibility callbacks, verify zero additional DOM mutations, then verify a real pause/state transition still updates the controls. **No patch has been applied pending the parent's decision, since no Wix host feedback has been observed directly.**

## Narrow remaining runtime isolation

The water shader processes up to 900,000 pixels at up to 30 fps. The unit tests verify scheduling/resource bounds but cannot measure actual GPU/software-renderer cost. A driver/GPU problem or host-runtime problem remains unproven. In native Preview, starting with reduced motion or pausing hero animation immediately is a bounded way to distinguish active water/photo work from the review bridge. Do not rewrite the backend or review mapping merely because the iframe became blank: neither has a code path that blanks the complete component.

No source was changed during this diagnosis.
