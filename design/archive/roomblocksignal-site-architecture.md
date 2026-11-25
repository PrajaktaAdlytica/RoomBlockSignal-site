# RoomBlockSignal website architecture

RoomBlockSignal is a proposed hospitality SaaS platform for group-sales directors at regional hotel chains and meetings-focused property groups. Its first commercial conversation is a paid Pickup Forecast shadow evaluation at one property. The public site introduces the full suite and lets a buyer inspect one concrete decision before talking to sales.

**Homepage headline** — Know which rooms to release before a group block expires.

**Homepage supporting copy** — AI forecasts group bookings by night and shows the trade-off of releasing rooms early. Compare the expected pickup, the signed agreement and the rooms you could return to general inventory before cutoff.

**Primary action** — Request a paid evaluation. **Secondary action** — Explore the fictional case. **Guided sales action** — Request a guided demo.

## Scope and naming

- **RoomBlockSignal** is the brand for every public surface, product view, screenshot, export and metadata field. The brief's RoomCohort and roomcohort.com entries belong in the project's naming history. The brief reports no roomcohort.com registry record on November 24, 2026 and a pending trademark review. Confirm the domain for the new brand and complete clearance before public launch. See the registry checks in the companion [visual and motion plan](roomblocksignal-visual-motion.md).
- The requested **$100,000** sets the ambition for the platform's design and sales presentation. The brief's **$24,000 annual hotel group license** is a separate pricing hypothesis, with per-property expansion. Quote each scope individually and test the paid evaluation price with the buyer.
- The attached master guide supplies the production standard, page coverage and QA process. The current request sets this phase's deliverable at research and architecture. The product brief supplies the buyer, four module names, commercial hypotheses, contents and fictional case. Future build, screenshots, deployment, integrations, demand and performance are tracked as acceptance items.
- Public evidence is limited to vendor-documented market context, fictional records and a proposed evaluation method. Accuracy, integration, commercial fit, pricing and buyer commitments remain hypotheses for evaluation.

## Navigation and journeys

**Desktop header** — Products ▾ · Platform · Solutions ▾ · Pricing · Resources ▾ · Company ▾ · Sign in · Request a paid evaluation. Products lists all four names with one-line responsibilities, plus the suite overview and fictional case. Solutions groups the three event settings and the three hotel roles. Resources lists the annotated decision, results/evaluation, sources and FAQs. Company links to About, Trust, Integrations and Contact.

**Mobile header** — Brand, Menu and the primary route in the drawer's first group. Use expandable groups, a close control, Escape handling, focus return and the same route coverage as desktop. Keep the evidence preview directly reachable.

**Footer** — Product suite, Platform, Solutions, Pricing, Results, Resources, Company, Contact, Request a guided demo, Request a paid evaluation, Sign in, Trust, Privacy, Terms and Sources. Include LinkedIn and Crunchbase icons only with verified profile destinations or an accessible unavailable treatment. Add the verified business identity and copyright at launch.

### Product inventory

| Public name | Product responsibility | Quote scope |
|---|---|---|
| Group Contract Intake | Extract room commitments, booking deadlines and unused-room charges from signed group agreements | Property and agreement format |
| Pickup Forecast | Estimate how many rooms the group will book each night and show a range of likely outcomes | Group event and forecast window. First paid evaluation. |
| Release Scenarios | Compare when to release unsold rooms and show the effect on availability and commitments | Contract-rule set and release scenarios |
| Block Reconciliation | Check final bookings against the original room commitment and record outstanding differences | Closed event and bookings export |

### Visitor journeys

| Visitor intent | Journey |
|---|---|
| Inspect the product | Home or offer page → open the fictional Pickup Forecast case → compare both scenarios → inspect sources → record a local decision or leave it open → export the example |
| Evaluate the business case | Offer or case → request a paid evaluation → confirm buyer and data permission → agree on baseline and signed scope → run the comparison → review with buyer → decide on renewal or expansion |
| See a guided demo | Module, Resources or footer → Request a guided demo → select a module or suite → see what to prepare and how scheduling will work |
| Understand governance | Platform or case → Trust and Integrations → role and data boundary → evaluation prerequisites |
| Get workspace access | Sign in → work-email access design → recovery/help or pilot access route |

