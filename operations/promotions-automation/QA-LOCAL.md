# Local source verification

These checks verify prepared code using local mocks. They are not evidence of Google trigger execution, native Wix placement, public publication, visual layout or live synchronization.

Verified suites before this consolidated source assembly:

- Banner/shared coordinator/UI/backend: 34 checks passed, including the actual companion Cyber worker, automatic single/paste edits, cross-tab pending-generation draining after lock timeout, bounded runtime pending status, private-draft/live routing, backend route/mode isolation, exact readback, master OFF, schedule selection, polling, timeout recovery and stale initialization cancellation.
- Cyber worker: 19 checks passed for workbook/range routing, included-row validation, unchecked-row removal, exact readback after ambiguous writes, private automatic preview, live-mode switching, destination validation, next-year reuse and Central DST boundaries.
- Cyber backend: 8 checks passed for authentication, mode/record isolation, malformed input rejection, revision guards, idempotency and empty snapshots.
- Cyber polling: 5 checks passed for normal reads, stalled-read recovery, ignored late results, private-preview reads and one-shot server rendering.

The original 38 core tests are preserved in the historical package and current banner source. They were not rerun because the core validation/selection source was unchanged.

Run from repository root:

```sh
MATRIX_CYBER_SOURCE=pages/campaigns/cyber-monday/google/CyberMondayOffers.gs node --test operations/promotions-automation/banner/tests/automation.test.cjs
node operations/promotions-automation/tests/cyber/cyber-automation.test.cjs
node operations/promotions-automation/tests/cyber/cyber-backend.test.cjs
node operations/promotions-automation/tests/cyber/cyber-polling.test.cjs
```

Additional final backend checks, if included in banner/tests, are described in banner/INTEGRATION.md. Live acceptance and any unresolved checks must be recorded in the separate verified release receipt. Source tests do not waive those requirements.
