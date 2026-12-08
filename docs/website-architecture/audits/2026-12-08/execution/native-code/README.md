# Native code candidates for the first URL migration batch

Status at preparation: **PREPARED / VERIFIED LOCALLY / NOT INSTALLED / NOT PUBLISHED**. Native installation, browser QA, redirects and publication are recorded separately.

The package contains eleven exact URL-only candidate files. Thirteen current sources were reviewed: the Facials page rrxx1 and dynamic pathway controller cib8y need no code change. All twelve page/controller/helper captures match published revision1568 original sources byte-for-byte. The additionally captured pathway custom-element source matches its approved November25 hash exactly.

## Approved literal mappings

| Existing exact absolute URL | Final URL |
|---|---|
| https://www.matrixmassage.net/spa-and-beauty-services-salem-wi/facials-salem-wi | https://www.matrixmassage.net/custom-facials-salem-wi |
| https://www.matrixmassage.net/spa-and-beauty-services-salem-wi/eyelash-extensions-salem-wi | https://www.matrixmassage.net/eyelash-extensions-salem-wi |

There are 24 literal substitutions: 18 Facials and 6 Lashes. Every other source byte is preserved, including regex input patterns, the Home bare `/facials-salem-wi` output, unrelated Waxing links, promotion wiring, schemas, images, typography, controller behavior, and indexing gates. The completed Waxing migration is preserved.

## Source authority and installation

The candidate manifest is at `pages/navigation/service-url-cleanup-2026-12-08/native-code/MANIFEST.json`. It records exact before/after hashes, sizes, UTF16 lengths, replacement counts, source IDs and required actions. The audit evidence here contains before-source hashes and public source-map provenance without raw HTML, cookies, headers, private analytics, unpublished copy or operational workbook payloads.

Before installation, match the native source to its recorded before hash. Install only a changed candidate; save and read the entire file back against its exact after hash. Stop on mismatch. Do not reinstall rrxx1 or cib8y. Browser behavior and publication require their own verification.

The pathway renderer is native Velo file `public/custom-elements/matrix-pathway-page.js`, selected on template cib8y by component comp-muptaijc / #matrixPathwayPage / tag matrix-pathway-page. Its single embedded Facials constant requires the supplied candidate. This does not require a CDN source repoint.

This archive is based on canonical source commit 2b1e0b179ad9e897c0171a1916d3848c86b91f85. The eight external renderer candidates remain on immutable delivery commit ae3dfc29a31c2b23518994d3559810b0038cae14. The delivery branch is unchanged and must not be merged into main.

The 12 source comparisons do not by themselves certify every unpublished layout, SEO, settings or CMS change in the Wix site. This repository save does not publish or install anything.
