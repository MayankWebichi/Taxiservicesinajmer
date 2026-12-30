// Curated whitelist of high-intent, non-duplicate programmatic routes kept INDEXED in Google & sitemap.
// Low-demand / near-duplicate reverse combinations remain live for visitors on /routes/
// but carry <meta name="robots" content="noindex, follow"> to prevent Google scaled-content /
// doorway-page de-indexing while preserving internal link equity.

export const INDEXED_SEO_ROUTE_SLUGS = new Set<string>([
  // Top GSC Query Routes (direct impression/click winners)
  "sarwar-sharif-to-ajmer-taxi",
  "pushkar-to-ajmer-taxi",
  "ajmer-to-salasar-balaji-taxi",
  "salasar-balaji-to-ajmer-taxi",
  "pushkar-to-salasar-balaji-taxi",
  "salasar-balaji-to-pushkar-taxi",
  "noida-to-ajmer-taxi",
  "ajmer-to-noida-taxi",
  "ranakpur-to-pushkar-taxi",
  "ajmer-to-ranakpur-taxi",
  "kishangarh-marble-dumping-yard-taxi-from-ajmer",
  "kishangarh-marble-dumping-yard-taxi-from-pushkar",
  "pushkar-to-sarwar-sharif-taxi",
  "ajmer-railway-station-to-dargah-taxi",
  "ajmer-railway-station-to-pushkar-taxi",
  "ajmer-railway-station-to-kishangarh-airport-taxi",
  "ajmer-railway-station-to-sarwar-sharif-taxi",
  "ajmer-railway-station-to-jaipur-airport-taxi",

  // Core Jaipur ↔ Ajmer / Pushkar Corridor
  "jaipur-to-ajmer-taxi",
  "jaipur-airport-to-ajmer-taxi",
  "pushkar-to-jaipur-taxi",
  "pushkar-to-jaipur-airport-taxi",
  "jaipur-to-pushkar-taxi",
  "jaipur-airport-to-pushkar-taxi",
  "jaipur-airport-to-ajmer-railway-station-taxi",

  // Kishangarh Airport (KQH)
  "kishangarh-airport-to-ajmer-taxi",
  "pushkar-to-kishangarh-airport-taxi",

  // Major Rajasthan & North India Hubs (unique search demand)
  "pushkar-to-delhi-taxi",
  "pushkar-to-delhi-airport-taxi",
  "delhi-to-ajmer-taxi",
  "delhi-airport-to-ajmer-taxi",
  "pushkar-to-jodhpur-taxi",
  "jodhpur-to-ajmer-taxi",
  "pushkar-to-udaipur-taxi",
  "udaipur-to-ajmer-taxi",
  "pushkar-to-jaisalmer-taxi",
  "pushkar-to-bikaner-taxi",
  "pushkar-to-agra-taxi",
  "pushkar-to-ranthambore-taxi",
  "pushkar-to-khatu-shyam-ji-taxi",
  "ajmer-to-khatu-shyam-ji-taxi",
  "khatu-shyam-ji-to-ajmer-taxi",
  "pushkar-to-mount-abu-taxi",
  "ajmer-to-mount-abu-taxi",
  "pushkar-to-chittorgarh-taxi",
  "pushkar-to-nathdwara-taxi",
  "ajmer-to-nathdwara-taxi",
  "pushkar-to-kota-taxi",
  "ajmer-to-kota-taxi",
  "ajmer-to-bikaner-taxi",
  "ajmer-to-ranthambore-taxi",
  "gurgaon-to-ajmer-taxi",
  "ahmedabad-to-ajmer-taxi",
  "agra-to-ajmer-taxi"
]);

export const CANONICAL_OVERRIDES: Record<string, string> = {
  "pushkar-to-ajmer-railway-station-drop-taxi": "/pushkar-to-ajmer-railway-station-taxi/"
};
