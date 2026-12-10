import { fundingBanner } from "./src/company.mjs";
import { cp, mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";
import { cases, pitch } from "./src/content.mjs";
import { e, makeLinks, header, footer } from "./src/ui.mjs";
import { home, workflowData } from "./src/home.mjs";
import { teamPage } from "./src/team.mjs";
import { routes } from "./src/pages.mjs";
import { workbench, workbenchFixture, reviewExample } from "./src/workbench.mjs";

const base=dirname(fileURLToPath(import.meta.url));
const dist=join(base,"dist");
const specs=routes();
specs.set("/",["RoomBlockSignal",home]);
specs.set("/team",["Team",teamPage]);
specs.set("/demo/pickup-forecast",["Pickup Forecast case workbench",workbench]);
const release=process.env.ROOMBLOCK_RELEASE || "";
const dataJSON=value=>JSON.stringify(value).replace(/</g,"\\u003c");

function document(route,title,render) {
  const l=makeLinks(route);
  const casePage=route==="/demo/pickup-forecast";
  const description=route==="/"?pitch:`${title} · RoomBlockSignal’s group room-block decision workspace and proposed Pickup Forecast evaluation.`;
  const titleTag=route==="/"?title+" — Hotel group room-block intelligence":title+" | RoomBlockSignal";
  const scripts=casePage?["site.js","workbench.js"]:["vendor/gsap.min.js","vendor/ScrollTrigger.min.js",...(route==="/"?["vendor/lenis.min.js"]:[]),"site.js"];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${e(titleTag)}</title><meta name="description" content="${e(description)}"><meta name="theme-color" content="#183a32">
  <meta property="og:title" content="${e(titleTag)}"><meta property="og:description" content="${e(description)}"><meta property="og:type" content="website"><meta property="og:image" content="${l.asset("images/arrival.webp")}">
  <link rel="icon" type="image/svg+xml" href="${l.asset("brand/favicon.svg")}"><link rel="apple-touch-icon" href="${l.asset("brand/apple-touch-icon.png")}">
  <link rel="stylesheet" href="${l.asset("tokens.css")}"><link rel="stylesheet" href="${l.asset("site.css")}">
  ${route==="/"?`<link rel="stylesheet" href="${l.asset("lobby.css")}">`:""}
  ${route==="/"||route==="/team"?`<link rel="stylesheet" href="${l.asset("team-layout.css")}">`:""}</head>
  <body>${header(l,route==="/")}<main id="main" tabindex="-1">${route==="/"?render(l):fundingBanner(l)+render(l)}</main>${footer(l)}
  <script>window.roomblockSite=${dataJSON({route,workflow:workflowData})};${casePage?"window.roomblockWorkbench="+dataJSON(workbenchFixture)+";":""}</script>
  ${scripts.map(name=>`<script defer src="${l.asset(name)}"></script>`).join("\n")}</body></html>`;
}
await mkdir(dist,{recursive:true});
if(release) await writeFile(join(dist,"release.json"),JSON.stringify({sourceCommit:release})+"\n");
await cp(join(base,"assets"),join(dist,"assets"),{recursive:true});
for(const [route,[title,render]] of specs){
  const path=route==="/404"?join(dist,"404.html"):join(dist,route,"index.html");
  await mkdir(dirname(path),{recursive:true});
  await writeFile(path,document(route,title,render));
}
const reviewDir=join(dist,"examples");
await mkdir(reviewDir,{recursive:true});
const schema={
  "$schema":"https://json-schema.org/draft/2020-12/schema",
  title:"RoomBlockSignal simulated case export",
  type:"object",
  required:["data_label","case_id","property","event","unit","as_of","cutoff","sources","proposed_finding","unresolved_gap","reviewer","decision","review_history","export_status","inventory_change_applied"],
  properties:{
    data_label:{const:"DEMO · SIMULATED DATA"},case_id:{type:"string"},property:{type:"string"},event:{type:"string"},
    unit:{const:"room-night"},contracted_room_nights:{type:["integer","null"]},as_of:{type:"string"},cutoff:{type:["string","null"]},
    sources:{type:"array",items:{type:"object",required:["id","date","name"]}},
    proposed_finding:{type:"string"},unresolved_gap:{type:"string"},reviewer:{type:"object",required:["name","role"]},
    decision:{type:"object",required:["status","scenario","reason","recorded_at"],properties:{status:{enum:["reviewed","open"]},scenario:{enum:["hold_20_friday","release_20_friday",null]},reason:{type:"string"},recorded_at:{type:["string","null"]}}},
    review_history:{type:"array",items:{type:"object",required:["action","at"]}},export_status:{const:"exported_example"},inventory_change_applied:{const:false}
  }
};
const convention=cases["RBS-027"];
const wedding=cases["RBS-032"];
const example=(record,decision)=>({...record,time_zone:"America/Chicago",decision,review_history:decision.scenario?[...record.review_history,{action:decision.scenario+"_recorded",at:decision.recorded_at}]:record.review_history,export_status:"exported_example",inventory_change_applied:false});
for(const [name,value] of [
  ["case-record.schema.json",schema],
  ["RBS-027-simulated-review.json",example(convention,reviewExample)],
  ["RBS-032-simulated-review.json",example(wedding,{status:"open",scenario:null,reason:wedding.unresolved_gap,recorded_at:null})]
]) await writeFile(join(reviewDir,name),JSON.stringify(value,null,2)+"\n");
console.log(`Built ${specs.size} pages in ${dist}`);