## Route inventory

The companion plan specifies a distinct opening visual and interaction for every route below, including the variant pages.

| Route | What the page or state must contain | Main onward action |
|---|---|---|
| `/` | Buyer problem, all four offers, platform mechanism, fictional Friday decision and reviewer handoff, use cases, trust, pilot prerequisites, FAQ and contact/privacy/sources | Request a paid evaluation / Explore the fictional case |
| `/why-change` | Compare booking pace and release terms in time to act. Show what the PMS pickup report, group-sales spreadsheet and revenue manager already resolve. Identify which dated records, clauses and handoffs still need investigation with the buyer | Compare with the current workflow |
| `/products` | Four named offer cards with distinct buyer jobs, visuals, scope drivers, inputs/outputs and individual links. Lead with Pickup Forecast in the buying path | Explore a module |
| `/products/group-contract-intake` | Extract commitments, room types, booking/cutoff deadlines and unused-room charges from signed agreements. Show version and excerpt review, missing or conflicting terms and correction before handoff. Scope by property and agreement format | View input in the case |
| `/products/pickup-forecast` | Forecast likely bookings per night from comparable events and current reservation activity. Show as-of snapshot, historical inputs, ranges, incomplete evidence and reviewer action. Scope by group event and forecast window | Explore the fictional case / Request a paid evaluation |
| `/products/release-scenarios` | Compare early return to general inventory with retained allotment, capacity, possible shortage and agreement commitments. Show conditional eligibility and who approves. Scope by contract-rule set and scenarios | Compare both Friday scenarios |
| `/products/block-reconciliation` | Compare a closed event's final bookings with original commitment and approved adjustments. Show variance, unresolved line items and reviewed export. Scope by closed event and bookings export | See the reconciliation concept |
| `/platform` | Agreement version and dated holds/bookings → per-night forecast range → contract-aware scenario comparison → human review → decision record → approved PMS action by the hotel → final booking reconciliation. Explain case workspace, source references, review history, roles and exports | Inspect the shared record |
| `/solutions` | Connect the three buyer/operator roles and three group event settings. Show which product resolves each handoff | Choose an event setting or role |
| `/solutions/conferences` | Nightly differences, overflow risk, cutoff and meeting planner impact. Lead with the convention case | Open the Friday case |
| `/solutions/weddings` | A signed addendum can change the room commitment or date. Show why review stays open until the controlling term is available | Inspect the unresolved case |
| `/solutions/tour-groups` | Recurring arrivals and late booking activity. Group departures or cohorts and compare comparable histories only when permissioned | Discuss a repeat-program evaluation |
| `/solutions/group-sales` | Director buys and owns the business case. Coordinator assembles the signed agreement and dated booking records and recommends a next step with revenue | Review the buyer prerequisites |
| `/solutions/revenue-management` | Review forecast interval, release timing, resale opportunity, group shortfall and unused-room exposure. Record the scenario decision | Compare hold and release |
| `/solutions/reservations-operations` | Maintain room-block records, check reservations, validate room types and execute the approved change in the hotel system. Reconcile end-of-event exports | Inspect data and handoff requirements |
| `/demo/pickup-forecast` | Isolated fictional case workbench. The `?case=RBS-027` and `?case=RBS-032` links open the convention and unresolved wedding. Source panel, compare, review history, local decision and export | Record a decision / Export example / Discuss the pilot |
| `/demo/commercial-preview` | Clearly labeled concept preview of a simulated buyer account. Named buying role, data permission status, current workflow, scope and next commercial action. Link to the separate case workbench | Inspect the simulated case |
| `/results` | Evaluation design, scorecard, measures and decision gate. Use annotated example evidence in the proof role. Show actual usage or results only after an authorized comparison | Review the scorecard / Discuss scope |
| `/pricing` | Proposed $24,000 annual hotel group license, per-property expansion, individually quoted scope, separately tested paid evaluation. Explain four distinct scope drivers and engagement FAQs | Request a scoped evaluation |
| `/request-pilot` | Product-specific paid evaluation and waitlist intake, records and reviewers, visible price/data status, next steps and follow-up consent | Submit evaluation interest |
| `/request-demo` | Guided demo intake with module/suite selection, buyer context, what to prepare, who joins and scheduling expectations | Submit guided demo interest |
| `/integrations` | Proposed reservation export intake, properties, room types, dated holds/pickup/cutoffs and signed terms. Explain access, integration ownership, file validation and unknown integrations | Discuss data readiness |
| `/trust` | Fictional preview scope, timestamps, uncertainty, human approval, data permission, source lineage, export control and analytics boundaries. State proposed deployment controls at their actual status | Read the evaluation prerequisites |
| `/resources` | Resources index with annotated release decision, methodology, FAQ and original market sources | Open the annotated decision |
| `/resources/annotated-room-release` | Shareable fictional teardown of the Friday decision, two scenarios, evidence excerpt, trade-off, local reviewer choice and links to demo and evaluation | Compare with a past decision |
| `/resources/evaluation-method` | Detailed 60-event replay, data as of original decisions, baseline comparison, scoring rules and adverse-outcome review | Discuss a paid evaluation |
| `/resources/sources` | GroupSync Housing and relevant PMS context with source links and comparison limits. Explain which evidence remains to be obtained in discovery | Review the current workflow |
| `/resources/faq` | Buyer, offers, dates/inputs, integration stage, evaluation, pricing, evidence, release authority, privacy and access | Ask about a property |
| `/company` | Vision and mission from the brief under RoomBlockSignal. Explain why hotel group-sales teams need a reviewable way to decide what to keep reserved and when to release. Link to Contact and Trust | Contact the team |
| `/contact` | Sales, evaluation, data/partnership and access-help pathways with properly labeled intake and privacy detail | Send contact request when connected |
| `/sign-in` and recovery/help state | Complete work-email access design with validation, access help and recovery path. If using prototype email-link controls, clearly identify the preview and reflect actual delivery status | Get access help |
| `/legal/privacy`, `/legal/terms` | Notices matched to actual form behavior, analytics, data retention, demo and service status. Clearly identify draft status until approved | Contact for questions |
| Custom 404 | Branded recovery with Home, Products and fictional demo links | Return to a useful route |

