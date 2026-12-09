# MyWellness — master Sheet integration for the published release

**Current public page:** /health-wellness, native page apwgk, published revision 1688. **The 542 Sheet rows are SAVED and VERIFIED. The new automatic feed is NOT INSTALLED or CONNECTED.** This package continues the current black/turquoise/gold release; it does not recreate the page, reinstall an older appearance or authorize another publication.

## Owner controls

Use the existing Matrix Website Promotions Manager, spreadsheet 1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg. The existing MyWellness Content tab is sheet 731260609 and MyWellness Links is 731260610. Headers stay in row 4. Content now occupies rows 5–546: 542 records.

| Column | Owner action |
| --- | --- |
| A Page / B Version | Keep mywellness / mywellness-r1 unchanged. |
| C Field / D Type | Stable mapping keys and data types; do not rename or change. |
| E Value | Edit public text, a permitted URL, a number, TRUE/FALSE, or a supported color. |
| F Photo alt | Describe a displayed card image. Decorative backgrounds may be blank. |
| G Notes | Private editing guidance; excluded from the public feed. |

Use whole-row sorting or filters; never sort a single column. The generated field-usage-guide.csv is a reference, not another editable content source. It identifies 361 active controls and 181 retained legacy/reserved records. A reserved field is preserved for history or future work and does not currently change the published hub.

Active fields cover hero words and buttons; the three-part trust strip; two care rails and thirteen actual program cards; four ecosystem cards; membership display copy and SMS contact actions; commitment labels; enrollment steps; five FAQs; images/alt text; nine palette tokens; SEO; section/card visibility and ordering; and fifteen existing Health & Wellness dropdown child labels/order/visibility. Native menu IDs and destinations are fixed. All dropdown destinations remain on the current MATRIX public hub or its anchors.

The exact actual service IDs are primary-care, urgent-care, dermatology, mental-health, counseling, family-care, veterinary-care; then mens-hormones, womens-health, weight-loss, wellness-peptides, hair-loss and dna-testing. Existing mens-health and womens-hormones records are retained aliases, not additional rendered cards. Native navigation aliases remain separate and keep their established labels.

Service and ecosystem image cells may be blank to retain the approved line illustration or text layout. When adding a card image, use an approved Wix media HTTPS URL and fill Photo alt. The gold logo and room background have narrow exceptions for their exact approved immutable assets. Keep the approved font URL unless its replacement is reviewed. Images, raw SVG, HTML, scripts and CSS are not accepted as text values.

Theme values are six-digit #RRGGBB colors for black, darkCard, deepTeal, heroTeal, heroTealDark, turquoise, gold, ivory and charcoal. These change supported palette tokens; the page's structure and responsive layout remain in the renderer.

Benefits use one line per benefit. Plain text can contain paragraph breaks. A BOOLEAN control accepts TRUE/FALSE or its existing checkbox. Order values are finite nonnegative integers.

## What is already complete

Root saved 109 additional records after the existing 433 and reconciled 31 existing Value cells that still exactly matched the initial seed. All 147 concurrently edited Values, the current Photo alt value and all Notes were preserved. Every one of the 542 rows and seven columns was read back exactly. The local saved-readback audit matches the complete candidate and reports zero remaining content writes.

Do not append these rows or repeat the 31 updates in Work. sheet-import-delta.json is a completed receipt and conditional recovery reference, not a pending assignment. check-import-preconditions.cjs verifies current identities and skips operations that are already persisted; it performs no remote writes.

One already edited FAQ text retains a space before its final period. It is recorded in source-conflicts.json and is not silently overwritten to match the source punctuation.

## Links and the inactive connection

MyWellness Links has an existing disabled row 5 for the phrase “Studio details and directions” within faqs.faq-5.answer, pointing to the existing MATRIX visit section. Preserve A5 FALSE now. Do not append a duplicate logical link.

The static candidate explicitly retains that approved source link. The live compiler honors actual view.links and creates no hidden fallback when a link is disabled. The later connection package must re-read the complete row 5 identity/phrase/destination, verify the native and pipeline dependencies, and conditionally enable only A5 if the connection scope calls for preserving that link. That step is not part of the completed Content update.

