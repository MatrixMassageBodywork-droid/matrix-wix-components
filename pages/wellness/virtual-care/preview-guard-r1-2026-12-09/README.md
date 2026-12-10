# Virtual Care Preview diagnosis — bounded bridge guard

**Source-only follow-up for page `oxim2` / `/virtual-care`.** The controller basis is the approved Thank-You follow-up, SHA-256 `880ae550e0f115d076336f182dd68b36bc9085b4bf1fab9eedbb959bbaef6640`. The guarded controller is SHA-256 `d236fe5c60fb73e5f1e2ef707ddf47389e1f25d2f20a6ba3ed9d1da595b308cb`.

## What the integration test establishes

The test instantiates the actual pinned `matrix-virtual-care-page` class and joins it to the approved page controller through a controlled `$w` bridge.

| Bridge behavior | Original controller | Guarded controller |
| --- | --- | --- |
| Ordinary custom-element attribute semantics | 2 renders; loaded; 2 identical checkout-state writes | 2 renders; loaded; 1 checkout-state write |
| Synchronous `matrix-ready` echo after each checkout-state bridge write | Exceeded 40 writes; stopped by the test budget | 2 renders; loaded; 1 checkout-state write |

The renderer itself does **not** have the proposed direct ready → attribute → render loop. It saves its render key before emitting ready, ignores unchanged observed values, and handles checkout-state changes through an update-only branch.

The controller does have a non-idempotent boundary: every ready event rewrites the same attribute. If the native bridge echoes ready when handling that write, the two calls can repeat indefinitely. This candidate caches the serialized checkout state **before** crossing the bridge, so a reentrant ready event observes an already-sent value and does not write again. If the bridge call throws, the previous cache value is restored to permit a later retry.

This is a verified source vulnerability and a bounded guard. **It does not establish that Wix actually emits the modeled echo, or that this is the native Preview blank-page root cause.** Native Preview verification is still required.

## Exact scope and verification

`PATCH_MANIFEST.json` contains two exact replacements: add `lastCheckoutState` to local controller state, and replace the setter with its idempotent version. The renderer pin/tag, native element ID, styles, template, six public modules, plan IDs, release gate, selection store, duplicate lock, Thank-You options and other controller behavior are unchanged.

Save only this controller change, read back its hash, retain `matrix-virtual-care-page` and `matrixVirtualCarePage`, then open a fresh Preview once. Expected source behavior is a settled content update with at most one checkout-state write while the state is unchanged. The actual frame must render and remain responsive before calling the issue resolved. If Preview remains blank, preserve the current native evidence; do not change CSS, substitute a renderer, remove checkout gating or claim this hypothesis was confirmed.

`INTEGRATION_QA_RECEIPT.json` contains the ordinary/echo before-and-after measurements. `node integration-qa.mjs` reproduces them beside the existing source packages. No live browser, native app or customer state was accessed by this test.
