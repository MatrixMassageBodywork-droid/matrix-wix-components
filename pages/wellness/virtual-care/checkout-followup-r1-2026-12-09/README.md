# Virtual Care native confirmation follow-up

**Source only; original frozen package unchanged.** Install the updated page controller on native page `oxim2` (`/virtual-care`, element `matrixVirtualCarePage`). Its basis is public candidate commit `e48deb1ebb6db6b1cb3b09aece7ccc16b9384689`.

The only controller change is the supported `thankYouPage` object passed to the existing `customPurchaseFlow.navigateToCheckout` call. `PATCH_MANIFEST.json` records the exact single replacement. No renderer, public module, plan ID, release gate, session store, duplicate lock, visible design, content refresh or SEO behavior changes.

The confirmation title is **Welcome to Matrix. Step 1 is complete.** The primary CTA is **Go to Step 2: Activate Your Care**, using native navigation `{url:'/my-wellness',type:'url'}`. Annual, Skin and Scalp use the approved enrollment-confirmed body. Metabolic uses the approved local-benefits/optional-Care body. There is no provider identity, coupon, split billing, activation-success claim or unverified promotional fee-waiver line.

The official Wix service types are preserved in `references/checkout_options.source.json`: `CheckoutOptions.thankYouPage.content` accepts `title`, `message`, `cta`; `thankYouPage.navigation` accepts an on-site `url` and type `url`.

Do not install the earlier standalone `frontend/matrixCheckout.js` helper. Its duplicated plan map and `matrix_r4_care_pathway` key are superseded by the existing `matrixVirtualCarePlans` / `matrixVirtualCareSelection` flow. The private controller must use the existing `matrix.virtualCareSelection.v1` JSON preference, with actual native entitlement verified independently.

Save/read back the full controller before continuing. Verify its supported option shape and unchanged release gate. Actual native Thank-You rendering remains a published-flow QA item; because per-plan confirmation links also exist, confirm the final screen presents the requested single prominent Step-2 action. A failed/canceled order must not be treated as confirmed by any custom page logic. This controller supplies native post-checkout copy; it does not render a success screen on click.

`SOURCE_QA_RECEIPT.json` verifies all four family branches, exact plan IDs, the one existing session key, duplicate suppression, and closed Preview/release states. No live checkout or browser was used. Run `node qa.mjs` beside the original sibling candidate to reproduce these source tests.
