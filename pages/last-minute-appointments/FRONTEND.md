# MATRIX Last-Minute Appointments — frontend review 4

Status: DESIGNED / STATIC CHECKED / UNIT TESTED. NOT INSTALLED, NOT PUBLISHED. The live within-24-hour availability source remains a separate dependency. The proof is illustrative.

## Files to review

- `review-4/preview.html`: self-contained noindex interactive proof. Includes clearly labelled examples, service filters, preview-only request dialog, empty state and connection-unavailable state. It never opens or sends a real SMS. Its sample clock is fixed to 9 a.m. Central on December 7, 2026. The displayed examples are not Square appointments.
- `review-4/renderer.js`: candidate production custom element. No illustrative fixture, no provider/customer records, no credential and no assumed endpoint. Defaults to zero specific openings and a generic text-to-check link.
- `body.html`, `style.css`, `runtime.js`, `page-config.json`: source. The regular online booking URL is from the live Square location-booking profile.
- `review-4/WIX_SEO_SNIPPET_CANDIDATE.js`: merge candidate, not a replacement for unknown page code. Crawlable static copy excludes volatile example appointments.
- `review-4/faq-schema.json`: four FAQs derived from visible copy, to merge once into native SEO only after inventory.
- `runtime.test.cjs`: eight meaningful contract/privacy/time-boundary unit tests.
- `assets/matrix-bodywork-approved.jpg`: exact existing approved logo; source blob SHA `c11494792ecce1e47a796b61f47c7319fb6a57d8`, existing repository path `pages/massage/deep-tissue/assets/matrix-bodywork-approved.jpg`. The production asset URL remains `https://static.wixstatic.com/media/e4cc43_c35a32fb07bc4445bb822ed185350e25~mv2.jpg`.

## Proposed identity

- Menu label: **Last-Minute Appointments**.
- Slug: `/last-minute-appointments-salem-wi` (proposed; inventory/conflict check required).
- Custom element tag: `matrix-last-minute-page`.
- Element ID: `matrixLastMinutePage`.
- Public groups: Massage, Facials, Head Spa, Lashes. Provider names never appear in cards or request messages.
- Recipient: `+12629399325` (business public text-to-book number).
- Display timezone: `America/Chicago` regardless of a visitor’s device timezone.

## Data contract

Set the custom element’s `availability-data` attribute to JSON from the verified server-side adapter:

```json
{
  "status": "ok",
  "generatedAt": "2026-12-07T15:00:00Z",
  "expiresAt": "2026-12-07T15:02:00Z",
  "timezone": "America/Chicago",
  "slots": [
    {
      "id": "opaque-public-slot-id",
      "serviceKey": "facials-custom-facial-60",
      "serviceName": "Custom Facial",
      "family": "facials",
      "durationMinutes": 60,
      "startAt": "2026-12-07T17:15:00Z",
      "requestDeadlineAt": "2026-12-07T17:15:00Z"
    }
  ]
}
```

This is a contract example, not availability. Only documented envelope/slot keys are accepted. `requestDeadlineAt` is optional and defaults to the appointment start. The backend may supply an earlier business-approved request cutoff; a deadline later than the start is rejected. `status: unavailable` must have `slots: []`.

The client rejects missing or malformed timestamps, the wrong timezone, extra provider/customer fields, a response generated more than five seconds into the client’s future, responses older than 120 seconds, lifetimes exceeding 120 seconds, more than 1000 slots, invalid service durations and service keys, labels, family or durations that do not match the 27-entry public service allowlist. Rendered strings use text nodes, not HTML interpolation. The authoritative server must still project a public allowlist and validate all calendar evidence; client checks cannot prove calendar correctness.

The client hides starts at or before now, later than exactly now + 24 hours, or past their request deadline. It deduplicates identical service/start/duration combinations while keeping distinct service alternatives at the same time. One-second expiry checks remove times that become too late; an immediate click check also prevents using a stale button. Slot clicks never remove or hold availability and never create Square bookings.

## Refresh integration

The component emits `matrix-availability-refresh` on mount, every 60 seconds while the document is visible and when the page becomes visible again. The Wix page bridge should respond by getting a fresh sanitized envelope and setting `availability-data`. It must additionally load data on its own page-ready handler because the initial component event can precede event registration.

Optional `feedUrl` JavaScript property accepts only an explicit HTTPS URL on the same origin. It fetches with no credentials, no cache and an eight-second timeout, parses at most 512 KiB of response text, then uses the same validation. There is no default endpoint and no direct Square access from the browser. For Wix, the page bridge/attribute path is the intended integration unless a verified public endpoint is chosen.

Events:

| Event | Meaning | Public detail |
| --- | --- | --- |
| `matrix-ready` | Candidate renderer mounted | `version` |
| `matrix-availability-refresh` | Fresh envelope requested | Empty object |
| `matrix-availability-resize` | Cards/FAQ state changed body height | `height` |
| `matrix-appointment-request` | Customer activated a currently valid text link | `slotId`, `serviceKey`, `startAt` |

`matrix-appointment-request` is not evidence of a sent text or confirmed booking. No analytics or message transmission are installed by this component.

## Text requests and desktop fallback

Each time button composes the specific service, duration, full Central date/time, a customer-name blank and a question asking whether the appointment remains available. The customer must tap Send in their own text app. Confirmation is provided by Matrix’s reply. The component never sends a message through a connector.

Apple devices receive the commonly supported `sms:number&body=` URI; other devices receive `sms:number?body=`. Real iPhone/Android text-app behavior has NOT been tested here. Every time also has **Copy request**. If clipboard access is unavailable, a selectable request-text dialog appears; the business number remains visible.

## QA performed and still required

