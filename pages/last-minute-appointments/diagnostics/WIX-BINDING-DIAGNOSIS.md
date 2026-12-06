# Wix binding diagnosis — not a publication receipt

Observed by root: new `public/custom-elements/matrixLastMinutePage.js` content saved; Velo file selection persists after reload, but native tag resets to `wix-default-custom-element`. Real-keyboard tag entry and blur have not changed the nested custom-element tag. Editor console reports `No getter registered for type customElementsPointer` in document management.

## Finding

This is native source/tag binding failure, or stale native binding, before our component is used. The renderer only registers `matrix-last-minute-page`; it does not register or assign `wix-default-custom-element`. Its connected callback inserts the static body before mounting runtime logic, so a runtime failure alone would not explain a remaining default tag and entirely absent body.

Official Wix docs state that selecting Velo file creates a default sample file, followed by the separate required steps of selecting the intended Velo file and entering the tag exactly as registered. The same docs support externally hosted HTTPS scripts through Server URL. No official repair for the exact internal pointer-getter error was found.

https://dev.wix.com/docs/velo/velo-only-apis/$w/custom-element/add-a-custom-element

## Verified alternative

Use the existing new custom element, not a replacement page or shared default file. Choose Source → Server URL, set the exact verified immutable URL below, and enter `matrix-last-minute-page` as Tag Name. Commit using real keyboard input/blur, save, reopen and read back, then use a fresh Preview.

`https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@0fc14e0dbc29225849596ae5069769187573e99a/pages/last-minute-appointments/review-2/renderer.js`

Direct HTTP verification returned:

- HTTP 200.
- `Content-Type: application/javascript; charset=utf-8`.
- 38,778 bytes.
- SHA-256 `4025f7da632bdb27655b488de5d3af100df8218f67948fcbb1c79d0528190431`.
- Exact byte equality to local review-2 renderer.

Stop this mutation if native tag still resets, another page is affected, or the saved URL/tag cannot be read back. Do not publish to diagnose. Existing separate pending drafts remain outside this release.

## Separate latent UMD compatibility issue

Reproduced locally: if a host wraps the script in a CommonJS module, `module.exports` receives the runtime but `globalThis.MatrixLastMinuteRuntime` stays undefined. The later connected callback looks up `MatrixLastMinuteRuntime`, so that wrapper condition causes a ReferenceError. Plain browser-script execution exposes the runtime correctly. This reproduction does not prove that Wix used such a wrapper in this failed installation; the persistent default tag is independent evidence.

Minimal correction, if the Velo-hosted path is used: remove the `else` before `scope.MatrixLastMinuteRuntime=api`, so both the CommonJS export and browser-global assignment are established when applicable. No rendering, service data, phone target or scheduling behavior changes. See `UMD-COMPATIBILITY.patch`. It has NOT been applied to current runtime or the pinned review-2 renderer. The regression test applies it in memory only and verifies plain-script and CommonJS-wrapper bootstrap.

## Height behavior

The renderer sets its own host to `display:block; height:auto` and emits `matrix-availability-resize` when cards or FAQ state change. It does not modify Wix’s ancestor wrappers or call an unsupported `$w(...).height` setter. The root page code must handle only documented supported integrations; native Preview and mobile dimensions must be measured after the tag actually renders.

Wix says editor/preview custom elements run in iframes and may appear differently than published pages. A known issue article lists Test Site as a workaround, but it is marked resolved (last updated November 30, 2026), and a Test Site is not a remedy for a demonstrably resetting source/tag binding. Do not create a Test Site or publish merely as a debugging ritual.

https://support.wix.com/en/article/wix-editor-adding-a-custom-element-to-your-site

https://support.wix.com/en/article/unable-to-preview-custom-element-components-in-editor-preview
