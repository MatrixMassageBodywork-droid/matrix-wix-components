# Website Architecture & SEO Migration

## Contents
- Scope and decisions
- Baseline and dependencies
- Implementation sequence
- Acceptance gates
- Search outcomes and monitoring

## Scope and decisions

Use this function for organization, a crowded menu, URL hierarchy, redirects, migration verification, or recovery. Start from current project sources and the latest verified checkpoint. Preserve the existing site, working integrations and approved design. Treat a completed migration as history; do not repeat it because a bundled example or old execution package still says pending.

Resolve four independent decisions: **menu grouping**, **visible labels/order**, **SEO parent**, and **URL path**. Record the desired visitor journey and the concrete page/menu changes. Choose:
- **Navigation only:** group, relabel or reorder links within authorization; retain routes, canonicals and page identities. Audit mobile menus, keyboard access and crawlable internal links. Hidden-from-menu is not the same as noindex.
- **URL migration:** explain the benefit, retain the same page identity and search intent, map each old/alias URL to the corresponding final page, and use the complete procedure below.
- **Monitoring:** read current route, redirect, runtime and search evidence; do not reinstall or republish.
- **Recovery:** diagnose evidence in Chat and apply the smallest scoped correction. Use the recovery contract in `migration-records.md`.

For a one-page pilot, choose a stable page from available evidence, balancing traffic, backlinks, conversions, descendants and shared dependencies. Low/no reported traffic does not prove no value. Keep the pilot small; it does not automatically authorize all remaining pages.

Record the user's authorized changes, publication scope and design boundaries. Reuse authorization already given for the same work and necessary corrections; do not ask again. Plugin installation alone is not authority for a later website change, communication, permission change, or automation.

## Baseline and dependencies

Read current supported connected sources before Work. Capture site/page IDs, host, old path, desired path, menu parent and SEO parent separately, child pages and language variants. Check the new path against existing pages, redirects and known aliases before editing.

Capture:
- Current public status and immediate redirect headers; canonical, title, description, robots meta/headers, relevant robots.txt access, og:url, schema entries/IDs/options, breadcrumb/hreflang URLs where applicable, sitemap membership, H1/body and review identities.
- Exact page code, renderer source/pin/hash, custom-element identity/tag/section, native rich-text markup, startup snippets and their revision/settings. Record where each value was read and when.
- A dated Search Console baseline when accessible: property, date range, filters, old URL queries/clicks/impressions/CTR/position and indexing inspection; analytics/conversion and known backlink evidence where available. Preserve unavailable/filtered/no-row distinctions. Never turn a missing row into zero.
- Authorized boundaries and before-state snapshots for every proposed write, including unrelated pending site drafts and publication effects.

Build a dependency table. Each row needs: source page/component ID, surface, current destination, proposed destination, live source provenance/revision/hash, occurrence count, exact patch, write/publication boundary, verification method, and status. Inspect encoded/escaped/absolute/relative forms and anchors or query parameters that must be retained.

| Surface | Required check |
| --- | --- |
| Native page-reference menus | Verify whether Wix follows the same page ID; read back desktop/mobile navigation and actual href. |
| Native hard-coded links | Header/footer, buttons, rich text, directory pages, regional pages, related service cards and breadcrumbs. |
| Custom renderers | Fetch the exact currently selected immutable source; inspect rendered anchors and any fallback/navigation code. |
| Page Velo / SEO mirrors | Merge into fresh full code; preserve imports, promotions, events, current content and SEO behavior. |
| Early/custom startup snippets | Capture each independent part, page scope, enabled state, revision, location, load policy and category. |
| Native SEO and structured data | Patch only URL-dependent approved fields; preserve business identities, other schema, metadata and disabled flags. |
| Discovery/indexing | Canonical, sitemap, robots, hreflang, links and relevant asset URLs; record not-applicable items with reasons. |
| External references | Known backlinks, owned profiles, ads, campaign destinations, QR codes and documents; record ownership/access limits. |

Search current source and published HTML, then inspect actual rendering when necessary. Neither a repository text search nor crawlable SEO HTML proves all runtime copies were found. Distinguish complete observed scope from a partial inventory. Record unknown external references; do not claim a complete internet-wide backlink inventory. Do not contact third parties without authorization.

## Implementation sequence

