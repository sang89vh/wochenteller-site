import { APP_STORE_ID, PROVIDER_TOKEN } from "./config.js";
import { appURL, campaignToken, describe, sampleId, storeURL } from "./links.js";

const element = (id) => document.getElementById(id);
const campaign = campaignToken(location.search);
const sample = sampleId(location.pathname);

const store = storeURL(APP_STORE_ID, PROVIDER_TOKEN, campaign);
if (store) {
  element("store").href = store;
  element("store").hidden = false;
  element("soon").hidden = true;
}

if (sample) {
  const language = document.documentElement.lang;
  const query = campaign ? `?c=${campaign}` : "";
  element("language").href = `${language === "de" ? "/en" : ""}/m/${sample}${query}`;
  element("open").href = appURL(sample, campaign);
  element("open").hidden = !store;
  showMenu(sample, language);
}

/** The page is complete without this: an unknown menu or a failed request changes nothing. */
async function showMenu(id, language) {
  try {
    const menus = await (await fetch("/wochenteller-site/samples.json")).json();
    if (!Object.hasOwn(menus, id)) return;
    const { title, ...facts } = describe(menus[id], language);
    element("title").textContent = title;
    element("title").lang = menus[id].market === "vn" ? "vi" : "de";
    for (const [name, value] of Object.entries(facts)) element(name).textContent = value;
    for (const name of ["facts", "known"]) element(name).hidden = false;
    element("unknown").hidden = true;
  } catch {
    // Offline or no published catalog yet.
  }
}
