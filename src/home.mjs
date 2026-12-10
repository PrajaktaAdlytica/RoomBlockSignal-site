import { teamHome } from "./team.mjs";
import { lobby } from "./lobby.mjs";
import { products, faq } from "./content.mjs";
import {icon, eyebrow, demo, pilot, explore, action, a, heading, faqList, metrics, bookingChart, plan, productCard, pilotPanel, scorecardBlock, ctaScene} from "./ui.mjs";

const stages=[
  ["contract","Signed terms","Agreement version and cutoff","Confirm the terms that control the decision, including what the hotel can return early."],
  ["forecast","Nightly pickup","Dated holds, bookings and historical patterns","Use permissioned comparable events and current activity to estimate the likely final bookings for each night."],
  ["rooms","Release scenarios","Group capacity and potential resale","Apply verified rules to compare holding 60 Friday rooms with returning 20 before cutoff."],
  ["user","Human review","Reviewer decision and handoff","Assign the open issue and record the scenario. The hotel applies approved inventory changes in its booking system."]
];
export function workflow(l, id="workflow") {
  return `<div class="flow-shell" data-flow><div class="flow-inputs" aria-label="Workflow stages">${stages.map(([name,label],i)=>`<button class="flow-step" type="button" data-flow-step="${i}" aria-pressed="${i===0}" aria-controls="${id}-detail"><span>${icon(name,23)}</span>${label}</button>`).join("")}</div><div class="flow-detail" id="${id}-detail" aria-live="polite"><div class="flow-detail-icon">${icon("contract",28)}</div><div><small>${stages[0][1]}</small><strong>${stages[0][2]}</strong><p>${stages[0][3]}</p></div></div><span class="flow-footer">Signed agreement → nightly range → scenario → reviewer decision → hotel-system handoff</span></div>`;
}
export const workflowData=stages.map(([name,label,title,text])=>[icon(name,28),label,title,text]);

