import { companyContact } from "./company.mjs";
import {products} from "./content.mjs";
import {a,eyebrow,icon} from "./ui.mjs";

const modes={
  pilot:["Paid evaluation","Scope a Pickup Forecast evaluation.","Start with one property. Tell us how your team reviews group blocks today and whether dated records are available.","Preview evaluation request","Evaluation request previewed",[
    ["Scope","One property · Pickup Forecast"],["Pilot quote","Pending discovery"],["Data permission","Confirm with your data owner"],["Annual model","Quoted in PLN for Polish customers · per-property expansion"]
  ]],
  demo:["Guided demonstration","Walk through a group-block decision.","Choose a module or the suite. A guided conversation covers the fictional case, its sources and who reviews each step at your hotel.","Preview guided demo request","Guided demo request previewed",[
    ["Format","Guided concept walkthrough"],["Participants","Group sales and revenue teams"],["Preparation","One example decision to compare"]
  ]],
  contact:["Contact","Talk to RoomBlockSignal.","For pilot scope, reservations exports, hotel-system partnerships or workspace access, describe what your team is trying to do.","Preview contact request","Contact request previewed",[
    ["Sales","Scope and budget"],["Data and partners","Exports and implementation"],["Workspace","Access and recovery help"]
  ]]
};
const field=(label,name,type="text",autocomplete="",required=true)=>`<label>${label}<input name="${name}" type="${type}" ${autocomplete?`autocomplete="${autocomplete}"`:""} ${required?"required":""} maxlength="160"></label>`;
const optionalScope=(mode,options)=>mode==="contact"?'<label>Reason for reaching out<select required name="topic"><option value="">Choose a topic</option><option>Evaluation and pricing</option><option>Exports and integrations</option><option>Consulting or property-system partnership</option><option>Workspace access</option></select></label>':`<label>Module of interest<select name="module" required>${mode==="demo"?'<option>Full product suite</option>':""}${options}</select></label><label>Properties in scope<select name="property_count" required><option value="">Choose a scope</option><option>One property</option><option>2–5 properties</option><option>6+ properties</option><option>To be decided</option></select></label>`;
export function intake(l,mode){
  const [label,title,copy,cta,complete,metadata]=modes[mode];
  const options=products.map(p=>`<option value="${p.slug}"${mode==="pilot"&&p.pilot?" selected":""}>${p.name}</option>`).join("");
  const notes=mode==="pilot"?`<div class="intake-notes"><h2>What happens next</h2><ol><li>Confirm the signer, renewal owner, data owner and reviewer.</li><li>Agree on the baseline, dated holds and bookings, signed release terms and pilot quote.</li><li>Sign the scope, run a comparison and review the result with the buyer.</li></ol></div>`:mode==="demo"?`<div class="intake-notes"><h2>Who should join?</h2><p>Invite the director of group sales and revenue manager. A past release decision is useful context. Scheduling follows once intake is connected.</p></div>`:"";
  return `<section class="section intake-shell tone-ivory"><div class="wrap intake-grid"><div class="inside-copy" data-enter>${eyebrow(label)}<h1>${title}</h1><p>${copy}</p><div class="info-diagram">${metadata.map(([label,value],i)=>`<div><span>${icon(["key","contract","lock","ledger"][i],21)}</span><div><small>${label}</small><b>${value}</b></div></div>`).join("")}</div>${notes}${mode==="contact" ? companyContact() : ""}</div>
  <div class="form-card" data-enter><h2>${label} request</h2><p class="form-note">Concept preview. The form validates here and shows a confirmation on this page. Delivery is currently unconnected.</p><form inert data-intake="${mode}" data-complete="${complete}">
  <div class="form-grid">${field("Full name","name","text","name")}${field("Work email","email","email","email")}${field("Organization","organization","text","organization")}${field("Your role","role","text","organization-title")}
  ${optionalScope(mode,options)}
  ${mode==="pilot"?`<label class="form-wide">Access to dated holds, bookings and signed terms<select required name="permission"><option value="">Choose current status</option><option>Data owner can confirm access</option><option>Permission pending</option><option>Records may be incomplete</option><option>Unknown</option></select></label>${field("Current booking system or workflow","baseline","text","",false)}`:""}
  <label class="form-wide">${mode==="contact"?"How can we help?":"What decision would you like to discuss? (optional)"}<textarea rows="3" name="message" maxlength="1000" ${mode==="contact"?"required":""}></textarea></label></div>
  <label class="check-label"><input type="checkbox" name="follow_up"><span>I would like RoomBlockSignal to follow up about this request.</span></label>
  <p class="form-note">Please leave guest records and agreement contents out of this form. ${a(l,"/legal/privacy","Privacy notice","inline-link")}</p>
  <button class="btn btn-primary" type="submit">${cta}</button></form><div data-form-result class="form-result" role="status" tabindex="-1" hidden></div></div></div></section>`;
}
export function auth(l,recover=false){
  return `<section class="auth-shell"><div class="auth-photo"><img src="${l.asset("images/corridor.webp")}" alt="" width="1672" height="941"><div>${eyebrow("Hotel workspace")}<p>Every decision has a source.</p></div></div><div class="auth-content"><div class="form-card" data-enter>${eyebrow(recover?"Workspace support":"Workspace access")}<h1>${recover?"Get access help.":"Sign in."}</h1><p>${recover?"Confirm the work email associated with your property evaluation.":"Enter your work email to preview the secure-link sign-in flow."}</p><form inert data-intake="access" data-complete="${recover?"Access help previewed":"Secure-link request previewed"}"><label>Work email<input type="email" name="email" autocomplete="email" placeholder="you@hotel.com" required></label><button type="submit" class="btn btn-primary">${recover?"Preview help request":"Preview secure link"}</button></form><div data-form-result class="form-result" role="status" tabindex="-1" hidden></div><p class="form-note">Concept preview · identity and email delivery are unconnected.</p>${a(l,recover?"/sign-in":"/access-help",recover?"Back to sign in":"Need access help?")}${a(l,"/demo/pickup-forecast","Open the public walkthrough")}</div></div></section>`;
}
