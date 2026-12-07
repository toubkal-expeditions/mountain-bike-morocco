import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export type SpanishTourCategory =
  | "mtb"
  | "e-mtb"
  | "gravel"
  | "road"
  | "family-mtb"
  | "luxury"
  | "private-groups";

export type SpanishTour = {
  slug: string;
  title: string;
  duration: string;
  category: SpanishTourCategory;
  image: string;
  description: string;
};

const tripRoot = path.join(process.cwd(), "src/app/cycling-trips/trip");

function categoryFor(slug: string): SpanishTourCategory {
  if (/family/.test(slug)) return "family-mtb";
  if (/gravel/.test(slug)) return "gravel";
  if (/road/.test(slug)) return "road";
  if (/e-?mtb|e-?bike|ebike|electric/.test(slug)) return "e-mtb";
  if (/luxury|boutique/.test(slug)) return "luxury";
  if (/private|group|corporate|bespoke|mixed-ability/.test(slug)) return "private-groups";
  return "mtb";
}

function spanishTitle(slug: string, source: string): string {
  const custom: Record<string, string> = {
    "three-valley-e-bike-tour-3-day": "Aventura e-MTB por los Tres Valles",
    "atlas-mountains-cycling-tour-6-day": "Ruta ciclista por las montañas del Atlas",
    "saghro-cycling-adventure-7-day": "Aventura ciclista en Saghro",
    "agafay-and-southern-morocco-emtb-flexible-duration": "Aventura e-MTB por Agafay y el sur de Marruecos",
    "anti-atlas-gravel-discovery-4-day": "Descubrimiento gravel del Anti-Atlas",
    "enduro-3-day-atlas-descent": "Descenso del Atlas en enduro",
    "marrakech-to-essaouira-gravel-bike-tour-5-day": "Ruta gravel de Marrakech a Essaouira",
    "atlas-and-desert-cycling-tour-9-day": "Ruta ciclista del Atlas al desierto",
    "atlas-and-desert-emtb-tour-8-day": "Ruta e-MTB del Atlas al desierto",
  };
  if (custom[slug]) return custom[slug];

  const title = source
    .replace(/\s*[|–-]\s*(Mountain Bike Morocco|Electric Mountain Bike Morocco).*$/i, "")
    .replace(/\s*[|–-]\s*Mountain Bike Morocco$/i, "")
    .replace(/\s*[|–-]\s*\d+\s*Days?$/i, "")
    .replace(/\s*[|–-]\s*\d+\s*days?$/i, "");
  const substitutions: Array<[RegExp, string]> = [
    [/\bMountain Bike(?:ing)?\b/gi, "MTB"],
    [/\bE[- ]?MTB\b/gi, "e-MTB"],
    [/\bE[- ]?Bike\b/gi, "e-bike"],
    [/\bGravel Bike\b/gi, "bicicleta gravel"],
    [/\bRoad Cycling\b/gi, "ciclismo de carretera"],
    [/\bCycling\b/gi, "ciclismo"],
    [/\bBike Tour\b/gi, "ruta en bicicleta"],
    [/\bTour\b/gi, "ruta"],
    [/\bAdventure\b/gi, "aventura"],
    [/\bExpedition\b/gi, "expedición"],
    [/\bEscape\b/gi, "escapada"],
    [/\bHoliday\b/gi, "viaje"],
    [/\bFamily Friendly\b/gi, "familiar"],
    [/\bFamily\b/gi, "familiar"],
    [/\bPrivate\b/gi, "privado"],
    [/\bLuxury\b/gi, "de lujo"],
    [/\bDay\b/gi, "día"],
    [/\bDays\b/gi, "días"],
    [/\bMorocco\b/gi, "Marruecos"],
    [/\bAtlas Mountains\b/gi, "montañas del Atlas"],
    [/\bAtlas\b/gi, "Atlas"],
    [/\bDesert\b/gi, "desierto"],
    [/\bCoast\b/gi, "costa"],
    [/\bGroup\b/gi, "grupo"],
    [/\bDay Ride\b/gi, "ruta de un día"],
    [/\bMarrakech\b/gi, "Marrakech"],
  ];
  return substitutions.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), title)
    .replace(/\s+/g, " ")
    .trim();
}

