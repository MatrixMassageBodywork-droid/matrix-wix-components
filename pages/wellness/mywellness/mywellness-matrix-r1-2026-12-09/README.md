# MyWellness Matrix draft branding revision

This isolated revision changes visible portal copy to **MyWellness Matrix** and keeps `/my-wellness`, technical IDs, native plan mappings, checkout gates and approved CSS unchanged. Previous packages and pins are preserved. See PORTAL_COPY_CHANGES.json and BRANDING_QA_RECEIPT.json. No live Sheet write or publication is part of this source package. The current controller includes the native Thank You option and the guarded checkout-state bridge.

# R4 hub native checkout — separate unreleased source candidate

**SOURCE ONLY. Both release gates remain false. No native page, Sheet, pricing plan, customer, permission or provider setting was changed.** This package follows the separate Explore care navigation revision; it does not replace the previously frozen Virtual Care or hub-navigation packages.

## Existing page and protected design

- Native page: `apwgk`, `/health-wellness`.
- Existing tag / Velo ID: `matrix-mywellness-page` / `matrixMyWellnessPage`.
- Navigation-only renderer basis SHA-256: `22e62f62cfdd5907c1c57411dc2f2c27350c2c88d664f71fd8600e82741631e1`.
- This candidate renderer SHA-256: `45712ab118b3c751d1f71318dcc59ec74352741a92942ddb7f8cb721f0587db7`.
- Candidate native controller SHA-256: `e4092343446aff7c63b63050d1eb86b775a671a5083a5ff083f32a3d88cd615c`.
- The original `PUBLIC_TEMPLATE` and `ORIGINAL_STYLE` constants are byte-identical to the navigation-only basis and approved hub template/style.
- Stylesheet remains 17,733 bytes, SHA-256 `5afec90f0d03c1a8edcfaa48f648330d2eb8148aa658457db9da3e1d46a3a9bf`.

No elements, styles, fonts, colors or layout classes are added. Existing membership controls and the existing closing paragraph/action are bound at mount. The closing paragraph retains its editable copy and shows the currently selected offer/commitment. With no selection it clearly names the Annual Wellness Portal Pass at $99/year.

The template renderer has two narrow binding changes outside the immutable template data: the Annual card uses the existing `copy.annualBadge` value for its total caption; the five enrollment anchors render as keyboard-accessible button actions without an `href`. This keeps both visible and SEO markup accurate. The existing four SMS `memberships.<family>.contactHref` values remain unchanged as support data; they are never used as payment destinations. The ordinary Matrix SMS support link remains available.

The separate Explore care behavior is retained: all service summaries navigate to `/virtual-care`, while membership Get Started buttons initiate their own selected native plan checkout. FAQ, rail, motion, footer and existing first-month calculations remain intact.

## One shared plan map and one session hint

The controller imports the already installed `public/matrixVirtualCarePlans` and `public/matrixVirtualCareSelection` modules. It creates no second native-ID map, checkout service or session-storage key. The shared module has all 13 saved/read-back native plan IDs and validates the exact family/tier combination.

The current explicit commitment select determines each monthly checkout target. Unknown values fail closed instead of defaulting to a longer term. Clicking a membership action also updates the visible closing selection, so a navigation failure does not leave the closing action on an unrelated offer. Enter/Space activation and listener cleanup are covered by source tests.

Two independent conditions are required for purchase initiation:

1. `HUB_CHECKOUT_RELEASE` in this hub controller must be true.
2. The shared `VIRTUAL_CARE_CHECKOUT_RELEASE` must be true with the verified complete mapping.

Both are false in this package, and Preview is closed. Releasing Virtual Care alone cannot silently release hub enrollment. A frontend gate is a page-flow control, not a claim that native private plans are impossible to purchase through another valid native surface.

Only `matrix.virtualCareSelection.v1` is written. It is the existing expiring JSON preference. Native plan/order verification remains authoritative for private access. A session preference never proves purchase or activation.

## Correct native confirmation

The existing native `navigateToCheckout` call receives the same supported `thankYouPage` object as the separate Virtual Care follow-up. It uses the approved Step 1 title, a single primary Step-2 CTA, and `{url:'/my-wellness',type:'url'}`. Annual/Skin/Scalp use the normal confirmed-enrollment body; Metabolic uses the approved local-benefits/optional-Care body. No unverified promo-waiver line, provider identity, private code or Care-already-active claim is added.

