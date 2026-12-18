import { readdir, mkdir, writeFile, readFile, access } from "node:fs/promises";
import nextConfig from "../next.config.mjs";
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

// Dynamic routes need their actual route parameters. The Spanish tour
// catalog is built from these same English page.tsx files.
async function existingPageSlugs(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const slugs = await Promise.all(entries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("[") && !entry.name.startsWith("."))
    .map(async (entry) => {
      try {
        await access(path.join(directory, entry.name, "page.tsx"));
        return entry.name;
      } catch {
        return null;
      }
    }));
  return slugs.filter(Boolean);
}

// Read the keys of the Spanish landing-page records used by generateStaticParams.
// These records are plain object literals in the corresponding route files.
async function recordSlugs(file, name) {
  const source = await readFile(path.join(APP_DIR, file), "utf8");
  const declaration = new RegExp(`(?:export )?const ${name}\\b[^\\n]*= \{`);
  const match = declaration.exec(source);
  if (!match) throw new Error(`Cannot find ${name} in ${file}`);
  const end = source.indexOf("\n};", match.index);
  if (end < 0) throw new Error(`Cannot find end of ${name} in ${file}`);
  const body = source.slice(match.index + match[0].length, end);
  return [...body.matchAll(/^  (?:"([^"]+)"|'([^']+)'|([a-zA-Z][\w-]*)):\s*\{/gm)]
    .map((entry) => entry[1] ?? entry[2] ?? entry[3]);
}

const tripSlugs = await existingPageSlugs(path.join(APP_DIR, "cycling-trips", "trip"));
const journalSlugs = await existingPageSlugs(path.join(APP_DIR, "journal"));
const spanishRecords = [
  { prefix: ["es", "cycling-trips"], file: "es/cycling-trips/[slug]/page.tsx", name: "categories" },
  { prefix: ["es", "destinations"], file: "es/destinations/[slug]/page.tsx", name: "destinations" },
  { prefix: ["es", "events"], file: "es/events/[slug]/page.tsx", name: "events" },
  { prefix: ["es", "journal"], file: "es/journal/articles.ts", name: "spanishArticles" },
  { prefix: ["es"], file: "es/[slug]/page.tsx", name: "pages" },
];
for (const { prefix, file, name } of spanishRecords) {
  routes.push(...(await recordSlugs(file, name)).map((slug) => [...prefix, slug]));
}
routes.push(...tripSlugs.map((slug) => ["es", "cycling-trips", "trip", slug]));

const italianCategories = ["e-mtb", "family-mtb", "from-marrakech", "gravel", "high-atlas", "luxury", "mtb", "private-groups", "road"];
const italianDestinations = ["agafay-desert", "anti-atlas", "atlantic-coast", "atlas-mountains", "imlil", "imlil-toubkal", "marrakech", "sahara-desert", "toubkal"];
const italianEvents = ["agafay-desert-cycling-challenge", "atlantic-coast-cycling-weekend", "atlas-mountains-mtb-gathering", "marrakech-to-sahara-e-mtb-caravan", "morocco-desert-cycling-expedition", "morocco-gravel-bike-caravan", "private-group-team-cycling-event", "school-cycling-sahara-expedition", "women-cycling-tour"];
const italianGuides = ["atlas-mountains-mtb-tours", "atlas-mountains-road-cycling-tour", "beginner-mountain-biking-morocco", "cycling-holiday-morocco", "e-bike-tour-atlas-mountains", "e-bike-touring-atlas-of-marrakech", "e-bike-tours-morocco", "e-mtb-morocco", "enduro-mtb-biking-tour-morocco", "gravel-bike-tour-in-the-high-atlas-mountains", "gravel-bike-tours-morocco", "luxury-mountain-biking-tour", "mountain-bike-tours-from-marrakech", "mountain-biking-atlas-mountains", "one-day-mtb-trips-from-marrakech", "private-mountain-bike-tours-morocco", "road-cycling-tours-morocco"];
routes.push(
  ...italianCategories.map((slug) => ["it", "cycling-trips", slug]),
  ...italianDestinations.map((slug) => ["it", "destinations", slug]),
  ...italianEvents.map((slug) => ["it", "events", slug]),
  ...italianGuides.map((slug) => ["it", slug]),
  ...tripSlugs.map((slug) => ["it", "cycling-trips", "trip", slug]),
  ...journalSlugs.map((slug) => ["it", "journal", slug]),
);

// Redirected URLs should not be submitted as canonical sitemap entries.
const redirects = nextConfig.redirects ? await nextConfig.redirects() : [];
const redirectSources = new Set(redirects
  .map(({ source }) => source)
  .filter((source) => !/[:*()]/.test(source)));

const urls = [...new Set(
  routes
    .filter((segments) => {
      const route = segments.map(encodeURIComponent).join("/");
      const pathname = route ? `/${route}` : "/";
      return !EXCLUDED_ROUTES.has(pathname) && !redirectSources.has(pathname);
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
