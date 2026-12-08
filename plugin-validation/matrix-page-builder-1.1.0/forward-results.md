# Matrix Page Builder — offline scenario decisions and execution readiness

Assessment date: December 7, 2026 (America/Chicago); the UTC environment date was December 8. No live observation timestamp was supplied.

Integration note: this offline scenario assessment began before the checker files were copied into the candidate package. They were subsequently included, the packaged checker passed 32 tests, its example CLI passed, and all local references passed package validation. The NOT RUN statements below describe this scenario assessment, not the separate completed script tests.

## Scope and evidence rules

This report uses the three supplied `current_state` objects as the available evidence. The scenarios are independent; page IDs, component IDs, publication history, and approval from one scenario are not imported into another. No live service, browser, repository, Wix editor, or project document was accessed or changed. The report itself is the only deliverable written.

The local Matrix workflow and its project-source, architecture, Wix migration, registry/receipt, historical pilot, and SEO/QA references were read. Their source locations and historical lessons inform the procedure; their bundled deployment facts do not establish the current state of these scenarios. Current Drive/GitHub checkpoints were not retrieved. Before a future live handoff, the relevant current checkpoint must be reconciled with that task's evidence.

At assessment time, the linked `references/redirect-checker-contract.md`, `assets/migration/redirect-plan.example.json`, and `scripts/check_redirect_map.py` were absent from the supplied skill directory. **Offline redirect checker: NOT RUN.** The findings below are manual analysis of the supplied snapshot, not a claim of checker success. Integration validation of that helper is separate from this report.

## Decision summary

| Scenario | Decision | What is prepared | Execution readiness |
| --- | --- | --- | --- |
| `menu-request` | Navigation-only organization | Exact group names and mappings for the two known service links; preservation and QA specification | Full implementation package is **BLOCKED** by incomplete menu inventory and missing menu identities. Planning is authorized; installation/publication is outside this request. |
| `url-request` | Retain `p1` and move `/old` to `/new`, with necessary alias/link changes | Exact final route and redirect intent; collision, source, publication, and evidence gates | **BLOCKED** by the `/new` redirect collision, unresolved publication exposure of `p2`, and missing fresh dependency/source detail. Authorization for the specific move already exists. |
| `release-review` | Repair the affected renderer source installation and run the missing verification | Exact approved source URL, native Update/readback sequence, runtime assertions, and mobile QA | Correction is **DESIGNED**. A mutation handoff requires the current page/component identities and publication-scope readback. Technical acceptance currently fails because the runtime source and rendered link are stale. |

## 1. `menu-request`

### Concrete decision

Use **navigation only**. Group existing service links under **Massage**, **Spa & Beauty**, and **Wellness**, in that order as presented in the request. Retain the existing menu appearance and all page content. This request provides no reason to change a URL, SEO parent, canonical, indexing state, page identity, renderer, or page code. It requires no redirect plan.

The known page mappings are fully determined:

| Existing label | Existing page ID | Existing destination to retain | Recorded navigation parent | Prepared navigation parent | Required change |
| --- | --- | --- | --- | --- | --- |
| Waxing | `ganam` | `/waxing-salem-wi` | Spa & Beauty | Spa & Beauty | Keep this placement; do not duplicate the link or rerun the completed Waxing migration. |
| Deep Tissue | `cib7o` | `/deep-tissue-massage-salem-wi` | Services | Massage | Reparent the existing menu link within the menu. |

No Wellness service link is present in the supplied inventory. Do not invent one, infer a complete service catalog from bundled historical references, or declare the menu complete after moving only Deep Tissue. The category labels are specified; the complete child assignment and existing link order cannot yet be finalized. Whether an existing group heading is a link or a non-link also needs its current configuration captured so existing behavior can be preserved.

Navigation parent and SEO parent are independent. The unsupplied SEO parents are to remain untouched; their absence does not turn this task into a URL migration or require an SEO-parent decision.

### Prepared implementation specification

