# Homepage dependency inventory — verified revision1660

Status: **READ ONLY / VERIFIED BASELINE / NOT IMPLEMENTED**. No Git, Wix, embed, CMS or review changes were made.

## Current authority

Fresh main is `a90810198a6aa5f6f588015ea1b2e09e724e5a89`. The current source guide and consolidated checkpoint both identify revision1660 as the accepted release. The public Home bootstrap, feature data, Velo bundles and observed source maps were fetched anew. Actual Home code matches its canonical main file; actual masterPage matches the protected1660 `ad54d06f…` source.

The old scratch workspace was absent after reconnect, so this directory contains a rebuilt current baseline rather than reconstructed old installation artifacts. Historical Home manifests are explicitly references; current public bindings control this audit.

## Smallest safe replacement boundary

Keep page `ghmgt`, URL `/`, component `comp-mw5v2dtc`, selector `#matrixHomePage`, tag `matrix-home-page`, and parent section `comp-mw5v1iyj`.

Change the Home renderer and its exact visible-body SEO mirror. Add only the separately approved review bridge/backend. Preserve the existing promotion initialization, legacy link rewrites and three native-section collapse calls. Keep the entire1660 masterPage/header/footer, all URLs and all booking destinations intact.

**The three Home startup embeds are also part of the boundary.** Both current instant-content scripts can define the custom element before its selected CDN file. Their combined body equals the renderer body and SEO mirror exactly, but their class has no interactive behavior. Updating only the CDN source would therefore be nondeterministic.

The approved direction is one interactive renderer: first startup embed becomes a preload of the final immutable URL; second becomes a deferred script loader for that identical URL; native component selects the same URL. Both startup registrations/body copies disappear. The renderer guards registration and owns all interaction. Its own CSS must be complete so native Preview does not need Dashboard snippets.

## Exact runtime sources

| Surface | Current source/evidence |
|---|---|
| Home selected renderer | `ae3dfc29a31c2b23518994d3559810b0038cae14/pages/navigation/service-url-cleanup-2026-12-08/home-renderer.js` |
| Renderer SHA256 | `6f9813dded6dd2e9a40546e55255ecc480214bbeae86d1a5a5b80da673a08fb4` |
| Actual Home controller SHA256 | `baf33d423a2f49fdf191b97adae80682938f3b4e34be2fb26e9b2368c21710ba` |
| Body/SEO/startup body SHA256 | `2d337026bf722c0d457b6c4ce0138f6bb4e82235247316ff8b7c922b4af8513f` |
| Protected masterPage SHA256 | `ad54d06f8272c1949c2191c4563ef350401ed4cef61b5a5292fcb510fd7532c8` |

The renderer is a self-contained light-DOM custom element. Initial attributes are empty. It sets its own display:block and height:auto and emits matrix-ready. Neither current Home controller nor masterPage listens for that event. No custom resize handler is present.

## Embed guards and exact CSS boundary

All three Home embeds are enabled, ESSENTIAL, HEAD, loadOnce:false, pageFilter `[ghmgt]`. Their API HTML bytes exactly match the fresh public configuration.

| ID | Exact current name | Revision | Characters |
|---|---|---:|---:|
| 34f066d2-340b-4755-b4b3-3b537b1db21c | Matrix HOME — faster images and accessible footer | 8 | 14599 |
| efc38ff7-bf28-4170-8685-b2bff22bbe79 | Matrix HOME — instant content 1 of 2 | 4 | 12064 |
| f222d34c-8cac-4b08-af23-5b47c7451c20 | Matrix HOME — instant content 2 of 2 | 3 | 12656 |

Only the interior of `<style id="matrix-home-critical-styles">…</style>` may change in the first embed. Current zero-based character interior is `[1014,14591)`. All preceding/following bytes remain exact, including the established water preload and footer rules. The footer style block is `[550,973)`, SHA256 `56a3caa019589b312f836d3e9b813e15eefe250b484483b1257832fdfdc60ff0`. With the existing1022-character outer content, the absolute CSS ceiling is13978characters to fit Wix's15000-character HTML limit. The final full candidate CSS exceeds that ceiling: put only the essential hero/first-fold scoped subset (target at most10000characters) in this embed; keep the complete stylesheet in the renderer. Recalculate by unique markers, not hard-coded offsets, and assert protected prefix/suffix hashes.

The three independent global footer embeds are protected without changes: `237ff6f1…` rev1, `899e4006…` rev3, and `83b50ac0…` rev2. Their exact baseline HTML is saved too. Do not disable these layers.

## API and release semantics