### Homepage order

1. **Hero.** Use the exact tagline, identify the buyer in the supporting content, keep both CTAs visible, and show a room-block preview with Friday/Saturday and the approaching cutoff. Indicate fictional data on the preview.
2. **Buyer problem and market context.** Weak pickup can leave inventory unsold. Releasing too early can leave the group short. Show the report, spreadsheet and separate review against the agreement before the deadline. Link to Why Change and Sources. Established vendor features ground the comparison without implying an advantage.
3. **Product suite.** Show all four names, visual signatures, scopes and independent product links. Keep the initial buying decision easy to find with a direct Pickup Forecast pilot entry.
4. **Shared platform and AI workflow.** Show how permissioned historical patterns and dated current reservations become a range for each night. Add the agreement and then the person responsible for the reviewed scenario.
5. **Pickup Forecast evidence case.** Show the fictional 120-room convention block, slower Friday, hold versus release 20, the expected room-night range, signed unused-room clause and an evidence drawer. Provide a direct walkthrough link.
6. **How staff review it.** Coordinator assembles records. Revenue manager inspects evidence and selects or leaves a scenario open. Reservations operations applies a hotel-approved change in the hotel system. Include the unresolved evidence example and sample export. The preview records local choices.
7. **Use cases, proof and trust.** Link conferences, weddings and tour groups to distinct risks. Show a proposed scorecard and the buyer's comparison question. Explain incoming records, access, human authority and handling of uncertain cases.
8. **Proposed paid pilot.** Explain the one-property shadow evaluation, proposed annual model, required dated snapshots and signed terms, named reviewer, business owner, baseline and signed scope. Link pricing and the complete scorecard.
9. **FAQ, invitation and footer.** Address timeline, records, buyer and integration status. Repeat the paid evaluation and case paths. Make Contact, Privacy and Sources easy to reach.