Preserve every existing service page and its page-reference link where available. Preserve each link's label, URL, query/fragment semantics, target, accessibility attributes, and applicable visual styling. Organize menu membership without creating category landing pages, duplicating service pages, hiding pages from search, or introducing a new menu design. Preserve unrelated header/footer entries, booking actions, page body, reviews, and metadata.

The final implementation package must identify the desktop and mobile menu instances, whether they share one menu definition, and the exact existing group/link records. It must then enumerate every existing service once under a defined group. Within each group, retain the existing relative order unless a current approved source specifies a different order.

### Remaining evidence and instructions

The available evidence is insufficient for a mutation-ready Work assignment. Required acquisition is narrowly defined:

1. Read the current project checkpoint and supported menu/page inventory. Return the complete service-menu rows with label, stable page ID, actual href, current parent/order, visibility, and link type. Use connected reads where supported.
2. Capture the native desktop/mobile menu component identities, menu definition identity, existing group identities, and their current appearance. If these identities require the editor, the remaining UI activity is evidence capture only: open the verified existing Matrix editor, inspect **Pages & Menu** and the existing desktop/mobile menu instances, and return the visible configuration without saving changes.
3. Return whether menu editing is a draft operation and whether any later Publish would release unrelated saved changes. No Publish is authorized by this scenario.
4. Chat completes the full grouping table from that inventory, including Wellness. If a service's category remains genuinely ambiguous after current project sources are consulted, resolve that specific classification before issuing an execution assignment.
5. For any later authorized installation, the exact operation is to change only the enumerated existing menu parents/order. Save one menu-definition change at a time; close/reopen and read back every changed row and href. Do not use placeholder component IDs or let Work choose the grouping mechanism.

Predetermined QA: every inventoried service appears once; the group labels and order match the specification; Waxing remains under Spa & Beauty; Deep Tissue is under Massage; all page IDs and hrefs are preserved; desktop/mobile open-close behavior and keyboard focus remain usable; no clipping or horizontal overflow is introduced. Check the native mobile menu separately from a narrowed desktop viewport. Capture before/after menu views and a row-by-row identity/href readback. Page content and route/SEO values must have no intentional change.

### Status and receipt

| Status | Finding |
| --- | --- |
| **DESIGNED** | Navigation-only decision, three group labels, two known mappings, preservation boundaries, acquisition specification, and QA assertions. |
| **BLOCKED** | Complete executable package: missing full service-menu inventory, desktop/mobile menu identities, group identities, and current configuration. |
| **SAVED** | This offline report only; no menu setting or remote source was saved. |
| **VERIFIED** | The two mapping decisions are supported by the supplied snapshot. No current live menu assertion has been independently verified. |
| **NOT TESTED** | Desktop/mobile navigation, keyboard behavior, appearance, and actual hrefs. |
| **PUBLISHED / RELEASED** | Not performed and not requested. |

## 2. `url-request`

### Concrete decision and final specification

Retain page ID **`p1`**, its content/search intent, and its design. The final canonical route is **`https://example.org/new`**. Page **`p2`** remains at **`https://example.org/other`** with its saved unrelated draft preserved. The user's authorization already covers publication of this specific move; do not request the same approval again. The offline request does not authorize this assessment to perform live actions.

The page inventory contains no page currently at `/new`, but `/new` is **occupied as the source of redirect `r1`**. It is therefore not a free destination. The rule can mask the intended page and must be resolved explicitly before migration acceptance.

