import { readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE_URL = "https://mountain-bike-morocco.com";
const APP_DIR = path.join(process.cwd(), "src", "app");
const PUBLIC_DIR = path.join(process.cwd(), "public");
const OUTPUT_FILE = path.join(PUBLIC_DIR, "sitemap.xml");

const PAGE_FILES = new Set([
  "page.tsx",
  "page.ts",
  "page.jsx",
  "page.js",
]);

const EXCLUDED_SEGMENTS = new Set([
  "api",
  "_next",
]);
const EXCLUDED_ROUTES = new Set([
  "/cycling-trips/trip/agafay-gravel-escape",
  "/cycling-trips/trip/anti-atlas-gravel-discovery",
  "/cycling-trips/trip/three-valleys-gravel-tour",
  "/cycling-trips/trip/south-morocco-gravel-expedition",
  "/cycling-trips/trip/private-morocco-gravel-holiday",
  "/cycling-trips/trip/atlas-to-desert-gravel-adventure-5-day",
  "/cycling-trips/trip/gravel-cycling-from-marrakech",
  "/cycling-trips/trip/high-atlas-and-ouirgane-gravel-tour",
  "/journal/family-holiday-morocco",
  "/journal/mountain-biking-morocco",
  "/cycling-trips/mtb/atlas-singletrack-mountain-bike-tour-6-day",
  // E-MTB landing pages consolidated into the canonical SEO pages.
  "/e-bike-tours-morocco",
  "/e-mtb-morocco",
  "/e-bike-touring-atlas-of-marrakech",
  // This route currently duplicates the three-day Berber villages page; keep
  // it out of the sitemap until its advertised four-day itinerary is corrected.
  "/cycling-trips/trip/atlas-bike-adventure-4-day",
]);
async function collectRoutes(directory, segments = []) {
  const entries = await readdir(directory, { withFileTypes: true });
  const routes = [];

  if (entries.some((entry) => entry.isFile() && PAGE_FILES.has(entry.name))) {
    routes.push(segments);
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const name = entry.name;

    if (
      name.startsWith(".") ||
      name.startsWith("@") ||
      name.startsWith("[") ||
      EXCLUDED_SEGMENTS.has(name)
    ) {
      continue;
    }

    // Route groups do not appear in the URL.
    const nextSegments = name.startsWith("(")
      ? segments
      : [...segments, name];

    routes.push(
      ...(await collectRoutes(path.join(directory, name), nextSegments))
    );
  }

  return routes;
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

const routes = await collectRoutes(APP_DIR);

// Next.js dynamic segments are excluded from filesystem discovery above.
// Add the Italian pages whose route parameters come from the site's content.
const italianCategories = ["e-mtb", "family-mtb", "from-marrakech", "gravel", "high-atlas", "luxury", "mtb", "private-groups", "road"];
const italianDestinations = ["agafay-desert", "anti-atlas", "atlantic-coast", "atlas-mountains", "imlil", "imlil-toubkal", "marrakech", "sahara-desert", "toubkal"];
const italianEvents = ["agafay-desert-cycling-challenge", "atlantic-coast-cycling-weekend", "atlas-mountains-mtb-gathering", "marrakech-to-sahara-e-mtb-caravan", "morocco-desert-cycling-expedition", "morocco-gravel-bike-caravan", "private-group-team-cycling-event", "school-cycling-sahara-expedition", "women-cycling-tour"];
const italianGuides = ["atlas-mountains-mtb-tours", "atlas-mountains-road-cycling-tour", "beginner-mountain-biking-morocco", "cycling-holiday-morocco", "e-bike-tour-atlas-mountains", "e-bike-touring-atlas-of-marrakech", "e-bike-tours-morocco", "e-mtb-morocco", "enduro-mtb-biking-tour-morocco", "gravel-bike-tour-in-the-high-atlas-mountains", "gravel-bike-tours-morocco", "luxury-mountain-biking-tour", "mountain-bike-tours-from-marrakech", "mountain-biking-atlas-mountains", "one-day-mtb-trips-from-marrakech", "private-mountain-bike-tours-morocco", "road-cycling-tours-morocco"];
const italianTripEntries = await readdir(path.join(APP_DIR, "cycling-trips", "trip"), { withFileTypes: true });
const italianJournalEntries = await readdir(path.join(APP_DIR, "journal"), { withFileTypes: true });
const italianRoutes = [
  ...italianCategories.map((slug) => ["it", "cycling-trips", slug]),
  ...italianDestinations.map((slug) => ["it", "destinations", slug]),
  ...italianEvents.map((slug) => ["it", "events", slug]),
  ...italianGuides.map((slug) => ["it", slug]),
  ...italianTripEntries.filter((entry) => entry.isDirectory()).map((entry) => ["it", "cycling-trips", "trip", entry.name]),
  ...italianJournalEntries.filter((entry) => entry.isDirectory()).map((entry) => ["it", "journal", entry.name]),
];
routes.push(...italianRoutes);

const urls = [...new Set(
  routes
    .filter((segments) => {
      const route = segments.map(encodeURIComponent).join("/");
      const pathname = route ? `/${route}` : "/";
      return !EXCLUDED_ROUTES.has(pathname);
    })
    .map((segments) => {
      const route = segments.map(encodeURIComponent).join("/");
      return route ? `${BASE_URL}/${route}` : BASE_URL;
    })
)].sort();

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`),
  "</urlset>",
  "",
].join("\n");

await mkdir(PUBLIC_DIR, { recursive: true });
await writeFile(OUTPUT_FILE, sitemap, "utf8");

console.log(`Sitemap generated: ${urls.length} URLs`);
console.log(`File: ${OUTPUT_FILE}`);
