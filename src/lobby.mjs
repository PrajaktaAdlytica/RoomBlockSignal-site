import { fundingBanner } from "./company.mjs";
import { pitch } from "./content.mjs";
import { action, bookingChart, demo, explore, icon, pilot } from "./ui.mjs";

const chapters = [
  {
    name: "Entrance", icon: "door", cue: "Entrance",
    lines: ["Know which", "rooms to release", "before a group", "block expires."],
    detail: "Enter the fictional Bellmere Conference Hotel and follow a Friday room-block decision.",
    value: "Arrival", note: "Convention stays · Friday and Saturday"
  },
  {
    name: "Reception", icon: "bell", cue: "Reception desk",
    lines: ["Friday is filling", "more slowly."],
    detail: "The team checks both nights against the rooms it has held and the time left to act.",
    value: "28 Friday · 49 Saturday", note: "60 rooms held per night · Simulated data"
  },
  {
    name: "Friday decision", icon: "forecast", cue: "Toward the lift",
    lines: ["The Friday", "decision is", "upstairs."],
    detail: "The revenue manager checks the Friday forecast and signed terms before recommending what to release.",
    value: "34–41 Friday room-nights", note: "Hold capacity 60 · Release capacity 40"
  }
];

function chapterCopy(chapter, index) {
  const tag = index === 0 ? "h1" : "h2";
  return `<div class="lobby-panel" id="lobby-chapter-${index}" data-lobby-panel="${index}"${index===0?"":" hidden"}>
    <${tag} class="lobby-title">${chapter.lines.map(line=>`<span class="lobby-line"><span>${line}</span></span>`).join(" ")}</${tag}>
    <p>${chapter.detail}</p>
    <div class="lobby-readout">
      <span class="lobby-readout-icon">${icon(chapter.icon,20)}</span>
      <div><strong>${chapter.value}</strong><span>${chapter.note}</span></div>
    </div>
  </div>`;
}

export function lobby(l) {
  return `<section class="lobby-hero" aria-label="Through the Lobby" data-lobby data-scene="0">
  <div class="lobby-feature">
    ${fundingBanner(l)}
    <div class="lobby-masthead">${demo()}<span>${icon("pin",16)} Bellmere Conference Hotel</span></div>
    <div class="lobby-scene">
      <div class="lobby-copy">
        <div class="lobby-overline"><span></span> Through the Lobby</div>
        <div class="lobby-panels">${chapters.map(chapterCopy).join("")}</div>
        <div class="actions lobby-actions">${pilot(l,"btn-ivory")}${explore(l,"btn-ghost")}</div>
      </div>
      <div class="lobby-art" aria-hidden="true">
        <div class="lobby-camera"><img src="${l.asset("images/bellmere-lobby.svg")}" alt="" width="500" height="430" fetchpriority="high"></div>
        <div class="lobby-door-frame"><div class="lobby-door door-left"></div><div class="lobby-door door-right"></div></div>
        <div class="lobby-plaque">Bellmere <span>Conference Hotel</span></div>
        <div class="lobby-light"></div>
        <div class="lobby-overlay lobby-bookings" data-lobby-art="1" hidden>
          <div class="lobby-overlay-head">${icon("bell",19)} <strong>Reservations desk</strong></div>
          ${demo()}${bookingChart({compact:true})}
        </div>
        <div class="lobby-overlay lobby-decision" data-lobby-art="2" hidden>
          <div class="lobby-overlay-head">${icon("contract",19)} <strong>Friday forecast and signed terms</strong></div>
          <div class="lobby-overlay-range"><b>34–41</b><span>room-nights</span></div>
          <div class="lobby-overlay-meta"><span>AGR-027-v3 · §6.2</span><span>Mar 5 · 17:00 CST</span></div>
          ${demo()}
        </div>
        <span class="lobby-scene-cue" data-lobby-cue>Entrance</span>
      </div>
    </div>
    <div class="lobby-controls">
      <div class="lobby-chapters" role="group" aria-label="Lobby chapters">
        ${chapters.map(({name,icon:kind,cue},index)=>`<button type="button" data-lobby-chapter="${index}" data-lobby-label="${cue}" aria-controls="lobby-chapter-${index}" aria-pressed="${index===0}">${icon(kind,17)}<span>${name}</span></button>`).join("")}
      </div>
      <div class="lobby-tools">
        <button class="lobby-motion" type="button" data-motion-toggle aria-pressed="false">${icon("motion",17)}<span data-motion-label>Motion on</span></button>
        <a href="#reception" class="lobby-skip">Skip to reception ${icon("down",17)}</a>
      </div>
      <span class="lobby-progress" aria-hidden="true"></span>
    </div>
  </div>
</section>
<section class="lobby-context" aria-label="RoomBlockSignal overview"><div class="wrap">
  <span>${icon("forecast",18)} For hotel group sales and revenue teams</span>
  <p>${pitch}</p>
  ${action(l,"/products/pickup-forecast","Explore Pickup Forecast","btn-outline")}
</div></section>`;
}
