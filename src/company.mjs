export const companyDetails = {
  domain: "roomblocksignal.com",
  country: "Poland",
  address: ["ul. Rolnicza 333c", "05-092 Dziekanów Polski", "POLAND"]
};

export const pricingCurrency = `${companyDetails.country} · PLN (Polish złoty)`;

export const funding = {
  investor: "GAMA VC",
  investorUrl: "https://gamavc.com/",
  amount: "US$700,000",
  date: "2026-08-19",
  dateLabel: "19 August 2026",
  route: "/news/gama-vc-funding"
};

export const companyContact = () => `<div class="company-contact">
  <address>${companyDetails.address.join("<br>")}</address>
  <span class="company-email">hello@${companyDetails.domain}</span>
</div>`;

export function fundingBanner(l) {
  return `<aside class="funding-banner" aria-label="Funding announcement"><a href="${l.href(funding.route)}">
    <span class="funding-label">Funding</span>
    <strong>${funding.amount} from ${funding.investor}</strong>
    <time datetime="${funding.date}">${funding.dateLabel}</time>
    <span class="funding-arrow" aria-hidden="true">→</span>
  </a></aside>`;
}
