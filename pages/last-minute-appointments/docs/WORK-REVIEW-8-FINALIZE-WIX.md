# FACIAL WEB SEO PW — LAST-MINUTE APPOINTMENTS
## Deterministic Work execution: finish existing Wix page, preview, conditional release

**Work assignment type:** Exact native Wix Classic Editor operations only. This is not an invitation to research, design, troubleshoot architecture, rebuild the page, edit Square, generate a separate demo, or invent a booking feed.

**User approval:** "finish the fucking page to reflect the new things we discussed." The user also earlier asked to publish the page for live testing. **Only a tested, content-correct, reconcilable site revision is within release scope; do not release unknown unrelated site drafts.** The user accepted a *request-only* first version and understands that Square personal blocks and some recurring appointments may not be reflected. Do not claim that an automatic Square time feed exists.

### Current authoritative read-before-execution references

- Latest project checkpoint: https://docs.google.com/document/d/1UMJ1VnfGs1OhQDq4P2yBmi3fUgsX0z-MPtYijydZbv8/edit
- Previous native saved-draft evidence: https://github.com/MatrixMassageBodywork-droid/matrix-wix-components/blob/c236a9fef181cebf293956a2083f977b2ca5759d/pages/last-minute-appointments/docs/FINAL-RECEIPT.md
- Recovery & prepayment SOP (supersedes earlier handoff): https://github.com/MatrixMassageBodywork-droid/matrix-wix-components/blob/46b7320d4246146fef5e6f56a345a3f8e1515cbb/pages/last-minute-appointments/docs/RECOVERY-PREPAYMENT-R7.md
- Protected published holiday release: https://docs.google.com/document/d/1fvwEjXtE0TG03TVvnaMOmu7k09X5GRI6K0kMmmaLXR8/edit
- Protected promotion operations: https://docs.google.com/document/d/1khWf1gV0ifX5yTUDV_B-Lbi33U9IoyiKsw-h--kehxs/edit

The above are source constraints, not requests to change unrelated Wix content. Where old instructions say Review 6/7 is current, Review **8** below supersedes them solely for the page renderer, matching SEO body and interactive fallback.

### Approved page behavior to read back

Page: **Last-Minute Appointments** at slug `last-minute-appointments-salem-wi`, existing page **p8iyg**. Top-level menu item directly after **BOOK NOW**, before **MASSAGE THERAPY SERVICES**. Six filters: **All services**, **Massage**, **Facials**, **Head Spa**, **Lashes**, **Sauna**, **Red Light**.

Customer-visible category cards (never show detailed variations or staff): **Massage Openings, Facial Openings, Head Spa Openings, Lash Openings, Sauna Openings, Red Light Openings**. When a valid live snapshot is absent, show all six cards with **Request a time** buttons and no invented start-time labels. Each category's `sms:+12629399325` body identifies the generic category and leaves the customer date/time and name to fill in. The recovery messages request a **Square payment link only after owner preliminary approval** and state payment is required before final confirmation. Nothing is booked, charged or sent by tapping the page itself. All texts state confirmation is necessary; unattended self-exit is not guaranteed.

When a future valid source is connected (NOT IN THIS WORK ASSIGNMENT), show at most **three distinct starts per America/Chicago local day across the four standard categories**, and up to **three each per day for Sauna and Red Light**; applying category filters does not expose more than those caps. Recovery treatments last 30 minutes in a different room and can begin during a 15-minute massage handoff only when safe setup and complete room occupancy are confirmed by Matrix. The known source currently lacks a secure live website data feed; do not mock actual appointments in the public page.

### Step 1 — Read-only identity and site-history preflight