function getDuration(slug: string, source: string): string {
  const range = slug.match(/(\d+)-to-(\d+)-days?/);
  if (range) return `${range[1]}–${range[2]} días`;
  const days = slug.match(/(\d+)-day/);
  if (days) return `${days[1]} ${Number(days[1]) === 1 ? "día" : "días"}`;
  if (/flexible-duration|custom-itinerary|private-itinerary/.test(slug)) return "Duración flexible";
  const sourceDuration = source.match(/(?:Flexible Duration|Custom Itinerary)/i);
  return sourceDuration ? "Duración flexible" : "Consulta la duración";
}

function getImage(source: string): string {
  const images = source.match(/const images\s*=\s*\{([\s\S]*?)\};/);
  const hero = images?.[1].match(/hero\s*:\s*["']([^"']+)["']/);
  return hero?.[1] ?? "/images/mountain-bike-morocco-hero.jpg";
}

function descriptionFor(category: SpanishTourCategory, title: string): string {
  const copy: Record<SpanishTourCategory, string> = {
    mtb: "Explora rutas de montaña y senderos de Marruecos con un itinerario guiado, ajustado a la experiencia y al ritmo de tu grupo.",
    "e-mtb": "Descubre caminos y paisajes de Marruecos en e-MTB. La ruta y el apoyo se planifican según el terreno, el grupo y la autonomía de las bicicletas.",
    gravel: "Recorre carreteras tranquilas y pistas gravel entre pueblos y paisajes marroquíes, con etapas organizadas para tu grupo.",
    road: "Disfruta de carreteras panorámicas, puertos y paisajes de Marruecos en una ruta guiada planificada según tu ritmo.",
    "family-mtb": "Una experiencia ciclista para compartir en familia, con rutas, pausas y ritmo conversados según las edades y la experiencia del grupo.",
    luxury: "Combina ciclismo guiado con alojamiento, traslados y servicios organizados según las preferencias de tu viaje.",
    "private-groups": "Planifica una experiencia privada para tu grupo con fechas, modalidad y ritmo acordados antes de viajar.",
  };
  return `${title}: ${copy[category]}`;
}

export const spanishTourCatalog: SpanishTour[] = readdirSync(tripRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => {
    const slug = entry.name;
    const file = path.join(tripRoot, slug, "page.tsx");
    let source = "";
    try {
      source = readFileSync(file, "utf8");
    } catch {
      return null;
    }
    const titleMatch = source.match(/title:\s*(?:\n\s*)?["']([^"']+)["']/);
    const category = categoryFor(slug);
    const title = spanishTitle(slug, titleMatch?.[1] ?? slug.replaceAll("-", " "));
    return {
      slug,
      title,
      duration: getDuration(slug, titleMatch?.[1] ?? ""),
      category,
      image: getImage(source),
      description: descriptionFor(category, title),
    } satisfies SpanishTour;
  })
  .filter((tour): tour is SpanishTour => tour !== null)
  .sort((a, b) => a.title.localeCompare(b.title, "es"));

export function getSpanishToursForCategory(slug: string): SpanishTour[] {
  const categoryForPage: Record<string, SpanishTourCategory | "atlas" | "marrakech"> = {
    mtb: "mtb",
    "high-atlas": "atlas",
    "e-mtb": "e-mtb",
    gravel: "gravel",
    road: "road",
    "family-mtb": "family-mtb",
    luxury: "luxury",
    "private-groups": "private-groups",
    "from-marrakech": "marrakech",
  };
  const target = categoryForPage[slug];
  return spanishTourCatalog.filter((tour) => {
    if (target === "atlas") return /atlas|imlil|toubkal|ouirgane/i.test(`${tour.slug} ${tour.title}`);
    if (target === "marrakech") return /marrakech|agafay/i.test(`${tour.slug} ${tour.title}`);
    if (target === "private-groups") return /private|group|corporate|bespoke|mixed-ability/i.test(tour.slug);
    if (target === "family-mtb") return /family/i.test(tour.slug);
    if (target === "e-mtb") return /e-?mtb|e-?bike|ebike|electric/i.test(tour.slug);
    if (target === "road") return /road/i.test(tour.slug);
    return target ? tour.category === target : false;
  });
}

export function getSpanishTour(slug: string): SpanishTour | undefined {
  return spanishTourCatalog.find((tour) => tour.slug === slug);
}