1. **Design:** freeze the exact mapping, menu/order decisions and preserved appearance/content. List descendants and language impacts. Do not substitute page duplication or a new CMS for a route change.
2. **Dependency audit:** enumerate all affected surfaces and current source. Reconcile newer live code before patching; older saved candidates must not overwrite it.
3. **Technical specification:** write deterministic values and constrained diffs, redirect strategy, rollout order, exact QA and recovery plan. Save immutable source snapshots and the approved target revision.
4. **Offline checks:** prepare the redirect-plan input in `migration-records.md`; run `scripts/check_redirect_map.py`. Resolve blockers and explicitly review warnings. The checker does not fetch Wix, prove dependency completeness, simulate all group/language rules, or certify publication.
5. **Safety/readiness:** confirm destination identity/collision checks, preservation diffs, retained source, shared publication scope and authorization. Recheck the latest checkpoint before execution. If an unexpected concurrent change appears, stop only the affected write and return evidence for a precise correction.
6. **Execution:** use supported APIs for supported work. Prepare Work instructions only for remaining native UI operations, using the contract in `migration-records.md` and `wix-url-migration.md`. Complete all design, code and diagnostics outside Work.
7. **Save and publication:** make small saves and reopen/read back. A save, repo commit or API success is not publication. Wix explicit redirects and custom-code changes may be immediately live; make the final destination available before activating them. Audit unrelated drafts before a site-wide Publish.
8. **Verification:** check HTTP, native SEO, saved source and actual runtime separately. Compare against the approved diff and baseline, including preserved layout/content/booking behavior. Return evidence, not a bare “complete.”
9. **Closeout:** update the registry and migration history from observed facts; save canonical receipts and reference them from the current checkpoint. Record outstanding monitoring separately. Do not republish for receipt-only changes.

After a timeout or partial bulk result, inspect persisted state and per-item outcomes before retrying. Reconcile only missing or failed work. Never silently overwrite concurrent changes or force a branch update.

## Acceptance gates

Predetermine exact assertions and evidence locations:
- Final URL returns HTTP 200 and the correct existing page; each old/alias path returns an immediate permanent redirect to the expected final destination. Check slash/host variants relevant to actual links, query behavior and fragment targets. Detect loops/chains, soft 404s and redirect precedence over pages.
- Final canonical, og:url and approved URL-dependent schema/breadcrumb/hreflang fields agree. Preserve title/description, indexability, schema identities and all other approved baseline values. Avoid adding overrides when correct Wix defaults already follow the route.
- Final sitemap advertises the new canonical; old migrated entries are removed from the active canonical sitemap. Unrelated URLs remain intact. Use Wix's current sitemap behavior; do not manually rewrite its generated sitemap without a verified need.
- All inventoried internal links use the intended final destination or observed page-ID reference. Preserve label, anchor/query semantics, target/rel and visual treatment. Track external reference updates and limitations separately.
- Saved Velo, selected renderer source, **actual loaded script/source pin**, early snippets and **actual rendered anchor** match the approved source. A correct SEO mirror or filled editor field cannot replace runtime evidence.
- Verify desktop and native/production mobile scope as specified, navigation opening/closing, keyboard focus, relevant FAQ expansion, reviews/footer adjacency and no horizontal overflow. Inspect complete visible content and images affected by the change.
- Follow representative internal/booking destinations without making a transaction or changing customer data. Preserve analytics/promotions/forms and check relevant runtime errors when accessible.
- Run a scope-based regression on related pages/shared components and a sample of untouched routes. Broaden only when a concrete risk or gate requires it.

Keep strict diffs. If Wix changes serialization, compare semantic content/link attributes and computed appearance before deciding whether it is a defect. Record a proven equivalent result and the initial difference. A known runtime or route failure blocks technical acceptance; missing optional search data is a separate limitation.

## Search outcomes and monitoring

The technical release and subsequent search performance are distinct. A successful redirect or indexing request does not prove Google indexed the destination or retained rankings.

For this project, propose an immediate technical check and follow-ups around days 1, 7 and 28, adjusted to traffic and available evidence. Compare the **combined old-plus-new URL** performance over matching ranges with property/filter/seasonality caveats. Investigate crawl/indexing errors, wrong Google-selected canonical, redirect failures, broken internal links, unexplained performance changes and conversion anomalies. A fall in the old URL alone is expected after a move and is not sufficient evidence of damage.

Record owner, planned dates and whether any monitoring task actually exists. Create recurring tasks only when requested/authorized and verify them with the automation tool. Do not call a written monitoring plan active monitoring.

Reference: [Google's URL move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) supports direct permanent redirects, updated canonical/internal links/sitemap, monitoring both old and new URLs, and retaining redirects generally at least a year. Keep useful redirects indefinitely by default; do not schedule automatic deletion. Same-domain path changes do not use Change of Address. Search fluctuations remain possible; never promise zero SEO loss.
