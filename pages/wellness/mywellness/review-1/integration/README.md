# MyWellness Sheet content integration

**Prepared and locally tested. No remote Sheet, writer, page, payment or permission changes are performed by these files.**

Use the existing [Matrix Website Promotions Manager](https://docs.google.com/spreadsheets/d/1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg/edit). The proposed inputs are two new tabs in that workbook: **MyWellness Content** and **MyWellness Links**. Do not copy these rows into the currently live holiday/seasonal tabs.

## Files

- `spreadsheet-import.json`: complete tab headers and 433 prepared input rows; no remote write request is executed.
- `field-manifest.json`: each field, expected cell type, semantic kind, limits and image-alt mapping.
- `row-compiler.cjs`: CommonJS compiler for local build and tests.
- `row-compiler.mjs`: equivalent ES module for the integration adapter. It performs no network calls.
- `row-compiler.test.cjs` and `compiler-qa.json`: 20 meaningful local checks, including all thirteen first-payment amounts.

The import is generated from the current `../content.json`: seven configurable sections, fourteen service records, four membership families, four commitment choices, five FAQs, public copy and approved assets. The same service record supplies the hub and its individual detail view: fifteen views total including the hub.

## Owner editing guide

**MyWellness Content** uses headers in row 4; editable data starts in row 5:

| Column | Meaning |
| --- | --- |
| A — Page | `mywellness`; keep this stable |
| B — Version | `mywellness-r1`; keep this stable |
| C — Field | Stable content key; keep it unchanged |
| D — Type | `TEXT`, `URL`, `PHOTO` or `BOOLEAN`; keep the expected type |
| E — Value | The words, link, price display, order or visibility to edit |
| F — Photo alt | Describe a service image; it maps to the service's `imageAlt` |
| G — Notes | Private editor instructions; never part of the public content feed |

Filter by Page or Field to find content. Never sort one column on its own.

| Field family | Controls |
| --- | --- |
| `copy.*` | Hero, process, membership introductions, button labels, contact, closing text and hub SEO |
| `assets.*` | Approved logo, water artwork and font URL |
| `sections.<id>.*` | Section title, introduction, order and visible/hidden state |
| `services.<id>.*` | Card title, summary, full detail, local tie-in, photo, button, slug and service SEO |
| `memberships.<id>.*` | Membership name, public price display, included benefits and CTA wording |
| `commitments.<id>.*` | Commitment label, first-year fee and early-exit fee-recapture display |
| `faqs.<id>.*` | FAQ question, answer, order and visible/hidden state |

The fourteen service IDs are `primary-care`, `urgent-care`, `dermatology`, `mental-health`, `counseling`, `mens-hormones`, `womens-hormones`, `weight-loss`, `wellness-peptides`, `hair-loss`, `mens-health`, `womens-health`, `dna-testing` and `veterinary-care`.

**Reserved R1 fields:** For How It Works, Memberships, All Options, FAQs and the closing section, edit the corresponding `copy.*` fields for visible words. Their fifteen blank `sections.ID.eyebrow/title/intro` records are reserved; only the two rails currently use those section text fields. `copy.annualBadge`, `copy.detailCtaLabel` and `copy.detailCtaHref` are also unused in R1; service CTA fields control each detail page. The companion `field-usage-notes.json` identifies the exact eighteen saved rows for Notes-column clarification without changing the 433-record schema.

Use plain text. Separate long paragraphs with blank lines. Enter one membership benefit per line. The compiler does not accept HTML, scripts or unknown fields. `TEXT` rows used for order/price/fees are parsed as finite numbers and validated; `BOOLEAN` rows use actual checkbox values or TRUE/FALSE.

Service photos may remain blank to use the designed icon card. When adding a service photo, provide its alt text. Asset URLs use approved Wix media or immutable MATRIX repository assets. Button destinations stay on MATRIX, use a valid in-page anchor, or use the exact MATRIX text number. Provider intake URLs and wholesale-provider names are rejected in public fields.

The stable slug and native page identity are not automatically migrated by editing text. New pages still need their native page and route adapter. A complete new service can pass the compiler's known schema, but an installed field/route registry must explicitly support it before it becomes a new live page.

## Linking selected words

**MyWellness Links** uses the existing eight-column model:

`Enabled | Page | Version | Field | Offer ID | Exact words | Destination | Notes`

Start each draft row disabled. Set Page to `mywellness`, Version to `mywellness-r1`, and Field to the complete text key, such as `services.primary-care.detailBody`. Leave Offer ID empty. Enter a phrase occurring exactly once in that field, plus an absolute MATRIX HTTPS destination. The compiler returns safe link instructions; the renderer escapes text and constructs the anchor. Missing, ambiguous, duplicate or non-MATRIX destinations are rejected. Notes stay private.

## Membership displays and checkout

The approved R4 monthly dues remain $99 Metabolic, $149 Skin and $179 Scalp. The Annual Pass is $99 upfront. Commitment fees for 12/6/3/month-to-month are $0/$49/$74/$99.

| Family | 12 months | 6 months | 3 months | Month-to-month |
| --- | ---: | ---: | ---: | ---: |
| Metabolic first payment | $99 | $148 | $173 | $198 |
| Skin first payment | $149 | $198 | $223 | $248 |
| Scalp first payment | $179 | $228 | $253 | $278 |

The annual first payment is $99. The compiler rejects a price/fee change that diverges from this approved R4 contract. A future approved pricing revision requires updating the explicit contract as well as the real plans; this avoids publishing a different price from the approved one.

**Sheet edits never change Wix plan charges, subscriptions, customers, medical data or page permissions.** `checkoutEnabled` is not an accepted Sheet field. It remains false unless the trusted adapter supplies `verifiedNativeEnrollment: true` and all thirteen verified native plan bindings. Proposed checkout cells cannot activate it. In an unbound draft, compiled checkout URLs are empty.

No backend provider URLs, patient records, credentials or customer records belong in these tabs or the public payload. Private paid access remains the native Wix permission system; the renderer's visibility and CTA controls do not provide authorization.

## Integration API

```js
const rows = flattenContent(content);
const config = compileRows(rows, { defaults: content });
const linkInstructions = compileLinks(linkRows, config);
const liveConfig = compilePublicView(publicView, {
  defaults: content,
  pageKey: 'hub', // or a known service ID
  verifiedNativeEnrollment: false
});
```

`compilePublicView` accepts the existing page selector's primitive `fields` dictionary and `PHOTO` keys ending in `.alt`. It requires `page: "mywellness"` and `version: "mywellness-r1"`; rejects commercial offer data; ignores changing `serverNow` when computing its stable content revision; and returns optional `inlineLinks` for the renderer. Preview-only `copy.preview*` strings are excluded from the public feed. For a local proof only, `includePreviewDefaults: true` restores those labels from the original defaults.

All property assignment is constrained to explicit schema fields. Prototype paths and arbitrary keys are rejected. Services may have generic stable IDs, but incomplete records are rejected. No raw spreadsheet dump is exposed.

## Verification and limits

Run `node integration/row-compiler.test.cjs` from the review folder. The receipt distinguishes compiler tests from native checkout or live page tests. The synthetic checkout URLs used in the test are fixtures; they establish no real checkout target.

The current archived installed Apps Script dispatch reads named tabs, so these new names are outside its known handlers. A fresh installed-source readback remains necessary before wiring a new handler. Adding draft rows is distinct from installing the writer, accepting a private snapshot, serving public content, updating native SEO, publishing a page and verifying paid access.

Keep all original 24 tabs, existing promotion gates, schedules, Square synchronization and reference tabs unchanged. Do not use the existing landing-page `PAUSED` setting as an unpublished gate: it serves the evergreen fallback.