Once the adapter is installed and connected, edits flow through the existing authenticated snapshot pipeline. Only whitelisted marketing fields and safe exact-word link instructions reach the public selector. The page and navigation consume validated values, and native SEO derives from the same accepted content. Failed validation must retain the last accepted snapshot and leave other pages unchanged. That end-to-end behavior remains to be verified in the native installation.

## Prices, inquiries and paid access

The current page is a membership preview. Its plan buttons contact MATRIX by SMS; they do not initiate a payment. The compiler always returns checkoutEnabled:false, ignores activation options and clears retained historical checkout URL cells from the public config. No Sheet field can turn on enrollment.

R4 display prices remain Metabolic 99/month, Skin 149/month, Scalp 179/month and Annual 99 upfront. The12/6/3/month-to-month first-year fees remain 0/49/74/99. All thirteen first payments are checked explicitly. Price or fee edits that contradict R4 are rejected.

Changing a display field never changes Wix plan charges, subscriptions, invoices, customer records or permissions. Native paid enrollment, agreement, payment and private /my-wellness access are separate unfinished dependencies. No patient, clinical, customer or payment data belongs in this public marketing feed.

## Compiler contract

row-compiler.cjs and row-compiler.mjs implement the same pure API:

```js
const config = compileRows(contentRows, { linkRows });
const config = compilePublicView(publicView, { pageKey: 'hub' });
```

The result is `{schemaVersion:2, revision, fields, inlineLinks, checkoutEnabled:false}`. fields is a flat object keyed by exact approved Sheet keys. TEXT used for numbers becomes a validated number; BOOLEAN becomes a Boolean; membership benefits stay newline strings. PHOTO emits its URL plus field+'.alt'. revision is stable for the same content and does not change with the server clock. Notes never enter the result.

compilePublicView requires page=mywellness and version=mywellness-r1, rejects fallback pages and nonempty offers, and reads `{fields,links}` from the existing public selector. Only the current hub is bound by this package; it creates no native detail pages or redirects.

The field manifest supplies type, semantic kind, allowed values, numeric bounds, required/active status and preservation status. Unknown/prototype paths, duplicate rows, missing active controls, unsafe URLs, HTML, prohibited provider names, arbitrary CSS and unregistered SVG icons are rejected. Existing optional/reserved records remain accepted and preserved. The native navigation adapter has fifteen fixed IDs and fixed destinations; only their labels, relative order and visibility are editable.

## Files and verification

- field-manifest.json / field-coverage.json / field-usage-guide.csv: exact542-field contract and active/reserved mapping.
- compiled-content.json: tested static default; its FAQ link is explicitly a source-parity fixture while the Sheet row remains disabled.
- candidate-content-rows.json / baseline-current-433-rows.json: candidate and read-only prior-state references. They are not instructions to overwrite a workbook.
- sheet-import-delta.json: completed109-row/31-cell guarded update receipt, including the separate future link-enable condition.
- row-compiler.test.cjs / compiler-qa.json:23 meaningful local compiler and precondition tests, PASS.
- SAVED-SHEET-READBACK-AUDIT.json: independent local audit of root's saved 542-row readback, PASS and zero remaining content writes.
- source-conflicts.json: one preserved concurrent punctuation-spacing difference.

Run `node integration/row-compiler.test.cjs` from the build folder only when changing this contract. No native/browser, billing, payment or live connection test is claimed by these local tests. The separate frontend and integration-pipeline receipts cover their own scopes.

The current live renderer is pinned to 338325d5497821203e93beb319b51d73081c4e09 with SHA-256 10a266de6fd87a6dd781db53413390f576cdda175fe3d3071c5ece92d088908c. Its final scoped min-height correction must be preserved. Consult the current published receipt and the pipeline's exact remaining instructions before any native change. Do not install old review-1/review-2 candidates, recreate apwgk, repeat saved content work, change operating gates or publish as a side effect of connecting this feed.
