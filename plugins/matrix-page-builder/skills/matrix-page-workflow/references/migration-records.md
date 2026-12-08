# Registry, execution and receipt contracts

## Canonical records

Read current project sources for the live checkpoint and canonical file locations. Keep:
- One current URL registry and operating specification.
- Separate migration plan, baseline snapshots, proposed patches, execution instructions, actual QA evidence and release receipt.
- Preserved historical receipts, failed evidence and superseded plans, clearly labeled.

Use the existing repository for code/source/registry and the canonical Drive project folder for project control and receipts. Cross-link them. Do not move path-dependent assets or operational systems for organization. Check for an existing record/folder before creating another.

## URL registry

Canonical path: `docs/website-architecture/url-registry.json` in `MatrixMassageBodywork-droid/matrix-wix-components`. It is a **planning and verification registry**, not a newly installed site-wide runtime configuration.

Read its `schema_version`, coverage, observation dates, evidence and current checkpoint. Retain its existing shape on update, using compatible additions when necessary. Do not replace current rows with bundled pilot data.

Each page record must distinguish:
- Stable Wix page ID and label.
- Public path/canonical and their verification evidence.
- Navigation parent/order separately from SEO parent; unknown is not inferred from a menu link.
- Historical aliases, redirects, actual persisted IDs/options/language and verification.
- Dependency surfaces, owners/page/component IDs, source URLs/pins/hashes and runtime evidence.
- Per-field verification scope/time, incomplete coverage, known external references and search baseline limits.
- Migration history, authorization reference, final receipt, recovery snapshot, follow-up state and any supersession.

The initial registry contains only Waxing and verified incoming-link dependency records. Preserve explicit partial coverage. Expand from current evidence page by page; do not label the entire site inventoried because five pages are present.

For future centralized URL consumption, separately audit build/runtime dependencies and propose explicit changes. Prefer generating verified immutable artifacts from registry values where appropriate. Do not change existing renderers to fetch mutable configuration, replace native page-reference links, or claim all links now update automatically merely because this registry exists.

## Offline redirect-plan check

Read [checker contract](redirect-checker-contract.md) and adapt [example plan](../assets/migration/redirect-plan.example.json). Replace demonstration values with current observed facts; the example is not an executable instruction for the live site.

Run from this skill directory:

```bash
python scripts/check_redirect_map.py /absolute/path/redirect-plan.json --out /absolute/path/new-check-report.json
```

The script reads local JSON, writes only a requested new report and makes no network calls or live edits. It checks the supplied mapping and snapshot for malformed/duplicate paths, conflicting sources, chains/cycles, target occupation, existing redirect conflicts and declared replacement errors. It flags partial coverage and complex group/language overlap. See the returned `static_validation` and manual-review warnings separately from release readiness.

A passing result is **not** evidence that inputs are current, inventory is complete, publication is authorized or the website works. Predetermined live QA and human-readable source review remain necessary.

## Exact execution package

Complete this in Chat before Work; use connected APIs for everything they can do. Do not leave Work to research, design, choose or troubleshoot an approach.

### Header
- Scope/mode and exact authorized change; publication authorization reference and reviewed revision.
- Current specification, latest verified checkpoint and registry version.
- Site/editor/page/component IDs, existing and final URL, exact aliases, navigation/SEO parent decisions.
- Current live/saved revision, code and asset hashes/pins, snapshots and constrained diff.
- Explicit do-not-touch boundaries; unchanged design, copy, reviews, booking flows, promotions, permissions and unrelated drafts as applicable.

### Ordered operation table
For each numbered operation provide:
- Exact interface or supported API and navigation/action.
- Observed target identity and preconditions.
- Exact value or complete prepared file to apply.
- Scope and expected publication effect (draft, immediate live, or publish).
- Save checkpoint, close/reopen readback and exact expected result.
- Evidence filename/record fields.
- Timeout/partial-success verification and specific stop condition.

Place destination readiness before immediate redirect/snippet writes. List any automatic redirect that must be read back before an explicit create. Give exact renderer source URL and native Update/readback steps. Do not use placeholder IDs, unsupplied code, guessed UI labels or unresolved options in a Work assignment.

### QA and return
Specify route/header/canonical/schema/sitemap assertions; source pin and actual rendered-link checks; desktop/mobile viewports and methods; interaction and preservation tests; scope-based regression; and expected evidence. Return current saved/published state, every result and unexpected observation. If an unexpected condition requires new reasoning, stop safely and return evidence to Chat; do not improvise.

Chat reviews that evidence against the predetermined assertions and designs only a targeted correction. Then verify the correction and relevant regression.

## Recovery package

Record exact pre-change page settings, full source and tags, renderer pins, native link markup, redirect definitions and snippet configurations with hashes/revisions. Specify correction triggers and the smallest repair for each. Rollback is not automatically safer than a targeted correction; diagnose first.

A true route rollback must check fresh concurrent state, destination availability and redirect precedence, remove/replace only explicitly conflicting rules in a safe order, restore precise sources/settings, verify public HTTP/SEO/runtime, and update the registry/history. Do not perform a whole-site restore, recreate the page, discard newer changes, change permissions or expand to unrelated work.

## Release receipt

Use America/Chicago for user-facing dates and an unambiguous timestamp for evidence. Include:
- What changed, why and the authorized revision/scope.
- Mapping table: page ID, old URL, final URL, aliases and intermediate URLs.
- Source checkpoint, baseline snapshots, dependency inventory/coverage and observed current revisions.
- Every actual mutation and persistence/readback result; redirect IDs/options/language before/after; immutable source commit/pins; native Publish confirmation and actual public site revision.
- HTTP result for each route and immediate Location, final canonical/robots/schema/sitemap checks, current Velo and snippet versions, loaded renderer pin and rendered anchors.
- Appearance/content/reviews/booking/promotion preservation; desktop/native mobile/production mobile methods and actual results.
- Tests passed, failed, blocked and not run, with original evidence and later corrections preserved.
- Known external references updated or pending, ownership/access limits.
- Search baseline/date/filter caveats, inspection/request result, no-row versus zero distinction.
- Registry update, GitHub source/evidence link, canonical Drive receipt/archive, targeted recovery reference.
- Monitoring owner, planned follow-up dates, actual automation ID/status if configured, and remaining limitations.

Use status words precisely:
- **SAVED:** persisted artifact or setting read back.
- **VERIFIED:** a specified assertion has objective supporting evidence.
- **TESTED:** name the actual test and scope, including environment/device.
- **PUBLISHED / RELEASED:** native/backend release confirmation plus observed live revision for the declared scope.
- **BLOCKED:** exact remaining dependency and affected scope.
- **NOT TESTED:** explicitly unperformed check.

Do not collapse these into a blanket “done.” A valid source package does not establish website publication, and a published technical change does not establish search outcomes.