1. Open the EXISTING Wix Classic editor for site `cdec8df6-d518-4859-9f1e-f06bf5346d41`, editor document `a276c9bf-bc17-4680-959b-a24ebe7370f6`. Existing editor URL used at the last verified checkpoint:
`https://danelleborglin-mysite.editor.wix.com/html/editor/web/renderer/edit/a276c9bf-bc17-4680-959b-a24ebe7370f6?metaSiteId=cdec8df6-d518-4859-9f1e-f06bf5346d41`.
2. Confirm **Matrix Massage & Bodywork**, domain matrixmassage.net and active page `p8iyg`; check existing section `comp-mxbcvwc1`, custom element `comp-mxbcznea / #matrixLastMinutePage`, tag `matrix-last-minute-page`, element stretch, and main-menu placement. If absent or identities differ, STOP; do not create another page or replace an unrelated component.
3. Open Wix **Site → Site History**. Capture actual latest **saved** and **published** revision IDs, times, and which versions can be previewed. Earlier checkpoint was saved **1502** and published **1485**; those are historical, not assertions about the current Wix state. Confirm any other unpublished revisions pre-dating the page: saved **1490** (December 5, 10:21 PM Central) existed before this task. **Do not restore** 1485 or 1490. Treat newer legitimate edits as concurrent changes, not license to discard them.
4. Open custom element **Choose Source** and verify current Server URL and tag without changing them. Expected historical saved source:
`https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@447874d5de9ddf30ce82aa0fcc51be62545b7b5d/pages/last-minute-appointments/review-4/renderer.js`.
Do not overwrite unexpected source/configuration.

### Step 2 — Immutable Review-8 source integrity gate, before changing the site

1. Target exact GitHub commit **4577125e971c4663832e1bf02fcf71ee4652ff46** and renderer path `pages/last-minute-appointments/review-8/renderer.js`.
2. **Exact new Server URL**:
`https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@4577125e971c4663832e1bf02fcf71ee4652ff46/pages/last-minute-appointments/review-8/renderer.js`
3. Review-8 renderer Git blob **18d2342d31d4becc73f15a8b43c78c74b1335df2**, 46,519 JavaScript characters (this is a character count, NOT a claimed byte count). Retrieve candidate over HTTPS twice, ensure HTTP 200 and JavaScript Content-Type; assert response bytes identical. Compute Git blob hash of downloaded file (`git hash-object <file>`) and require exact match to the above. Record SHA-256 and bytes for both downloads, although their expected SHA-256 is not independently verified before this live step.
4. On failed/non-JS/mismatched CDN response, STOP without editing Wix; do not substitute a mutable branch URL or a guessed hosting provider. No source switch is authorized without this integrity proof.

### Step 3 — Existing page only: small save checkpoints

1. In page `p8iyg`, select existing `#matrixLastMinutePage`, open **Choose Source** and change ONLY Server URL to the exact Review-8 URL above. Keep `matrix-last-minute-page` tag, element ID, section IDs, positions, native height/stretch, margins and mobile design. Save ONE small draft checkpoint, reopen settings and read back exact source URL/tag. On timeout verify persistence before retry.
2. Open existing `p8iyg` Velo page code. Verify the `$w("#matrixLastMinutePage").seoMarkup` assignment still matches its previously read-back saved Review-4 value. Replace only that assignment/body from immutable:
`https://github.com/MatrixMassageBodywork-droid/matrix-wix-components/blob/4577125e971c4663832e1bf02fcf71ee4652ff46/pages/last-minute-appointments/review-8/WIX_SEO_SNIPPET_CANDIDATE.js`
**Do not paste an extra onReady wrapper, duplicate existing initialization, change analytics, imports or another page.** Source file Git blob **a4e8e3990e9303833dd6558f633faef87684ca2c**. Save ONE small checkpoint, reopen code and verify exact source snippet. If page code has any unrecognized differences, STOP before mutation.
3. Keep current page title **Last-Minute Appointments in Salem, WI | Matrix Massage & Bodywork** and slug exactly unchanged. Update only this page's native meta description, if needed:
`Last-minute massage, facial, head spa, lashes, sauna and red light requests in Salem, WI. Choose a service and text Matrix to request a time; confirmation required.`
Save/read back without touching other pages. Existing four FAQ questions and the native `Last-Minute Appointments FAQ` entry remain unchanged; do not create another FAQ schema.

### Step 4 — Wix draft QA, no demo and no sends

