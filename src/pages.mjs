import { companyContact, companyDetails, funding } from "./company.mjs";
import {products,productPath,solutions,faq,pitch,marketSource} from "./content.mjs";
import {icon,eyebrow,demo,pilot,explore,a,action,heading,faqList,metrics,points,artifact,productCard,pilotPanel,scorecardBlock,ctaScene} from "./ui.mjs";
import {workflow,corridor} from "./home.mjs";
import {intake,auth} from "./forms.mjs";

export const hero=(l,{label,title,copy,visual="",tone="ivory",primary="",secondary=""})=>`<section class="inside-hero tone-${tone}"><div class="wrap inside-grid${visual?"":" inside-single"}"><div class="inside-copy" data-enter>${eyebrow(label)}<h1>${title}</h1><p>${copy}</p>${primary||secondary?`<div class="actions">${primary}${secondary}</div>`:""}</div>${visual?`<div class="inside-visual" data-enter>${visual}</div>`:""}</div></section>`;
const section=(label,title,content,extra="")=>`<section class="section ${extra}"><div class="wrap">${heading(label,title)}${content}</div></section>`;
const rows=items=>`<div class="content-rows">${items.map(([name,text])=>`<article data-reveal="up"><h3>${name}</h3><p>${text}</p></article>`).join("")}</div>`;
export const diagram=(items,kind="rooms")=>`<div class="info-diagram">${items.map(([label,value],i)=>`<div><span>${icon(i===0?kind:["forecast","user","check"][i-1],21)}</span><div><small>${label}</small><b>${value}</b></div></div>`).join("")}</div>`;
const visual=(kind,id)=>`<div class="product-hero-card">${demo()}${artifact(kind,id,true)}</div>`;
const quick=(l,cfg,items)=>hero(l,cfg)+section(cfg.detailLabel||"In practice",cfg.detailTitle||"How it works",rows(items))+ctaScene(l,{photo:false});
const offers=(l,prefix)=>`<div class="offer-grid">${products.map(p=>productCard(l,p,prefix+p.slug)).join("")}</div>`;
function links(l,items){return `<div class="link-grid">${items.map(([url,name,desc,kind="contract",tone="sage"])=>`<a class="link-card tone-${tone}" href="${l.href(url)}" data-reveal="up"><span class="point-icon">${icon(kind,24)}</span><h3>${name}</h3><p>${desc}</p><span class="link-card-go">Explore ${icon("arrow",18)}</span></a>`).join("")}</div>`;}
function product(l,p){
  return hero(l,{label:p.name,title:p.subtitle,copy:p.job,tone:p.tone,visual:visual(p.kind,"module-"+p.slug),primary:explore(l,"btn-primary"),secondary:p.pilot?pilot(l,"btn-outline"):a(l,"/products","View all products","btn btn-outline")})
  +`<section class="spec-band"><div class="wrap">${metrics([["Responsible roles",p.roles],["Offer scope",p.scope],["Inputs",p.inputs],["Output",p.outputs]])}</div></section>`
  +section(p.space,"From input to handoff",points(p.chapters))
  +section("Connected offers","Where this module fits",links(l,products.filter(item=>item!==p).map(item=>[productPath(item),item.name,item.teaser,item.kind,item.tone])),"soft-section")
  +section("Product questions","What to confirm in discovery",faqList([["What determines the quote?",p.scope+". We agree on the inputs, review roles and acceptance criteria during discovery."],faq[2],faq[6]]))+ctaScene(l,{photo:false});
}
function suite(l){
  return hero(l,{label:"Product suite",title:"Four products. One group record.",copy:"Bring together the commitments, nightly demand, operational trade-offs and final bookings. Pickup Forecast leads the first paid evaluation.",tone:"sage",visual:workflow(l,"suite-flow"),primary:explore(l,"btn-primary"),secondary:pilot(l,"btn-outline")})
    +section("The lift directory","Explore all four offers",offers(l,"suite-"))+section("One property to start","How the offers are scoped",pilotPanel(l),"soft-section")+ctaScene(l,{photo:false});
}
function platform(l){
  return hero(l,{label:"Platform",title:"Carry the evidence through every handoff.",copy:pitch+" One case connects the agreement, current bookings, expected demand and the person responsible for review.",visual:workflow(l,"platform-flow"),tone:"plum",primary:explore(l,"btn-primary"),secondary:a(l,"/trust","Review the controls","btn btn-outline")})
    +section("Shared record","From signed terms to event closeout",points([
      ["Capture the inputs","Keep a source identifier, date, version, as-of timestamp and property time zone for booked and held inventory."],
      ["Freeze the decision window","Estimate pickup from permissioned events and reservations available at that point. Document the range by event night."],
      ["Compare, review and export","Record alternatives, issues, assigned reviewer, rationale, decision history and export status on one case."],
      ["Hand off to operations","The hotel approves any change and applies it in the booking system. Check final bookings against signed commitments at close."]
    ]))+section("Data readiness","Start with the records your team uses",links(l,[["/integrations","Integration inputs","Confirm property exports, mapping and owners.","grid","blue"],["/trust","Decision authority","See permission and review boundaries.","lock","sage"],["/demo/commercial-preview","Commercial preview","Inspect a simulated evaluation account.","user","plum"]]),"soft-section")+ctaScene(l,{photo:false});
}
function why(l){
  return quick(l,{label:"Why change",title:"Compare pickup and terms while there’s still time to act.",copy:"A block can leave the property with unsold rooms. An early release may leave the group short. The review needs a dated view of both risks.",tone:"clay",visual:diagram([["System report","What has been booked?"],["Sales spreadsheet","What is still held?"],["Signed agreement","What can be returned and when?"]]),primary:explore(l,"btn-primary"),detailTitle:"The workflow to compare"},[
    ["Property-management pickup report","Shows what is booked and held as of an export. Confirm whether the property retains timestamped snapshots and any estimates used in the original review."],
    ["Group-sales spreadsheet","May bring booking pace, group context and deadlines together. Confirm which fields are recreated and how conflicting versions are resolved."],
    ["Revenue manager’s review","Handles the trade-off and manual follow-up. Identify which cases already get resolved, which terms require a check, and how staff handle missing evidence."],
    ["Existing market tools","Groups360’s GroupSync Housing is an established room-block tool. Compare the proposed workflow directly with the buyer’s current process during discovery. "+a(l,"/resources/sources","Read the market context")]
  ]);
}
const solutionLinks=(l,items)=>links(l,items.map(s=>["/solutions/"+s.slug,s.name,s.intro,s.kind,s.tone]));
function solution(l,s){
  return hero(l,{label:s.label+" · "+s.name,title:s.heading,copy:s.intro,tone:s.tone,visual:visual(s.kind,"solution-"+s.slug),primary:action(l,s.go,s.cta)})
    +section(s.name,"What the team needs to see",points(s.points))
    +section("Connected workflow","Explore the platform by role",solutionLinks(l,solutions.slice(3).filter(other=>other!==s)),"soft-section")+ctaScene(l,{photo:false});
}
function solutionIndex(l){
  return hero(l,{label:"Solutions",title:"For the people behind the room block.",copy:"Different events bring different booking patterns. Your team shares responsibility for the agreement, forecast, review and hotel-system handoff.",tone:"blue",visual:diagram([["Budget owner","Director of Group Sales"],["Decision reviewer","Revenue Manager"],["System operator","Reservations Operations Lead"]],"user"),primary:explore(l,"btn-primary")})
    +section("Event settings","Start with the kind of group",solutionLinks(l,solutions.slice(0,3)))
    +section("Hotel roles","Follow the handoff",solutionLinks(l,solutions.slice(3)),"soft-section")+ctaScene(l,{photo:false});
}
function results(l,method=false){
  return hero(l,{label:method?"Evaluation method":"Evaluation & results",title:method?"Replay the original decision window.":"Measure the decision before making a claim.",copy:"Replay 60 completed group events alongside the property’s current workflow. Start with an agreed baseline, scoring rules, adverse outcomes and a named reviewer.",tone:"sage",visual:scorecardBlock(),primary:pilot(l),secondary:a(l,method?"/results":"/resources/evaluation-method",method?"View the scorecard":"Read the full method","btn btn-outline")})
    +section("Replay protocol",method?"What goes into the comparison":"How the comparison works",rows([
      ["Select comparable cases","Use the same event set, decision windows and units. Use held and booked inventory and signed terms as they existed when the decision was made. Keep final actuals for scoring."],
      ["Agree a fair baseline","Include the property’s PMS report, group-sales spreadsheet and existing revenue review. If historical estimates or timings are missing, define an acceptable reconstruction and report coverage."],
      ["Agree on adverse outcomes","Score room-night forecast error, feasible rooms released with time to resell, review minutes, potential group shortage and conflicts with the signed terms."],
      ["Set the decision gate","The budget owner funds the evaluation, the data owner authorizes representative records and a named reviewer accepts the protocol. Review results with the buyer before deciding whether to continue or expand."]
    ]))+section("Worked example","Inspect the evidence behind a decision",links(l,[["/resources/annotated-room-release","Friday room release","Read the annotated case beside the signed clause.","contract","clay"],["/demo/pickup-forecast?case=RBS-032","Incomplete evidence","See an unresolved case and the required follow-up.","ledger","plum"]]),"soft-section")+ctaScene(l,{photo:false});
}
function pricing(l){
  return hero(l,{label:"Pricing",title:"One property first. Scope that follows the work.",copy:"Start with a paid Pickup Forecast shadow evaluation. Quote each scope separately, then assess whether the proposed annual license fits the hotel group.",tone:"ivory",visual:diagram([["First evaluation","Pickup Forecast · one property"],["Annual model","Hotel group license"],["Expansion","Additional properties by scope"]],"key"),primary:pilot(l),secondary:a(l,"/results","See the evaluation criteria","btn btn-outline")})
    +section("Commercial structure","Evaluation and annual license",pilotPanel(l,{annual:true}),"soft-section")
    +section("What the quote covers","Four separately scoped offers",`<div class="scope-table">${products.map(p=>`<div><strong>${p.name}</strong><span>${p.scope}</span>${a(l,productPath(p),"View module")}</div>`).join("")}</div>`)
    +section("Pricing FAQ","Before you scope the evaluation",faqList([faq[4],faq[5],["Who signs the scope?","Confirm the budget owner who can sign, the data owner who authorizes access, the named reviewer and who owns renewal."]]))+ctaScene(l,{photo:false});
}
function integrations(l){
  return quick(l,{label:"Integrations",title:"Start with data the hotel can authorize.",copy:"Configure room types, cutoff dates and signed group terms for each property. Confirm the reservation exports and ownership with the hotel before defining scope.",tone:"blue",visual:diagram([["Input","Dated reservation export"],["Mapping","Property, room type and time zone"],["Authorization","Named data owner"]],"grid"),primary:pilot(l),detailTitle:"Data and deployment review"},[
    ["Reservation history","Request timestamped booked and held inventory, reservation activity by arrival date, stable identifiers and final room-night totals. Confirm the boundary used for as-of replay."],
    ["Property setup","Review room-type categories, cutoff time zones, event identifiers and signed amendments. Connect terms to the correct effective date and property."],
    ["Permission and ownership","Obtain representative records after the data owner authorizes access. Identify the integration owner and the reservations lead who checks input quality."],
    ["Live connection scope","Start by evaluating files and fields. Review possible property-system connections, operational access and implementation effort with the hotel."]
  ]);
}
function trust(l){
  return quick(l,{label:"Trust",title:"See the uncertainty. Keep approval with the hotel.",copy:"The public preview uses fictional records. A real evaluation requires data permission, a named reviewer and a documented baseline.",tone:"sage",visual:diagram([["Source lineage","Version and as-of timestamp"],["Reviewer","Named human decision owner"],["Change authority","Hotel booking system"]],"lock"),primary:explore(l,"btn-primary"),detailTitle:"How the review boundary works"},[
    ["Evidence and uncertainty","The workbench shows the source date or version, forecast range, open gaps and history. The wedding fixture stays open pending the signed addendum."],
    ["Hotel-controlled release","The workbench records a simulated choice. The hotel approves and applies real inventory changes in its booking system."],
    ["Permission and exports","Provide representative records after authorization. Agree on permissions, integrations and deployment controls in the evaluation scope."],
    ["Analytics and privacy","The local preview event log contains event names, public module identifiers and timestamps for this browser session. Contact details, case records, decisions and notes stay out of analytics. "+a(l,"/legal/privacy","Read the privacy notice")]
  ]);
}
const library=[
  ["/resources/annotated-room-release","Annotated room-release decision","How one group and one signed clause shape two alternatives.","contract","clay"],
  ["/resources/evaluation-method","Evaluation method","A proposed 60-event replay and scorecard.","forecast","blue"],
  ["/resources/sources","Research and sources","Market context and open discovery questions.","ledger","sage"],
  ["/resources/faq","Frequently asked questions","Data, pricing, controls and access.","info","plum"]
];
function resources(l){
  return hero(l,{label:"Resources",title:"Bring a better question to the release review.",copy:"Inspect the fictional decision, the baseline protocol and the references that document existing hotel tools.",tone:"plum",visual:visual("contract","resource-contract"),primary:action(l,"/resources/annotated-room-release","Read the annotated decision")})
    +section("Resource library","Explore the workflow and evidence",links(l,library));
}
function annotated(l){
  return hero(l,{label:"Annotated decision · RBS-027",title:"Twenty Friday rooms. One choice before cutoff.",copy:"Friday has 28 booked against 49 on Saturday. Consider early return after reading the range, the unused-room clause and the possible shortfall.",tone:"clay",visual:visual("contract","annotated-contract"),primary:explore(l,"btn-primary")})+corridor(l,{annotated:true})
  +section("Reviewer notes","Why Maya chose to hold in the example",rows([
    ["The pickup snapshot","SNAP-027-0303 · March 3, 2027 at 09:00 CST. Friday pickup is 28 and Saturday pickup is 49 against 60 held each night."],
    ["The controlling term","AGR-027-v3 · signed January 20, 2027. §6.2 allows up to 20 Friday rooms to return early with written hotel approval. Approved returns are excluded from the unused-room charge."],
    ["The review test","The forecast puts Friday between 34 and 41 room-nights. Returning 20 leaves capacity of 40. Maya Calder, Revenue Manager, illustrates Hold 20 to cover the upper end of that range."]
  ]))+ctaScene(l,{photo:false});
}
function sources(l){
  return hero(l,{label:"Sources",title:"Market context and open questions.",copy:"Existing tools document room-block operations. The proposed workflow still needs a comparison with the buyer’s current process.",tone:"ivory",visual:diagram([["Market","GroupSync Housing"],["Current practice","PMS report and sales spreadsheet"],["Evidence needed","Authorized baseline comparison"]],"ledger"),primary:a(l,"/why-change","Review the current workflow","btn btn-primary")})
  +section("Market sources","What to verify with the buyer",rows([
    ["Groups360 · GroupSync Housing","Groups360 describes tools for tracking and managing group room blocks, including pickup reporting and inventory management. "+a(l,marketSource,"Open official vendor overview")],
    ["Property systems and spreadsheets","Compare what the team can resolve using its existing pickup report, group-sales spreadsheet and revenue review. Identify cases that require manual follow-up."],
    ["Research limits","Commercial fit, integration, accuracy, pricing and buyer commitments remain evaluation hypotheses. Public preview records and account details are fictional."]
  ]));
}
function company(l){
  return quick(l,{label:"About RoomBlockSignal",title:"For the people who decide what stays reserved.",copy:`RoomBlockSignal is a research-stage hospitality software concept for regional chains and meetings-focused property groups. Based in ${companyDetails.country}.`,tone:"clay",visual:`<div class="company-portrait"><img src="${l.asset("images/reception.webp")}" width="1672" height="941" alt="Walnut reception desk in the fictional Bellmere Conference Hotel"></div>`,primary:a(l,"/contact","Contact the team","btn btn-primary"),detailTitle:"What we’re building"},[
    ["Our vision","Help hotel sales teams decide how many rooms to retain and when to release unsold inventory. Put the signed event contract, actual reservations and nightly forecast in one review."],
    ["Our mission","Give group sales coordinators and revenue managers evidence they can inspect before recommending a change. Learn patterns from comparable events and current activity and present a range by night."],
    ["How we’ll evaluate it","Start with Pickup Forecast and one property. We’re exploring introductions through hotel revenue consultants and property-system partners. Permissioned histories may later support event-type benchmarks."]
  ]) + section("Company address","RoomBlockSignal in Poland",companyContact());
}
function legal(l,privacy){
  const items=privacy?[
    ["Form information","The concept forms validate input in the browser and display a local confirmation. They have no connected submission or email service. The preview does not persist the entered fields."],
    ["Preview event data","The browser session records allowed event names, public module identifiers where applicable, and a timestamp. The log excludes contact fields, uploads, fictional case records and review rationale."],
    ["Fictional workbench","Local choices and rationale stay in this browsing session where storage is available. Use Reset case to clear the session copy or export a local JSON example."],
    ["Questions","Use the "+a(l,"/contact","contact preview","inline-link")+" to inspect the contact flow."]
  ]:[
    ["Concept preview","The site presents proposed products, fictional records and a sample method. Forecast values are illustrative."],
    ["Use of walkthrough","Compare and export simulated scenarios. The hotel retains authority to approve and apply any real release in its booking system."],
    ["Evaluation scope","A real evaluation requires a separately agreed price, signed scope, authorized data access, a baseline and a named reviewer. For Polish customers, quotes are issued in PLN."]
  ];
  return hero(l,{label:"Draft · concept preview",title:privacy?"Privacy notice.":"Terms of use.",copy:"This draft describes the behavior and scope of the RoomBlockSignal concept preview."})+section("RoomBlockSignal",privacy?"How this preview handles information":"Using this concept preview",rows(items));
}
function commercial(l){
  return hero(l,{label:"Commercial account preview",title:"Bellmere Conference Hotel",copy:"A simulated account for a single-property Pickup Forecast evaluation.",tone:"sage",visual:diagram([["DEMO · SIMULATED DATA","Nora Vale · Director of Group Sales"],["Data permission","Pending · data owner to confirm"],["Pilot quote","To agree"]],"user"),primary:explore(l,"btn-primary")})
    +section("Simulated buyer account","Evaluation status",`<div class="record-preview">${demo()}${metrics([["Account","Bellmere Conference Hotel"],["Buyer","Nora Vale · Director of Group Sales"],["Data permission","Pending"],["Evaluation scope","One property · Pickup Forecast · proposed 60-event replay"],["Current baseline","PMS pickup report + group-sales spreadsheet + manual revenue review"],["Pilot quote","To agree"],["Next commercial action","Confirm data-owner authorization and baseline with the budget owner"]])}</div>`)
    +section("Separate case workbench","Inspect the records the review uses",links(l,[["/demo/pickup-forecast","Verdan Trade Convention","Two Friday scenarios and a signed clause.","forecast","blue"],["/demo/pickup-forecast?case=RBS-032","Mira Vale Wedding","The signed addendum is missing. The case stays open.","contract","plum"]]),"soft-section");
}
function news(l) {
  return hero(l,{label:"Company news",title:"News from RoomBlockSignal.",copy:"Funding and company announcements.",tone:"ivory"})
    + section("Latest announcement",`RoomBlockSignal announces ${funding.amount} from ${funding.investor}`,
      `<p><time datetime="${funding.date}">${funding.dateLabel}</time></p>${a(l,funding.route,"Read the funding announcement")}`);
}
function fundingArticle(l) {
  return hero(l,{label:"Funding announcement",title:`RoomBlockSignal announces ${funding.amount} from ${funding.investor}`,copy:`Dziekanów Polski, Poland · ${funding.dateLabel}`,tone:"sage"})
    + `<article class="section"><div class="wrap funding-article">
      <p>RoomBlockSignal, a Poland-based hospitality software company, announced ${funding.amount} in funding from ${a(l,funding.investorUrl,funding.investor,"inline-link")}. RoomBlockSignal is building software to help hotel group-sales and revenue teams decide how many rooms to keep reserved before a group block expires.</p>
      <h2>Why the room-release decision matters</h2>
      <p>Hotels reserve rooms for conferences, weddings, and tour groups before guests book. Releasing unbooked rooms early can make those rooms available to other guests. It can also leave the group short. RoomBlockSignal brings nightly forecasts, current reservations, and signed release terms into the same review.</p>
      <h2>What hotel teams can evaluate</h2>
      <p>The proposed suite includes Group Contract Intake, Pickup Forecast, Release Scenarios, and Block Reconciliation. Pickup Forecast is the first planned paid evaluation. The public walkthrough uses fictional records to show how a revenue manager compares two options, checks the evidence, and records a decision. The hotel retains control over any release in its booking system.</p>
      ${a(l,"/demo/pickup-forecast","Explore the fictional Pickup Forecast case")}
      <h2>About RoomBlockSignal</h2>
      <p>RoomBlockSignal focuses on group room-block decisions for regional hotel chains and meetings-focused property groups.</p>
      ${companyContact()}
    </div></article>`;
}
export function routes(){
  const result=new Map([
    ["/news",["News",news]],[funding.route,["RoomBlockSignal funding announcement",fundingArticle]],
    ["/why-change",["Why change",why]],["/products",["Products",suite]],["/platform",["Platform",platform]],["/solutions",["Solutions",solutionIndex]],
    ["/pricing",["Pricing",pricing]],["/results",["Evaluation & results",l=>results(l)]],
    ["/request-pilot",["Request a paid evaluation",l=>intake(l,"pilot")]],["/request-demo",["Request a guided demo",l=>intake(l,"demo")]],
    ["/integrations",["Integrations",integrations]],["/trust",["Trust",trust]],["/company",["About",company]],["/contact",["Contact",l=>intake(l,"contact")]],
    ["/sign-in",["Sign in",l=>auth(l)]],["/access-help",["Access help",l=>auth(l,true)]],
    ["/resources",["Resources",resources]],["/resources/annotated-room-release",["Annotated room-release decision",annotated]],
    ["/resources/evaluation-method",["Evaluation method",l=>results(l,true)]],["/resources/sources",["Sources",sources]],
    ["/resources/faq",["FAQ",l=>hero(l,{label:"FAQ",title:"Questions before the next decision.",copy:"Find out what the forecast uses, who approves a release and what a paid evaluation requires.",tone:"blue",visual:diagram([["Inputs","Permissioned records"],["Ownership","Hotel review and approval"],["Engagement","One scoped evaluation"]],"info"),primary:a(l,"/contact","Contact the team","btn btn-primary")})+section("Frequently asked questions","About the product and evaluation",faqList(faq))]],
    ["/legal/privacy",["Privacy",l=>legal(l,true)]],["/legal/terms",["Terms",l=>legal(l,false)]],
    ["/demo/commercial-preview",["Commercial account preview",commercial]],
    ["/404",["Page unavailable",l=>hero(l,{label:"Page unavailable",title:"Let’s get you back to the lobby.",copy:"Choose a product or return to the homepage to continue.",tone:"sage",visual:diagram([["Hotel directory","RoomBlockSignal product suite"]],"key"),primary:a(l,"/","Return to the homepage","btn btn-primary"),secondary:explore(l)})+section("Directory","Find a useful starting point",offers(l,"error-"))]]
  ]);
  for(const p of products)result.set(productPath(p),[p.name,l=>product(l,p)]);
  for(const s of solutions)result.set("/solutions/"+s.slug,[s.name,l=>solution(l,s)]);
  return result;
}
