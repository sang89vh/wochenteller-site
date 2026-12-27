// Pure functions behind the pages, tested in functions/src/tests/site.test.ts.

/** Apple allows 30 characters in a campaign token; the app keeps the same letters (StatisticsEvent.identifier). */
export function campaignToken(search) {
  const raw = new URLSearchParams(search).get("c") ?? "";
  return raw.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 30);
}

/** The sample menu id of /m/<id> or /en/m/<id>, or undefined. */
export function sampleId(path) {
  return /^(?:\/en)?\/m\/([a-z0-9-]{1,80})\/?$/.exec(path)?.[1];
}

/** Undefined until the app has an App Store id. */
export function storeURL(appId, providerToken, campaign) {
  if (!/^\d+$/.test(appId)) return undefined;
  const query = new URLSearchParams();
  if (/^\d+$/.test(providerToken)) query.set("pt", providerToken);
  query.set("ct", campaign || "website");
  query.set("mt", "8");
  return `https://apps.apple.com/app/apple-store/id${appId}?${query}`;
}

export function appURL(sample, campaign) {
  return `wochenteller://m/${sample}${campaign ? `?c=${campaign}` : ""}`;
}

const CHAINS = {
  aldi: "Aldi", lidl: "Lidl", rewe: "REWE", edeka: "EDEKA",
  winmart: "WinMart", coopmart: "Co.opmart", bachHoaXanh: "Bách Hóa XANH", go: "GO!",
};
const SHOPS = {
  de: { ...CHAINS, other: "andere Supermärkte" },
  en: { ...CHAINS, other: "other supermarkets" },
};

/** Texts for one entry of samples.json. */
export function describe(menu, language) {
  const isGerman = language === "de";
  const currency = menu.market === "vn" ? "VND" : "EUR";
  const money = new Intl.NumberFormat(isGerman ? "de-DE" : "en-IE", { style: "currency", currency, maximumFractionDigits: 0 });
  const people = isGerman ? (menu.persons === 1 ? "Person" : "Personen") : menu.persons === 1 ? "person" : "people";
  const dinners = isGerman ? "Abendessen" : menu.days === 1 ? "dinner" : "dinners";
  return {
    title: menu.title,
    budget: money.format(menu.budget),
    shop: SHOPS[language][menu.store] ?? SHOPS[language].other,
    size: `${menu.days} ${dinners}, ${menu.persons} ${people}`,
  };
}
