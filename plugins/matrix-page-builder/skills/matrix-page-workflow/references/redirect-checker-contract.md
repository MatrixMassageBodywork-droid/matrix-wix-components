# Offline redirect-plan checker: contract v1

This is one static guard for a reviewed migration plan. It performs no network, browser, account, publishing, redirect-writing, or other live action. It never certifies release readiness.

```bash
python /abs/path/check_redirect_map.py /abs/path/plan.json
python /abs/path/check_redirect_map.py /abs/path/plan.json --out /abs/path/new-report.json
PYTHONDONTWRITEBYTECODE=1 python /abs/path/test_redirect_map.py
```

The CLI prints JSON to stdout. `--out` additionally creates a new report file using exclusive creation; it refuses to overwrite an existing file, including the input. It does not create missing parent directories. Exit **1** means at least one blocker, including input/output failure. Exit **0** means no blocker; manual review or partial coverage can still be present. Command-line syntax errors use argparse's normal exit 2.

## Input

Use `redirect-plan.example.json` as a structural example, not actual evidence.

- `schema_version`: integer `1` (a JSON boolean is not accepted).
- `site_origin`: HTTPS origin, optional final `/`, no credentials, query, fragment, or page path.
- `mode`: `url_migration` or `navigation_only`.
- `mappings`: one object per existing page: `page_id`, `old_path`, `new_path`, `aliases` array, `expected_status: 301`.
- `pages`: current **actual route** inventory, with `page_id` and `path`. Do not substitute canonical-tag values, which can point to another page. A page already at its planned new path is allowed, supporting an observed partially/completely applied move.
- `existing_redirects`: complete or explicitly partial snapshot containing `id`, `from`, `to`, `options.groupRedirect` as a boolean, and optional nonempty `language`. Additional inventory metadata/options are allowed; the checker does not rewrite them.
- `replace_redirect_ids`: existing rule IDs selected for replacement. Every selected source must also appear as an old path or alias with a new direct rule. This contract does not authorize bare deletions or execute replacements.
- `coverage`: `pages`, `redirects`, and `dependencies`, each explicitly `complete` or `partial`.
- `evidence`: nonempty string references for `checkpoint`, `page_inventory`, `redirect_snapshot`, and `dependency_audit`. References are recorded, not opened or authenticated.

Mappings, page paths, and existing `from` values are root-relative paths only. Literal query/fragment, credentials, protocol-relative/absolute URLs, whitespace/control characters, backslashes, repeated separators, dot segments, encoded separators, and malformed percent escapes are rejected. Root `/` is valid path syntax for inventory and a final destination where supported. **Wix does not support creating a redirect from `/`, so a mapping's old path or alias of `/` is a blocker.** A trailing slash is allowed; relevant case/decoded/trailing-slash ambiguities require manual review.

**Small clarification for real snapshots:** an existing `to` may be a root-relative target or absolute HTTP(S) URL, including query/fragment. A same-origin target without query/fragment is normalized to a local graph path. External targets are opaque sinks; query/fragment targets touching the plan require manual review. New proposed destinations remain paths without query/fragment.

Unknown supplemental input fields are not used as instructions and cannot relax any check. No input evidence string, option, or note is executed.

## Checks and interpretation

- Separate mappings cannot claim the same destination. Multiple old paths/aliases for **one** mapping can correctly converge on its final URL.
- Duplicate/conflicting sources, no-op moves, aliases equal to the final path, destinations owned by other page IDs, and old/alias paths owned by other pages are blockers.
- Explicit replacements are excluded from projected conflict analysis, but missing IDs and uncovered replacement sources block. Replacing group/language/extra-option rules requires review because a direct unscoped mapping cannot prove preservation of those settings.
- An identical remaining exact automatic/native rule is reusable, not a conflict. Do not infer that the executor should create it again.
- A final path that remains an exact redirect source blocks: pointing a new Wix redirect at another redirect can affect downstream rules. Planned chains/cycles also block.
- A historical alias leading to the old path and then the new path is detected even if not listed in `aliases`. Flatten it explicitly; do not call that plan direct merely because the final path has no outgoing rule.
- Group prefixes use segment boundaries. Related group rules and language-scoped rules are **manual-review findings**, not simulated or treated as complete global coverage.
- Existing chains/cycles unrelated to the plan are informational. They are detected without making their repair part of this migration. A static pass does not certify the whole site's redirect graph.
- Duplicate redirect IDs block. Ambiguous page ownership and a page ID with multiple inventory paths require review. A mapped page missing from a declared complete inventory blocks; partial inventory cannot prove absence.
- Partial inventory explicitly prevents any release-readiness claim. `complete` is a supplied assertion, not independently verified by this offline tool.

`static_validation.status` is `blocked`, `review_required`, or `passed`. `release_readiness.ready` is **always false**, with `status: not_validated_live`. A pass still requires authorization/scope checks, dependency audit, actual deployment/pins and rendered links, HTTP status and immediate Location, page identity/content, metadata/schema/canonical/sitemap, desktop/mobile behavior, monitoring, and receipts.

## Bounds and limitations

Maximum input is 2 MiB; each top-level record array and each aliases array is limited to 2,000 items; expanded proposed rules are limited to 4,000; paths/targets to 2,048 characters. At most 250 detailed findings are emitted, but all severity counts still determine status. Input is UTF-8 JSON; duplicate object keys and non-JSON numeric constants are rejected. Graph traversal is iterative.

The checker does not establish Wix rule precedence, language semantics, every URL normalization rule, route availability, live status, query preservation, source authenticity, analytics, Google indexing, or future rankings. It does not produce execution authorization or an automatic mutation plan. Preserve the full original redirect snapshot and apply the separate migration workflow.
