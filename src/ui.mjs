import { companyContact, pricingCurrency } from "./company.mjs";
import { products, productPath, solutions, demoLabel, scorecard } from "./content.mjs";

const paths = {
  contract:"M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7m-7 4h5",
  forecast:"M3 19h18M5 16l4-5 4 2 5-7m-3 0h3v3",
  rooms:"M3 4h18v16H3z M3 10h18M9 4v6m6-6v6m-6 4v6m6-6v6",
  ledger:"M5 3h14v18H5z M9 7h6m-6 4h6m-6 4h3m3 1 1.5 1.5L20 14",
  arrow:"M5 12h13m-5-5 5 5-5 5", down:"M12 5v14m-5-5 5 5 5-5", chevron:"m6 9 6 6 6-6",
  check:"m5 12 4 4L19 6", clock:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-16v6l4 2",
  key:"M15 12a5 5 0 1 0-3.5-8.5A5 5 0 0 0 15 12ZM11.5 10.5 3 19v2h3l2-2v-2h2l2-2",
  lock:"M6 11h12v10H6z M9 11V7a3 3 0 0 1 6 0v4",
  download:"M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4", user:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20a8 8 0 0 1 16 0",
  info:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-12v6m0-9v1", close:"m6 6 12 12M18 6 6 18",
  grid:"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  mail:"M3 5h18v14H3z M3 6l9 7 9-7", spark:"M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z",
  door:"M4 21h16M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16m-6-18v18m-2-10v3m4-3v3",
  bell:"M4 18h16M6 16v-3a6 6 0 0 1 12 0v3H6zm6-9V4m-2 0h4M3 21h18",
  lift:"M5 3h14v18H5z M12 11v10M9 8l3-2 3 2M5 11h14",
  pin:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0 1 16 0zm-5 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0z",
  calendar:"M4 5h16v16H4z M8 3v4m8-4v4M4 10h16m-12 5h2m3 0h3",
  layers:"m3 8 9-5 9 5-9 5-9-5zm0 4 9 5 9-5M3 16l9 5 9-5",
  tag:"M3 6v7l8 8 10-10-8-8H6L3 6zm5 2h.1",
  book:"M12 6c-2-2-6-2-9-1v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zm0 0v14",
  compass:"M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0zm-5-5-3 7-7 3 3-7 7-3z",
  building:"M3 21h18M6 21V8l6-5 6 5v13m-9-1v-4h6v4m-5-9h.1m4 0h.1",
  enter:"M13 4h6v16h-6M4 12h11m-4-4 4 4-4 4",
  motion:"M3 8h10m-10 4h5m-5 4h10m2-10 6 6-6 6",
  up:"M12 19V5m-5 5 5-5 5 5",
  menu:"M4 7h16M4 12h16M4 17h16", minus:"M6 12h12", plus:"M6 12h12m-6-6v12"
};
export const icon = (name, size=20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name] ?? paths.info}"/></svg>`;
export const e = value => String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
export function makeLinks(route) {
  const depth=route === "/" || route === "/404" ? 0 : route.split("/").filter(Boolean).length;
  const root="../".repeat(depth) || "./";
  return {
    root,
    asset: path => root+"assets/"+path,
    href: route => {
      if (/^(https?:|#|mailto:)/.test(route)) return route;
      const [pathname, suffix] = route.split(/(?=[?#])/s);
      return root+pathname.slice(1)+(pathname==="/" ? "" : "/")+"index.html"+(suffix||"");
    }
  };
}
export const eyebrow = (label) => `<span class="eyebrow"><i aria-hidden="true"></i>${label}</span>`;
export const subtitle = (label) => `<span class="meta">${label}</span>`;
export const demo = () => `<span class="demo-label">${demoLabel}</span>`;
export function a(l, route, text, style="text-link", extra="") {
  let content = text;
  if (style.startsWith("btn ")) {
    const glyph = route === "/demo/pickup-forecast" ? "door" : "arrow";
    content = `<span>${text}</span><span class="btn-icon">${icon(glyph,16)}</span>`;
  } else if (style === "text-link") {
    content += icon("arrow",16);
  }
  return `<a class="${style}" href="${l.href(route)}" ${extra}>${content}</a>`;
}
export const action = (l, route, text, style="btn-primary", extra="") =>
  a(l,route,text,`btn ${style}`,extra || (route==="/request-pilot" ? 'data-track="pilot_cta_click"' : ""));
export const pilot = (l, style="btn-primary") => action(l,"/request-pilot","Request a paid evaluation",style);
export const explore = (l, style="btn-outline") => action(l,"/demo/pickup-forecast","Explore the fictional case",style);
export const brand=(l,tone="forest")=>`<a class="brand" href="${l.href("/")}" aria-label="RoomBlockSignal home"><img src="${l.asset(`brand/grand-entrance-header-${tone}.svg`)}" alt="RoomBlockSignal" width="207" height="33"></a>`;
const resourceLinks = [
  ["/resources/annotated-room-release","Annotated decision","Read the Friday room-release example."],["/results","Evaluation & results","See the proposed 60-event scorecard."],["/resources/evaluation-method","Evaluation method","Understand the replay and decision gate."],["/resources/sources","Sources","Inspect market references and validation questions."],["/resources/faq","FAQ","Find answers about data, scope and review."]
];
const companyLinks = [["/news","News","Company and funding announcements."],["/company","About","Why we’re building RoomBlockSignal."],["/team","Team","Meet the team behind the concept."],["/trust","Trust","Evidence, permissions and approval roles."],["/integrations","Integrations","Data readiness and property records."],["/contact","Contact","Sales, partnerships and access support."]];
const navIcons = {
  "/platform":"layers", "/products":"grid", "/solutions":"compass", "/pricing":"tag",
  "/resources":"book", "/company":"building", "/sign-in":"enter", "/why-change":"forecast",
  "/integrations":"layers", "/trust":"lock", "/contact":"mail", "/news":"book", "/request-demo":"calendar",
  "/demo/pickup-forecast":"door", "/resources/annotated-room-release":"contract",
  "/resources/evaluation-method":"forecast", "/resources/sources":"book", "/resources/faq":"info",
  "/results":"ledger", "/legal/privacy":"lock", "/legal/terms":"contract",
  "/solutions/conferences":"building", "/solutions/weddings":"calendar", "/solutions/tour-groups":"compass",
  "/solutions/group-sales":"user", "/solutions/revenue-management":"forecast", "/solutions/reservations-operations":"ledger",
  ...Object.fromEntries(products.map(product => [productPath(product), product.kind]))
};

const navIcon = (route,size=16) => icon(navIcons[route],size);
const navItem = (l,route,label) => `<a class="nav-link" href="${l.href(route)}">${navIcon(route)}<span>${label}</span></a>`;

function menu(l,label,overview,items,feature) {
  const itemLinks = items.map(([route,title,detail]) => `
    <a href="${l.href(route)}"><span class="menu-item-icon">${navIcon(route,18)}</span>
      <span><strong>${title}</strong><small>${detail}</small></span>
    </a>`).join("");
  return `<details class="nav-menu">
    <summary>${navIcon(overview)}<span>${label}</span><span class="nav-caret">${icon("chevron",12)}</span></summary>
    <div class="menu-panel">
      <div class="menu-links">${itemLinks}${a(l,overview,`View all ${label.toLowerCase()}`)}</div>
      <a class="menu-feature" href="${l.href(feature[0])}">${icon(feature[2],22)}<span>${feature[1]}</span>${icon("arrow",16)}</a>
    </div>
  </details>`;
}
export function header(l, dark=false) {
  return `<a href="#main" class="skip">Skip to content</a>
  <header class="site-header${dark?" site-header-dark":""}" id="top">
    <div class="nav-inner">${brand(l,dark?"ivory":"forest")}
      <button class="menu-toggle" aria-controls="main-nav" aria-expanded="false" type="button">${icon("menu")}<span>Menu</span></button>
      <nav id="main-nav" aria-label="Primary navigation"><div class="nav-links">
        ${menu(l,"Products","/products",products.map(p=>[productPath(p),p.name,p.teaser]),["/demo/pickup-forecast","Inspect a fictional forecast","forecast"])}
        ${navItem(l,"/platform","Platform")}
        ${menu(l,"Solutions","/solutions",solutions.map(s=>[`/solutions/${s.slug}`,s.name,s.label]),["/why-change","Compare the current workflow","rooms"])}
        ${navItem(l,"/pricing","Pricing")}
        ${menu(l,"Resources","/resources",resourceLinks,["/request-demo","Request a guided demo","key"])}
        ${menu(l,"Company","/company",companyLinks,["/trust","Who approves a release?","lock"])}
      </div><div class="nav-actions">${navItem(l,"/sign-in","Sign in")}${pilot(l,dark?"btn-ivory":"btn-primary")}</div></nav>
    </div>
  </header>`;
}
export function footer(l) {
  const groups = [
    ["Products","grid",...products.map(p=>[productPath(p),p.name])],
    ["Platform","layers",["/platform","Platform overview"],["/why-change","Why change"],["/solutions","Solutions"],["/integrations","Integrations"],["/pricing","Pricing"]],
    ["Resources","book",["/demo/pickup-forecast","Fictional walkthrough"],["/resources/annotated-room-release","Annotated decision"],["/results","Evaluation scorecard"],["/resources/faq","FAQ"],["/resources/sources","Sources"]],
    ["Company","building",["/company","About"],["/team","Team"],["/news","News"],["/trust","Trust"],["/contact","Contact"],["/request-demo","Request a guided demo"],["/sign-in","Sign in"]]
  ];
  const footerLink = ([route,label]) => `<a href="${l.href(route)}">${navIcon(route,15)}<span>${label}</span></a>`;
  return `<footer class="site-footer"><div class="wrap">
    <div class="footer-main">
      <div class="footer-brand">${brand(l,"ivory")}<p>Group room-block intelligence for hotel sales and revenue teams.</p>${companyContact()}</div>
      ${groups.map(([title,kind,...links])=>`<div class="footer-group"><h2>${icon(kind,16)}${title}</h2>${links.map(footerLink).join("")}</div>`).join("")}
    </div>
    <div class="footer-bottom"><span>© ${new Date().getUTCFullYear()} RoomBlockSignal · Concept preview</span>
      <div class="footer-utilities">
        ${footerLink(["/legal/privacy","Privacy"])}${footerLink(["/legal/terms","Terms"])}
        <button type="button" data-motion-toggle aria-pressed="false">${icon("motion",15)}<span data-motion-label>Motion on</span></button>
        <a href="#main">${icon("up",15)} Back to top</a>
      </div>
      <div class="social-status" aria-label="Company profiles">
        <span title="LinkedIn profile unpublished"><b aria-hidden="true">in</b><span class="sr-only">LinkedIn profile unpublished</span></span>
        <span title="Crunchbase profile unpublished"><b aria-hidden="true">cb</b><span class="sr-only">Crunchbase profile unpublished</span></span>
      </div>
    </div>
  </div></footer>`;
}
export function heading(label,title,description="",reveal="up") {
  return `<div class="section-heading" data-reveal="${reveal}">${label ? eyebrow(label) : ""}<h2>${title}</h2>${description ? `<p>${description}</p>` : ""}</div>`;
}
export function faqList(items) {
  return `<div class="faq-list">${items.map(([q,answer])=>`<details><summary>${q}${icon("plus",20)}</summary><p>${answer}</p></details>`).join("")}</div>`;
}
export function metrics(items) {
  return `<dl class="metric-grid">${items.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
}
export function points(items) {
  return `<div class="point-grid">${items.map(([name,text],i)=>`<article class="point" data-reveal="${i%2 ? "right" : "up"}"><span class="point-icon">${icon(["contract","forecast","check","user"][i%4],23)}</span><h3>${name}</h3><p>${text}</p></article>`).join("")}</div>`;
}
export function bookingChart({type="light",compact=false}={}) {
  const rows=[["Friday",28,34,41],["Saturday",49,53,58]];
  return `<div class="booking-chart ${type}${compact ? " chart-compact" : ""}"><div class="chart-rows">${rows.map(([night,booked,low,high])=>`<div class="chart-row"><div class="chart-caption"><b>${night}</b><span>${booked} booked <span class="chart-divider">/</span> <strong>${low}–${high} forecast</strong></span></div><div class="chart-track" aria-hidden="true"><span class="bar-booked" style="--amount:${booked/60*100}%"></span><span class="bar-forecast" style="--from:${low/60*100}%;--amount:${(high-low)/60*100}%"></span></div></div>`).join("")}</div><div class="chart-scale" aria-hidden="true"><span>0</span><span>30</span><span>60 held</span></div></div>`;
}
export function plan(release=false, id="main-plan") {
  const cells=Array.from({length:12},(_,i)=>{
    const x=29+i*38.5; const swing=i%2?7:-7;
    const dest=i>=8 ? " plan-return" : "";
    return `<rect class="plan-room${dest}" x="${x}" y="30" width="36.5" height="50" rx="3"/><rect class="plan-room${dest}" x="${x}" y="106" width="36.5" height="50" rx="3"/><path class="plan-door" d="M${x+17} 80v-11h13m-13 37v11h13"/><path class="plan-bed" d="M${x+10} 43h22v14h-22zm9 0v14m-9 76h22v14h-22zm9 0v14m-5-98 ${swing} 0"/>`;
  }).join("");
  return `<div class="plan" data-plan data-release="${release}"><svg viewBox="0 0 520 186" role="img" aria-labelledby="${id}-title" xmlns="http://www.w3.org/2000/svg"><title id="${id}-title">Schematic aggregate room allocation. Room shapes are illustrative.</title><rect x="20" y="21" width="478" height="144" rx="12" class="plan-outline"/><path d="M12 93H508 M12 94V18m0 150v-52m496-98v52m0 45v53" class="plan-axis"/>${cells}<path d="M24 93H493" class="plan-corridor"/><circle cx="25" cy="93" r="3" class="plan-dot"/><circle cx="494" cy="93" r="3" class="plan-dot"/></svg></div>`;
}
export function artifact(kind,id="art", detail=false) {
  switch(kind){
    case "contract": return `<div class="artifact contract-art"><div class="paper paper-back"></div><div class="paper paper-front"><div class="paper-title">${icon("contract",16)} <span>GROUP AGREEMENT</span></div><div class="paper-line"></div><div class="paper-line"></div><div class="paper-clause"><small>§6.2 · Early return</small><b>20 Friday rooms</b></div><div class="paper-line short"></div><span class="paper-mark">SIGNED · V3</span></div></div>`;
    case "forecast": return `<div class="artifact forecast-art"><div class="mini-window"><div class="mini-title">${icon("forecast",17)}<b>Pickup by night</b></div>${bookingChart({compact:!detail})}</div></div>`;
    case "rooms": return `<div class="artifact rooms-art">${plan(true,id)}<div class="plan-key"><span>Group inventory</span><span>Potential resale</span></div></div>`;
    default: return `<div class="artifact ledger-art"><div class="ledger-sheet"><div class="mini-title">${icon("ledger",17)}<b>Event closeout</b></div><div class="ledger-line"><span>Signed commitment</span><b>On file</b></div><div class="ledger-line"><span>Final bookings export</span><b>Matched</b></div><div class="ledger-line"><span>Variance review</span><b class="warn">Open</b></div></div></div>`;
  }
}
export function productCard(l,p,id=p.slug) {
  return `<article class="offer tone-${p.tone}"><a href="${l.href(productPath(p))}" class="offer-link"><div class="offer-top"><span class="offer-icon">${icon(p.kind,21)}</span>${p.pilot ? '<span class="small-tag">First paid evaluation</span>' : ""}<span class="offer-arrow">${icon("arrow",19)}</span></div>${artifact(p.kind,id)}<div class="offer-copy"><h3>${p.name}</h3><p>${p.teaser}</p><span class="offer-scope">Scope · ${p.scope}</span></div></a></article>`;
}
export function pilotPanel(l,{annual=false}={}) {
  return `<div class="pilot-panel"><article class="pilot-ticket" data-reveal="left">${eyebrow("First paid evaluation")}<h3>Pickup Forecast</h3><p>Replay past group decisions alongside the property’s current process with a budget owner, a data owner and a named reviewer.</p><dl><div><dt>Starting scope</dt><dd>One property</dd></div><div><dt>Replay</dt><dd>60 completed events</dd></div><div><dt>Evaluation fee</dt><dd>Quoted after discovery</dd></div><div><dt>Quote currency</dt><dd>${pricingCurrency}</dd></div></dl>${pilot(l,"btn-ivory")}</article><article class="license-ticket" data-reveal="right">${eyebrow("Proposed annual license")}<div class="price">Custom quote</div><h3>Hotel group license</h3><p><strong>${pricingCurrency}</strong></p><p>Quotes depend on scope and the number of properties.</p>${annual ? a(l,"/request-pilot","Discuss license scope") : a(l,"/pricing","View pricing and scope")}</article></div>`;
}
export function scorecardBlock() {
  return `<div class="scorecard"><div class="score-head">${icon("ledger",22)}<div><strong>Evaluation scorecard</strong><span>Proposed · no measured results yet</span></div><b>60 events</b></div>${scorecard.map(([label,description])=>`<div class="score-row"><strong>${label}</strong><span>${description}</span></div>`).join("")}</div>`;
}
export function ctaScene(l,{title="Start with one property.",copy="Bring a past release decision, the dated pickup records and the signed terms. We’ll use them to define a fair comparison with your team.",photo=true}={}) {
  return `<section class="closing-cta${photo ? "" : " closing-plain"}">${photo ? `<img class="scene-plate" src="${l.asset("images/reception.webp")}" width="1672" height="941" loading="lazy" alt="">` : ""}<div class="wrap closing-inner" data-reveal="up">${eyebrow("The evaluation conversation")}<h2>${title}</h2><p>${copy}</p><div class="actions">${pilot(l,"btn-ivory")}${action(l,"/request-demo","Request a guided demo","btn-ghost")}</div></div></section>`;
}
