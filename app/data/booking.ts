// Online booking runs on FareHarbor (company "capriyachtcharter", set up by the client in
// Nov 2026). Every "Prenota ora" / "Book now" opens the matching FareHarbor page in FareHarbor's
// popup (Lightframe, loaded in app/[lang]/layout.tsx), so the visitor stays on the same page;
// the tour su misura has no FareHarbor product and stays on WhatsApp.
import type { Lang } from "../i18n/translations";

const FAREHARBOR_ITEMS = "https://fareharbor.com/embeds/book/capriyachtcharter/items/";

// FareHarbor groups ("flows"), as the client arranged them.
const FLOW = {
  capri: 1748472,
  capriPositano: 1748473,
  amalfiCoast: 1748474,
  ischia: 1748475,
  shortRentals: 1748498,
} as const;

// Site tour slug → FareHarbor product.
const TOUR_ITEMS: Record<string, { item: number; flow: number }> = {
  "giro-isola": { item: 776398, flow: FLOW.capri },
  "capri-full-day": { item: 776396, flow: FLOW.capri },
  "capri-positano": { item: 776409, flow: FLOW.capriPositano },
  "capri-positano-mezza-giornata": { item: 776411, flow: FLOW.capriPositano },
  "capri-sorrento": { item: 776399, flow: FLOW.capriPositano },
  "capri-costiera-amalfitana": { item: 776475, flow: FLOW.amalfiCoast },
  "penisola-costiera-amalfitana": { item: 776501, flow: FLOW.amalfiCoast },
  "costiera-amalfitana": { item: 776506, flow: FLOW.amalfiCoast },
  "capri-ischia": { item: 776479, flow: FLOW.ischia },
  "ischia-procida": { item: 776485, flow: FLOW.ischia },
  "ischia-full-day": { item: 776488, flow: FLOW.ischia },
};

// FareHarbor's own screens follow the site language (the product texts are the client's).
function fareharbor(path: string, flow: number | null, lang: Lang) {
  const params = new URLSearchParams({ "full-items": "yes" });
  if (flow) params.set("flow", String(flow));
  params.set("language", lang === "it" ? "it" : "en-gb");
  return `${FAREHARBOR_ITEMS}${path}?${params}`;
}

/** Booking page of one tour, or null when the tour isn't sold on FareHarbor (su misura). */
export function tourBookingUrl(slug: string, lang: Lang): string | null {
  const t = TOUR_ITEMS[slug];
  return t ? fareharbor(`${t.item}/`, t.flow, lang) : null;
}

/** Noleggio breve: the three "Short rental" transfers (from Capri, Napoli, Sorrento). */
export function shortRentalsBookingUrl(lang: Lang): string {
  return fareharbor("", FLOW.shortRentals, lang);
}

/** Every product: used by the boat pages, where the boat is picked inside each tour. */
export function allBookingUrl(lang: Lang): string {
  return fareharbor("", null, lang);
}