1. Open existing Wix **Preview** (draft only). With no live feed/data attribute installed, confirm **exactly six visible category cards** on All services and no fabricated time strings. Click **Massage** filter: only Massage Openings appears. Click **Sauna**: only Sauna Openings; click **Red Light**: only Red Light Openings. Return All services: all six. Check all four FAQs expand/collapse.
2. For each fallback category CTA, verify target phone `+12629399325`; message has category, blank customer name and preferred date/time. Recovery CTA also requests Square payment link AFTER preliminary owner approval. If an SMS composer opens during testing, NEVER press Send. Test desktop **Copy request** and verify correct category text without distributing it.
3. Verify the approved Matrix logo, one H1, no provider names/service-subtype cards, no clipped CTA labels, no horizontal scrolling or extra footer gap. Inspect actual native Wix **320px mobile** and measured desktop 1348px; if supported, also inspect 390, 1280 and 1440 CSS pixels at 100% browser zoom. Record actual dimensions rather than approximations.
4. Browser refresh/polling should leave category cards visible despite absent/stale feed. Specific start-time cards remain **NOT TESTED** in Wix until a genuine backend feed is installed; independent JS tests are evidence for selection but not live booking proof. Never inject sample appointments into Wix draft or live site.
5. Confirm sitewide protected elements Home, Booking links, Facials, Head Spa, Lashes, Gift Cards, holiday/Christmas, Cyber Monday and Black Friday pages still display their expected published functions/content, and current promotional gates/black-Friday-disabled state have not changed. Work does not toggle those gates.

### Step 5 — Unrelated draft audit and conditional Publish, already owner-requested for live testing

1. Wix **Publish** is SITEWIDE. Before releasing, inspect differences between current saved draft and currently published site for Home, global header/menu/footer, Massage/Facial/Head Spa/Lashes/Gift Cards, holiday, Cyber and Black Friday. In particular compare saved **1490** (the page-free pre-task baseline) with published **1485** in Site History previews, without Restore. Use snapshots/element contents; any unclassified pre-existing change is a STOP condition.
2. If all pre-existing differences are either already approved in current sources or objectively zero in protected pages, and the scoped Last-Minute page above passed draft QA, then the owner's existing **publish-for-testing** instruction permits ONE normal Wix **Publish** (do not release fake times, customer data, Square permissions or unrelated unknown drafts). Capture confirmation and new published history revision. Do not claim live automatic availability.
3. If unknown/pre-existing site differences, missing CDN proof, source mismatch, unexpected page-code diff, broken functionality or any need to change a live Square booking/policy occurs, DO NOT Publish. Report exact evidence and what is still saved. No rollback/Restore without a separate approved correction.
4. After a successful single publication, fresh-load `https://www.matrixmassage.net/last-minute-appointments-salem-wi` externally and in native mobile; verify public site menu link, full six categories and fallback SMS, page title/description, no fake times, and the remaining protected pages and existing promos/holiday special. Do not send an SMS or create a payment/booking. If any regression, STOP and return evidence for Chat targeted correction, do not republish blindly.

### Required execution receipt

Send one concise evidence-backed receipt identifying:
- Actual draft saved revision and published revision/time, whether the site was published.
- Exact candidate URL and both HTTP download responses, MIME, byte counts, Git blob SHA and SHA-256; native source/tag code readback.
- Page and menu identity, seven filters, six fallback cards, no invented specific times.
- Click and copy test results with **no sent message**; 320px and desktop screenshots.
- Whether differences between saved and published versions were reconciled and which pages reviewed.
- Unchanged Square lead time (86400s), $119 holiday treatment/Jan 1 cutoff, workbook/promotions, live CMS, staff/catalog/policies, permissions, triggers and customer data; **zero charges or messages**.
- Honest states **SOURCE SAVED / WIX DRAFT INSTALLED / PREVIEW TESTED / LIVE FEED NOT CONNECTED / PUBLISHED or BLOCKED**.
- Do not report as a finished automatic Square time feed: a connection that continuously supplies ordinary Square appointments and approved staff/recovery intervals is a separate remaining dependency.

**Escalation:** Any new design or unexpected technical condition must come back to Chat with evidence. No freeform investigation, architectural decisions, secret retrieval, public test bookings, restoring versions, changing triggers or improvising a data source.