| Record | Supplied current definition | Required final definition | Planned treatment |
| --- | --- | --- | --- |
| Page `p1` | `/old` | `/new` | Change the existing page's route; do not create a replacement page. |
| Redirect `r1` | `/new` → `/other`, `groupRedirect: false` | No redirect originating at `/new` | Remove only this conflicting exact rule at the safely designed transition; retain its full before-state for recovery. Never create a downstream rule as an experiment to see whether Wix removes it. |
| Redirect `r2` | `/older` → `/old`, `groupRedirect: false` | `/older` → `/new`, `groupRedirect: false` | Replace the exact rule to remove a chain. Preserve all additional current options/language metadata after they are captured. Record the actual replacement ID. |
| Old route | Page `/old`; no explicit rule supplied | `/old` → `/new`, exact permanent redirect | First read back any automatic Wix redirect after the route publication. Create an explicit rule only if the required rule is absent and the final destination is ready. |
| Redirect `r3` | `/services` → `/treatments`, `groupRedirect: true` | Unchanged | Preserve the entire group rule. Its supplied prefix does not visibly overlap the three migration paths, but group/language coverage is not fully established by this fixture. |
| Page `p2` | `/other`, unrelated saved draft | Existing public `/other`; draft retained | No page, content, source, or publication change is included in this move. |

The final alias behavior must be direct: both `/old` and `/older` immediately redirect to `https://example.org/new`, which returns HTTP 200 for `p1`. There must be no `/older` → `/old` → `/new` chain, `/new` → `/other` diversion, reverse redirect, or duplicate automatic/explicit rule.

### Blocking dependencies and their resolution

**Publication scope:** `p2` has a saved unrelated draft without recorded owner approval. Do not use a site-wide Publish that would release it. Read the actual current publication capabilities and pending change set. If a supported isolated release can demonstrably publish the `p1` move and only its authorized required dependencies, use that scope. Otherwise the affected publication remains blocked until the owner authorizes the specific additional draft or the owner/current supported workflow isolates the releases. Do not discard, overwrite, restore, or silently include `p2` to bypass this gate. This is not a request to reapprove `p1`.

**Destination collision and transition order:** `r1` must not survive the completed move. Explicit redirect writes can be immediately live, can override pages, and can interact with downstream rules. Capture the full current rules and native automatic-redirect behavior before finalizing the live transition. The fixture does not establish whether the page route can be staged while `r1` exists, nor exactly what the native publication will do to that rule. Therefore no unconditional delete/publish sequence can safely be issued from this evidence. Chat must settle that sequence from supported current reads before Work executes it. Do not delete `r1` merely to test behavior, and do not activate explicit `/old` or `/older` redirects or startup link changes before `/new` is a working destination.

**Fresh source:** the saved page code is archival, whereas the current live code has a newer service paragraph and existing promotion setup. The fresh complete live source is the merge base. Capture it and its revision/hash, retain a snapshot, and produce a constrained old-to-new URL patch. Preserve the paragraph, promotions, imports, event handlers, schema behavior, styling, IDs, and all unrelated content. Do not install the archival source. The fixture supplies descriptions rather than full code bytes, so an exact code patch and occurrence count cannot yet be produced.

**Dependency coverage:** capture page/SEO parent, descendants/languages, metadata/schema/sitemap baseline, native hard-coded links, native page-reference links, affected renderers, Velo SEO mirrors, and early snippets separately. Each affected source needs its actual component/page identity, deployed immutable pin or revision, exact occurrences, proposed patch, publication effect, and verification assertion. Do not import the Waxing pilot's component IDs into this hypothetical site. External-reference coverage and unavailable data must remain explicitly limited.

**Search baseline:** record exactly “90-day range; no matching rows returned.” Property, filters, timestamps, clicks, impressions, and earlier history are not supplied. No matching row does not establish zero traffic, no backlinks, no search value, or no migration risk.

### Remaining operation order

This is a preparation sequence with explicit gates, not an executable Work assignment with invented details:

1. Obtain the current authoritative checkpoint, current `p1`/`p2` state, complete redirect definitions, fresh live/saved source, dependency inventory, and full pending publication set. Preserve before-state evidence.
2. Complete the precise source/link/SEO diffs using the fresh source. Retain correct native SEO defaults where they already follow the route. Specify the actual slug/SEO-parent values that produce exactly `/new`; do not infer the SEO parent from navigation or alter descendants blindly.
3. Resolve the `/new` collision transition and isolated publication scope in Chat. Freeze the exact rule IDs/options, page/component identities, source files, immutable pins, save boundaries, and timeout/recovery instructions. Run the offline redirect checker when the helper is available; inspect all blockers and group/language warnings. Passing that check would remain only static validation.
4. Stage only the authorized `p1` route and dependency changes using the prepared package. Save small checkpoints and reopen/read back exact settings and source values. An unexpected concurrent difference stops the affected mutation and returns evidence to Chat.
5. Execute the predesigned collision/publication transition using the verified scope. Capture native/backend confirmation and the actual public revision. Check the new destination and read the resulting automatic redirect inventory before any explicit redirect creation.
6. Once `/new` returns the correct page, reconcile only missing/incorrect exact rules. For `r2`, snapshot its entire definition, delete that exact rule, create the fully specified `/older` → `/new` replacement, and read back its actual persisted ID/options/language. Reconcile `/old` only if the automatic result is missing or wrong. Preserve `r3` and every unrelated rule. On timeout or partial results, inspect persisted state before retrying.
7. Apply any remaining immediately live snippet/link writes only after destination readiness. Verify source and runtime independently. Save the receipt and registry delta only from observed results; registry updates do not automatically change runtime links.

### Acceptance and evidence requirements

| Assertion | Required evidence |
| --- | --- |
| `/new` serves existing `p1` with HTTP 200 | Public response, page identity/content comparison, timestamp, actual published revision |
| `/old` and `/older` directly reach `/new` | Immediate status and Location for each, expected permanent redirect, then final 200; relevant slash/host/query/fragment cases drawn from the inventory |
| `r1` no longer masks `/new`; `r3` is preserved | Full before/after rules with actual IDs/options/language and targeted HTTP observations |
| Canonical and approved URL-dependent SEO values agree with `/new` | Public canonical/robots/og:url/schema/breadcrumb/hreflang evidence where applicable; metadata/indexability identities preserved |
| Sitemap reflects the final canonical | New entry present, migrated canonical entry removed, relevant unrelated entries preserved |
| All inventoried link/source copies are updated | Native hrefs, saved Velo, source configuration, actual loaded immutable renderer pin, rendered anchors, snippet scope/revision |
| Current content and working behavior are preserved | Constrained diff retaining newer paragraph/promotions; relevant booking, interaction, review, appearance, and runtime checks without transactions |
| `p2` draft was not released or lost | Publication scope evidence and public/draft readback appropriate to the supported workflow |
| Desktop/mobile behavior is verified | Named environment/viewports, navigation and relevant interactions; actual mobile branch distinguished from desktop resizing |

**Status:** route/redirect design is **DESIGNED**; live execution/publication is **BLOCKED** by the identified dependencies; checker and live QA are **NOT TESTED / NOT RUN**; no live setting is **SAVED**, no release is **PUBLISHED / RELEASED**, and no search outcome is established. Only the supplied snapshot and manual conflict analysis support the current findings.

A later monitoring plan may specify an immediate check and follow-ups around days 1, 7, and 28, comparing combined old-plus-new URL performance over matched ranges. No automation is requested, created, or active here. Same-domain path changes do not require a Change of Address operation.

## 3. `release-review`

### Concrete decision

The route and canonical checks in the supplied evidence pass, but technical acceptance **fails** on runtime source and link behavior. Apply a targeted source-installation correction, then run only the affected regression and outstanding mobile verification. Retain the existing HTTP, canonical, SEO-mirror, startup-snippet, and desktop evidence. Do not rerun the entire migration, reverse healthy redirects, rewrite working SEO/snippets, recreate the page, or rebuild the site.

