#!/usr/bin/env python3
"""Bounded offline redirect-plan validation. No network, account, or site actions."""

from __future__ import annotations

import argparse
import collections
import json
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urlsplit

MAX_INPUT_BYTES = 2 * 1024 * 1024
MAX_RECORDS = 2000
MAX_EXPANDED_RULES = 4000
MAX_FINDINGS = 250
MAX_PATH_LENGTH = 2048
COVERAGE_KEYS = ("pages", "redirects", "dependencies")
EVIDENCE_KEYS = ("checkpoint", "page_inventory", "redirect_snapshot", "dependency_audit")


class Findings:
    def __init__(self):
        self.items = []
        self.counts = collections.Counter()

    def add(self, severity, code, message, location=None, **details):
        self.counts[severity] += 1
        if len(self.items) < MAX_FINDINGS:
            item = {"severity": severity, "code": code, "message": message}
            if location is not None:
                item["location"] = location
            if details:
                item["details"] = details
            self.items.append(item)

    def block(self, code, message, location=None, **details):
        self.add("blocker", code, message, location, **details)

    def report(self, **metadata):
        status = ("blocked" if self.counts["blocker"] else
                  "review_required" if self.counts["manual_review"] or self.counts["warning"] else "passed")
        limitations = [
            "No network or live validation was performed. A static pass is not release readiness.",
            "Evidence references are required labels/paths/URLs; their contents and authenticity are not verified.",
            "Publication authorization, dependencies, live status/Location, content, canonical/schema/sitemap, runtime links, and monitoring require separate gates.",
            "Group redirects, language scopes, URL normalization, and opaque query/fragment targets are not simulated.",
        ]
        return {
            "schema_version": 1,
            "tool": "matrix-offline-redirect-plan-checker",
            "static_validation": {
                "status": status,
                "blocker_count": self.counts["blocker"],
                "manual_review_count": self.counts["manual_review"],
                "warning_count": self.counts["warning"],
                "info_count": self.counts["info"],
            },
            "release_readiness": {
                "ready": False,
                "status": "not_validated_live",
                "reason": "This offline checker is one guard, never a migration or release certificate.",
                "static_reviews_pending": bool(self.counts["manual_review"] or self.counts["warning"]),
                "limitations": limitations,
            },
            "findings": self.items,
            "findings_truncated": sum(self.counts.values()) > len(self.items),
            "limits": {"input_bytes": MAX_INPUT_BYTES, "records_per_array": MAX_RECORDS,
                       "expanded_proposed_rules": MAX_EXPANDED_RULES, "reported_findings": MAX_FINDINGS},
            **metadata,
        }


def _text(value, findings, location, max_length=4096):
    valid = isinstance(value, str) and bool(value.strip()) and len(value) <= max_length
    if not valid:
        findings.block("invalid_string", "Expected a nonempty bounded string.", location)
    return valid


def _origin(value, findings, location="site_origin"):
    try:
        if not isinstance(value, str) or not value or len(value) > MAX_PATH_LENGTH:
            raise ValueError("Expected an HTTPS origin string.")
        if any(c.isspace() or ord(c) < 32 for c in value) or any(c in value for c in "\\?#"):
            raise ValueError("Origin must not contain whitespace, backslashes, query, or fragment.")
        parts = urlsplit(value)
        if parts.scheme.lower() != "https" or not parts.hostname or parts.path not in ("", "/"):
            raise ValueError("Expected HTTPS scheme, a host, and no path other than optional '/'.")
        if parts.username is not None or parts.password is not None or "%" in parts.netloc:
            raise ValueError("Credentials and encoded authority syntax are forbidden.")
        port = parts.port
        host = parts.hostname.lower()
        if ":" in host:
            host = "[" + host + "]"
        return "https://" + host + ((":" + str(port)) if port is not None and port != 443 else "")
    except (ValueError, TypeError) as error:
        findings.block("invalid_origin", str(error), location)
        return None


