import { e } from "./ui.mjs";

const people = [
  {
    "id": "profile-1",
    "name": "Marta Zielińska",
    "role": "Founder · Hospitality Operations",
    "bio": "Shapes the review around the cutoff dates and room-release decisions hotel teams manage every day.",
    "focus": "Defines how group commitments and hotel operating rules appear in the release review.",
    "image": "/team-portraits/profile-1.webp"
  },
  {
    "id": "profile-2",
    "name": "Daniel Okafor",
    "role": "Forecasting Lead",
    "bio": "Builds pickup forecasts that show the assumptions behind changes in group demand.",
    "focus": "Designs the pickup comparisons and helps teams trace a forecast to the booking records behind it.",
    "image": "/team-portraits/profile-2.webp"
  },
  {
    "id": "profile-3",
    "name": "Aleksandra Nowak",
    "role": "Product Design Lead",
    "bio": "Designs the workflow revenue managers use to review a block and share the decision.",
    "focus": "Designs how the revenue team moves from a group booking to a release decision with the right context.",
    "image": "/team-portraits/profile-3.webp"
  }
];

const notice = "Team profiles and portraits are illustrative.";

const photo = (l, person) => `<span class="portfolio-team-photo"><img src="${l.asset("team-portraits/" + person.id + ".webp")}" alt="" width="384" height="480" loading="lazy" decoding="async"></span>`;

export function teamHome(l) {
  const list = people.map(person => `
    <li><a class="portfolio-team-card" href="${l.href("/team#" + person.id)}">
      ${photo(l, person)}
      <span class="portfolio-team-identity"><strong>${e(person.name)}</strong><span class="portfolio-team-role">${e(person.role)}</span></span>
      <span class="portfolio-team-arrow" aria-hidden="true">↗</span>
    </a></li>`).join("");
  return `<section class="portfolio-team portfolio-team-home" id="meet-the-team" aria-labelledby="team-home-title">
    <div class="portfolio-team-inner">
      <header class="portfolio-team-head">
        <h2 id="team-home-title">Meet the team</h2>
        <a class="portfolio-team-link" href="${l.href("/team")}">View the Team page <span class="portfolio-team-arrow" aria-hidden="true">↗</span></a>
      </header>
      <ul class="portfolio-team-list" role="list">${list}</ul>
      <p class="portfolio-team-note">${notice}</p>
    </div>
  </section>`;
}

export function teamPage(l) {
  const profiles = people.map(person => `
    <article class="portfolio-team-profile" id="${person.id}" aria-labelledby="${person.id}-name" tabindex="-1">
      ${photo(l, person)}
      <div><h2 id="${person.id}-name">${e(person.name)}</h2>
        <p class="portfolio-team-role">${e(person.role)}</p>
        <p class="portfolio-team-bio">${e(person.bio)}</p>
        <details><summary>What ${e(person.name.split(" ")[0])} works on</summary><p>${e(person.focus)}</p></details>
      </div>
    </article>`).join("");
  return `<section class="portfolio-team portfolio-team-page" aria-labelledby="team-page-title">
    <div class="portfolio-team-inner">
      <header class="portfolio-team-title">
        <p class="portfolio-team-country">Poland</p>
        <h1 id="team-page-title">The RoomBlockSignal team</h1>
        <p>Hospitality operations, forecasting, and the work of getting rooms back on sale.</p>
      </header>
      <div>${profiles}</div>
      <p class="portfolio-team-note">${notice}</p>
    </div>
  </section>`;
}