Performed:

- Official skill builder static checks: one H1, unique IDs, safe static links, correct logo, scoped CSS, four visible FAQs, no production base64 assets.
- Node syntax check for runtime and candidate renderer.
- Eight Node unit tests: sanitizer and service SMS; private/unknown data rejection; stale/future/long-lifetime responses; exact24h/deadline boundaries; deduplication/family filtering; empty vs unavailable state; 648-slot capacity; mismatched service identity and seasonal cutoff.

Not performed in this frontend task:

- Visual/browser/DOM QA. Local Playwright package exists but both its bundled Chromium and the launcher’s underlying Chromium binary are missing. Parent agent may test using the separate authorized preview surface.
- Native Wix installation, full-width dimensions, mobile branch, SEO save/readback, menu integration or publication.
- Live Square availability, calendar completeness, refresh-on-booking/removal, device SMS or real messages.

Required visual widths: 320, 390, 1280, 1440, 1920. Check no horizontal overflow, whole logo visible, no clipped buttons, one H1, filtering, all four FAQs, copy fallback, stale suppression and footer flow. Do not claim proof screenshots verify the live site.

## Reproduction

Run the installed skill builder into a new `build-static-review-4` directory, then run `build_dynamic.py` into a new `review-4` directory. Both intentionally refuse to overwrite an existing directory. For a further review, use a fresh revision directory. Root may apply a documented targeted patch to this uninstalled candidate and update the manifest.

Do not install `preview.html` or its illustrative fixtures into Wix. Preserve the existing shared header/footer and all unrelated page code; the new menu entry is the only requested shared-navigation change.

## Review 2 correction

Review 2 replaced review 1; both remain preserved as history. Review 4 is now the current candidate. Production no longer contains any provider-name literals: a neutral public allowlist is generated from `service-map.candidate.json`, retaining only key, label, family, duration and the existing seasonal expiry. No Square variation IDs, staff IDs, transition times or private membership are shipped in that allowlist. The request-copy heading is now “Choose a time. Send a text.” The schema ceiling is 1000 slots and the HTTP/attribute body ceiling is 512 KiB. Backend selection must fail closed if its response exceeds either agreed bound; it must never silently truncate an authoritative set.

## Review 3 targeted correction

Historical review-3 renderer is retained in `review-3/renderer.js`. This correction is based on native Wix draft evidence from the root agent; it changes no visible copy, service allowlist, phone target, scheduling rules, body HTML, SEO snippet or FAQ schema. Review 2 stays immutable.

1. The custom-element host selector adds `align-self:flex-start; min-height:0` while retaining `display:block; width:100%; height:auto`. This keeps the element itself from stretching to the height of Wix’s flex parent. No ancestor styles or native wrappers are modified. Root observed at native mobile width 320: body height 2974.5625 px, host height 3140 px, and a flex parent retaining the prior height. Review 3 must still be checked in that exact native context; the correction cannot by itself prove the external native section resized.
2. The single UMD export branch now always also assigns the runtime to its browser-global reference. This fixes the locally reproduced CommonJS-wrapper visibility failure while preserving CommonJS exports for tests.
3. The CTA icon spans, empty-state arrow and dynamic time-action label use `Arial,sans-serif` for their glyphs. Other typography is unchanged. This targets the observed missing upward-right arrow glyph in Wix.

Validation after this correction: official static builder passed, renderer syntax passed, and all 15 frontend/bootstrap/cross-module contract tests passed. The four bootstrap checks cover the old wrapper reproduction, corrected plain and CommonJS execution, and byte preservation of body/SEO/FAQ. The eight runtime checks and three contract checks also passed. Backend files were unchanged and their separate unit suite was not rerun.

Root reported review-2 draft verification at desktop width 1348: loaded renderer, one H1, approved logo natural width 2048, zero advertised times, five working service filters and four expanding/collapsing FAQs. Native mobile width was corrected to 320 at x=0, y=62. The draft main-menu entry was placed after Book Now. These are review-2/root observations, not proof of review-3 installation or production publication.

Subsequent review-3 native observations are recorded in the review-4 section below. No browser or live application was touched by the local review-3 correction task.

## Review 4 decorative-arrow correction

Current renderer: `review-4/renderer.js`. Root verified that review 3 loads from its immutable Server URL in Wix. At desktop width 1348, host/body/native custom element/section measured 2718 px with no top or bottom gap. At native mobile width 320, review 3 correctly made its own host match the 2974.5625 px body height; the outer native element still measured 3140 px and the native section 3180 px. Root planned to set those native heights to 2975 px and test FAQ reflow. These are reported draft observations, not publication.

The diagonal-arrow character still appeared as a missing-glyph square despite the scoped Arial fallback. Review 4 removes that font dependency with CSS borders and a rotated line. The static body remains byte-identical: the existing decorative arrow spans in SMS buttons, the regular-booking FAQ link and the empty-state mark have their glyph suppressed with `font-size:0` and draw their arrow using pseudo-elements. The hero’s working down-arrow is unchanged. Dynamic time buttons keep the same “Text to request” wording and add an empty `aria-hidden` CSS-arrow span. No message copy, SMS URI, feed logic, service allowlist, deadline or scheduling behavior changes. No new library or image is used.

Review 2 and review 3 are preserved. Body HTML, SEO snippet and FAQ JSON remain byte-identical to review 3. The review-3 own-host flex alignment/min-height and UMD correction stay in place.

Verification: official static build, renderer syntax and all 15 existing frontend/bootstrap/contract checks pass. Native review-4 arrow appearance, mobile/desktop height and FAQ reflow must be verified by root after switching the existing custom element to the exact committed renderer. This local task did not access a browser or mutate any remote application.