## Product evidence and workbench

### Convention case

**DEMO · SIMULATED DATA** appears on the queue, screenshots, case header, reviewed record and every export. All dates, organizations, roles, records and values below are proposed fictional fixture data. The phrase “120-room convention block” is shown with a unit note explaining **120 contracted room-nights, 60 rooms on each of two nights**. Workbench timestamps use the fictional property's `America/Chicago` time zone.

| Field | Convention case value |
|---|---|
| Property, event and case | Bellmere Conference Hotel · Verdan Trade Convention · `RBS-027` |
| Event dates | Friday, March 12 and Saturday, March 13, 2027 |
| Dated pickup snapshot | `SNAP-027-0303` · March 3, 2027, 09:00 CST · 28 Friday and 49 Saturday bookings against 60 rooms held each night |
| Historical input | `HIST-027-v1` · February 26, 2027 · fictional comparable convention pickup summary |
| Agreement | `AGR-027-v3` · signed January 20, 2027 · §6.2 early return and unused-room clause · March 5, 2027, 17:00 CST cutoff |
| Simulated clause | Up to 20 Friday room-nights may return early with written hotel approval. Approved returned room-nights are excluded from the unused-room calculation. Retained room-nights remain subject to the signed unused-room terms. |
| AI-supported finding | Friday final pickup 34–41 room-nights and Saturday 53–58. Consider releasing 20 Friday rooms to create early resale inventory if the hotel accepts the upper-range shortage risk and confirms the clause. Saturday inventory remains 60 in both scenarios. |
| Risk to resolve | Friday group demand could exceed retained capacity by one at the top of the modeled range. Group shortfall is an uncertainty to review. The demo makes no prediction of resale revenue. |
| Reviewer and recorded example | Maya Calder, Revenue Manager · March 3, 2027, 10:15 CST · **Reviewed — Hold 20 Friday rooms.** Rationale: protect coverage at the upper end of the Friday range. This is a local scenario selection. |
| Operator and export | Reservations Operations Lead owns any approved PMS change. The example export includes reviewed status, rationale and sources. No change to hotel inventory occurs in the preview. |

| Friday scenario | Group capacity | Returned for potential resale | Estimated unused group capacity | Forecast shortfall |
|---|---:|---:|---:|---:|
| Hold the 20-room slice | 60 | 0 | 19–26 | 0 |
| Release 20 before cutoff | 40 | 20 | 0–6 | 0–1 |

Unused capacity and shortfall are ranges derived from the illustrative forecast and scenario capacity. Resale eligibility is a separate quantity from subsequent bookings or revenue.

### Unresolved case and queue

`RBS-032` · Alder House Hotel · Mira Vale Wedding · fictional pickup source `SNAP-032-0421` dated April 21, 2027 · base agreement `AGR-032-v1` dated February 2, 2027. A later unsigned note refers to an addendum. The signed addendum and authoritative cutoff are missing. Assign Maya Calder as reviewer, show “Confirm signed addendum” as the next action, keep the decision **Open — evidence incomplete**, and allow an export of that unresolved record. The interface withholds a release recommendation until the signed term is available.

The queue shows the convention's completed snapshot check and pending scenario review on entry and the wedding case blocked on evidence. When a visitor records the sample convention decision, the pending item moves to completed. Show the source references, time and history without requiring a route change. Provide case-deep links, start from a stable seed, save actions locally for the session, expose reset and keep user-created notes out of analytics.

