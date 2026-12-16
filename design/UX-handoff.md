# Land Gasti — UX concept handoff

Research reviewed: 8 October 2026. This document describes a proposed website redesign and companion customer app; it does not describe implemented software.

## Product direction

Help owners living abroad understand what happened at their land, see supporting evidence, and request the next action. The public website explains services and starts an enquiry. The customer experience organizes inspections, documents, concerns, and communication.

Suggested headline: **Your land, cared for. Wherever you are.** Supporting copy: “On-ground inspections, photo reports and document support for property owners living away.” Primary website action: **Request a property review**. Secondary action: **See a sample report**.

## Brand foundation

The supplied logo description PDF identifies navy **#112148**, red **#ED2224**, and **Poppins**. Preserve the supplied logo and use navy for structure and primary reading surfaces, with red as a selective brand accent. Extend the interface with warm neutral backgrounds and restrained status colors.

The PDF also contains unrelated hospital and green/orange boilerplate. The actual supplied vector/logo palette is authoritative where its content conflicts. These are brand source facts supplied with the reviewed assets, not a new logo proposal. [Source folder](https://drive.google.com/drive/folders/1XU0lALShz0WY2bBLfB2xWjuK0sfl3sC_)

## Findings that shape the design

- Site visits, photographs/video, boundary observations, measurements, document checks, and comparison reports are described services. Put the latest inspection and changes since the previous visit at the center of the customer experience. [Venture plots](https://www.landgasti.com/plotsinventures), [Residential land](https://www.landgasti.com/residentialandindividuallands)
- The homepage introduces enquiry, free registration, and subscription, but the service descriptions need a clearer route to a property-specific review. Package costs depend on property and service requirements; use an enquiry/quote flow until rates and inclusions are confirmed. [Homepage](https://www.landgasti.com/), [FAQ](https://www.landgasti.com/FAQ)
- Reporting through WhatsApp, the website, and an app is already part of the service narrative. Make channel preferences explicit and give each report a date and property reference. [Special Services](https://www.landgasti.com/specialservices)
- Confirmed public contact: **+91 89777 82303**, **enquiry@landgasti.com**, Madhapur, Hyderabad, Telangana 500084. The contact page also lists +91 89777 21023. [Contact](https://www.landgasti.com/contact)

## Proposed MVP

| Surface | Scope |
| --- | --- |
| Public website | Responsive homepage; monitoring, identification/boundary, and document-support service explanations; sample report; process; FAQ; property-review enquiry; customer sign-in entry. |
| Customer web overview | Property selector; latest visit; next planned visit; open concerns; latest report; quick support action. |
| Companion app | Home, property detail, inspection report, documents, concern/request flow, request status, and account/contact preferences. |
| Property intake | Location, property type, known identification details, concern, preferred contact channel, and callback timezone. Explain requested documents before upload. |

Suggested portal navigation: **Overview · My properties · Reports · Documents · Requests · Support**. Suggested mobile tabs: **Home · Properties · Requests · Account**.

An inspection report should show visit date, observations, dated photographs, boundary/condition checklist, previous-versus-current comparison, and next action. Keep property context visible when opening reports or raising concerns. A request should retain its category, evidence, status, and next step.

## Content decisions to confirm before launch

- **Legal scope:** Special Services says Land Gasti does not provide direct legal services; the FAQ describes legal assistance. Use **Document checks & legal coordination** in the concept. The business must confirm who provides advice, representation, and dispute handling before launch. Do not imply guaranteed recovery or legal clearance. [Special Services](https://www.landgasti.com/specialservices), [Disclaimer](https://www.landgasti.com/disclaimer)
- **Service availability:** The homepage marks rental, commercial, and agricultural offerings as coming soon, while other pages describe them. Prioritize plots and residential land; confirm other property types and geographic coverage before selling them. [Homepage](https://www.landgasti.com/)
- **Plans and cadence:** Confirm visit frequency, inclusions, optional add-ons, quote process, and response expectations. No invented price, response deadline, or monitoring frequency should become production copy. [FAQ](https://www.landgasti.com/FAQ)
- **Trust claims:** Confirm certification details and permission to reuse testimonials. Do not introduce customer totals, recovery rates, certificate numbers, or endorsements unsupported by supplied evidence.
- **Status language:** Prefer **Visit scheduled**, **Review needed**, and **No new issue reported**. Show when an observation was recorded; avoid implying continuous surveillance or unconditional security.

## Accessibility and interaction expectations

Target WCAG 2.2 AA in implementation: readable contrast, visible keyboard focus, logical focus order, labeled inputs, text error messages, and status information that does not rely on color alone. Support text resizing and narrow-screen reflow. Use descriptive labels for icon controls and useful alternatives for report imagery. [W3C reference](https://www.w3.org/WAI/WCAG22/quickref/)

Prefer 44 × 44 px mobile touch areas as a design target. Check actual text/background combinations rather than assuming brand red is readable at every size. Keep important property/report text selectable in production.

Show the timezone with appointments and distinguish inspection time from upload time. Preserve entered enquiry details after errors; annotate loading, empty, failed-upload, and submission-success behavior. Forms need persistent labels, optional/required indicators, and actionable validation. Report galleries need clear previous/next and close controls. Prototype annotations are expectations for development, not evidence of functional accessibility.

## Prototype usability acceptance criteria

1. A first-time visitor can identify the service, intended audience, and primary enquiry action without opening the navigation.
2. A property owner can reach a property's latest report from the customer overview in no more than two deliberate selections.
3. A report makes the visit date, latest observation, supporting evidence, and next action easy to locate.
4. The concept demonstrates a concern/request route with clear property context, a confirmation state, and a path back to the property or request list.
5. Every demonstrated primary action has a destination or an explicit prototype annotation; no accidental dead ends or obscured mobile controls remain.
6. Reviewers can distinguish an observed issue from a pending review and distinguish sample content from verified business facts.
7. Main frames are checked for clipping, overlapping text, consistent labels, legible contrast, and appropriately sized touch targets. Production keyboard and assistive-technology behavior require later implementation testing.

## Sample data and delivery boundary

All illustrative customer names, properties, visit dates, observations, reports, document statuses, map boundaries, and requests in the design are **concept-only sample data** unless explicitly identified as source material. They do not establish ownership, service coverage, legal findings, actual inspections, or customer relationships. Keep a visible sample/demo label where these appear.

The Figma concept is a design deliverable. Production authentication, permissions, uploads, notifications, payments, data handling, and Azure integration require separate engineering work. The existing live website remains the reference for business context pending the content confirmations above.
