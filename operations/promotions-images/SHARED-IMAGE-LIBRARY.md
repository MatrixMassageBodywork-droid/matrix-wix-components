# Same-workbook promotional image controls

## Scope and current state

This continues the live automation published in Wix revision 1416, with repository baseline ab3490ce9d3c9044ea9f3790899731e078c7a960. The same private master spreadsheet now contains the image library and settings for every existing Cyber Monday picture. The seven existing website banners remain text only; their native sections, typography, colors, heights, source, selection rules, and scheduling do not change.

The connected Sheet setup is saved and its preservation readback is verified. All 2,289 existing cell values are identical to the captured baseline. Exactly 51 existing CellData changes were authorized and observed: 50 warning dropdowns in Cyber Photo G5:G54 and one Photo-header note. No operational checkbox, date, offer copy, URL, status, timestamp, or revision was overwritten. The final image Guide text was applied after the published revision 1434 ordinary public-edit proof. All 11 intended text changes and 10 new-cell format changes were verified, with all other inspected values, formatting, validation and notes preserved; see qa/FINAL-SHEET-IMAGE-GUIDE-VERIFIED.json.

The first IMAGE calculation was blocked by Sheets' workbook external-image permission. Root observed the native banner, chose Allow access for these public photo formulas, and visually verified all six correct thumbnails. This did not add an Apps Script OAuth scope or trigger. The later API readback retains the exact formulas and no longer returns the error text. Rendered pixels are established by root's native observation, not by CellData.

## Exact owner-facing schema

| Tab / cells | Purpose | Limits |
|---|---|---|
| Photo Library A1:D101, ID 7302027 | Key, Public HTTPS image URL, Alt text, Preview | 100 entries; unique friendly key up to 60 characters; URL up to 2,048; alternative text up to 160 |
| Photo Library A2:C7 | Massage, Facial, Head Spa, Lashes, Brand water, Matrix logo | Facial uses the approved woman-treatment photograph |
| Photo Library D2:D101 | Automatic IMAGE thumbnails | Formula column; editing the matching B cell changes its preview |
| Image Settings A1:C3, ID 7302028 | Setting, Image reference, Alt override | Two stable setting names only |
| Image Settings row 2 | Cyber Monday hero/background | Starts with Brand water; decorative, no alternative text |
| Image Settings row 3 | Cyber Monday logo | Starts with Matrix logo; optional alternative-text override |
| Cyber Monday Offers G5:G54 | Existing Photo column | Library-key dropdown; public HTTPS URLs allowed with a warning |
| Cyber Monday Offers L4:L54 | New Photo alt text column | Optional override; existing A:K retain their positions and values |

Blank offer alternative text uses the library description, or the offer name for a direct URL. The logo falls back to its library description and then the business name. The hero remains decorative. Referenced images are required; an unfinished, unused library row does not interrupt approved content.

The library includes previews so the owner can choose by image as well as name. It does not provide a local-file upload service. A new source must be a public image URL that opens without signing in. Google IMAGE does not support drive.google.com-hosted links or SVG.

## Runtime contract

Only one banner-owned runtime file changes: the existing container-bound MatrixPromotions.gs. The change adds the shared matrixWebsiteImages_(ss) resolver and routes ordinary Photo Library or Image Settings A:C edits into the already-installed Cyber update queue. Column D previews are display-only and do not trigger publishing. Normal banner A:O routing, the existing shared lock, generation handling, and workbook-only credential/scopes are retained.

The resolver returns resolve(reference, altOverride, required) and a settings getter containing hero and logo objects with src/alt. It resolves only this workbook. It never imports an image, downloads a URL, reads another Drive file, adds a trigger, or changes permissions.

URL validation accepts syntactically public HTTPS hostnames, at most 2,048 characters, without credentials, explicit ports, raw controls, HTML/quotes, backslashes, or encoded controls. This is syntax validation, not a guarantee that a remote server will serve an image. The Cyber renderer owns browser-load fallback and keeps offer text/booking controls available.

Known identifiers and retired repository asset paths for the specifically rejected bearded-man facial photograph are excluded. The block is not a rule against male imagery generally. The three old Home derivatives are blocked across repository refs because the same unwanted bytes remain reachable through main and immutable commits. Approved replacement assets use a different path.

CyberMondayOffers.gs and the Cyber backend/view/renderer implementation are provided by the Cyber agent. They carry the resolved offer images and shared page-image settings through authenticated snapshots, retain legacy readers, and update an already-open page through the existing polling loop.

## Verification and deployment boundaries

The shared image library suite has 20 passing cases. The existing 34 banner/coordinator/auth/polling cases also pass against the actual new Cyber worker; only the fixture's column-count method and saved images field changed.

The source manifest lists the Google source and two test files that change. Copies of unchanged native banner UI/core/HTTP files in the local test directory are execution dependencies only; do not deploy or list them as changed code.

The source rollout was published in Wix revision 1434 from commit 0b75f27400c2149b99c51c2e9a1218ad8b3bfe16. Ordinary native Sheets edits to an offer photo, Photo Library and hero/logo settings were observed on an already-open public page without a macro, reload or further publication. The 11 final Guide text changes were then saved and read back exactly. The canonical checkpoint and control document are verified in qa/FINAL-CANONICAL-DOCS-1434.json. API setup writes do not fire the installed edit trigger; the original SHEET-SETUP-PLAN.json is historical execution guidance, not an instruction to repeat completed work.

Public setup evidence is in qa/SHEET-IMAGE-SETUP-SUMMARY.json and qa/SHEET-IMAGE-PREVIEWS-VERIFIED.json. The compact summary records preservation totals and hashes; complete Sheet snapshots are retained separately for private recovery and are not included in the public source package. The plan records exact requests, preconditions, allowed differences and stop conditions. A timeout requires a readback before any retry.

## Primary API references

- Google IMAGE syntax and limitations: https://support.google.com/docs/answer/3093333
- Google external-image/import consent: https://support.google.com/docs/answer/12188454
- Spreadsheet importFunctionsExternalUrlAccessAllowed property: https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets
- Native Section background API: https://dev.wix.com/docs/velo/velo-only-apis/$w/section/background
- Native Section style API: https://dev.wix.com/docs/velo/velo-only-apis/$w/section/style
- Native image-source limitations: https://dev.wix.com/docs/velo/velo-only-apis/$w/image/src

The native API audit did not establish a documented code-only background clearing and overlay contract that preserved the blank-photo banner appearance. Root therefore kept the already-working text-only banners and scoped this release to every existing Cyber picture.