| Step | Workbench state and visitor action |
|---|---|
| Input | Choose a case from the queue. Inspect the snapshot, history version and signed excerpt. Show source identifiers, dates and whether a required source is missing. |
| Finding | Read the Friday and Saturday booking values and interval. Text and tables communicate the same facts as the chart. |
| Alternatives | Toggle Hold 20 / Release 20 or show both. Reveal why release eligibility, retained headroom and upper-range group shortfall differ. |
| Evidence | Open a slide-in panel on desktop or an inline disclosure on mobile. Focus the panel title on open and restore focus on close. Unresolved item and responsible reviewer stay visible in the case. |
| Review | Choose Hold 20, Release 20 or Leave open where allowed. Confirm the local scenario and rationale in the history. The unresolved case offers Leave open and the evidence follow-up. |
| Export | Download an example record with the simulated data label, units, sources, finding, gap, reviewer, decision status, rationale and export status. Export reflects the current local review. |

### Record schema and example export

Store one case ID, demo label, fictional property/event, room-night unit, as-of time and zone, sources with version and date, cutoff/terms, scenario inputs and outputs, proposed finding, unresolved gap, reviewer role/name, decision/status/reason/time, history and export status. Suggested private presentation fixture export:

```json
{
  "data_label": "DEMO · SIMULATED DATA",
  "case_id": "RBS-027",
  "property": "Bellmere Conference Hotel",
  "event": "Verdan Trade Convention",
  "unit": "room-night",
  "contracted_room_nights": 120,
  "as_of": "2027-03-03T09:00:00-06:00",
  "cutoff": "2027-03-05T17:00:00-06:00",
  "sources": [
    {"id": "SNAP-027-0303", "date": "2027-03-03T09:00:00-06:00"},
    {"id": "HIST-027-v1", "date": "2027-02-26"},
    {"id": "AGR-027-v3", "date": "2027-01-20", "section": "6.2"}
  ],
  "agreement_terms": {
    "maximum_early_friday_return": 20,
    "requires_written_hotel_approval": true,
    "approved_early_returns_excluded_from_unused_room_charge": true
  },
  "booked_as_of": {"friday": 28, "saturday": 49},
  "forecast": {"friday": [34, 41], "saturday": [53, 58]},
  "friday_scenarios": [
    {"scenario": "hold_20_friday", "capacity": 60, "return": 0,
     "unused_capacity": [19, 26], "shortfall": [0, 0]},
    {"scenario": "release_20_friday", "capacity": 40, "return": 20,
     "unused_capacity": [0, 6], "shortfall": [0, 1]}
  ],
  "proposed_finding": "Consider returning up to 20 Friday room-nights subject to review",
  "unresolved_gap": "Upper-range demand exceeds release-scenario Friday capacity by one",
  "reviewer": {"name": "Maya Calder", "role": "Revenue Manager"},
  "decision": {
    "status": "reviewed",
    "scenario": "hold_20_friday",
    "reason": "Protect coverage at the upper end of the Friday range",
    "recorded_at": "2027-03-03T10:15:00-06:00"
  },
  "review_history": [
    {"action": "snapshot_checked", "at": "2027-03-03T09:30:00-06:00"},
    {"action": "hold_20_friday_recorded", "at": "2027-03-03T10:15:00-06:00"}
  ],
  "export_status": "exported_example",
  "inventory_change_applied": false
}
```

The wedding export carries the same demo label, `decision.status: "open"`, the missing addendum as the gap and a null scenario.

## Commercial intake and evaluation

### Pilot intake and simulated buyer account

Ask for work email, role, organization and pilot interest, with an explicit, optional follow-up choice. Capture name where needed for the sales contact, location or property count, current property system/workflow, which offer or suite scope is being discussed, availability of date-stamped holds/bookings/terms, and an optional desired decision. Default the discussion to Pickup Forecast. Display the proposed annual model, quote status, scope and data permission status. Collect permission and sample records in the evaluation workflow after the responsible owner agrees.

Explain the next events near the form. Confirm the budget owner, renewal owner, reservations or integration lead and named reviewer. Ask the prospect to bring a past case, time-stamped snapshots, and the signed terms. Agree on the baseline, data access and pilot quote before confirming the signed scope. Show accessible validation, sending, success and failure states tied to the form's actual integration status. A concept form confirms locally with clear copy when delivery is unconnected.