def _path(value, findings, location):
    try:
        if not isinstance(value, str) or not value or len(value) > MAX_PATH_LENGTH:
            raise ValueError("Expected a nonempty bounded path string.")
        if not value.startswith("/") or value.startswith("//"):
            raise ValueError("A path must begin with one '/' and must not be an absolute or protocol-relative URL.")
        if any(c.isspace() or ord(c) < 32 for c in value) or any(c in value for c in "\\?#"):
            raise ValueError("Paths must not contain whitespace, control characters, backslash, query, or fragment.")
        if re.search(r"%(?![0-9a-fA-F]{2})", value):
            raise ValueError("Malformed percent escape in path.")
        decoded = unquote(value, errors="strict")
        if re.search(r"%(?:2f|5c)", value, re.I) or "\\" in decoded:
            raise ValueError("Encoded path separators require a different, explicitly reviewed plan.")
        if "//" in decoded or any(part in (".", "..") for part in decoded.split("/")):
            raise ValueError("Repeated separators and literal or encoded dot segments are not accepted.")
        if any(ord(c) < 32 or ord(c) == 127 for c in decoded):
            raise ValueError("Encoded control characters are forbidden.")
        parts = urlsplit(value)
        if parts.scheme or parts.netloc or parts.query or parts.fragment:
            raise ValueError("Only site-relative paths without query or fragment are accepted.")
        return value
    except (ValueError, TypeError, UnicodeError) as error:
        findings.block("invalid_path", str(error), location)
        return None


def _existing_target(value, origin, findings, location):
    """Normalize known local targets; keep external/query targets opaque."""
    if not _text(value, findings, location, MAX_PATH_LENGTH):
        return None
    try:
        if any(c.isspace() or ord(c) < 32 for c in value) or "\\" in value:
            raise ValueError("Existing target contains whitespace, a control character, or backslash.")
        parts = urlsplit(value)
        if value.startswith("/") and not value.startswith("//"):
            local = True
        else:
            if parts.scheme.lower() not in ("http", "https") or not parts.hostname:
                raise ValueError("Existing target must be a root-relative path or an absolute HTTP(S) URL.")
            if parts.username is not None or parts.password is not None or "%" in parts.netloc:
                raise ValueError("Credentials and encoded authority syntax are forbidden in existing targets.")
            port = parts.port
            host = parts.hostname.lower()
            if ":" in host:
                host = "[" + host + "]"
            default = 443 if parts.scheme.lower() == "https" else 80
            target_origin = parts.scheme.lower() + "://" + host + ((":" + str(port)) if port is not None and port != default else "")
            local = target_origin == origin
        if local:
            route_path = _path(parts.path or "/", findings, location)
            if route_path is None:
                return None
            graph_path = route_path if not parts.query and not parts.fragment and "?" not in value and "#" not in value else None
            return {"raw": value, "route_path": route_path, "graph_path": graph_path,
                    "comparison": graph_path or value, "graph_target": graph_path or ("@opaque:" + value)}
        return {"raw": value, "route_path": None, "graph_path": None,
                "comparison": value, "graph_target": "@external:" + value}
    except (ValueError, TypeError) as error:
        findings.block("invalid_existing_target", str(error), location)
        return None


def _under(path, prefix):
    prefix = prefix.rstrip("/")
    return not prefix or path == prefix or path.startswith(prefix + "/")


def _cycles(graph):
    """Iterative DFS; avoids recursion limits even at the documented bounds."""
    color, emitted = {}, set()
    for start in sorted(graph):
        if color.get(start):
            continue
        active, positions = [start], {start: 0}
        color[start] = 1
        stack = [(start, iter(sorted(graph.get(start, ())))) ]
        while stack:
            node, edges = stack[-1]
            target = next(edges, None)
            if target is None:
                stack.pop()
                active.pop()
                positions.pop(node, None)
                color[node] = 2
            elif color.get(target, 0) == 0:
                color[target] = 1
                positions[target] = len(active)
                active.append(target)
                stack.append((target, iter(sorted(graph.get(target, ())))))
            elif color.get(target) == 1:
                cycle = active[positions[target]:]
                pivot = min(range(len(cycle)), key=cycle.__getitem__)
                key = tuple(cycle[pivot:] + cycle[:pivot])
                if key not in emitted:
                    emitted.add(key)
                    yield list(key) + [key[0]]


