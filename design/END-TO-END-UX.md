# Land Gasti — end-to-end experience blueprint

Prepared 8 October 2026; delivery status updated 10 October 2026. This blueprint has now been implemented as an expanded Figma UI/UX prototype: 109 customer screens per platform, organized into the 12 segments below, with clickable navigation and 35 reusable feedback variants. The customer-screen structural audits and representative visual reviews have passed. See [DELIVERY.md](DELIVERY.md) and [E2E-SCREEN-INVENTORY.csv](E2E-SCREEN-INVENTORY.csv) for the current saved scope and node links.

Preserve the original logo, Poppins, Midnight Indigo #112148 and Vivid Crimson #ED2224. The goal is a complete customer experience with clear recovery paths, rather than an unrelated collection of pages.

## 1. The complete customer journey

Discover services → create an account → verify email → complete contact preferences → add a property → confirm service availability → provide relevant records → submit for review → receive a quote → approve scope → complete any required payment → activate service → receive visit reports → request follow-up → review resolution → renew or close the service.

Visitors can enquire or use public Help without registering. Existing customers can sign in and return directly to their property, report or request. Registration is not evidence that a property is verified or that a paid service is active.

| Segment | Screens and functions | Successful exit |
| --- | --- | --- |
| 01 · Public website | Home, service overview/detail, how it works, NRI support, sample report, coverage enquiry, about, contact, FAQ and policy links | Understand the offering; enquire or start registration |
| 02 · Login and registration | Sign in, create account, email verification, verification success, forgot/reset password, invitation/existing-customer account claim, recovery states | Verified account; intended destination restored |
| 03 · Customer setup | Country of residence, international contact number, timezone, language preference, preferred contact channel, first-use checklist | Owner can add a property; unfinished setup can resume |
| 04 · Property onboarding | Property type/location, map/address alternative, plot/survey references where known, owner's relationship, availability check, relevant records, review and submit | Property is submitted with a visible review status |
| 05 · Review, quote and activation | Review timeline, additional-information request, scope and quote detail, approval/decline, service agreement acknowledgement, activation confirmation | Agreed scope and a clear service start state |
| 06 · Dashboard and properties | First-use empty dashboard, portfolio overview, property list/search, property detail, next visit and open actions | Owner knows what happened and what needs attention |
| 07 · Visits and reports | Visit schedule, reschedule request, reports list, report detail, dated media viewer, comparison view, report follow-up | Evidence is understandable; next action is available |
| 08 · Documents and legal coordination | Document list, upload/replace, document detail and review status, information request, legal-support coordination case | Records and coordination steps have clear owners/statuses |
| 09 · Requests and resolution | New concern/service request, attachments, submitted state, request list/detail, messages/timeline, clarification, resolution and reopen | Issue is resolved, or the owner knows who acts next |
| 10 · Help and contact | Searchable Help, categories, article, contact support, callback scheduling, Help launcher, WhatsApp handoff; optional assistant | Customer reaches useful guidance or a human support path |
| 11 · Account and service management | Profile, security, notification preferences, service details, quote/invoice history, renewal, cancellation/closure, report export and account deletion request | Customer can continue or exit without losing the next step |
| 12 · Shared states | 404, access unavailable, server/network error, session expiry, maintenance, coming soon, processing, empty/loading/success/failure variants | Every interruption has an appropriate recovery action |

These are experience segments, not twelve items in a navigation bar. The complete saved inventory is in `E2E-SCREEN-INVENTORY.csv`; `SCREEN-INVENTORY.csv` retains the original 72-template mapping. Shared states are specified in `STATE-CATALOG.md` and should be reused across screens.

## 2. Navigation and Figma organization

**Public desktop:** Services · How it works · For NRIs · About · Help. Right-side actions: Sign in and Get started. Contact and policy links also appear in the footer. The mobile website collapses secondary links into its menu.

**Signed-in desktop:** Overview · Properties · Visits & reports · Documents · Requests · Help. Profile menu: Account, notifications, service/billing and sign out. Keep the active property visible on all property-specific screens.

**Companion app:** Home · Properties · Requests · Account. Documents, visits and reports sit inside each property; recent reports also appear on Home. Keep Help accessible from the top bar and Account. This updates the initial concept's Documents bottom tab so security, preferences and service management have an obvious home.

Use the three existing Figma pages, with sections within them:

- **01 · Website & portal:** journey index; public pages; access; setup; property intake; service activation; owner workspace; visits/reports; documents/requests; account; Help; shared page states.
- **02 · Companion app:** the corresponding customer journey, organized in reading order. Web-only marketing pages do not need to be duplicated as app screens.
- **03 · Brand & components:** existing identity/tokens plus form controls, password input, verification code input, stepper, file upload, status timeline, alert/banner, empty state, error state, modal, toast, skeleton, Help launcher and support panel.

Frame names should preserve a shared screen ID, for example `AUTH-01 / Sign in / Desktop` and `AUTH-01 / Sign in / App`. State suffixes such as `Invalid credentials`, `Loading` and `Offline` distinguish variants. Prototype starting points: New customer, Returning customer, Review a report, Raise a concern, Get help, and End a service.

