# Completed Waxing pilot — reference and lessons

This is a historical verified checkpoint, not a standing instruction or fresh authorization to migrate or republish anything. Consult the current consolidated checkpoint before relying on these values.

## Authoritative evidence

- [Current consolidated checkpoint](https://docs.google.com/document/d/1nGRF6PxQ-otAccE9-y9h_dgGopD2qWyXt5m0AywRVpQ/edit)
- [Final release receipt](https://docs.google.com/document/d/1bKnqD8FDrIALEYHYF1QRg4t7v9cvhuG2/edit)
- [Private evidence archive](https://drive.google.com/file/d/1MNe7q7N9WmFf_kesGxvgHtqdA8DYqEV5/view)
- [Published renderer source commit](https://github.com/MatrixMassageBodywork-droid/matrix-wix-components/commit/1e2402295c71f6fe63f02bf343ad1f7aa93a677c)

The pilot was published and live-verified December 7, 2026, 10:24 p.m. America/Chicago; final Wix site revision **1568**. The full-site footer release **1554** preceded it and remained preserved. The pilot does not supersede unrelated open follow-ups.

## Route and identity

Existing Wix page `ganam` now serves `https://www.matrixmassage.net/waxing-salem-wi`. Its page identity, design, service copy, booking destinations and genuine reviews were preserved. Menu placement remained under Spa & Beauty while the final URL was at the site root.

| Previous or historical path | Verified destination |
| --- | --- |
| /spa-and-beauty-services-salem-wi/hair-removal-waxing-salem-wi | /waxing-salem-wi |
| /facials-salem-wi/hair-removal-waxing-salem-wi | /waxing-salem-wi |
| /copy-of-head-spa | /waxing-salem-wi |

All three returned immediate 301 redirects to a final HTTP 200. Shared group redirect rules and unrelated routes were preserved.

## Independently controlled dependencies

- Shared footer rich text `comp-mxbblmjt` / Velo `text140`.
- All Pages `o4xqo`, rich text `comp-mxcnfths` / `text142`.
- Paddock Lake `i4qul`, rich text `comp-mvu2x0co`; EXPLORE WAXING is an anchor inside rich text, not a standalone button.
- Home `ghmgt`, custom element `comp-mw5v2dtc`, `matrixHomePage`, tag `matrix-home-page`: page Velo, immutable renderer and Home early Custom Embed part 1.
- Spa & Beauty `ualp6`, custom element `comp-mw4g7nbh`, `matrixSpaMain`, tag `matrix-spa-main`: page Velo and renderer. Fresh live source included newer regional content absent from an older archived candidate.
- Native header page-reference navigation followed the retained page identity automatically.

Home and Spa renderer URLs use commit `1e2402295c71f6fe63f02bf343ad1f7aa93a677c` at:
- `pages/navigation/waxing-url-pilot-2026-12-07/home-renderer.js`
- `pages/navigation/waxing-url-pilot-2026-12-07/spa-renderer.js`

These are observed historical pins. Never repoint a component to them without checking the current deployment and approved task.

## Lessons captured in the function

The first renderer edit filled the editor source URL but did not commit it. A current SEO mirror and Home startup snippet masked stale runtime code. The targeted correction used the native Update action and verified both actual loaded pins and rendered anchors.

Wix rewrote anchor/span nesting during a native footer edit. The strict difference was retained; link attributes and computed appearance established the preserved result. The team did not rewrite working markup just to satisfy byte equality.

Redirect replacement responses produced new IDs despite supplied previous IDs. Actual persisted identities were recorded. A shared group rule was retained; only relevant exact aliases were flattened.

Final targeted HTTP/source regression: **60 passed, 0 failed**, limited to its declared checks. Earlier broad verification covered 37 other baseline routes and preserved native Home sections. Desktop FAQ interactions were checked. Production mobile/device behavior was **not tested in this pilot**; do not infer it from desktop or the HTTP report.

Baseline Search Console reported “Discovered — currently not indexed” and no matching 90-day performance row. This does not establish zero historical traffic. The optional Wix page-indexing request returned `HOME_PAGE_ONLY`; none was accepted. Google indexing and ranking retention were not established by release QA.

The initial registry is seeded from these records with explicit scope and dates; it is not a complete site inventory or an automatic runtime URL service.