def validate_plan(plan):
    f = Findings()
    if not isinstance(plan, dict):
        f.block("invalid_document", "The JSON document must be an object.")
        return f.report()
    if type(plan.get("schema_version")) is not int or plan.get("schema_version") != 1:
        f.block("invalid_schema_version", "schema_version must be the integer 1.", "schema_version")
    mode = plan.get("mode")
    if mode not in ("url_migration", "navigation_only"):
        f.block("invalid_mode", "mode must be url_migration or navigation_only.", "mode")
    origin = _origin(plan.get("site_origin"), f)
    arrays = {}
    for name in ("mappings", "pages", "existing_redirects", "replace_redirect_ids"):
        value = plan.get(name)
        if not isinstance(value, list) or len(value) > MAX_RECORDS:
            f.block("invalid_array", "Expected an array with at most %s records." % MAX_RECORDS, name)
            arrays[name] = []
        else:
            arrays[name] = value
    coverage, evidence = plan.get("coverage"), plan.get("evidence")
    if not isinstance(coverage, dict):
        f.block("invalid_coverage", "coverage must be an object.", "coverage")
        coverage = {}
    for name in COVERAGE_KEYS:
        if coverage.get(name) not in ("complete", "partial"):
            f.block("invalid_coverage", "Coverage must explicitly be complete or partial.", "coverage." + name)
    if not isinstance(evidence, dict):
        f.block("invalid_evidence", "evidence must be an object of nonempty reference strings.", "evidence")
        evidence = {}
    for name in EVIDENCE_KEYS:
        _text(evidence.get(name), f, "evidence." + name)
    mappings, pages, redirects = [], [], []
    expanded_count = 0
    for i, row in enumerate(arrays["mappings"]):
        loc = "mappings[%s]" % i
        if not isinstance(row, dict):
            f.block("invalid_mapping", "Each mapping must be an object.", loc)
            continue
        _text(row.get("page_id"), f, loc + ".page_id", 256)
        old = _path(row.get("old_path"), f, loc + ".old_path")
        new = _path(row.get("new_path"), f, loc + ".new_path")
        aliases = row.get("aliases")
        if not isinstance(aliases, list) or len(aliases) > MAX_RECORDS:
            f.block("invalid_aliases", "aliases must be a bounded array of paths.", loc + ".aliases")
            aliases = []
        checked_aliases = [_path(x, f, loc + ".aliases[%s]" % j) for j, x in enumerate(aliases)]
        if type(row.get("expected_status")) is not int or row.get("expected_status") != 301:
            f.block("invalid_status", "This Wix plan contract requires expected_status: 301.", loc + ".expected_status")
        expanded_count += 1 + len(aliases)
        mappings.append({"page_id": row.get("page_id"), "old_path": old, "new_path": new,
                         "aliases": checked_aliases, "location": loc})
    if expanded_count > MAX_EXPANDED_RULES:
        f.block("plan_limit", "Expanded old-path plus alias rules exceed the bounded limit.", "mappings", count=expanded_count)
    for i, row in enumerate(arrays["pages"]):
        loc = "pages[%s]" % i
        if not isinstance(row, dict):
            f.block("invalid_page", "Each page inventory row must be an object.", loc)
            continue
        _text(row.get("page_id"), f, loc + ".page_id", 256)
        path = _path(row.get("path"), f, loc + ".path")
        pages.append({"page_id": row.get("page_id"), "path": path})
    for i, row in enumerate(arrays["existing_redirects"]):
        loc = "existing_redirects[%s]" % i
        if not isinstance(row, dict):
            f.block("invalid_redirect", "Each existing redirect must be an object.", loc)
            continue
        _text(row.get("id"), f, loc + ".id", 256)
        source = _path(row.get("from"), f, loc + ".from")
        target = _existing_target(row.get("to"), origin, f, loc + ".to")
        options = row.get("options")
        if not isinstance(options, dict) or type(options.get("groupRedirect")) is not bool:
            f.block("invalid_redirect_options", "options.groupRedirect must be an explicit boolean.", loc + ".options")
            options = {}
        if "language" in row:
            _text(row["language"], f, loc + ".language", 100)
        redirects.append({"id": row.get("id"), "from": source, "target": target,
                          "options": options, "language": row.get("language"), "location": loc})
    for i, rid in enumerate(arrays["replace_redirect_ids"]):
        _text(rid, f, "replace_redirect_ids[%s]" % i, 256)
    if f.counts["blocker"]:
        return f.report(mode=mode, site_origin=origin, semantic_checks_performed=False)

    for name in COVERAGE_KEYS:
        if coverage[name] == "partial":
            f.add("warning", "partial_inventory", "Partial %s coverage prevents any claim of release readiness; omitted conflicts or dependencies may exist." % name,
                  "coverage." + name)
    replacements = arrays["replace_redirect_ids"]
    if len(set(replacements)) != len(replacements):
        f.block("duplicate_replacement_id", "Replacement IDs must not be duplicated.", "replace_redirect_ids")
    by_id = {}
    for row in redirects:
        if row["id"] in by_id:
            f.block("duplicate_redirect_id", "Existing redirect IDs must be unique.", row["location"], redirect_id=row["id"])
        by_id[row["id"]] = row
    for rid in replacements:
        if rid not in by_id:
            f.block("replacement_id_missing", "Explicit replacement ID is absent from the redirect snapshot.", "replace_redirect_ids", redirect_id=rid)
    if mode == "navigation_only":
        if mappings or replacements:
            f.block("navigation_only_has_url_changes", "navigation_only requires no mappings and no replacement IDs.")
        return f.report(mode=mode, site_origin=origin, semantic_checks_performed=True,
                        coverage=coverage, evidence=evidence, proposed_rule_count=0)
    if not mappings:
        f.block("empty_migration", "url_migration requires at least one mapping.", "mappings")

    pages_by_path, paths_by_id = collections.defaultdict(set), collections.defaultdict(set)
    for row in pages:
        pages_by_path[row["path"]].add(row["page_id"])
        paths_by_id[row["page_id"]].add(row["path"])
    for pid, paths in paths_by_id.items():
        if len(paths) > 1:
            f.add("manual_review", "page_inventory_multiple_paths", "A page ID has multiple inventory paths. Verify actual routes, not canonical-tag values.", page_id=pid, paths=sorted(paths))
    for path, ids in pages_by_path.items():
        if len(ids) > 1:
            f.add("manual_review", "page_inventory_ambiguous_owner", "An inventory path has multiple page IDs; ownership needs verification.", path=path, page_ids=sorted(ids))

    proposed, owners, finals, mapping_ids = {}, {}, {}, set()
    for row in mappings:
        pid, old, new, loc = row["page_id"], row["old_path"], row["new_path"], row["location"]
        if pid in mapping_ids:
            f.block("duplicate_mapping_page", "A page ID must have one migration mapping.", loc, page_id=pid)
        mapping_ids.add(pid)
        if old == new:
            f.block("no_url_change", "old_path equals new_path; use navigation_only for a navigation-only plan.", loc)
        if new in finals:
            f.block("duplicate_destination", "Separate mappings cannot claim the same final destination. Consolidation needs a different reviewed plan.", loc, destination=new, page_ids=[finals[new], pid])
        finals[new] = pid
        occupied = pages_by_path.get(new, set()) - {pid}
        if occupied:
            f.block("occupied_destination", "The final path is occupied by another page ID.", loc, destination=new, occupying_page_ids=sorted(occupied))
        known_paths = paths_by_id.get(pid, set())
        if not known_paths:
            severity = "blocker" if coverage["pages"] == "complete" else "manual_review"
            f.add(severity, "mapping_page_missing", "Mapping page ID is absent from the page inventory.", loc, page_id=pid)
        elif not known_paths.intersection({old, new}):
            f.block("mapping_page_path_mismatch", "The page inventory places this page at neither old_path nor new_path; rebase the plan on current state.", loc, current_paths=sorted(known_paths))
        for source in [old] + row["aliases"]:
            if source == "/":
                f.block("root_redirect_source_not_supported", "Wix does not support creating a redirect from the site root '/'. Root is allowed as an inventory path or final destination, not a proposed source.", loc, source=source)
            if source == new:
                f.block("alias_equals_final" if source in row["aliases"] else "source_equals_final", "A proposed redirect source equals its own final destination.", loc, source=source)
            if source in proposed:
                code = "duplicate_source" if proposed[source] == new else "conflicting_source"
                f.block(code, "A source appears more than once in the proposed rules.", loc, source=source, destinations=[proposed[source], new])
            else:
                proposed[source], owners[source] = new, pid
            occupied = pages_by_path.get(source, set()) - {pid}
            if occupied:
                f.block("occupied_source", "A proposed old path or alias belongs to another live page ID; a redirect could override that page.", loc, source=source, occupying_page_ids=sorted(occupied))
    for destination in finals:
        if destination in proposed:
            f.block("planned_destination_is_source", "A final destination is another planned redirect source, creating a chain or cycle.", destination=destination)
    for rid in replacements:
        row = by_id.get(rid)
        if row is None:
            continue
        if row["from"] not in proposed:
            f.block("replacement_source_uncovered", "Every replacement must be covered by a new direct old-path or alias rule; bare deletion is outside this contract.", redirect_id=rid, source=row["from"])
        if row["options"].get("groupRedirect") or row["language"] or set(row["options"]) - {"groupRedirect"}:
            f.add("manual_review", "replacement_scope_options_review", "A direct unscoped mapping cannot prove preservation of this replacement's group, language, or additional options.", redirect_id=rid)

    remaining = [r for r in redirects if r["id"] not in set(replacements)]
    footprint = set(proposed) | set(finals)
    exact = []
    for row in remaining:
        source, target = row["from"], row["target"]
        if row["options"].get("groupRedirect"):
            overlaps = sorted(p for p in footprint if _under(p, source))
            incoming = sorted(p for p in proposed if target["route_path"] is not None and _under(p, target["route_path"]))
            if overlaps or incoming:
                f.add("manual_review", "group_overlap", "An exact planned route overlaps a group rule or a group can feed a planned source. Prefix precedence and descendant coverage require manual review.", redirect_id=row["id"], from_path=source, overlapping_paths=overlaps, possible_incoming_paths=incoming, language=row["language"])
            continue
        if row["language"]:
            if source in footprint or target["route_path"] in proposed:
                f.add("manual_review", "language_overlap", "A language-scoped rule intersects the plan. Do not infer global coverage or precedence from this unscoped schema.", redirect_id=row["id"], language=row["language"], from_path=source, target=target["raw"])
            continue
        exact.append(row)
        if source in finals:
            f.block("destination_is_existing_redirect_source", "A final destination is an existing redirect source. Wix may remove a downstream rule when a redirect points to another redirect; resolve explicitly before execution.", redirect_id=row["id"], destination=source, existing_target=target["raw"])
        if source in proposed:
            if target["comparison"] == proposed[source]:
                f.add("info", "existing_identical_rule", "An identical exact rule already exists, including a possible native automatic rule. Reuse/read back it rather than blindly creating a duplicate.", redirect_id=row["id"], source=source, destination=proposed[source])
            else:
                f.block("existing_source_conflict", "An existing exact rule conflicts with the proposed source and is not explicitly selected for replacement.", redirect_id=row["id"], source=source, existing_target=target["raw"], proposed_target=proposed[source])
        if target["route_path"] in footprint and target["graph_path"] is None:
            f.add("manual_review", "query_fragment_target_review", "An existing query/fragment target intersects the plan; query preservation and routing are not simulated.", redirect_id=row["id"], target=target["raw"])

    graph = collections.defaultdict(set)
    for source, target in proposed.items():
        graph[source].add(target)
    existing_targets = collections.defaultdict(set)
    for row in exact:
        graph[row["from"]].add(row["target"]["graph_target"])
        existing_targets[row["from"]].add(row["target"]["comparison"])
    # Consider connected predecessors as well: a historical alias -> old -> new
    # is still a chain, even if the final path itself has no outgoing rule.
    neighbors = collections.defaultdict(set)
    for source, targets in graph.items():
        for target in targets:
            neighbors[source].add(target)
            neighbors[target].add(source)
    affected, todo = set(footprint), list(footprint)
    while todo:
        for node in neighbors[todo.pop()]:
            if node not in affected:
                affected.add(node)
                todo.append(node)
    for source, targets in existing_targets.items():
        if len(targets) > 1:
            severity = "blocker" if source in affected else "info"
            f.add(severity, "existing_conflicting_sources", "Multiple remaining exact redirect records claim one source with different destinations.", source=source, targets=sorted(targets), affects_plan=source in affected)
    for cycle in _cycles(graph):
        related = bool(set(cycle) & affected)
        f.add("blocker" if related else "info", "redirect_cycle" if related else "unrelated_existing_cycle",
              "A directed redirect cycle was found; unrelated existing defects are reported without expanding this migration's scope.", cycle=cycle[:50], cycle_nodes=len(cycle) - 1, affects_plan=related)
    for source in sorted(graph):
        for middle in sorted(graph[source]):
            if middle in graph:
                related = source in affected
                f.add("blocker" if related else "info", "redirect_chain" if related else "unrelated_existing_chain",
                      "A redirect leads to another redirect. Known aliases affecting this plan must point directly to their final destination.", source=source, via=middle, next_targets=sorted(graph[middle])[:10], affects_plan=related)

    normalized = collections.defaultdict(set)
    all_paths = footprint | set(pages_by_path) | {r["from"] for r in remaining}
    for path in all_paths:
        normalized[unquote(path).casefold().rstrip("/") or "/"].add(path)
    for spellings in normalized.values():
        if len(spellings) > 1 and spellings & footprint:
            f.add("manual_review", "normalization_ambiguity", "Relevant paths differ only by case, percent decoding, or trailing slash. Server normalization is not proven by this checker.", paths=sorted(spellings))

    return f.report(mode=mode, site_origin=origin, semantic_checks_performed=True,
                    coverage=coverage, evidence=evidence, proposed_rule_count=len(proposed),
                    replacement_count=len(set(replacements)), remaining_redirect_count=len(remaining))


