# Matrix website architecture — operating specification

Status: current operating rules for Matrix Page Builder 1.1.0. Website deployment state remains in the latest verified release checkpoint.

## Authority and location

- Existing site: https://www.matrixmassage.net/
- Site ID: `cdec8df6-d518-4859-9f1e-f06bf5346d41`.
- Existing project folder: https://drive.google.com/drive/folders/1jthRMAHOoockNm8hAVBK6mz4iaHbhNK8
- Consolidated checkpoint: https://docs.google.com/document/d/1nGRF6PxQ-otAccE9-y9h_dgGopD2qWyXt5m0AywRVpQ/edit
- Current registry: [url-registry.json](url-registry.json).
- Implementation: [Matrix Page Builder workflow](../../plugins/matrix-page-builder/skills/matrix-page-workflow/SKILL.md).
- Detailed contracts: [architecture and migration](../../plugins/matrix-page-builder/skills/matrix-page-workflow/references/website-architecture-and-migration.md), [Wix execution](../../plugins/matrix-page-builder/skills/matrix-page-workflow/references/wix-url-migration.md), and [records and recovery](../../plugins/matrix-page-builder/skills/matrix-page-workflow/references/migration-records.md).

Read current sources and the latest verified checkpoint at the beginning of substantive work, before major implementation and before every Work handoff. Later verified records supersede earlier pending records only for their actual scope. Never rerun, restore, recreate or republish because state is uncertain; verify persisted state first.

## Durable rules

1. Preserve the site's approved visual design when reorganizing pages. Decide menu grouping, labels/order, SEO parent and URL path separately. Navigation changes need not change URLs.
2. Keep the existing page identity. For an authorized URL change, prepare one exact old/alias-to-final mapping and audit descendants, native links, immutable renderers, Velo mirrors, startup snippets, SEO and known external references.
3. Read fresh live source and selected pins before editing. Preserve newer content, promotions, integrations, reviews, booking destinations and unrelated changes; never replace them with an older archival candidate.
4. Complete architecture, dependency mapping, code, technical specification, QA criteria and recovery instructions in Chat. Use supported connected tools for applicable operations. Work executes only the remaining precise live UI steps.
5. Reuse existing authorization for the same scope and necessary corrections. Do not expand it to unrelated drafts, site-wide redesign, permission changes, external communications, new automations or whole-site restore.
6. Separate draft saves, immediate live API writes and native publication. Verify destination readiness before explicit redirects or snippet links. Inspect automatic redirects and preserve unrelated exact/group/language rules.
7. Verify saved settings, public HTTP/SEO, **actual loaded runtime source**, and rendered behavior independently. A source textfield or SEO mirror alone does not prove the renderer changed.
8. Keep small saves, close/reopen readbacks and objective QA. After timeout or partial failure, inspect persistence before retrying. Unexpected conditions return evidence to Chat for a targeted correction.
9. Keep canonical source/registry in the existing repository and project control/receipts in the existing Drive project folder. Preserve dated snapshots and failed/corrected evidence; do not move live path-dependent resources for organization.
10. Report SAVED, VERIFIED, TESTED, PUBLISHED/RELEASED, BLOCKED and NOT TESTED separately. Technical success does not prove search indexing or unchanged rankings.

## Registry coverage and completed pilot

The registry is initially partial: one completed Waxing migration, four incoming dependency page records, thirteen dependency surfaces and three verified historical aliases. Per-field dates, evidence and uncertainty are retained. It is a planning/evidence registry; no live component has been converted to automatically consume it.

The latest Waxing release was December 7, 2026 at 10:24 p.m. Central, Wix revision 1568. Its canonical URL is https://www.matrixmassage.net/waxing-salem-wi. See the [final release receipt](https://docs.google.com/document/d/1bKnqD8FDrIALEYHYF1QRg4t7v9cvhuG2/edit) and [evidence archive](https://drive.google.com/file/d/1MNe7q7N9WmFf_kesGxvgHtqdA8DYqEV5/view). This historical release is not to be rerun. Unrelated open follow-ups remain independent.

## Monitoring and maintenance

A migration receipt records available Search Console/analytics baseline, dates/filters, limits and a follow-up plan. Missing rows are not zero traffic. Compare combined old-plus-new performance and distinguish planned monitoring from a task actually configured. Existing useful redirects remain in place; there is no automatic expiry or cleanup job.

Extend the registry from new evidence and current authorization. A future shared runtime configuration requires its own dependency audit and rollout, with explicit source consumers and verification; changing the registry alone changes no website URL.
