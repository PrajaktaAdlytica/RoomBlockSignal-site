(() => {
  const root = document.querySelector("[data-workbench]");
  if (!root) return;
  const fixture = window.roomblockWorkbench;
  const {cases, demoLabel, reviewExample, sourceIcon, statusIcons} = fixture;
  const lookup = selector => document.querySelector(selector);
  const available = id => Object.hasOwn(cases, id);
  const routeCase = new URLSearchParams(location.search).get("case");
  const caseId = available(routeCase) ? routeCase : "RBS-027";
  const record = cases[caseId];
  const blocked = !record.forecast;
  const key = "roomblock_case_" + caseId;
  const reviewedLabel = {hold_20_friday:"Hold 20 Friday rooms",release_20_friday:"Release 20 Friday rooms"};
  const historyLabels = {snapshot_checked:"Snapshot checked",missing_addendum_flagged:"Missing addendum flagged",hold_20_friday_recorded:"Hold 20 Friday rooms recorded",release_20_friday_recorded:"Release 20 Friday rooms recorded",decision_left_open:"Decision left open"};
  const read = storageKey => {
    try { return JSON.parse(sessionStorage.getItem(storageKey) || "null"); } catch { return null; }
  };
  const write = value => {
    try {
      if (value) sessionStorage.setItem(key, JSON.stringify(value));
      else sessionStorage.removeItem(key);
    } catch {}
  };
  const formatTime = value => {
    if (!value) return "Date unconfirmed";
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return new Intl.DateTimeFormat("en-US",{dateStyle:"medium",timeZone:"UTC"}).format(new Date(value + "T12:00:00Z"));
    return new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",month:"short",day:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZoneName:"short"}).format(new Date(value));
  };
  const assign = (name,value) => { lookup(name).textContent = value; };
  const textarea = lookup("[name=rationale]");
  const saved = read(key);
  let decision = saved?.decision || saved;
  let localHistory = saved?.history || [];
  if (saved?.recorded_at) {
    localHistory = [{action:saved.scenario ? saved.scenario+"_recorded" : "decision_left_open",at:saved.recorded_at}];
  }
  let option = decision && decision.scenario==="release_20_friday" ? "release" : "hold";
  const history = () => [...record.review_history, ...localHistory];
  let exported = false;

  function currentStatus(){
    return decision?.status === "reviewed" ? "Reviewed" : blocked ? "Open · Evidence incomplete" : decision?.status === "open" ? "Open · Review deferred" : "Review pending";
  }
  function renderDecision(){
    const status=lookup("[data-record-status]");
    status.textContent=currentStatus();
    status.classList.toggle("status-good",decision?.status==="reviewed");
    status.classList.toggle("status-warn",decision?.status!=="reviewed");
    for(const id of Object.keys(cases)){
      const node=lookup('[data-queue-status="'+id+'"]');
      const savedCase=read("roomblock_case_"+id);
      const state=id===caseId ? decision : savedCase?.decision || savedCase;
      node.textContent=id==="RBS-032" ? "Blocked on evidence" : state?.status==="reviewed" ? "Completed · Reviewed" : state?.status==="open" ? "Open · Review deferred" : "Review pending";
    }
    const savedConvention=read("roomblock_case_RBS-027");
    const conv=caseId==="RBS-027"?decision:savedConvention?.decision||savedConvention;
    lookup("[data-queue-review]").innerHTML=conv?.status==="reviewed" ? statusIcons.check+" Scenario review completed" : statusIcons.clock+" Scenario review pending";
    const result=lookup("[data-review-result]");
    result.replaceChildren();
    if(decision){
      const heading=document.createElement("strong");
      heading.textContent=decision.scenario ? "Reviewed · "+reviewedLabel[decision.scenario] : currentStatus();
      result.append(heading);
      if(decision.reason){
        const note=document.createElement("p");
        note.textContent=decision.reason;
        result.append(note);
      }
    }
    lookup("[data-history]").replaceChildren(...history().map(item=>{
      const li=document.createElement("li");
      const date=document.createElement("span");
      li.append(historyLabels[item.action]||item.action,date);
      date.textContent=formatTime(item.at);
      return li;
    }));
    assign("[data-export-status]",exported?"Example JSON exported":"Example ready to export");
  }

  function save(scenario){
    const reason=textarea.value.trim();
    const sample=scenario==="hold_20_friday" && !reason;
    const firstReview = blocked ? "2027-04-21T14:00:00-05:00" : reviewExample.recorded_at;
    const recordedAt = localHistory.length
      ? new Date(Date.parse(localHistory.at(-1).at) + 60000).toISOString()
      : firstReview;
    decision = {
      status:scenario?"reviewed":"open",scenario,
      reason: sample ? reviewExample.reason : reason || (blocked ? "Confirm the signed addendum and authoritative cutoff." : "Further review requested."),
      recorded_at:recordedAt
    };
    exported=false;
    localHistory.push({action:scenario ? scenario+"_recorded" : "decision_left_open",at:recordedAt});
    write({decision,history:localHistory});
    renderDecision();
    window.roomblockTrack?.("reviewer_interaction");
  }

  function selectOption(value){
    option=value;
    for(const button of root.querySelectorAll("[data-option]")){
      const selected=button.dataset.option===option;
      button.setAttribute("aria-pressed",String(selected));
      button.closest("[data-option-card]").classList.toggle("chosen",selected);
    }
    assign("[data-save-review]",option==="hold"?"Record Hold 20":"Record Release 20");
  }

  function exportExample(){
    exported=true;
    const example={
      ...record,
      data_label:demoLabel,
      time_zone:"America/Chicago",
      decision:decision||{status:"open",scenario:null,reason:blocked?record.unresolved_gap:"Scenario review pending.",recorded_at:null},
      review_history:history(),
      export_status:"exported_example",
      inventory_change_applied:false
    };
    const url=URL.createObjectURL(new Blob([JSON.stringify(example,null,2)+"\n"],{type:"application/json"}));
    const anchor=document.createElement("a");
    anchor.href=url;
    anchor.download=record.case_id+"-simulated-review.json";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(()=>URL.revokeObjectURL(url),3000);
    renderDecision();
  }

  const evidence=lookup("[data-evidence-dialog]");
  let evidenceTrigger;
  function showEvidence(source,button){
    evidenceTrigger=button;
    assign("#source-title",source.name);
    assign("[data-source-meta]",source.id+" · "+source.display);
    assign("[data-source-description]",source.detail);
    evidence.showModal();
    lookup("#source-title").focus();
    window.roomblockTrack?.("reviewer_interaction");
  }
  evidence.addEventListener("close",()=>evidenceTrigger?.focus());
  const sources=record.sources.map(source=>{
    const button=document.createElement("button");
    button.type="button";
    button.innerHTML=sourceIcon+"<span><strong></strong><small></small></span>";
    button.querySelector("strong").textContent=source.name;
    button.querySelector("small").textContent=source.id+" · "+source.display;
    button.classList.toggle("source-missing",Boolean(source.missing));
    button.addEventListener("click",()=>showEvidence(source,button));
    return button;
  });
  lookup("[data-source-list]").replaceChildren(...sources);
  assign("[data-record-id]",record.case_id);
  assign("[data-record-event]",record.event);
  assign("[data-record-property]",record.property);
  assign("[data-record-finding]",record.proposed_finding);
  assign("[data-blocked-copy]",record.proposed_finding);
  assign("[data-record-gap]",record.unresolved_gap);
  assign("[data-reviewer]",record.reviewer.name+" · "+record.reviewer.role);
  lookup("[data-record-meta]").innerHTML=blocked
    ? "<span>As of Apr 21, 2027</span><span>Cutoff unverified</span>"
    : "<span>120 contracted room-nights</span><span>As of Mar 3, 2027 at 09:00 CST</span><span>Cutoff Mar 5, 2027 at 17:00 CST</span>";
  lookup("[data-forecast-section]").hidden=blocked;
  lookup("[data-scenarios]").hidden=blocked;
  lookup("[data-blocked]").hidden=!blocked;
  lookup("[data-save-review]").hidden=blocked;
  textarea.value=decision?.reason||"";
  root.querySelectorAll("[data-case]").forEach(link=>{
    if(link.dataset.case===caseId) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
  root.querySelectorAll("[data-option]").forEach(button=>button.addEventListener("click",()=>selectOption(button.dataset.option)));
  lookup("[data-review-form]").addEventListener("submit",event=>{
    event.preventDefault();
    if(!blocked) save(option+"_20_friday");
  });
  lookup("[data-leave-open]").addEventListener("click",()=>save(null));
  lookup("[data-export]").addEventListener("click",exportExample);
  lookup("[data-reset]").addEventListener("click",()=>{
    decision=null;
    exported=false;
    write(null);
    localHistory=[];
    textarea.value="";
    selectOption("hold");
    renderDecision();
  });
  selectOption(option);
  renderDecision();
  window.roomblockTrack?.("demo_start");
})();
