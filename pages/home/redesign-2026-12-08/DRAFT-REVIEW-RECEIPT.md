> Historical draft review: the owner subsequently approved this design and publication completed as Wix revision1672. Current status and limits are in `release/RELEASE-CURRENT-STATUS.json` and the `published-qa/` receipts. The original review state below is preserved as history; do not repeat completed installation or publication.

# Current homepage draft review receipt — December 8, 2026

**SAVED / VERIFIED / TESTED IN WIX PREVIEW / OWNER VISUAL REVIEW PENDING / NOT PUBLISHED**

The implementation remains pinned to immutable commit `2c0a0e740677d3e3ce5edefb19e0ecb4a63669c3`. A later evidence-only commit does not change the renderer selected in Wix. Current live baseline is revision1660; main remains `a90810198a6aa5f6f588015ea1b2e09e724e5a89`.

The current design, desktop/phone images, QA, limitations and coordinated release instructions are recorded in the [canonical review document](https://docs.google.com/document/d/1e_VVVqv6EXf8ywfjn6ta6gXPqwtZ0REgheG_RzZLdkU/edit).

## Verified draft

- Native controller, backend and immutable renderer URL were saved and read back exactly.
- Desktop and320px phone controls, FAQ expansion, review fade/advance and navigation passed without horizontal page overflow.
- Connected Google feed returned all43 reviews:38written and5rating-only; three desktop / one phone.
- Moving water fallback and photo changes passed. WebGL was unavailable in the native Preview environment.
- Both existing master Sheet reference tabs were updated and read back. Their pending update payload is superseded; do not rerun it.
- Current checkpoint and source guide point to the final review document; historic live records remain preserved.

## Final release checks

Owner visual acceptance is pending. Native Publish and the three prepared Home embed replacements have not been executed. Actual public host/section/footer adjacency, anonymous review access, physical swipe and OS reduced-motion checks remain release QA. Use `release/NATIVE-PUBLISH-AND-CUTOVER.md` and the guarded PREPARED context; do not publish or change live embeds independently.

No raw Google review content, reviewer names, private IDs or full workbook data are included in this receipt set.
