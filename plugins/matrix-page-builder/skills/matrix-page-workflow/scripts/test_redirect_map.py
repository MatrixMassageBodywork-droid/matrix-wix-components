"""Meaningful offline tests. Temporary CLI fixtures are removed automatically."""

import contextlib
import copy
import io
import json
from pathlib import Path
import tempfile
import unittest

import check_redirect_map as checker


HERE = Path(__file__).resolve().parent


def plan():
    example = HERE / "redirect-plan.example.json"
    if not example.is_file():
        example = HERE.parent / "assets" / "migration" / "redirect-plan.example.json"
    return json.loads(example.read_text())


def rule(rid, source, target, group=False, language=None):
    value = {"id": rid, "from": source, "to": target, "options": {"groupRedirect": group}}
    if language is not None:
        value["language"] = language
    return value


class RedirectPlanTests(unittest.TestCase):
    def check(self, value):
        result = checker.validate_plan(value)
        self.assertFalse(result["release_readiness"]["ready"])
        return result

    def assert_code(self, result, code):
        self.assertIn(code, {x["code"] for x in result["findings"]}, result)

    def assert_blocked(self, value, code):
        result = self.check(value)
        self.assertEqual(result["static_validation"]["status"], "blocked")
        self.assert_code(result, code)
        return result

    def test_safe_example_replaces_alias_and_flattens_chain(self):
        result = self.check(plan())
        self.assertEqual(result["static_validation"]["status"], "passed")
        self.assertEqual(result["proposed_rule_count"], 2)
        self.assertEqual(result["release_readiness"]["status"], "not_validated_live")

    def test_existing_identical_automatic_rule_is_reusable(self):
        p = plan()
        p["existing_redirects"].append({**rule("automatic", "/spa/waxing", "/waxing"), "source": "PAGE_SLUG_RENAME"})
        result = self.check(p)
        self.assertEqual(result["static_validation"]["status"], "passed")
        self.assert_code(result, "existing_identical_rule")

    def test_identical_same_origin_absolute_target_is_reusable(self):
        p = plan()
        p["existing_redirects"].append(rule("automatic", "/spa/waxing", "https://www.example.com/waxing"))
        self.assertEqual(self.check(p)["static_validation"]["status"], "passed")

    def test_partial_coverage_requires_review_and_explicitly_denies_readiness(self):
        p = plan()
        p["coverage"] = {key: "partial" for key in checker.COVERAGE_KEYS}
        result = self.check(p)
        self.assertEqual(result["static_validation"]["status"], "review_required")
        warnings = [x for x in result["findings"] if x["code"] == "partial_inventory"]
        self.assertEqual(len(warnings), 3)
        self.assertTrue(all("prevents any claim of release readiness" in x["message"] for x in warnings))

    def test_missing_replacement_id(self):
        p = plan(); p["replace_redirect_ids"].append("does-not-exist")
        self.assert_blocked(p, "replacement_id_missing")

    def test_replacement_source_must_have_new_direct_rule(self):
        p = plan(); p["mappings"][0]["aliases"] = []
        self.assert_blocked(p, "replacement_source_uncovered")

    def test_existing_source_conflict_requires_explicit_replacement(self):
        p = plan(); p["replace_redirect_ids"] = []
        self.assert_blocked(p, "existing_source_conflict")

    def test_incoming_undeclared_alias_cannot_be_false_safe(self):
        p = plan(); p["mappings"][0]["aliases"] = []; p["replace_redirect_ids"] = []
        self.assert_blocked(p, "redirect_chain")

    def test_destination_redirect_source_is_blocked_even_when_it_points_elsewhere(self):
        p = plan(); p["existing_redirects"].append(rule("downstream", "/waxing", "/third"))
        self.assert_blocked(p, "destination_is_existing_redirect_source")

    def test_bare_deletion_of_downstream_rule_is_not_a_replacement(self):
        p = plan(); p["existing_redirects"].append(rule("downstream", "/waxing", "/third")); p["replace_redirect_ids"].append("downstream")
        self.assert_blocked(p, "replacement_source_uncovered")

    def test_occupied_destination_other_page(self):
        p = plan(); p["pages"].append({"page_id": "another-page", "path": "/waxing"})
        self.assert_blocked(p, "occupied_destination")

    def test_occupied_alias_other_page(self):
        p = plan(); p["pages"].append({"page_id": "another-page", "path": "/old-waxing"})
        self.assert_blocked(p, "occupied_source")

    def test_same_page_already_at_destination_is_not_another_page_collision(self):
        p = plan(); p["pages"][-1]["path"] = "/waxing"
        p["existing_redirects"].append(rule("automatic", "/spa/waxing", "/waxing"))
        self.assertEqual(self.check(p)["static_validation"]["status"], "passed")

    def test_mapping_page_missing_or_unexpected_current_path(self):
        p = plan(); p["pages"] = p["pages"][:-1]
        self.assert_blocked(p, "mapping_page_missing")
        p = plan(); p["pages"][-1]["path"] = "/unexpected"
        self.assert_blocked(p, "mapping_page_path_mismatch")

    def test_duplicate_sources_and_duplicate_mapping_destinations(self):
        p = plan(); p["mappings"][0]["aliases"].append("/spa/waxing")
        self.assert_blocked(p, "duplicate_source")
        p = plan(); p["pages"].append({"page_id": "second", "path": "/second"})
        p["mappings"].append({"page_id": "second", "old_path": "/second", "new_path": "/waxing", "aliases": [], "expected_status": 301})
        self.assert_blocked(p, "duplicate_destination")

    def test_conflicting_alias_sources(self):
        p = plan(); p["pages"].append({"page_id": "second", "path": "/second"})
        p["mappings"].append({"page_id": "second", "old_path": "/second", "new_path": "/second-new", "aliases": ["/old-waxing"], "expected_status": 301})
        self.assert_blocked(p, "conflicting_source")

    def test_no_op_and_alias_equal_final(self):
        p = plan(); p["mappings"][0]["new_path"] = "/spa/waxing"
        self.assert_blocked(p, "no_url_change")
        p = plan(); p["mappings"][0]["aliases"].append("/waxing")
        self.assert_blocked(p, "alias_equals_final")

    def test_wix_root_source_forbidden_but_inventory_and_destination_root_allowed(self):
        p = plan(); p["mappings"][0]["aliases"].append("/")
        self.assert_blocked(p, "root_redirect_source_not_supported")
        p = plan(); p["mappings"][0]["old_path"] = "/"; p["pages"][-1]["path"] = "/"
        self.assert_blocked(p, "root_redirect_source_not_supported")
        p = plan(); p["pages"] = [row for row in p["pages"] if row["page_id"] != "home-page"]
        p["pages"][-1]["path"] = "/"; p["mappings"][0]["new_path"] = "/"
        self.assertEqual(self.check(p)["static_validation"]["status"], "passed")

    def test_cycle_and_chain_between_planned_routes(self):
        p = plan(); p["existing_redirects"] = []; p["replace_redirect_ids"] = []
        p["mappings"] = [{"page_id": "a", "old_path": "/a", "new_path": "/b", "aliases": [], "expected_status": 301},
                         {"page_id": "b", "old_path": "/b", "new_path": "/a", "aliases": [], "expected_status": 301}]
        p["pages"] = [{"page_id": "a", "path": "/a"}, {"page_id": "b", "path": "/b"}]
        result = self.assert_blocked(p, "redirect_cycle")
        self.assert_code(result, "redirect_chain")

    def test_unrelated_existing_chain_is_reported_without_expanding_scope(self):
        p = plan(); p["existing_redirects"] += [rule("u1", "/unrelated-a", "/unrelated-b"), rule("u2", "/unrelated-b", "/unrelated-c")]
        result = self.check(p)
        self.assertEqual(result["static_validation"]["status"], "passed")
        self.assert_code(result, "unrelated_existing_chain")

    def test_group_overlap_is_manual_not_false_complete_or_blocker(self):
        p = plan(); p["existing_redirects"].append(rule("group", "/spa", "/services", group=True))
        result = self.check(p)
        self.assertEqual(result["static_validation"]["status"], "review_required")
        self.assertEqual(result["static_validation"]["blocker_count"], 0)
        self.assert_code(result, "group_overlap")

    def test_group_prefix_boundary_and_incoming_group(self):
        p = plan(); p["existing_redirects"].append(rule("group", "/spa-other", "/services", group=True))
        self.assertEqual(self.check(p)["static_validation"]["status"], "passed")
        p = plan(); p["existing_redirects"].append(rule("group", "/historical", "/spa", group=True))
        self.assert_code(self.check(p), "group_overlap")

    def test_language_overlap_is_manual_review(self):
        p = plan(); p["existing_redirects"].append(rule("fr-rule", "/spa/waxing", "/french-destination", language="fr"))
        result = self.check(p)
        self.assertEqual(result["static_validation"]["status"], "review_required")
        self.assert_code(result, "language_overlap")

    def test_replaced_language_or_options_are_not_silently_preserved(self):
        p = plan(); p["existing_redirects"][0]["language"] = "fr"
        p["existing_redirects"][0]["options"]["customOption"] = True
        result = self.check(p)
        self.assertEqual(result["static_validation"]["status"], "review_required")
        self.assert_code(result, "replacement_scope_options_review")

    def test_query_fragment_existing_target_is_not_ignored(self):
        p = plan(); p["existing_redirects"].append(rule("query", "/historic-tracked", "/spa/waxing?ref=campaign"))
        self.assert_code(self.check(p), "query_fragment_target_review")

    def test_case_or_slash_ambiguity_requires_manual_review(self):
        p = plan(); p["existing_redirects"].append(rule("slash", "/waxing/", "/elsewhere"))
        result = self.check(p)
        self.assertEqual(result["static_validation"]["status"], "review_required")
        self.assert_code(result, "normalization_ambiguity")

    def test_navigation_only_prohibits_mapping_and_replacement(self):
        p = plan(); p["mode"] = "navigation_only"
        self.assert_blocked(p, "navigation_only_has_url_changes")
        p["mappings"] = []; p["replace_redirect_ids"] = []
        self.assertEqual(self.check(p)["static_validation"]["status"], "passed")

    def test_malformed_schema_types_and_missing_evidence(self):
        for change in (lambda p: p.update(schema_version=True), lambda p: p.update(mappings={}),
                       lambda p: p["mappings"][0].update(expected_status=302),
                       lambda p: p["existing_redirects"][0].update(options={"groupRedirect": "false"}),
                       lambda p: p["evidence"].update(checkpoint="")):
            with self.subTest(change=change):
                p = plan(); change(p)
                self.assertEqual(self.check(p)["static_validation"]["status"], "blocked")
        self.assertEqual(self.check([])["static_validation"]["status"], "blocked")

    def test_invalid_origins_and_paths(self):
        for value in ("http://example.com", "https://user:pass@example.com", "https://example.com/path", "https://example.com?x=1"):
            with self.subTest(origin=value):
                p = plan(); p["site_origin"] = value
                self.assert_blocked(p, "invalid_origin")
        for value in ("https://example.com/new", "//evil.example/new", "/new?x=1", "/new#faq", "/../new", "/%2e%2e/new", "/a%2Fb", "/a\\b", "/bad%zz", "/new path"):
            with self.subTest(path=value):
                p = plan(); p["mappings"][0]["new_path"] = value
                self.assert_blocked(p, "invalid_path")

    def run_cli(self, args):
        output = io.StringIO()
        with contextlib.redirect_stdout(output):
            code = checker.main(args)
        return code, json.loads(output.getvalue())

    def test_cli_malformed_json_duplicate_keys_and_missing_file(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "plan.json"
            for source in ('{"schema_version":', '{"schema_version":1,"schema_version":2}', '{"value":NaN}'):
                path.write_text(source)
                code, result = self.run_cli([str(path)])
                self.assertEqual(code, 1)
                self.assert_code(result, "input_error")
            code, result = self.run_cli([str(Path(directory) / "missing.json")])
            self.assertEqual(code, 1)
            self.assertFalse(result["release_readiness"]["ready"])

    def test_cli_safe_output_and_refusal_to_overwrite(self):
        with tempfile.TemporaryDirectory() as directory:
            source, output = Path(directory) / "plan.json", Path(directory) / "report.json"
            source.write_text(json.dumps(plan()))
            code, result = self.run_cli([str(source), "--out", str(output)])
            self.assertEqual(code, 0)
            self.assertEqual(json.loads(output.read_text()), result)
            original = output.read_bytes()
            code, result = self.run_cli([str(source), "--out", str(output)])
            self.assertEqual(code, 1)
            self.assertEqual(output.read_bytes(), original)
            self.assert_code(result, "output_write_refused")

    def test_bounds_and_input_immutability(self):
        p = plan(); original = copy.deepcopy(p); self.check(p); self.assertEqual(p, original)
        p["pages"] = p["pages"] * (checker.MAX_RECORDS // len(p["pages"]) + 1)
        self.assert_blocked(p, "invalid_array")
        with tempfile.TemporaryDirectory() as directory:
            source = Path(directory) / "large.json"
            source.write_bytes(b" " * (checker.MAX_INPUT_BYTES + 1))
            code, result = self.run_cli([str(source)])
            self.assertEqual(code, 1)
            self.assert_code(result, "input_error")


if __name__ == "__main__":
    unittest.main(verbosity=2)