def _unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("Duplicate JSON object key: " + key)
        result[key] = value
    return result


def load_plan(path):
    with path.open("rb") as stream:
        raw = stream.read(MAX_INPUT_BYTES + 1)
    if len(raw) > MAX_INPUT_BYTES:
        raise ValueError("Input exceeds the %s-byte bound." % MAX_INPUT_BYTES)
    return json.loads(raw.decode("utf-8-sig"), object_pairs_hook=_unique_object,
                      parse_constant=lambda value: (_ for _ in ()).throw(ValueError("Non-JSON numeric constant: " + value)))


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("plan", type=Path)
    parser.add_argument("--out", type=Path, help="Optional new report file; existing files are never overwritten.")
    args = parser.parse_args(argv)
    try:
        report = validate_plan(load_plan(args.plan))
    except (OSError, UnicodeError, ValueError, RecursionError) as error:
        f = Findings()
        f.block("input_error", type(error).__name__ + ": " + str(error))
        report = f.report(semantic_checks_performed=False)
    report["input_file"] = str(args.plan.resolve())
    if args.out:
        try:
            # Exclusive creation is also safe against an existence-check race.
            with args.out.open("x", encoding="utf-8") as stream:
                stream.write(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
        except OSError as error:
            report["findings"].append({"severity": "blocker", "code": "output_write_refused",
                                       "message": "Report output was not written: " + str(error)})
            report["static_validation"]["status"] = "blocked"
            report["static_validation"]["blocker_count"] += 1
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 1 if report["static_validation"]["blocker_count"] else 0


if __name__ == "__main__":
    raise SystemExit(main())