## 3. Access and property setup

### Registration and login

Proposed baseline: email and password, followed by email verification. This avoids making an Indian mobile number the only entry path for an NRI. Collect an international phone number and timezone during profile setup if the customer wants callbacks or WhatsApp. A social sign-in provider can be added later without changing the core screen structure.

Registration needs a name, email, password with visible requirements, and applicable terms/privacy acknowledgement. Offer show/hide password, password-manager-friendly fields, persistent labels and a clear sign-in link. Notification/marketing preferences should be separate from required account terms.

Verification includes pending, success, expired/invalid link or code, resend and resend cooldown. Password recovery includes request, neutral sent-confirmation, invalid/expired link, reset form and success. Verification, ownership review and service activation are separate statuses. After reauthentication, return to the requested report or draft form when access is allowed.

Provide an existing-customer account claim path that the operations team can verify; do not automatically reveal property records just because an email or phone number matches a submitted value. Present access unavailable for records outside the user's permissions.

### Property onboarding

Break intake into a short, resumable flow:

1. **Location and type:** state/district/city or village, property type, address or map pin. Provide text entry if the map or location permission fails.
2. **Availability:** confirm eligibility or route to manual enquiry. Check availability before asking the user to assemble extensive documents.
3. **Property reference:** plot/survey number, approximate area/unit, document reference if known, relationship to the property. Allow “I don't have this yet” and explain the next step.
4. **Relevant records:** explain why a schedule copy or other requested record is needed; show formats/size limits and upload status. The requested records depend on the service and review, not a blanket demand for every original document.
5. **Review and submit:** summarize the property, selected concern and attached records. Let the customer edit a section, save a draft or submit.
6. **Review status:** submitted, awaiting review, more information needed, service available or unavailable. Name the next action without inventing a turnaround promise.

## 4. Service activation, visits and resolution

Service scope should be quote-based until the business confirms packages and fees. The quote view should show the property, included services, exclusions, agreed visit frequency, term, fee/currency, any applicable charges, expiry and next step. Pricing, payment methods and policy text remain business inputs.

Core design: review a quote → accept, request clarification or decline → receive confirmation → activation state. If online checkout is enabled, also design payment processing, paid, failed, cancelled and pending-confirmation states. A browser return from a payment page must not itself be displayed as verified payment. Manual invoice/payment confirmation can support the initial release; recurring subscriptions are optional.

The active property view should prioritize the last visit, next scheduled visit, latest report, open requests and pending customer actions. A visit may be scheduled, reschedule requested, rescheduled, not completed, completed or report pending. Explain a missed visit and its next action instead of marking it completed without evidence.

A report should include the visit date and timezone, media capture dates where available, observations, condition checklist, changes since a prior report and recommended follow-up. Show a first-report state when comparison data does not exist. Label missing or pending media and retain a readable report summary if downloads fail.

Request flow: select property/category → describe the concern → attach evidence or a report reference → review → submit → receive request ID → timeline/messages → any requested clarification → proposed resolution → acknowledge or reopen. Document support must open a document-support request; it must not reuse the fence-review example with the wrong category or attachment.

Legal coordination can share the request/timeline pattern, with clear wording about the reviewing professional, documents needed and next appointment or action. Do not make property monitoring imply a legal determination or guaranteed recovery.

## 5. Help, WhatsApp and the optional assistant

Use **one labeled Help launcher** on the website and portal. On mobile, place it clear of the bottom navigation and primary form actions; offer Help in the top bar/account area when a floating button would obscure content. It opens a menu/panel rather than immediately leaving the app.

| Option | Experience | Proposed release |
| --- | --- | --- |
| Search Help | Search, topic categories, suggested articles, article detail and “Still need help?” | Initial release |
| Chat on WhatsApp | Clearly marked external channel; opens the existing business number with a generic editable greeting | Initial release |
| Request a callback | Topic, international number, timezone and preferred time; visible submitted status | Initial release |
| Contact support | Signed-in request linked to the selected property; public visitors can enquire without an account | Initial release |
| Ask the assistant | Clearly labeled automated assistance, suggested questions, relevant Help links and human handoff | Later, or a separately approved pilot |

Help topics: Getting started; Adding a property; Visits and reports; Documents; Concerns and legal coordination; Managing a service; Account and privacy; Billing if enabled. Search must have no-results and failed-search states with a contact alternative. Chat availability and response expectations must come from an agreed operating schedule, not a permanent “online” label.

