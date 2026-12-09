# MATRIX MyWellness — review 1

Built December 9, 2026, for the existing Matrix Wix site. Public hub: `/mywellness`; private paid-member destination: `/my-wellness`.

## Status

Frontend source and static checks are complete. The master workbook contains 433 staged content records and a separate word-link tab. A new native blank page and custom element have been created; source binding and visual verification are in progress. No page has been published and no native checkout or paid access has been activated by this build.

The current root files are authoritative. Local build snapshots are intermediate records. `preview.html` is a self-contained review document with external approved assets and a selector for the hub plus fourteen service designs. `renderer.js` is the immutable production candidate; its default content is a reviewed snapshot until the saved Sheet pipeline is installed.

## Components

- Two independently sliding service rails, seven reorderable sections, fourteen service records, four R4 membership offers and five FAQs.
- `integration/`: content compiler, 433-row import, field map and owner editing guide.
- `integration-pipeline/`: constrained patches to the existing authenticated Sheet-to-Wix pipeline, inactive source candidate, native page adapters, baseline hashes and deterministic installation instructions.
- `navigation-candidate/`: captured shared-menu baseline and constrained public-MATRIX destination patch, not installed.
- `evidence/`: verified CDN receipt and subsequent native QA receipts.

No customer data, clinical intake destinations or credentials are part of the public page. Billing and paid page access remain native Wix responsibilities; Sheet content does not grant access or modify a charge.

## Immutable frontend source

Commit: 824b19247732ceeb5a3c817510d67398b1a4ced2

Renderer URL: https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@824b19247732ceeb5a3c817510d67398b1a4ced2/pages/wellness/mywellness/review-1/renderer.js

Renderer SHA-256: c4573b87efef53df997c1a787f584e2083ca683a503c1e3444be842e852eb267 — 77,000 bytes; HTTP 200 and exact byte equality verified.