Official [Update Custom Embed](https://dev.wix.com/docs/api-reference/business-management/custom-embeds/update-custom-embed) is PATCH to `https://www.wixapis.com/embeds/v1/custom-embeds/{id}`. It requires the current revision and category. HTML maxLength is15000, name maxLength100. pageFilter is read-only: preserve the existing entity and omit that field from the update; assert unchanged afterward. Complete schema and fresh API objects are in this directory.

**These are live operations.** Wix's [sample flow](https://dev.wix.com/docs/api-reference/business-management/custom-embeds/sample-flows) says changes take effect on the next site render. They are not held for the next native Publish. Do not patch them during design or draft review.

[Dashboard custom code](https://dev.wix.com/docs/overview/site-features-tools/about-custom-code) only runs on the published site. The [Classic custom-element guide](https://support.wix.com/en/article/wix-editor-adding-a-custom-element-to-your-site) says Editor/Preview renders the custom element in an iframe. A candidate native pin/controller can therefore be previewed while all live embeds stay unchanged. Production light-DOM geometry and initializer ownership need a separate release check.

## Native sections and height

The promo section `comp-mx2swwgp` is collapseOnLoad:true. Its headline/message/button are `comp-mx2szavr`, `comp-mx2t6gp5`, `comp-mx2t7ypo`. `initMatrixPromotion($w,'home')` uses `public/matrixPromoUi` with QA_MODE:false, a30-second refresh and2.5-second request timeout. Keep the current native banner, backend, data and writers unchanged. The source map includes only the backend proxy, so it does not prove the full current backend implementation.

Three legacy sections `comp-m1i3n6nu`, `comp-mbjelxvd`, `comp-mvmxr18u` are collapsed in actual published SSR state, matching the controller. They remain preserved and collapsed. An extractor showing their text does not prove it is visible.

Native published CSS includes a6600px authored height/custom-element-height, while later rules and renderer set auto height. The parent section grid is height:auto/min-height:auto. **Effective hydrated height is not measured by this read-only source audit.** Native preflight must capture the actual authored box/section geometry, and Preview/live QA must ensure the shorter body does not leave a6600px gap or overlap the footer.

## Current content and SEO

The custom body currently has nine sections, six service cards,37anchors, nine images, no video and one static guest quote. There is no native Home TPA review widget. The retained anchor inventory includes six service booking links, the general booking menu, gift-card purchase, offer terms, regional links, directions and text inquiries; exact href/target values are saved for preservation checks.

Native title is “Japanese Head Spa, Facials & Massage in Salem, WI | Matrix”, H1 “Japanese Head Spa, Facials & Massage in Salem, WI”, canonical `/`. Fresh head contains FAQPage, LocalBusiness and WebSite JSON-LD; eight FAQ schema entries and11visible body FAQ entries. Keep all existing native metadata and JSON-LD exactly; the approved design retains the existing8 FAQ schema entries and11 visible FAQ entries. No native SEO metadata mutation is needed.

## Approved media located

All nine currently selected image URLs returned200 with an image MIME type. Exact bytes and hashes are in `current-media-availability.json` and `media/`.

Existing real-photo candidates for a fade sequence are the Matrix treatment room, massage, approved woman facial, Japanese Head Spa waterfall and lash portfolio. Wax preparation and red-light images are explicitly illustrative and should not be presented as real footage of the studio. The water artwork and complete c35a32… logo are owner-approved assets to preserve.

The Nov30 source preference explicitly rejects the bearded-man facial photo and all known derivatives/aliases. The approved facial is Wix `e4cc43_f112c91dabaf413ea182eda711c97cb8~mv2.jpg`, original SHA256 `f9f6ee5e313b3483071b352fdbe536329f94b71057f8afaf7e144fd18f5afde6`. Historical facial-480/720/960.webp files are rejected and must not be revived. Current main contains no video blobs; Wix Media Manager video availability is unverified.

## Remaining narrow evidence

Before installation: fresh native ghmgt buffer/pin/tag/height readback, latest draft history, and actual native package support for the review backend. Repo package manifests are promotions test packages only; they do not establish native installed npm packages. The review-source agent owns the verified GBP/feed contract.

The final preview must test desktop/mobile source/version, carousel keyboard/touch/pause behavior, motion-off behavior, review loading/failure/attribution, correct retained anchors, and footer adjacency. Final release must additionally prove the same immutable renderer actually owns the element, the three embed scopes are unchanged, and master/footer/promo/legacy source bounds remain exact.

Machine-readable details: `DEPENDENCY-INVENTORY.json`, `SAFE-UPDATE-CONTRACT.json`, `custom-embed-checksums.json`, `current-home-seo.json`, `current-home-content-inventory.json`, and `SOURCE-CHECKSUMS.json`.