The public contact page currently lists **+91 89777 82303** for WhatsApp. The proposed launcher can use its existing click-to-chat destination, with no automatic sending. Prefer a greeting such as “Hello, I would like help with Land Gasti services.” Do not embed account credentials, documents, property coordinates or detailed dispute information in a prefilled external URL. [Land Gasti contact](https://www.landgasti.com/contact), [WhatsApp click-to-chat guidance](https://faq.whatsapp.com/5913398998672934).

For the assistant, begin with approved public service FAQs and navigation help. Design welcome, typing, answer with source, cannot-answer, unavailable, handoff-requested and human-response states. Property-specific answers require a signed-in account and authorized data access; they should show the source report and date. An assistant must not state that an inspection, payment, account change or legal action occurred unless that action is actually confirmed. Let users preview/confirm a support request before sending it. If it cannot answer, keep the question and move it to the chosen human channel with the user's agreement.

## 6. Error, unavailable and work-in-progress experiences

These treatments have different meanings and should not share an ambiguous “work in progress” page:

| State | Suggested message | Primary recovery |
| --- | --- | --- |
| 404 · Page not found | “We couldn't find this page.” | Go home/dashboard; secondary Help |
| 403 · Access unavailable | “This item isn't available to your account.” | Switch account or contact support, without exposing the item's details |
| Server error | “We couldn't load this right now.” | Retry; retain a safe route to dashboard and Help |
| Offline | “You're offline. Reconnect to continue.” | Retry; identify any saved/cached information and its last update |
| Maintenance | “We're temporarily unavailable.” | Service-status information/contact; give a return time only if confirmed |
| Coming soon | “This feature is being prepared.” | Return to available services or request an alternative |
| Operation in progress | “Uploading 2 of 3 files…” or “Your property review is in progress.” | Show real progress/status, allow safe leave/resume, prevent duplicate submission |
| Empty | “You haven't added a property yet.” | Add property; provide contextual help |

Also include form validation, expired sessions, upload failures, missing report media, no search results, unsaved-change confirmation, success notifications and retry states. Recoverable failures should preserve safe draft text and selected property context. Never preserve passwords or verification codes. See `STATE-CATALOG.md` for triggers and detailed recoveries.

## 7. Renewal, cancellation and the end of service

The customer journey continues beyond a successful request. Design upcoming renewal, updated quote, renewal confirmation, expired service, cancellation request, acknowledgement, any final review, closure and reactivation/enquiry.

Before closure, show which service stops, the effective date when known, unresolved requests, any invoice/refund status if applicable, and how the customer can obtain their reports/records. Service cancellation and account deletion are different actions and need separate confirmations. Retention periods, cancellation/refund terms, notice periods and permitted access after closure must use confirmed business policy. Avoid encoding an unreviewed date or entitlement in the UI.

## 8. Scope and operating dependencies

**Complete initial customer release:** public service pages, email registration/recovery, profile, property intake/review, quote approval, manual activation if needed, property/report/document views, concern lifecycle, Help/WhatsApp/callback, account preferences, renewal/closure and shared states.

**Conditional or later:** online checkout, recurring subscriptions, social login, AI assistant, owner-delegated family accounts, advanced map tools and live field-team tracking. Include their planned states in the inventory without representing them as already available.

The team must be able to approve coverage, request information, review documents, issue/update a quote, confirm activation, schedule/reassign visits, publish reports, assign/respond to requests and record closure. These are essential staff capabilities behind the customer experience; a full staff/admin design is a separate workstream. Customer states must reflect actual staff/service events.

Before implementation, confirm: current service coverage; direct-legal-service versus coordination scope; authentication/account-claim process; quote/payment/activation rules; support hours/timezone and ownership; notification channels; cancellation/refund/retention policy. These inputs do not block segmentation; they determine production copy and which optional branches launch.

## 9. Prototype and handoff acceptance

The expanded prototype should demonstrate seven complete routes:

1. New visitor → registration → verification → profile → property intake → review submitted.
2. Review needs information → resubmission → quote → acceptance → activation (payment branch only if enabled).
3. Returning owner → login → portfolio → property → latest report → evidence/comparison → concern.
4. Concern submitted → request timeline → clarification → resolution → reopen or return to property.
5. Documents → document detail/review → context-correct support request → status.
6. Help search → article → WhatsApp/callback/support option, plus assistant-to-human handoff if included.
7. Renewal or closure → confirmation → record access/export and account management.

Add error detours to these routes: verification expiry, unavailable coverage, failed upload, expired session, missing report, request-send retry and 404. Every visible primary action needs an implemented destination or an explicit design annotation. Prototype forms are demonstrations; real authentication, authorization, uploads, delivery and payments require implementation.

Validate desktop and mobile reflow, readable contrast, keyboard focus and labels, meaningful status text, large touch targets, no clipped content and no support button covering controls. Dates for appointments must show the relevant timezone. Never confuse “documents received” with “title verified,” or a dated “no new issue reported” observation with continuous protection.

## Sources and existing design status

The business FAQ describes property-specific packages and registration/reference details; this supports a quote-led journey, while exact launch rules still need confirmation. [Land Gasti FAQ](https://www.landgasti.com/FAQ).

Current screen IDs, navigation counts, verification status and implementation limits are documented in `DELIVERY.md`, `E2E-SCREEN-INVENTORY.csv` and the `e2e-*` ledgers. The earlier tooling block is resolved. Conditional features such as online payments and an assistant remain demonstrations until their production integrations and operating rules are implemented.
