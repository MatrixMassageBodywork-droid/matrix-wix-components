# Wix URL migration details

## Authority and interface boundaries

Use the current Wix connection and its management recipes; read the relevant operation's current schema before each mutation. This is the existing Matrix Wix Classic site, not a request to create a new Wix site or switch platforms.

Site: `cdec8df6-d518-4859-9f1e-f06bf5346d41`. Editor document: `a276c9bf-bc17-4680-959b-a24ebe7370f6`. Verify these against current project sources; never copy a different page's component IDs.

Inspect current pages, native SEO entries, redirects, Custom Embeds and available Search Console data through supported tools. Use the native editor for page/menu/hierarchy/component operations unsupported by the connector. Complete code merges and execution design in Chat.

## Hierarchy and publication

Wix SEO parent affects the URL path. Menu placement is a separate decision. For a flat route, the pilot used Home as the SEO parent while retaining Waxing under Spa & Beauty in navigation. Inspect descendants before changing a parent; parent edits can affect their paths. Recheck [Wix hierarchy guidance](https://support.wix.com/en/article/defining-your-sites-hierarchy-for-seo) for current behavior.

For a specific editor assignment, fill the exact page and values first:
1. Open the verified existing Classic Editor. Confirm save/draft state and the intended existing page in Pages & Menu.
2. Open that page's SEO basics/URL settings. Record the current slug and parent. Enter only the approved slug and SEO parent; leave menu placement unchanged unless included in the specification.
3. Save the small checkpoint. Reopen settings and read back page ID, resulting complete URL, parent and native redirect setting. Capture any intermediate routes produced during editing.
4. Apply precisely enumerated native link and source/code changes. Reopen/read back each.
5. Preview the affected content and links. Check the full pending publication scope before the native Publish action.
6. Capture publication confirmation and verify the public new route, source revision and automatic redirects. Do not create duplicate redirects merely because a planned rule exists.

Treat native SEO API writes, redirects and snippets according to their **observed current publication semantics**. Editor draft saves, explicit API writes and site publication are distinct operations.

## Redirect safeguards

Current [Wix Redirects API documentation](https://dev.wix.com/docs/api-reference/business-management/seo/redirects/redirect-v1/introduction) states that explicit redirects apply live immediately and can override an existing page. It has create/delete rather than an update operation. Preserve options and language when replacing a rule. Bulk writes are not atomic; inspect individual results.

Before each batch:
- Read the complete redirect snapshot, including automatic Wix rules and group/language scope.
- Check final destinations against **all existing redirect sources**. Wix can delete a downstream rule when a new rule points to its source; do not use the create call as a harmless chain test.
- Check exact and group-rule overlap, slash-normalized conflicts, reverse rules, aliases, and intermediate routes. Preserve unrelated group redirects and complete definitions.
- Specify the exact IDs to replace, expected definitions/revisions, replacement definitions and recovery order. Do not use forceReplace as an unexplained shortcut.
- Require the destination to be publicly available before activating an explicit redirect. Re-read automatic rules after publication first.

For replacement, retrieve and snapshot the whole rule, delete only the authorized exact rule, create the fully specified replacement, read its actual returned/persisted identity and verify HTTP. Preserve the old ID only if the API supports it; the pilot returned different IDs despite supplied originals. Never assume identity persisted.

For bulk operations, match each result by its original request index, inspect individual errors and unknown outcomes, then list persisted rules. A successful HTTP envelope is not proof all items succeeded. On timeouts, verify before retrying. Retain snapshots, errors and recovered IDs.

When a broad/group/language redirect overlaps the move, perform a specific precedence analysis and runtime HTTP checks; the bundled exact-map checker only flags that manual review is needed. Do not edit a shared group rule to fix a single alias unless separately required and authorized.

## Independent link copies and exact source installation

The Waxing pilot had four separately controlled copies around custom content: native links, immutable renderer code, page Velo `seoMarkup`, and a Home startup snippet. Inventory them separately.

For each affected renderer/page-code/snippet:
1. Fetch the **currently deployed** full source and current configuration. Compare its revision/hash with archived candidates. Save the fresh original before patching.
2. Apply only the exact approved old-to-new occurrences, preserving imports, promotion setup, service/region paragraphs, IDs, copy, CSS, booking links and other code. Check expected occurrence counts and produce a constrained diff.
3. Commit the source through the existing repository workflow. Verify the immutable commit URL and fetched bytes. Do not point the component at mutable `main`.
4. In the editor, select the observed custom element and open its source settings. Enter the exact verified immutable URL. **Click the native Update button while the edited source field is active, if present.** In the pilot, fill + Tab + site Save displayed the new text but did not commit the runtime source.
5. Close and reopen settings; verify source URL/tag/component identity, then save. Capture the evidence.
6. After authorized publication, verify both public source configuration/actual loaded script URL and the rendered link on a fresh page load. Check the exact expected pin. Correct-looking SEO HTML or startup content can mask a stale renderer.
7. For a targeted source correction, verify the affected pins and links plus relevant regression. Preserve the previous broad QA rather than automatically rerunning or rebuilding everything.

Browser actions must use supported native interactions. Read public HTML/source configuration using supported HTTP tools where available; do not rely on hidden browser state. Use the Browser plugin for required live UI, following its current skill and handoff rules.

For Custom Embeds, retain the exact ID, current revision, page scope, enabled flag, insertion location, load policy and consent category. Change only the approved body text/settings. The pilot's Home part 1 needed one URL edit; part 2 did not. Treat such API updates as live unless current verified behavior says otherwise, and order them after destination readiness.

## SEO, sitemap and indexing

Read and preserve all native SEO entries before writing. Patch only approved URL-dependent fields. Defaults may already update canonical/og:url when the route changes; verify them instead of adding unnecessary manual overrides. Preserve existing schema IDs, business identity references, disabled flags and unrelated tags. Keep visible copy and SEO mirrors consistent.

Verify generated sitemap and actual public metadata after publication. Record Search Console inspection separately from live HTTP testing.

The pilot's optional page indexing API request returned HTTP 400 `INVALID_ARGUMENT / HOME_PAGE_ONLY`: only the site's home page was accepted by that operation. No request was accepted for Waxing. Respect the actual current capability: do not retry the same unsupported request, substitute the homepage, or call it submitted. If a currently supported connected/native page request is available, use it only within scope and record whether it was accepted. An optional indexing-request limitation does not undo a technically verified migration, and an accepted request does not prove indexing.

## Recovery order

Use fresh state and the saved snapshot, not a whole-site history restore. Prefer repairing the specific link, source pin or metadata when the new route is healthy. A true URL rollback needs a new explicit map: old/new/alias routes, reverse redirects removed before conflicting writes, correct target availability, exact source/snippet/metadata reinstatement, generated sitemap verification and the same runtime/HTTP gates. Prevent loops and preserve unrelated work. Never delete a working redirect merely because a recovery example mentions it.
