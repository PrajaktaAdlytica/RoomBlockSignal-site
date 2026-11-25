import {cases,demoLabel} from "./content.mjs";
import {icon,demo,a,action,bookingChart} from "./ui.mjs";

export function workbench(l) {
  return `<section class="workbench-shell"><div class="wrap wb-wrap"><div class="wb-toolbar"><div class="wb-breadcrumb">${a(l,"/products/pickup-forecast","Pickup Forecast","inline-link")}<span aria-hidden="true">/</span><span>Case workbench</span></div><div class="wb-toolbar-end">${demo()}<button type="button" data-reset class="utility-button">Reset case</button></div></div>
  <div class="wb-layout" data-workbench><aside class="wb-queue"><div class="wb-queue-head">${icon("grid",18)}<h2>Case queue</h2>${demo()}</div><div class="wb-queue-list">${Object.values(cases).map((c,i)=>`<a data-case="${c.case_id}" href="${l.href("/demo/pickup-forecast?case="+c.case_id)}"${i===0?' aria-current="page"':""}><span class="case-id">${c.case_id}</span><strong>${c.event}</strong><small data-queue-status="${c.case_id}">${i===0?"Review pending":"Blocked on evidence"}</small></a>`).join("")}</div><div class="wb-queue-activity"><span>Case activity</span><div>${icon("check",16)} Snapshot checked</div><div data-queue-review>${icon("clock",16)} Scenario review pending</div><div>${icon("info",16)} Wedding addendum missing</div></div>${a(l,"/demo/commercial-preview","View simulated buyer account")}</aside>
  <div class="wb-record"><div class="wb-case-title"><div><div class="case-id" data-record-id>RBS-027</div><h1 data-record-event>Verdan Trade Convention</h1><p data-record-property>Bellmere Conference Hotel</p></div><span data-record-status class="status status-warn">Review pending</span></div>
  <div class="wb-metadata" data-record-meta></div><div class="wb-inner"><div class="wb-decision">
    <section class="wb-card" data-forecast-section><div class="wb-card-heading"><span class="file-icon">${icon("forecast",20)}</span><div><h2>Nightly pickup forecast</h2><p>Booked as of the snapshot · forecast in room-nights</p></div></div>${bookingChart()}<div class="wb-finding"><span>${icon("spark",15)} AI-supported suggestion</span><p data-record-finding></p></div></section>
    <section class="wb-card wb-scenarios" data-scenarios><div class="wb-card-heading"><span class="file-icon">${icon("rooms",20)}</span><div><h2>Friday scenario comparison</h2><p>Saturday remains at 60 rooms in both alternatives.</p></div></div><div class="wb-option-grid">
      <article data-option-card="hold" class="wb-option chosen"><button type="button" data-option="hold" aria-pressed="true">Hold 20 Friday rooms</button><dl><div><dt>Group capacity</dt><dd>60</dd></div><div><dt>Rooms returned</dt><dd>0</dd></div><div><dt>Unused capacity</dt><dd>19–26</dd></div><div><dt>Possible shortfall</dt><dd>0</dd></div></dl></article>
      <article data-option-card="release" class="wb-option"><button type="button" data-option="release" aria-pressed="false">Release 20 Friday rooms</button><dl><div><dt>Group capacity</dt><dd>40</dd></div><div><dt>Rooms returned</dt><dd>20</dd></div><div><dt>Unused capacity</dt><dd>0–6</dd></div><div><dt>Possible shortfall</dt><dd>0–1</dd></div></dl></article>
    </div></section>
    <section class="wb-card wb-blocked" data-blocked hidden><span class="status status-warn">Open · Evidence incomplete</span><h2>Confirm the signed addendum.</h2><p data-blocked-copy></p><p>Next action · Maya Calder to confirm the controlling dates and terms.</p></section>
  </div><aside class="wb-evidence">
    <section class="wb-card"><div class="wb-card-heading"><span class="file-icon">${icon("contract",20)}</span><div><h2>Source evidence</h2><p>Dates and versions used in this case</p></div></div><div data-source-list class="wb-source-list"></div><div class="wb-gap"><span>${icon("info",17)} Item to review</span><p data-record-gap></p></div></section>
    <section class="wb-card wb-review"><div class="wb-card-heading"><span class="file-icon">${icon("user",20)}</span><div><h2>Reviewer decision</h2><p data-reviewer></p></div></div>
      <form data-review-form><label data-rationale-wrap>Rationale <span>(optional)</span><textarea name="rationale" rows="2" maxlength="500" placeholder="Why did you choose this scenario?"></textarea></label><div class="wb-review-actions"><button class="btn btn-primary" type="submit" data-save-review>Record Hold 20</button><button class="btn btn-outline" type="button" data-leave-open>Leave open</button></div></form><div class="wb-review-result" data-review-result role="status" aria-live="polite"></div>
    </section>
  </aside></div>
  <section class="wb-card wb-history"><div><h2>Review history</h2><ol data-history></ol></div><div class="wb-export"><button type="button" class="btn btn-outline" data-export>${icon("download",19)} Export example JSON</button><span data-export-status role="status">Example ready to export</span><a class="inline-link" href="${l.root}examples/case-record.schema.json" download>Download the record schema</a></div></section>
  <p class="wb-disclaimer">${icon("lock",17)} The preview records a scenario. The hotel approves and applies any real release in its booking system.</p>
  </div></div><noscript><p>Enable JavaScript to compare the simulated cases and export a reviewed record.</p></noscript>
  <div class="wb-after">${a(l,"/resources/annotated-room-release","Read the annotated case")}${action(l,"/request-pilot","Discuss a paid evaluation","btn-outline")}</div></div>
  <dialog class="evidence-dialog" data-evidence-dialog aria-labelledby="source-title"><div><div class="dialog-top"><div>${demo()}<h2 tabindex="-1" id="source-title"></h2></div><form method="dialog"><button type="submit" class="icon-button" aria-label="Close evidence">${icon("close",24)}</button></form></div><p class="case-id" data-source-meta></p><p data-source-description></p></div></dialog></section>`;
}

export const reviewExample={
    status:"reviewed",scenario:"hold_20_friday",reason:"Protect coverage at the upper end of the Friday range.",
    recorded_at:"2027-03-03T10:15:00-06:00"
};
export const sourceIcon=icon("contract",17);
export const statusIcons={check:icon("check",16),clock:icon("clock",16)};
export const workbenchFixture={cases,demoLabel,reviewExample,sourceIcon,statusIcons};