export function corridor(l,{annotated=false}={}) {
  return `<section id="corridor" class="corridor" data-section="corridor"><div class="corridor-photo"><img class="scene-plate" data-camera src="${l.asset("images/corridor.webp")}" width="1672" height="941" loading="lazy" alt=""><div class="wrap corridor-title">${heading(annotated ? "Annotated decision · RBS-027" : "The guest corridor","Hold 20 or <em>release 20?</em>","A fictional 120-room convention block. There are 60 rooms held each night across two nights.","left")}</div></div>
  <div class="wrap corridor-inner"><div class="decision-panel" data-compare data-reveal="up">
    <div class="decision-top"><div>${eyebrow("Friday inventory · RBS-027")}<h3>See where the rooms go.</h3></div>${demo()}</div>
    <div class="compare-grid">
      <div class="plan-block">
        ${plan(false,annotated ? "annotated-plan" : "home-plan")}
        <div class="plan-key"><span>Group inventory</span><span>Potential resale</span></div>
        <p class="unit-note">Schematic allocation. Room shapes illustrate capacity.</p>
      </div>
      <div class="compare-controls">
        <div class="segmented" aria-label="Select a Friday scenario"><button type="button" aria-pressed="true" data-choose="hold">Hold 20</button><button type="button" aria-pressed="false" data-choose="release">Release 20</button></div>
        <div class="compare-numbers" aria-live="polite">
          <div><span>Group capacity</span><strong data-count="capacity">60</strong></div><div><span>Returned to inventory</span><strong data-count="returned">0</strong></div><div><span>Unused capacity</span><strong data-count="unused">19–26</strong></div><div><span>Possible shortfall</span><strong data-count="shortfall">0</strong></div>
        </div><p class="compare-note" data-compare-note>Holding all 60 covers the full Friday forecast range of 34–41.</p>
      </div>
    </div>
    <div class="decision-bottom"><div>${icon("clock",19)}<span>Cutoff · March 5, 2027 at 17:00 CST</span></div>${a(l,"/demo/pickup-forecast","Inspect sources and compare")}</div>
  </div></div></section>`;
}
export function reviewBlock(l) {
  return `<section id="review" class="section review-section" data-section="review"><div class="wrap split review-split">
    <div class="copy-stack">${heading("The revenue office","Put the evidence <em>beside the decision.</em>","The revenue manager can trace the AI-supported suggestion to a dated snapshot and the signed unused-room clause, then record a rationale or leave the case open.","left")}
    <div class="role-note" data-reveal="left">${icon("user",24)}<div><b>Maya Calder · Revenue Manager</b><span>Reviews room-night range and signed terms</span></div></div>${a(l,"/platform","See the staff handoff")}</div>
    <div class="evidence-preview" data-reveal="right"><div class="evidence-top"><span>${icon("ledger",18)} Case workbench</span>${demo()}</div>
    <div class="evidence-item"><div class="file-icon">${icon("contract",21)}</div><div><strong>Signed group agreement · §6.2</strong><small>AGR-027-v3 · January 20, 2027</small></div><span class="status status-good">On file</span></div>
    <div class="evidence-item"><div class="file-icon tint-clay">${icon("info",21)}</div><div><strong>One room at the upper end of range</strong><small>Friday · 41 forecast / 40 after release</small></div><span class="status status-warn">Review</span></div>
    <div class="evidence-item"><div class="file-icon tint-plum">${icon("contract",21)}</div><div><strong>Signed wedding addendum</strong><small>RBS-032 · Evidence incomplete</small></div><span class="status status-warn">Open</span></div>
    <div class="evidence-footer">${explore(l)}<span>Only the hotel can approve a release.</span></div>
    </div></div></section>`;
}
const eventCards=[
  ["conferences","Conferences","Compare a slow arrival night with a stronger peak night.","forecast","blue"],
  ["weddings","Weddings","Leave the decision open until the signed addendum is available.","contract","plum"],
  ["tour-groups","Tour groups","Compare recurring departures using permissioned pickup histories.","rooms","sage"]
];
function events(l) {
  return `<section class="section event-section"><div class="wrap">${heading("The events level","Same hotel. Different pickup.","The booking window and contract can change with each group. Start with the evidence the property has for that event.")}<div class="event-grid">${eventCards.map(([slug,title,copy,kind,tone],i)=>`<a class="event-card tone-${tone}" href="${l.href("/solutions/"+slug)}" data-reveal="${["left","up","right"][i]}"><div class="event-art event-${slug}"><span></span><span></span><span></span><b>${icon(kind,35)}</b></div><div class="event-copy"><h3>${title}</h3><p>${copy}</p>${icon("arrow",20)}</div></a>`).join("")}</div></div></section>`;
}
export function home(l) {
  return `${lobby(l)}
  <nav class="chapter-bar" aria-label="Hotel walkthrough"><div class="wrap"><a data-chapter="reception" href="#reception">${icon("bell",15)}Reception</a><a data-chapter="directory" href="#directory">${icon("lift",15)}Lift lobby</a><a data-chapter="corridor" href="#corridor">${icon("rooms",15)}Guest corridor</a><a data-chapter="review" href="#review">${icon("ledger",15)}Revenue office</a><a data-chapter="evaluation" href="#evaluation">${icon("calendar",15)}Meeting room</a></div></nav>

  <section id="reception" class="section reception" data-section="reception"><div class="wrap split reception-split">
    <div class="copy-stack">${heading("Reception","Friday is filling <em>more slowly.</em>","Hotels hold rooms for conferences, weddings and tour groups before guests book. Low pickup can leave rooms empty. Return them too early and the group can run short.","left")}
      <div class="reception-sources" data-reveal="up"><h3>What teams check today</h3><div>${icon("ledger",19)}<span>PMS pickup report</span></div><div>${icon("grid",19)}<span>Group-sales spreadsheet</span></div><div>${icon("user",19)}<span>Revenue manager’s release review</span></div></div>
      ${a(l,"/why-change","Compare the current workflow")}
    </div>
    <div class="reception-stage" data-reveal="right"><img class="scene-plate" data-camera src="${l.asset("images/reception.webp")}" width="1672" height="941" loading="lazy" alt=""><div class="reception-card"><div class="reception-card-head"><b>Group bookings as of March 3</b>${demo()}</div>${bookingChart()}<div class="reception-clause">${icon("contract",20)}<span>Signed release terms</span><b>§6.2</b></div></div><div class="desk-plaque"><i></i> Reservations desk</div></div>
  </div></section>

  <section id="directory" class="section directory" data-section="directory"><div class="wrap directory-heading">${heading("The lift directory","Four products. <em>One room-block record.</em>","Start with the nightly forecast. Bring in signed terms, compare releases, then reconcile the event when the bookings close.","left")}<div class="directory-tools" data-reveal="down">${a(l,"/products","View all products","btn btn-ghost")}<a class="skip-rail text-link" href="#platform">Skip to the platform</a></div></div><div class="rail-frame"><div class="wrap rail-viewport"><div class="offer-track">${products.map(p=>productCard(l,p,"home-"+p.slug)).join("")}</div></div></div><div class="wrap directory-foot"><div class="rail-controls" aria-label="Browse products"><button type="button" data-rail-step="-1" aria-label="Previous product">${icon("arrow",20)}</button><button type="button" data-rail-step="1" aria-label="Next product">${icon("arrow",20)}</button></div><div class="rail-progress" aria-hidden="true"><span></span></div><span class="directory-note">Pickup Forecast leads the paid evaluation.</span></div></section>

  <section id="platform" class="section platform-section" data-section="platform"><div class="wrap split platform-split">
    <div class="copy-stack">${heading("From reception to revenue","How a booking becomes <em>a reviewable signal.</em>","An AI forecasting model uses comparable events and current reservations to estimate bookings for each night. Staff compare the range and the signed agreement before recommending a change.","left")}${a(l,"/platform","Explore the platform")}</div>
    <div class="lift-frame" data-reveal="right"><div class="lift-top"><span>AGREEMENT TO HANDOFF</span><span aria-hidden="true">◇</span></div>${workflow(l,"home-flow")}<div aria-hidden="true" class="lift-gate left"></div><div aria-hidden="true" class="lift-gate right"></div></div>
  </div></section>

  ${corridor(l)}
  ${reviewBlock(l)}
  ${events(l)}

  <section id="evaluation" class="section evaluation-section" data-section="evaluation"><div class="wrap split evaluation-split">
    <div class="copy-stack">${heading("The meeting room","Test it against <em>the way you work today.</em>","Replay 60 completed events using the information available at each original decision. Compare the forecast, rooms that could be released in time for resale, and time spent reviewing.","left")}
    <div class="evaluation-prereq" data-reveal="up">${icon("key",23)}<div><b>Bring a budget owner, data owner and named reviewer.</b><p>Agree on a baseline, scoring rules and the threshold to proceed before sharing records.</p></div></div>${a(l,"/results","Review the evaluation scorecard")}</div>
    <div data-reveal="right">${scorecardBlock()}</div>
  </div></section>

  <section class="section pricing-home"><div class="wrap">${heading("Pilot & pricing","Start with Pickup Forecast.","A scoped paid evaluation begins with one property and a decision the hotel can replay.")}${pilotPanel(l)}</div></section>
  <section class="section faq-section"><div class="wrap split faq-split">${heading("Frequently asked questions","A few details <em>before we meet.</em>","See the full FAQs for information about data access, integrations and review.")}<div data-reveal="up">${faqList(faq.slice(0,5))}${a(l,"/resources/faq","Read all FAQs")}</div></div></section>
  ${teamHome(l)}
  ${ctaScene(l)}`;
}