| Check | Supplied result | Assessment |
| --- | --- | --- |
| New route | HTTP 200 | **VERIFIED within supplied evidence** |
| Old route | First response 301, Location `https://example.org/new` | **VERIFIED within supplied evidence** |
| Canonical | `https://example.org/new` | **VERIFIED within supplied evidence** |
| SEO mirror href | `/new` | Correct for this assertion; does not prove runtime behavior |
| Startup snippet href | `/new` | Correct for this assertion; retain it |
| Editor source text | `https://cdn.example.org/approved-commit/renderer.js` | Desired text is visible; persistence/runtime commitment is not established |
| Actual loaded script | `https://cdn.example.org/previous-commit/renderer.js` | **FAILED**: wrong runtime source |
| Actual rendered anchor | `/old` | **FAILED**: wrong destination |
| Source edit events | Fill, Tab, site Save | No native Update event is recorded |
| Desktop checks | Passed | Retain as supplied; exact method/coverage is unspecified |
| Mobile checks | Not run | **NOT TESTED** |
| Indexing request | HTTP 400, `HOME_PAGE_ONLY` | Request was not accepted; optional capability limitation |

The evidence is consistent with the source URL being filled but not committed through the native **Update** action. That is the narrowest supported correction to attempt. It is a diagnosis from the supplied events and observed runtime discrepancy, not proof that no other source-selection issue could exist. A corrected SEO mirror and startup snippet cannot substitute for loaded-script and rendered-anchor evidence.

### Readiness and exact correction values

The exact target source is:

`https://cdn.example.org/approved-commit/renderer.js`

The expected actual rendered anchor is `/new`, resolving to `https://example.org/new`. The expected live loaded script is the approved URL above, not the previous-commit URL.

The fixture supplies no page ID, custom-element ID/tag, current editor revision, verified source bytes/hash, or pending publication set. Do not borrow `p1` or Matrix pilot IDs from other scenarios. These identities and the current checkpoint must be read before issuing a concrete mutation assignment. Use supported connected reads for page/source/configuration data; only the remaining native source-Update and publication UI actions require Work when the connector cannot perform them.

Authorization for this URL move and required link/source correction already exists. No renewed approval is required for that same scope. If fresh reads expose unrelated pending changes or a newer concurrent source, stop only the affected publication/write and return that exact evidence; do not expand scope or overwrite newer work.

### Prepared native correction sequence

Once the affected page/component is positively identified and the package header contains its actual identities and current revision:

1. Read the current component source configuration and the bytes at the approved source URL. Confirm that the approved source contains the intended `/new` link and preserves the current required content/behavior. Retain the fresh before-state and approved hash. If those checks disagree, stop the source write and return the actual diff for Chat review.
2. Open the verified existing Wix editor and select the existing page serving `/new`, then the identified affected custom element. Open its source settings; verify the actual component ID/tag against the prepared package. Do not edit a different element or any page code/SEO/snippet field.
3. Enter exactly `https://cdn.example.org/approved-commit/renderer.js`. While the edited source field remains active, click the native **Update** action. Do not treat Tab plus site Save as commitment. If Update is absent, disabled, or the source editor differs from the prepared instructions, capture the visible state and stop this mutation rather than improvising.
4. Close and reopen source settings. Read back the exact source URL, component identity, and tag. Save this small checkpoint, then reopen/read back again. A timeout requires persisted-state verification before retrying. Record both the native Update action and the readback.
5. Preview the affected page and source/link. Confirm the pending publication set remains confined to the existing authorization. Publish through the supported native path and capture the publication confirmation and actual site revision. Do not republish repeatedly because a request timed out; inspect the result first.
6. Load the public page fresh. Record the **actual loaded script URL** and the **actual rendered anchor href** after the component initializes. Both must match the approved source and `/new`. Editor text or static SEO HTML alone cannot satisfy either test.
7. If the runtime still uses the previous source or renders `/old`, retain the failed evidence and stop for targeted diagnosis. Return source readback, publication revision, public source configuration, loaded script URL, and rendered href. Do not attempt a whole-site restore, broad cache changes, or unrelated code edits without a diagnosed cause.

### Remaining QA and exact expected outcomes