The simulated account uses **DEMO · SIMULATED DATA**, Bellmere Conference Hotel, **Nora Vale, Director of Group Sales**, data permission **Pending**, baseline **PMS pickup report + group-sales spreadsheet + manual revenue review**, scope **one property / Pickup Forecast / proposed 60-event replay**, pilot quote **To agree**, and next action **Confirm data-owner authorization and baseline with the budget owner**. Show this on the account route alongside a link to the separate case workbench. Keep public-interest analytics free of the fictional account fields and all submitted contact details.

### Evaluation scorecard

Replay **60 completed group events** using only what was available at the original decision time for every case. Keep final actuals for scoring. Use the same event set, decision windows and units for the current approach and the proposed workflow. The buyer and reviewer sign the scope and agree on scoring, adverse outcomes and advancement thresholds before the replay.

| Measure | Proposed comparison rule | Evidence |
|---|---|---|
| Forecast error | Mean absolute error in room-nights per event-night for the baseline and candidate point estimates, with separately reported interval coverage and eligibility/sample count | Dated forecasts, held inventory and final booked room-nights |
| Feasible rooms released in time for resale | Count rooms that the reviewer finds feasible to release with enough resale lead time under the signed terms. Record group shortage and unused-room exposure separately. | Signed terms, as-of inventory, review outcome and timing |
| Review minutes | Compare time from opening equivalent inputs to documenting a recommendation, including evidence follow-up and unresolved cases | Comparable timed review sessions or agreed available baseline logs |
| Adverse outcomes | Record potential shortage by night, missed resale opportunity, release that conflicts with the contract and decisions blocked by missing evidence | Reviewed scenario and exception log |

If earlier estimates or timing are missing, agree a fair baseline reconstruction and report the affected cases. Use final booked totals for scoring as agreed and flag cases in which a prior release may have capped observed bookings. Score hypothetical shortage and resale eligibility as reviewed scenarios. Disallow future leakage through post-decision reservation snapshots, retroactive agreement edits, late cancellations or comparable histories that became available after the replay timestamp. The gate to move beyond the preview requires budget-owner funding, authorized representative records, and a named reviewer accepting the comparison protocol. Confirm who can sign scope and who decides renewal.

### Commercial development

- **Acquisition.** Show the annotated release decision to hotel revenue consultants and group-sales leaders. Use a short LinkedIn teardown of the fictional case and invite the person who owns the work to compare it with a past case.
- **Demand test.** Ask a director at one property to sign a paid shadow evaluation and supply dated snapshots of holds/bookings and signed release terms, subject to permission and scope.
- **Expansion.** Test revenue-consultant and property-system partner distribution. Build event-type benchmarks only from permissioned pickup histories. Treat sourcing, integration and renewal effort as discovery topics.
- **Business hypothesis.** At the proposed $24,000 annual price, 42 equivalent customers would yield $1,008,000 in annual recurring revenue. Keep the arithmetic and the tests of reachable buyers, price, renewal and implementation effort in the commercial handoff. Public pricing can carry the proposed license structure and quote process.
- **Ad variant A.** “Know which rooms to release before a group block expires.” Link to the problem/offer.
- **Ad variant B.** Offer the annotated Pickup Forecast decision as evidence the buyer can compare with their workflow. Link to the annotated teardown. Use measured claims after the authorized comparison provides them. Compare qualified meetings, data permission and paid evaluation interest. Record ad spend and consent separately.

| Event | Trigger and permitted fields |
|---|---|
| `offer_view` | Open an offer. Module, page family and generic campaign variant. |
| `demo_start` | Visitor starts the walkthrough. Entry route and generic campaign variant. |
| `reviewer_interaction` | Generic action type such as compare, evidence open, review or export. No decision or case payload. |
| `pilot_cta_click` | Pilot CTA activated. Page family and placement. |
| `qualified_request` | First-party intake marks a request qualified. Emit a minimal outcome event without identity, lead or case identifiers, form contents or free text. |

