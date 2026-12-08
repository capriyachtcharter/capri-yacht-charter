import toursData from "./tours.json";

export type TourCategory = "daily" | "transfer" | "cruise";

export type TourContent = {
  title: string;
  meta: string;
  short: string;
  long: string;
  itinerary: string[];
  highlights: string[];
};

export type Tour = {
  slug: string;
  legacyId: string;
  category: TourCategory;
  hours: string;
  priceFrom: string;
  /** Full private-charter price for each boat that runs this tour.
   * Keyed by boat legacyId. Absence = "Su richiesta". */
  pricesByBoat?: Record<string, string>;
  tag?: "popular" | "value" | "bespoke";
  image: string;       // cover used in the /tours bento grid
  imageHome?: string;  // optional override for the home "Signature experiences" card
  boats: string[];
  it: TourContent;
  en: TourContent;
};

// Prezzo FISSO — voci sempre incluse nel prezzo del tour.
const fixed = {
  it: [
    "Equipaggio",
    "IVA",
    "Carburante",
    "Aperitivo · snack",
    "1 bottiglia di vino",
    "1 bottiglia di prosecco",
    "Soft drink",
    "Gonfiabili, noodles, pinne e maschere",
  ],
  en: [
    "Crew",
    "VAT",
    "Fuel",
    "Aperitivo · snacks",
    "1 bottle of wine",
    "1 bottle of prosecco",
    "Soft drinks",
    "Inflatables, noodles, snorkelling gear",
  ],
};

// VARIABILE — voci opzionali o il cui costo varia (pranzo, alcolici,
// ingressi, extra).
const variable = {
  it: [
    "Pranzo",
    "Alcolici",
    "Ingresso alla Grotta Azzurra",
    "Extra non indicati",
  ],
  en: ["Lunch", "Alcohol", "Blue Grotto entrance", "Extras not listed"],
};

// Extras "su richiesta" — same list on every tour. Moto d'acqua is exclusive
// to TENAREZE VI (Princess v65); the note is surfaced in the UI.
export const extrasDefault = {
  it: [
    { label: "Moto d'acqua (solo TENAREZE VI)", price: "800 €" },
    { label: "Sea bob (tutte le barche)", price: "600 €" },
    { label: "SUP (tutte le barche)", price: "200 €" },
    { label: "Auto porto Napoli → aeroporto", price: "120 €" },
    { label: "Auto porto Napoli → stazione", price: "60 €" },
  ],
  en: [
    { label: "Jet ski (TENAREZE VI only)", price: "€800" },
    { label: "Sea bob (all boats)", price: "€600" },
    { label: "SUP (all boats)", price: "€200" },
    { label: "Car Naples port → airport", price: "€120" },
    { label: "Car Naples port → station", price: "€60" },
  ],
};

// Pick-up dagli altri porti. Prezzi per barca (V65 / V55 / Sarima 38).
export const pickupDefault = {
  it: [
    { port: "Capri", prices: "Gratuito" },
    { port: "Positano · Amalfi · Sorrento", prices: "500 € · 300 € · 200 €" },
    { port: "Ischia · Procida", prices: "700 € · 550 € · 350 €" },
  ],
  en: [
    { port: "Capri", prices: "Free" },
    { port: "Positano · Amalfi · Sorrento", prices: "€500 · €300 · €200" },
    { port: "Ischia · Procida", prices: "€700 · €550 · €350" },
  ],
};

export const fixedDefault = fixed;
export const variableDefault = variable;
// Backwards-compat aliases (old code used these names)
export const includedDefault = fixed;
export const notIncludedDefault = variable;

export const tours: Tour[] = toursData as unknown as Tour[];

/** Tour prices are stored Italian-style ("2.000 €", "Su Richiesta"); show them in the
 *  English format on EN pages ("€2,000", "On request"). */
export function formatPrice(price: string, lang: string): string {
  if (/su richiesta/i.test(price)) return lang === "en" ? "On request" : "Su richiesta";
  if (lang !== "en") return price;
  const m = price.match(/^\s*([\d.]+)\s*€\s*$/);
  return m ? `€${m[1].replace(/\./g, ",")}` : price;
}

/** The bespoke tour ("Su Misura") has its own dedicated page; every other tour
 *  opens its detail page under /tours. */
export const TAILOR_MADE_SLUG = "su-misura";
export function tourPath(slug: string): string {
  return slug === TAILOR_MADE_SLUG ? "/tailor-made" : `/tours/${slug}`;
}

export const toursBySlug = Object.fromEntries(tours.map((t) => [t.slug, t]));
export const toursByLegacyId = Object.fromEntries(tours.map((t) => [t.legacyId, t]));

// Per-tour CSS object-position for the cover crop. Shared by the home
// "Signature experiences" cards and the /tours bento so both crop the same.
export const tourImagePosition: Record<string, string> = {
  "tour-island": "center 70%",            // Faraglioni-through-pines: drop down a bit, show more sea below
  "tour-capri-full-day": "center 70%",    // reuse of Capri-island image, same crop
  "tour-capri-ischia": "center top",      // show the castle (upper part)
  "tour-ischia": "center top",            // reuse Ischia-Procida shot, top-focused
  "tour-ischia-procida": "center bottom", // Corricella: the colorful marina/waterfront (prettiest part)
  "tour-full-day": "center bottom",       // Amalfi: show the town/waterfront
  "tour-penisola-amalfitana": "center bottom", // reuse Amalfi shot
  "tour-costiera-amalfitana": "center bottom", // reuse Amalfi shot
  "tour-capri-positano-half": "center",   // reuse Positano shot, default center
  "tour-custom": "center 78%",            // bespoke: keep the three yachts in frame
};