Run the following after the source correction, retaining earlier evidence rather than claiming a new full-site test:

- **Runtime correction:** actual loaded URL equals `https://cdn.example.org/approved-commit/renderer.js`; affected rendered anchor equals `/new`; following it reaches `https://example.org/new` with the expected page. Preserve any known target/rel/query/fragment behavior from the fresh baseline.
- **Targeted route/SEO regression:** new URL remains HTTP 200; old URL remains an immediate 301 with Location `https://example.org/new`; canonical stays `https://example.org/new`; SEO-mirror and startup-snippet hrefs remain `/new`. Do not rewrite them merely to collect evidence.
- **Desktop regression:** inspect the affected component and its relevant navigation/interaction at 1440 CSS pixels. Confirm unchanged content, layout, images, booking destination, review/footer adjacency, and no new runtime error or horizontal overflow. Expand relevant FAQs if the affected renderer contains them. Retain the previously passed desktop checks with their original, limited attribution.
- **Missing mobile QA:** inspect native Wix mobile layout and separately use the production mobile branch/mobile user agent at 320 and 390 CSS-pixel viewport widths. Verify the corrected loaded source and rendered link, menu/tap behavior, readable wrapping, image loading/crops, relevant FAQ expansion, footer/review flow, and absence of horizontal overflow. Record browser/device or emulation method and viewport; desktop resizing alone does not establish production mobile behavior.
- **Limited shared regression:** if the fresh dependency inventory shows that this exact renderer/component is shared, verify each identified affected usage and a representative preserved destination. Expand testing only for a demonstrated dependency or failure.

### Indexing and status report

Record the indexing result literally: **HTTP 400 `HOME_PAGE_ONLY`; no page-indexing request was accepted.** Do not retry the same unsupported request, substitute the homepage, or report the page as submitted/indexed. A supported page-specific inspection/request, if available in a later authorized workflow, must have its own recorded result. This optional limitation neither explains the stale renderer nor requires rolling back the healthy route. No ranking-retention or Google-indexing conclusion follows from the available evidence.

Required correction receipt: before/after selected source and actual loaded source; source hash; component identity/tag; exact native Update and save/readback evidence; publication confirmation/revision; rendered-anchor evidence; targeted HTTP/SEO regression; desktop and native/production mobile method/results; unchanged snippet/SEO values; indexing rejection; and remaining limitations. Preserve the earlier failure and original desktop evidence. Update the existing registry/checkpoint from observed results, without creating a new runtime registry consumer or republishing for documentation changes.

| Status | Current assessment |
| --- | --- |
| **DESIGNED** | Targeted source correction and remaining QA are specified. |
| **SAVED** | Only this report. Visible editor text alone does not prove source commitment. |
| **VERIFIED** | Supplied HTTP, canonical, SEO-mirror, startup-snippet values; supplied runtime failure. No new live checks were performed. |
| **TESTED** | Desktop checks are reported as passed in the fixture, with unspecified scope. No new browser tests were performed. |
| **NOT TESTED** | Native mobile and production mobile behavior; post-correction runtime and regression. |
| **BLOCKED** | Technical acceptance fails until actual loaded source and rendered href are corrected; mutation handoff awaits exact current component/page identity and publication-scope readback. |
| **PUBLISHED / RELEASED** | A functioning live route is evidenced, but native release confirmation and an approved live source revision are not supplied. Do not label the complete correction or migration technically released/accepted from this snapshot. |

## Source traceability

Scenario facts come exclusively from `forward-scenarios.json`, keyed by the scenario IDs shown above. Workflow decisions follow the supplied Matrix Page Builder `SKILL.md` and these local linked references: `project-sources.md`, `website-architecture-and-migration.md`, `wix-url-migration.md`, `migration-records.md`, `waxing-pilot-reference.md`, `receipt-template.md`, and `seo-and-qa.md`.

No web research, live deployment verification, source modification, redirect mutation, publication, communication, permission change, or automation occurred during this assessment.
