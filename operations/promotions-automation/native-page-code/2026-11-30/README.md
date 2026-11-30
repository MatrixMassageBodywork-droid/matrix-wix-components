# Native banner page-code preservation

Prepared November 30, 2026 for the six newly placed native promotional sections. Home already had its own installed section and initialization and is outside this patch.

`PATCH-MANIFEST.json` records the exact root-observed native baseline SHA-256 and character count for all six pages, the native element IDs, and the two permitted additions. The root execution reports exact editor readback for the six installed changes. This artifact does not establish publication or completed visual/live automation QA.

Only two full native baselines were available from durable sources and independently matched the root's CUA hashes:

- `rrxx1/` — Facials, from the approved native source inside the verified facial release1358 archive.
- `t538a/` — Gift Cards, from the verified Black Friday removal patch archive.

Each contains `WIX_PAGE_CODE.before.js` and the exact two-addition result `WIX_PAGE_CODE.updated.js`. The four other pages have guarded recipes and exact baseline hashes, not invented full-source backups. Do not substitute the older repository page-code files for those native baselines.

## Permitted source change

Prepend this exact first line followed by a line feed:

```js
import { initMatrixPromotion } from 'public/matrixPromoUi';
```

Immediately after the manifest's page-specific first and only onReady opening brace, insert a line feed, two spaces, and:

```js
void initMatrixPromotion($w, 'PAGE_KEY');
```

Use the exact page key in the manifest. Do not add another onReady callback, await initialization, reformat the surrounding code, change SEO/renderer data, or modify any other byte. Massage keeps its named `matrixMassagePreserveExistingSeo` callback.

## Guarded offline utility

`guarded-page-code.py` performs no network operation. It can prepare a new output file only from an exact hash-matched native baseline, and refuses to overwrite an existing output or apply the additions twice. Its verify mode removes only the exact first-line import and exact initialization line, then requires that every remaining byte hashes to the recorded baseline.

```sh
python guarded-page-code.py verify --page facials --input rrxx1/WIX_PAGE_CODE.updated.js
python guarded-page-code.py verify --page giftcards --input t538a/WIX_PAGE_CODE.updated.js
```

For any of the other four pages, supply the root-captured full native source to this utility when available. Verification must match the manifest's baseline hash; a matching approximate length or similar old repository file is insufficient.

Current root execution already installed the additions. Use verify mode for readback evidence; do not repeat the live edit. Any new commit should include the final root QA receipt alongside this source record.
