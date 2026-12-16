# Land Gasti implementation handoff

Updated 10 October 2026. This document describes how to carry the completed Figma customer experience into the existing Azure-hosted website and a companion app. It is an implementation brief, not a claim that these services are already live.

## Review entry points

- [Desktop journey index](https://www.figma.com/design/4pEwnFxLW2Q0nYsAuv29st?node-id=90-4440)
- [Companion-app journey index](https://www.figma.com/design/4pEwnFxLW2Q0nYsAuv29st?node-id=91-5684)
- [Complete screen-to-node inventory](E2E-SCREEN-INVENTORY.csv)
- [Detailed journey blueprint](END-TO-END-UX.md)
- [Shared recovery-state behavior](STATE-CATALOG.md)

The design has 109 screen templates represented on each platform, organized into 12 segments. The 35 reusable feedback variants supplement the 16 full-page system/recovery views. The initial route ledgers confirm 1,454 desktop and 915 app navigation links with no unresolved destinations. Dedicated system-state review indexes add 17 links per platform, making 1,471 desktop and 932 app links (2,403 total). Two existing links were retargeted and are counted once. All 218 customer-screen structural audits passed; representative visual reviews also passed. The two journey indexes and two system-state review indexes are additional design-review frames, not extra customer templates.

## Customer routes to implement

| Journey | Main screen IDs | Result to implement |
| --- | --- | --- |
| Discover and enquire | PUB-01 through PUB-10, PUB-MENU | Public service information, sample report, coverage enquiry, contact and policy destinations |
| Create or recover access | AUTH-01 through AUTH-10 | Sign-in, registration, verification, password recovery and reviewed existing-customer claims |
| Establish profile | SETUP-01 through SETUP-02 | International contact details, timezone and onboarding progress |
| Add property | PROP-01 through PROP-07 | Location and relationship details, coverage check, records, review and submitted status |
| Agree service | QUOTE-01 through QUOTE-03; BILL-01 through BILL-03 | Agreed scope, required confirmations and activation; conditional billing workflow |
| Follow portfolio | HOME-01 through HOME-04 | Overview, property list/detail and empty state |
| Review visits | VISIT-01, VISIT-02, VISIT-SENT; REPORT-01 through REPORT-04, REPORT-P24 | Scheduling requests, dated observations, media, comparisons and follow-up |
| Manage documents | DOC-01 through DOC-04, DOC-UPLOADED, REQ-DOC, REQ-DOC-SENT | Authorized records, upload/review state and document-specific support |
| Resolve requests | REQ-01 through REQ-05, REQ-ACCEPTED, REQ-REOPEN, REQ-REOPEN-SENT | New concern, receipt, timeline, proposed resolution, acknowledgement and reopening |
| Get help | HELP-01 through HELP-11 | Help content, contact, callback requests, WhatsApp handoff and optional assistant concept |
| Manage account and service | ACC-01 through ACC-08; LIFE-01 through LIFE-11 | Profile/security/preferences, renewal, cancellation, closure, export and deletion requests |
| Recover from interruptions | SYS-* screens and reusable feedback variants | Clear next action, truthful submission status and safe restoration of context |

The initial-customer route demonstrates an illustrative activated service after scope approval. Production activation must depend on actual operations approval and any required agreement/payment confirmations. A successful registration or document upload must never imply a verified title or active service.

## Application boundaries and data

Start by inspecting the current website codebase and Azure resources before choosing a framework, authentication service or hosting changes. This design work did not modify Azure or produce a production application. Keep the public website, authenticated customer workspace and staff operations responsibilities explicit in the implementation.

The customer experience needs records for accounts, contact preferences, properties, owner/property relationships, service scopes and quotes, service terms, visits, reports/media, documents, support requests, conversations, notifications and lifecycle/export requests. Property-scoped access must be enforced on the server for reports, media, documents and support history. Screen navigation and hidden UI controls are not authorization checks.

Staff operations must be able to review coverage, request more information, issue and update quotes, confirm activation, schedule visits, publish reports, assign/respond to requests, and record service closure. A complete staff/admin interface is a separate design workstream; the customer prototype represents the outcomes of those operations.

Use explicit, separate state transitions. For example, a callback preference is requested before it is confirmed; a cancellation request is received before service is closed; a payment may be pending before it is verified. Store the authoritative status on the backend, preserve a safe draft on recoverable failures, and prevent duplicate submissions.

## Forms and authentication

The Figma forms use sample values and navigation to illustrate successful and unsuccessful outcomes. They do not accept, validate or persist actual input. Implementation needs visible labels, password-manager support, validation attached to the relevant field, keyboard navigation, focus management and accessible status announcements.

Implement email verification, neutral password-reset responses, reset expiry, resend cooldown and session restoration. Existing-customer claims require an approved verification process before linking an account to private property records. International phone numbers and customer timezones are essential for NRI support; do not require an Indian mobile number as the only login path.

Use the 35-variant state catalog as behavior guidance, not as a substitute for working control states. Checkboxes, toggles, selects, password visibility, upload progress, typing indicators, search and form submission need real interactive implementation. A static prototype transition is not proof that those controls work.

## Reports, media and documents

The prototype uses illustrative maps and property scenes, not cadastral boundaries or actual inspection evidence. Replace them with approved sources and genuine dated visit media. Distinguish observation dates, publication dates, and the customer's display timezone. The sample fence issue belongs to Plot 12; Plot 24 has a separate no-new-issue report. Do not merge these contexts in implementation or test fixtures.

Document support must retain the selected document and request category. Uploading a record is separate from professional review, and neither implies ownership or title verification. Implement upload restrictions, progress, error recovery, authorized downloads, retention and deletion rules based on the confirmed service requirements.

## Help, WhatsApp and assistant

The proposed Help launcher provides a choice of self-service guidance, support, callback and WhatsApp. Mobile Help should remain reachable without covering a form action or the bottom navigation.

The prototype's WhatsApp action opens the supplied business number, +91 89777 82303, with a generic editable greeting. It does not send automatically. Keep private property details, credentials and documents out of prefilled external URLs. Reconfirm the operating contact and support hours before release.

The assistant screen is explicitly a concept. A first implementation can answer approved public FAQs and route customers to human support. Property-specific answers require authenticated, authorized data access and a source/date reference. The assistant must not claim an inspection, payment, account update or legal action occurred without a confirmed system result. Show a reviewed handoff step before submitting a support request.

## Commercial and legal inputs

The prototype deliberately uses quote-led service scoping without inventing production prices, visit frequencies or guaranteed outcomes. The payment screens show a conditional workflow and collect no payment details. Implement checkout only after confirming the approved provider, quote currency, charges, payment reconciliation and pending/failed/paid behavior. A return URL from a payment page is not itself proof of payment.

Confirm business inputs before replacing sample copy: geographic coverage, service inclusions/exclusions, legal-services versus coordination scope, visit cadence, quote validity, activation rules, support ownership/hours, notification preferences, cancellation/refund terms, post-closure record access and retention/deletion policy. Policy pages are visible drafts for review.

## Build and validation sequence

1. Reconcile the existing codebase and Azure setup with the Figma brand tokens and navigation model.
2. Build shared layouts and controls, then access/profile/property onboarding with backend permissions and draft recovery.
3. Connect operations-driven quote, activation, report, document and request workflows.
4. Add Help, callback/WhatsApp, account preferences, renewal/closure/export requests and every relevant recovery state.
5. Add conditional payment and assistant functionality only with their confirmed integrations and operating rules.
6. Validate representative complete journeys on desktop and mobile using real input, keyboard and assistive technology; test authorization failures, interrupted submissions, slow/offline conditions and duplicate requests.

The current render ledgers report no narrow-text errors and no raster image fills across the 216 newly rendered screen frames. Those checks confirm limited structural properties of the design. Browser responsiveness, semantic accessibility, performance, secure data access, external delivery and transaction correctness remain application implementation checks.

## Working with the saved file

Use the node IDs in `E2E-SCREEN-INVENTORY.csv` and the `e2e-*` result files to update existing designs. Preserve editable native components and use the shared Poppins, navy/crimson and semantic status tokens. The build scripts were used to construct the file and are not safe to rerun as migrations. The earlier Starter-plan limit is no longer an active blocker; the Professional Full seat allowed the saved expansion and navigation writes.
