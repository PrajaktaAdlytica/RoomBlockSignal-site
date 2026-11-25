export const demoLabel = "DEMO · SIMULATED DATA";
export const pitch = "AI forecasts group bookings by night and shows the trade-off of releasing rooms early.";
export const products = [
  {slug:"group-contract-intake", name:"Group Contract Intake", tone:"clay", kind:"contract", space:"The reception desk", subtitle:"Start with what the hotel signed.", teaser:"Turn signed group terms into an agreement record the team can verify.", job:"Extract room commitments, room types, booking deadlines and unused-room charges from signed group agreements.", scope:"Property and agreement format", roles:"Group sales coordinator · Reservations operations", inputs:"Signed agreement, amendments, room types and property time zone", outputs:"Reviewed clause record with an effective date, source version and open items", chapters:[
    ["Bring in the signed agreement","Capture the original terms, the controlling version and any signed addenda. Keep a reference to the underlying document beside each extracted term."],
    ["Verify deadlines and exposure","Compare the proposed booking cutoff, early-return allowance and unused-room terms to the actual excerpt. Correct a field or leave it open for a reviewer."],
    ["Hand off reviewed terms","Send versioned commitments and rule status into the shared case. A missing controlling addendum blocks a release recommendation."]]},
  {slug:"pickup-forecast", name:"Pickup Forecast", tone:"blue", kind:"forecast", space:"The bookings ledger", subtitle:"See the shape of pickup, night by night.", teaser:"Read a nightly forecast range beside actual bookings and the rooms still held.", job:"Estimate how many rooms the group will book on each night from dated reservations and comparable event patterns, with a range of likely outcomes.", scope:"Group event and forecast window", roles:"Director of Group Sales · Revenue Manager", inputs:"Timestamped bookings and holds, comparable history and event dates", outputs:"Nightly booked totals, forecast ranges, as-of timestamps and evidence gaps", pilot:true, chapters:[
    ["Build the view as of the decision","Use only the reservations, holds and comparable history available at the original review time. Preserve the time zone and source version."],
    ["Read each night on its own","Compare Friday’s 28 booked and estimated 34–41 with Saturday’s 49 booked and estimated 53–58. Both nights began with 60 rooms held."],
    ["Carry the range into the decision","Bring the high and low forecast into Release Scenarios. Ask a named reviewer to resolve gaps in pickup history or contract terms."]]},
  {slug:"release-scenarios", name:"Release Scenarios", tone:"sage", kind:"rooms", space:"The guest corridor", subtitle:"See what changes when rooms come back.", teaser:"Compare retained group capacity, resale inventory and signed commitments.", job:"Compare when to return unsold rooms to general inventory and how each alternative affects group availability and contract commitments.", scope:"Contract-rule set and release scenarios", roles:"Revenue Manager · Reservations Operations Lead", inputs:"Reviewed early-return rules, cutoff, nightly forecast and current allotment", outputs:"Capacity and shortfall by scenario with a reviewed handoff", chapters:[
    ["Set the alternatives","Hold the Friday allocation of 60, or model returning 20 before the contractual cutoff and leaving 40 for the group."],
    ["Check the edge of the range","The release alternative makes 20 rooms available for potential resale and leaves a possible one-room group shortfall. Review the unused-room clause and approval requirement."],
    ["Record the recommendation","The revenue manager records the modeled scenario and rationale. Hotel operations handles approved changes in the hotel booking system."]]},
  {slug:"block-reconciliation", name:"Block Reconciliation", tone:"plum", kind:"ledger", space:"The operations office", subtitle:"Close the block with a traceable record.", teaser:"Reconcile final bookings against the commitment and reviewed adjustments.", job:"Check a closed group event’s final bookings against the original room commitment and approved changes.", scope:"Closed event and bookings export", roles:"Reservations Operations Lead · Group Sales Coordinator", inputs:"Closed-event reservations export, agreement version and approved adjustment history", outputs:"Reviewed variance record, unresolved line items and an export", chapters:[
    ["Collect the final record","Bring the signed commitment and the final booking export together with the adjustments recorded during the event."],
    ["Work through differences","Review each variance, mark where source evidence is missing, and assign the outstanding item before closing the event."],
    ["Export the reviewed result","Keep the original and adjusted commitments, the reviewed decision and open items with the final record."]]}
];
export const productPath = p => `/products/${p.slug}`;
export const solutions = [
  {slug:"conferences",name:"Conferences",label:"Event setting",tone:"blue",kind:"forecast",heading:"Plan for different pickup on each night.",intro:"Convention demand can arrive in waves. Compare the arrival and peak nights separately while the hotel still has a release decision to make.",points:[["Watch the shoulder night","See whether slow Friday bookings are likely to catch up before cutoff."],["Account for overflow","Compare the final room-night range to retained capacity and surface the upper-range shortage."],["Share the basis","Let sales and revenue inspect the same clause, snapshot and scenario before recommending a change."]],go:"/demo/pickup-forecast",cta:"Open the convention case"},
  {slug:"weddings",name:"Weddings",label:"Event setting",tone:"plum",kind:"contract",heading:"Keep the decision open when terms change.",intro:"Attendance shifts can change the block. Confirm which signed addendum controls the deadline and commitments before recommending a release.",points:[["Check the source","Distinguish a later informal note from a signed, controlling term."],["Assign the follow-up","Show the missing agreement and next action to the named revenue reviewer."],["Preserve the exception","Export the decision as open with the evidence gap and date."]],go:"/demo/pickup-forecast?case=RBS-032",cta:"Inspect the unresolved wedding"},
  {slug:"tour-groups",name:"Tour groups",label:"Event setting",tone:"sage",kind:"rooms",heading:"Compare pickup across recurring arrivals.",intro:"Use permissioned histories from comparable departures to distinguish a late booking pattern from an unsold allocation.",points:[["Define the cohort","Group comparable programs by event type, arrival pattern and review window."],["Keep the cutoff visible","Compare each departure’s booking pace with its actual agreement and deadline."],["Start with one program","Define representative records and a fair current-method baseline before expanding."]],go:"/request-pilot",cta:"Discuss a repeat program"},
  {slug:"group-sales",name:"Group sales",label:"Hotel role",tone:"clay",kind:"contract",heading:"Give sales a release decision it can explain.",intro:"The director owns the business case. The coordinator brings the signed agreement, booking history and proposed next step into one review.",points:[["Gather the dated record","Identify the controlling version and snapshot available on the original decision day."],["Make the recommendation reviewable","Include the range, source reference, unresolved items and the person responsible."],["Define the commercial scope","Confirm who signs, who owns renewal and which property enters the evaluation."]],go:"/request-pilot",cta:"Review the pilot prerequisites"},
  {slug:"revenue-management",name:"Revenue management",label:"Hotel role",tone:"blue",kind:"forecast",heading:"Review the trade-off before cutoff.",intro:"Check the forecast interval, timing, potential resale opportunity and group shortfall before recording a scenario.",points:[["Inspect the observed pace","Read each night’s booked count and the range beside the dated snapshot."],["Consider both alternatives","Review unsold exposure under a hold and coverage at the top of the range after a release."],["Record the recommendation","Keep the rationale and controlling clause beside the selected scenario."]],go:"/demo/pickup-forecast",cta:"Compare hold and release"},
  {slug:"reservations-operations",name:"Reservations operations",label:"Hotel role",tone:"sage",kind:"ledger",heading:"Move a reviewed decision into hotel operations.",intro:"The reservations operations lead maintains block records, validates source data and applies changes approved by the hotel.",points:[["Validate the property export","Check stable identifiers, local dates, room types and dated holds against the reservation feed."],["Confirm approval","Review the scenario, written authorization and effective cutoff before acting in the booking system."],["Close the event","Reconcile final bookings and approved changes with the original room commitment."]],go:"/integrations",cta:"Inspect data requirements"}
];
export const scorecard = [
  ["Forecast error","Mean absolute error in room-nights per event-night. Report interval coverage, eligible sample count and missing records separately."],
  ["Feasible releases","Count rooms the reviewer can release under signed terms with sufficient time for resale. Track shortage and unused-room exposure."],
  ["Review minutes","Time from opening equivalent inputs to documenting a recommendation, including follow-up for missing evidence."],
  ["Adverse outcomes","Record potential shortage, missed resale opportunities, contractual conflicts and cases blocked by missing evidence."]
];
export const faq = [
  ["Who is this for?","Directors of hotel group sales at regional chains or meetings-focused property groups. Group sales coordinators and revenue managers review the cases. Reservations operations owns the hotel-system handoff."],
  ["What goes into a forecast?","Dated reservation activity and held inventory, with permissioned booking histories from comparable events. The forecast shows a range by event night and retains the as-of timestamp."],
  ["Who approves a room release?","The hotel approves and applies real inventory changes in its booking system. The public walkthrough records a simulated scenario choice."],
  ["What happens when the evidence is incomplete?","The case stays open with the missing source and an assigned reviewer. The example wedding case needs a signed addendum before a release scenario can be recommended."],
  ["How much does it cost?","The current hypothesis is a $24,000 annual hotel group license with per-property expansion. Each scope is quoted during discovery. The one-property evaluation is priced separately."],
  ["What records are needed for the evaluation?","Date-stamped bookings and holds, signed terms and cutoffs, comparable histories when permissioned, and final bookings for scoring. Agree on the baseline and approval roles before providing records."],
  ["Do you connect to our property-management system?","The evaluation starts by confirming whether timestamped exports are available and usable. Live connections and integrations are evaluated with the property."],
  ["Can we try the preview without signing in?","Yes. Both fictional cases and sample exports are available from the public walkthrough. Existing pilot access and help are shown on the sign-in page."]
];
export const marketSource = "https://groups360.com/hotel-solutions/housing/";
export const cases = {
  "RBS-027": {
    case_id:"RBS-027", data_label:demoLabel, property:"Bellmere Conference Hotel", event:"Verdan Trade Convention",
    unit:"room-night", contracted_room_nights:120, as_of:"2027-03-03T09:00:00-06:00", cutoff:"2027-03-05T17:00:00-06:00",
    sources:[
      {id:"SNAP-027-0303", name:"Reservations snapshot", date:"2027-03-03T09:00:00-06:00", display:"March 3, 2027 · 09:00 CST", detail:"Friday 28 booked and Saturday 49 booked. The group held 60 rooms each night."},
      {id:"HIST-027-v1", name:"Comparable convention history", date:"2027-02-26", display:"February 26, 2027 · v1", detail:"Fictional history of comparable convention pickup, limited to records available at the review date."},
      {id:"AGR-027-v3", name:"Signed group agreement · §6.2", date:"2027-01-20", display:"January 20, 2027 · v3", section:"6.2", detail:"Up to 20 Friday room-nights may return to general inventory by March 5 at 17:00 CST with written hotel approval. Approved early returns are excluded from the unused-room charge. Retained rooms remain subject to signed terms."}
    ],
    agreement_terms:{maximum_early_friday_return:20, requires_written_hotel_approval:true, approved_early_returns_excluded_from_unused_room_charge:true},
    booked_as_of:{friday:28,saturday:49}, forecast:{friday:[34,41],saturday:[53,58]},
    friday_scenarios:[
      {scenario:"hold_20_friday",capacity:60,return:0,unused_capacity:[19,26],shortfall:[0,0]},
      {scenario:"release_20_friday",capacity:40,return:20,unused_capacity:[0,6],shortfall:[0,1]}
    ],
    proposed_finding:"Consider returning up to 20 Friday room-nights before cutoff, subject to a review of the one-room upper-range shortfall and written hotel approval.",
    unresolved_gap:"At the top of the Friday forecast range, one more room may be needed than the release scenario retains.",
    reviewer:{name:"Maya Calder",role:"Revenue Manager"},
    review_history:[{action:"snapshot_checked",at:"2027-03-03T09:30:00-06:00"}]
  },
  "RBS-032": {
    case_id:"RBS-032", data_label:demoLabel, property:"Alder House Hotel", event:"Mira Vale Wedding",unit:"room-night",
    contracted_room_nights:null, as_of:"2027-04-21", cutoff:null,
    sources:[
      {id:"SNAP-032-0421",name:"Reservations snapshot",date:"2027-04-21",display:"April 21, 2027",detail:"Available dated record. Hold commitments depend on the controlling agreement."},
      {id:"AGR-032-v1",name:"Base group agreement",date:"2027-02-02",display:"February 2, 2027 · v1",detail:"Signed base version. A later unsigned note references an addendum."},
      {id:"ADD-032",name:"Signed controlling addendum",date:null,display:"Missing · date unknown",detail:"Confirm the signed addendum and authoritative cutoff before assessing a release.",missing:true}
    ],
    agreement_terms:null,booked_as_of:null,forecast:null,friday_scenarios:[],
    proposed_finding:"Withhold a release recommendation while the controlling addendum is missing.",
    unresolved_gap:"Signed addendum and authoritative cutoff are unverified.",
    reviewer:{name:"Maya Calder",role:"Revenue Manager"},
    review_history:[{action:"missing_addendum_flagged",at:"2027-04-21"}]
  }
};