Set the privacy notice against actual consent, retention and provider behavior at implementation. Keep personal details, scenario values, case IDs, source identifiers and reviewer information out of analytics. Intake and CRM records use their own authorized storage.

## Brief-to-build acceptance checklist

| Requirement carried forward | Placement or handoff | Evidence required at build acceptance |
|---|---|---|
| Exact tagline, hospitality buyer, problem and main CTA | Home hero, Why Change, ad A | Live copy and both CTA destinations |
| Vision, mission and short AI workflow | Company, Platform, home architecture and Pickup Forecast | Accurate inputs, uncertainty and human review copy |
| Four named sellable products and separate scope drivers | Home, Products menu, suite page, four product pages, pricing and demo intake | Direct links, distinct UI, correct terms and product count |
| Target buyers, users, operators and event settings | Solutions hub and six detail pages, Trust and pilot | Role-appropriate scenarios and approved hotel-system authority |
| Market tools, substitutes and unresolved baseline comparison | Why Change, Sources, Results and pilot discovery | Vendor links, buyer-confirmed baseline and manual follow-up log when available |
| Proposed annual price and evaluation terms | Pricing, pilot intake, commercial preview | Qualified hypothesis wording and individually quoted scope |
| Two fictional cases and trace from input to export | Walkthrough, annotated decision, case queue and fixture | Working hold/release comparison, evidence panel, reviewer action, open case and real downloadable examples |
| Simulated commercial account and case workbench | Separate preview and demo routes | Simulated labels across account, queue, case, history and exports |
| Evaluation prerequisites, scorecard and advancement gate | Results, method, pilot and Trust | Dated data requirements, signed scope, named owners, replay plan and readable scorecard |
| Demand test, expansion, go-to-market, ad variants and $1m hypothesis | Annotated resource and public pilot context. Full execution plan in commercial handoff. | Approved outreach and campaign inputs, opportunity status and separate spend/consent capture |
| Waitlist, analytics, forms, sign-in and permission boundaries | Pilot, guided demo, contact, sign-in and Trust/Privacy | Real or labeled prototype submission behavior, test event payloads, consent and keyboard validation |
| Branding first, polished asset and component systems | Companion motion plan and future brand package | Original approved logo, favicon, palette, typography, source rights, interaction states and no template artifacts |
| Visual concept preview and screenshot deliverable | Working demo at 1440 px and 390 px, handbook screenshot slot | Real browser captures, legible source labels/dates/status, unresolved item, action and demo label. Caption the reviewed outcome and add descriptive alt text. |
| Provenance and portfolio distinction | Internal project record | Preserve RoomCohort history, legacy domain/clearance check, and A22 Appointment Dock (clinic cancellations) and A50 Ramp Harbor (aircraft turnaround) distinctions |
| Notion tracking requested for later | Internal handoff register | Buyer, named operator, integration owner, pilot module, data permission, baseline, success threshold, pilot quote, signed scope, decision, source links and rights, demo URL, screenshot verification and next action |
| Production handoff | Project repo and deployment workflow after build authorization | Production build, README, original assets, QA results and appropriate GitHub, Vercel and domain handoff |

The later browser captures show the full convention record on desktop and the same decision on mobile, with the source drawer/disclosure and reviewer action open at the needed moments. Include a separate mobile crop or full-page frame when the unresolved evidence would otherwise sit below the fold. Suggested alt text for the reviewed capture is “Simulated Pickup Forecast case showing Friday's 34–41 room-night forecast, two scenarios, signed clause §6.2, and the revenue manager's decision to hold 20 rooms.”

Before design approval, trace the four modules, case, evidence, pilot ask, baseline and decision gate through this checklist. Before presentation, verify the preview end to end in a browser, confirm the export labels and test keyboard and mobile operation. Before launch, confirm the approved domain, real contact and social destinations, form/auth integration status, asset rights, legal notices and authorized GitHub/Vercel handoff.