The earlier standalone `frontend/matrixCheckout.js` helper is superseded and must not be installed. This package preserves the existing duplicate lock, which is set before awaiting native navigation. Actual native Thank-You layout, including interaction with saved per-plan confirmation links, still requires native QA.

## First-month labels and exact charge expectations

Public headlines remain **$99/mo, $149/mo, $179/mo and $99/year**. Three monthly preview rows are labeled **First month total**. They still calculate the public headline plus selected setup fee. The Annual card is labeled **Annual total**. No separate Care price or billing equation appears in public cards or SEO markup.

The combined first-month total must not be described as the Wix charge. For example, Skin at the six-month commitment displays a $198 first-month total; its native Matrix first charge is $171.42, and its separate Care activation amount is $26.58. The complete internal expectations are recorded in `CHARGE_EXPECTATIONS_INTERNAL.json`, which is an installation/QA artifact and is not imported by any public page module.

| Family | Public monthly headline | Native monthly amount | 12-month first charge | 6-month first charge | 3-month first charge | Month-to-month first charge |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Metabolic | $99 | $99.00 | $99.00 | $148.00 | $173.00 | $198.00 |
| Skin | $149 | $122.42 | $122.42 | $171.42 | $196.42 | $221.42 |
| Scalp | $179 | $152.42 | $152.42 | $201.42 | $226.42 | $251.42 |

Setup fees remain $0 / $49 / $74 / $99. The Annual Pass remains one $99 payment for 12 months with no setup fee. The source does not calculate a Christmas discount or assume a completed $0 order. The native checkout must display the actual Matrix payment and required purchase terms before payment; private onboarding handles the separate activation afterward.

## Proposed copy fields and installation boundaries

`HUB_CHECKOUT_FIELDS_PROPOSED.json` identifies only 19 existing stable fields, their read-only source age, current cells/values and proposed values. It updates the Get Started labels, concise step copy, First month total/Annual total captions, annual benefits and relevant existing descriptions. It does not change headline prices, setup fees, IDs, family mapping, route slugs, contactHref values, source schema or any private value.

`copy.annualBadge` was an existing reserved field. This renderer now uses it as the editable Annual total caption. Update that row's usage note when the copy change is eventually applied; no new column/row/key is needed.

**Do not use the live master Sheet as staging.** The 19 proposed text values must remain unapplied until the matching renderer/controller and coordinated release are ready. In particular, do not publish Get Started labels while an older renderer would still treat them as SMS links. Save and review this candidate in the authorized draft/source environment, keep both flags false, and complete native checkout/private-handoff QA before any coordinated public release. There is no instruction here to publish or enable a gate now.

At a later authorized implementation checkpoint: re-read the current hub/source and R4 receipt; reconcile the exact native page and current source hashes; preserve the existing single custom element; install the matching native controller and public template/fallback modules; use one immutable renderer URL; read back all changes; coordinate the bounded Sheet copy update with the matching public behavior; then verify all 13 native targets and the preserved hub design at 1536/390/320. Do not install two competing renderers for the same tag or overwrite newer unrelated source. A fresh page load is needed when checking a revised custom-element source.

The existing 15-key Explore care destination patch remains a separate required change, after `/virtual-care` is available. This enrollment proposal does not duplicate or reapply those cells.

## QA result and limits

`SOURCE_QA_RECEIPT.json` records six passing test groups:

- Exact style/template parity and preserved prices/setup amounts.
- Three monthly captions plus one Annual caption in visible/SEO output; five actual checkout buttons and retained ordinary SMS support.
- Actual element binding, all selected tiers, keyboard handling, selected closing offer and cleanup.
- All 13 controller targets resolving to the installed shared IDs, one session write, correct native confirmation and duplicate suppression.
- Independent hub/common release gates and Preview remaining closed.
- Every public first-month total reconciling to its native first charge plus any separate Care amount.

The controller also caches checkout-state before writing across the native bridge, so repeated ready events cannot cause identical write/ready-echo recursion. This is the same bounded guard tested in the separate Virtual Care Preview diagnosis.

These are source and controlled-handler tests. No live native checkout, browser, order, access or provider activation was performed. Local screenshots remain unavailable because the source-preparation host has no Chromium binary. The QA-only `qa/basis/renderer.js` is the frozen navigation-only baseline, not an installation asset. Run `node qa/source-qa.mjs`; optional `MATRIX_VIRTUAL_CARE_SOURCE` and `MATRIX_HUB_NAVIGATION_SOURCE` can point to the exact saved package dependencies when reproducing these tests outside this workspace.
