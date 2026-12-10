import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { additionalCyclingTours } from "@/data/additionalCyclingTours";

export type ItalianTourCategory = "mtb" | "e-mtb" | "gravel" | "road" | "family-mtb" | "luxury" | "private-groups";
export type ItalianTourStage = { day: string; title: string; location: string; distance: string; elevation: string; riding: string; text: string; details: string[] };
export type ItalianTourFact = { label: string; value: string };
export type ItalianTourBullet = { title: string; text: string };
export type ItalianTourFaq = { question: string; answer: string };
export type ItalianTour = { slug: string; title: string; duration: string; category: ItalianTourCategory; image: string; description: string; overview: string[]; itinerary: ItalianTourStage[]; inclusions: string[]; exclusions: string[]; facts: ItalianTourFact[]; highlights: ItalianTourBullet[]; preparation: ItalianTourBullet[]; faqs: ItalianTourFaq[] };

/** Keep listing cards concise while preserving full copy on tour detail pages. */
export function shortItalianTourCardDescription(description: string): string {
  const copy = description.trim();
  const firstSentence = copy.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? copy;
  const words = firstSentence.split(/\s+/).filter(Boolean);
  if (words.length <= 22) return firstSentence;
  return `${words.slice(0, 21).join(" ").replace(/[,:;—-]+$/, "")}…`;
}

const tripRoot = path.join(process.cwd(), "src/app/cycling-trips/trip");
const customTitles: Record<string, string> = {
  "three-valley-e-bike-tour-3-day": "Tour e-bike dei Tre Valli",
  "atlas-mountains-cycling-tour-6-day": "Tour ciclistico di 6 giorni sui Monti dell'Atlante",
  "saghro-cycling-adventure-7-day": "Avventura ciclistica di 7 giorni nel Saghro",
  "agafay-and-southern-morocco-emtb-flexible-duration": "Tour e-MTB ad Agafay e nel sud del Marocco",
  "anti-atlas-gravel-discovery-4-day": "Tour gravel di 4 giorni nell'Anti-Atlante",
  "enduro-3-day-atlas-descent": "Discesa enduro di 3 giorni nell'Atlante",
  "marrakech-to-essaouira-gravel-bike-tour-5-day": "Tour gravel di 5 giorni da Marrakech a Essaouira",
  "atlas-and-desert-cycling-tour-9-day": "Tour ciclistico di 9 giorni dall'Atlante al deserto",
  "atlas-and-desert-emtb-tour-8-day": "Tour e-MTB di 8 giorni dall'Atlante al deserto",
  "2-day-atlas-mountains-mtb-tour": "Tour MTB di 2 giorni sui Monti dell'Atlante",
  "atlas-biking-expedition-3-day": "Spedizione in bici di 3 giorni nell'Atlante",
  "imlil-enduro-biking-day-tour": "Tour enduro di un giorno a Imlil",
  "8-day-atlas-mountains-mtb-tour": "Tour MTB di 8 giorni sui Monti dell'Atlante",
  "6-day-e-bike-tour-in-the-atlas-mountains": "Tour e-bike di 6 giorni sui Monti dell'Atlante",
  "8-day-luxury-mountain-bike-morocco": "Tour MTB di lusso di 8 giorni in Marocco",
  "caravan-road-gravel-bike-tour-8-day": "Tour gravel Caravan di 8 giorni",
  "hike-bike-toubkal-agafay-8-day": "Trekking e bici: Toubkal e Agafay in 8 giorni",
};

function categoryFor(slug: string): ItalianTourCategory {
  if (/family|kids|children/.test(slug)) return "family-mtb";
  if (/gravel/.test(slug)) return "gravel";
  if (/road/.test(slug)) return "road";
  if (/e-?mtb|e-?bike|ebike|electric/.test(slug)) return "e-mtb";
  if (/luxury|boutique/.test(slug)) return "luxury";
  if (/private|group|corporate|bespoke|mixed-ability/.test(slug)) return "private-groups";
  return "mtb";
}

function italianizeTitle(slug: string, source: string): string {
  if (customTitles[slug]) return customTitles[slug];
  const title = source
    .replace(/\s*[|–-]\s*(Mountain Bike Morocco|Electric Mountain Bike Morocco).*$/i, "")
    .replace(/\s*[|–-]\s*\d+\s*Days?$/i, "")
    .replace(/\s*[|–-]\s*\d+\s*days?$/i, "")
    .replace(/\bAtlas to Desert\b/gi, "Atlante al deserto")
    .replace(/\bMarrakech to ([\w' ]+)/gi, "da Marrakech a $1")
    .replace(/\b([\w' ]+) to Marrakech\b/gi, "da $1 a Marrakech")
    .replace(/\bMountain Bike(?:ing)? Tours?\b/gi, "tour in mountain bike")
    .replace(/\bMountain Bike(?:ing)?\b/gi, "mountain bike")
    .replace(/\bGravel Bike Tours?\b/gi, "tour gravel")
    .replace(/\bGravel Cycling Tours?\b/gi, "tour gravel")
    .replace(/\bCycling Tours?\b/gi, "tour ciclistici")
    .replace(/\bRoad Cycling Tours?\b/gi, "tour di ciclismo su strada")
    .replace(/\bBike Tours?\b/gi, "tour in bici")
    .replace(/\bAtlas Mountains\b/gi, "Monti dell'Atlante")
    .replace(/\bHigh Atlas\b/gi, "Alto Atlante")
    .replace(/\bSouthern Morocco\b/gi, "sud del Marocco")
    .replace(/\bMorocco\b/gi, "Marocco")
    .replace(/\bDesert\b/gi, "deserto");
  const words: Array<[RegExp, string]> = [
    [/\bMountain Bike(?:ing)?\b/gi, "mountain bike"], [/\bE[- ]?MTB\b/gi, "e-MTB"], [/\bE[- ]?Bike\b/gi, "e-bike"],
    [/\bGravel Bike\b/gi, "bici gravel"], [/\bRoad Cycling\b/gi, "ciclismo su strada"], [/\bCycling\b/gi, "ciclistico"],
    [/\bBike Tour\b/gi, "tour in bici"], [/\bTour\b/gi, "tour"], [/\bAdventure\b/gi, "avventura"], [/\bExpedition\b/gi, "spedizione"],
    [/\bHoliday\b/gi, "viaggio"], [/\bFamily Friendly\b/gi, "per famiglie"], [/\bFamily\b/gi, "famiglia"], [/\bPrivate\b/gi, "privato"],
    [/\bLuxury\b/gi, "di lusso"], [/\bMorocco\b/gi, "Marocco"], [/\bAtlas Mountains\b/gi, "Monti dell'Atlante"],
    [/\bDesert\b/gi, "deserto"], [/\bCoast\b/gi, "costa"], [/\bMarrakech\b/gi, "Marrakech"], [/\bDay(s)?\b/gi, "giorni"],
  ];
  const translated = words.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), title).replace(/\s+/g, " ").trim();
  return translated || slug.replaceAll("-", " ");
}

function durationFor(slug: string): string {
  const flexible = slug.match(/(\d+)-to-(\d+)-days?/);
  if (flexible) return `${flexible[1]}–${flexible[2]} giorni`;
  const days = slug.match(/(\d+)-day/);
  if (days) return `${days[1]} ${Number(days[1]) === 1 ? "giorno" : "giorni"}`;
  if (/flexible-duration|custom-itinerary|private-itinerary/.test(slug)) return "Durata flessibile";
  return "Durata da confermare";
}

function imageFor(source: string): string {
  const block = source.match(/const images\s*=\s*\{([\s\S]*?)\};/);
  return block?.[1].match(/hero\s*:\s*["']([^"']+)["']/)?.[1] ?? "/images/mountain-bike-morocco-hero.jpg";
}

function staticValue(node: ts.Expression, sourceFile: ts.SourceFile): unknown {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (ts.isArrayLiteralExpression(node)) return node.elements.map((item) => staticValue(item as ts.Expression, sourceFile));
  if (ts.isObjectLiteralExpression(node)) {
    return Object.fromEntries(node.properties.flatMap((property) => {
      if (!ts.isPropertyAssignment(property)) return [];
      const key = property.name.getText(sourceFile).replace(/^['"]|['"]$/g, "");
      return [[key, staticValue(property.initializer, sourceFile)]];
    }));
  }
  if (ts.isParenthesizedExpression(node)) return staticValue(node.expression, sourceFile);
  return undefined;
}

function extractArray(source: string, fileName: string, name: string): unknown[] {
  const sourceFile = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let arrayNode: ts.ArrayLiteralExpression | undefined;
  const visit = (node: ts.Node) => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === name && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
      arrayNode = node.initializer;
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  if (!arrayNode) return [];
  return arrayNode.elements.map((element) => staticValue(element as ts.Expression, sourceFile));
}

function extractItinerary(source: string, fileName: string): ItalianTourStage[] {
  return extractArray(source, fileName, "itinerary").flatMap((item, index) => {
    if (!item || typeof item !== "object") return [];
    const value = item as Record<string, unknown>;
    const title = String(value.title ?? value.route ?? "").trim();
    if (!title) return [];
    const asText = (field: unknown) => typeof field === "string" || typeof field === "number" ? String(field) : "";
    const details = Array.isArray(value.details) ? value.details.map(asText).filter(Boolean) : [];
    return [{
      day: asText(value.day) || String(index + 1),
      title,
      location: asText(value.location),
      distance: asText(value.distance),
      elevation: asText(value.elevation ?? value.elevationGain ?? value.ascent),
      riding: asText(value.riding ?? value.activity),
      text: asText(value.text ?? value.description ?? value.summary),
      details,
    }];
  });
}

function extractObjects(source: string, fileName: string, name: string): Record<string, unknown>[] {
  return extractArray(source, fileName, name).filter((value): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value));
}

function asString(value: unknown): string {
  return typeof value === "string" || typeof value === "number" ? String(value).trim() : "";
}

function extractBullets(source: string, fileName: string, name: string): ItalianTourBullet[] {
  return extractObjects(source, fileName, name).map((value) => ({ title: asString(value.title), text: asString(value.text ?? value.description) })).filter((item) => item.title || item.text);
}

function extractFacts(source: string, fileName: string): ItalianTourFact[] {
  return extractArray(source, fileName, "facts").flatMap((value) => {
    if (Array.isArray(value)) return [{ label: asString(value[0]), value: asString(value[1]) }];
    if (value && typeof value === "object") {
      const item = value as Record<string, unknown>;
      return [{ label: asString(item.label ?? item.title), value: asString(item.value ?? item.text) }];
    }
    return [];
  }).filter((item) => item.label || item.value);
}

function extractStrings(source: string, fileName: string, name: string): string[] {
  return extractArray(source, fileName, name).map((value) => typeof value === "string" ? value : "").filter(Boolean);
}

export function italianizeStageTitle(value: string): string {
  let title = value.trim();
  const fixed: Array<[RegExp, string]> = [
    [/^Final Pass and Back to Marrakech$/i, "Ultimo passo e rientro a Marrakech"],
    [/^Marrakech → Agafay Desert → Marrakech$/i, "Marrakech → deserto di Agafay → Marrakech"],
    [/^A Full Day Exploring the Anti-Atlas$/i, "Una giornata intera alla scoperta dell'Anti-Atlante"],
    [/^A Full Day in /i, "Una giornata intera a "], [/^Full Day in /i, "Giornata intera a "],
    [/^Arrival in /i, "Arrivo a "], [/^Marrakech arrival$/i, "Arrivo a Marrakech"], [/^Departure$/i, "Partenza"],
    [/^Final Mountain Biking Stage$/i, "Tappa finale in mountain bike"],
    [/^Final Ride and Return to /i, "Pedalata finale e rientro a "],
    [/^Return to /i, "Rientro a "], [/^Back to /i, "Rientro a "],
  ];
  for (const [pattern, replacement] of fixed) title = title.replace(pattern, replacement);
  const replacements: Array<[RegExp, string]> = [
    [/\bMarrakesh\b/gi, "Marrakech"], [/\bAtlas Mountains\b/gi, "Monti dell'Atlante"], [/\bHigh Atlas\b/gi, "Alto Atlante"],
    [/\bAnti-Atlas\b/gi, "Anti-Atlante"], [/\bA Full Day\b/gi, "Una giornata intera"], [/\bFull Day\b/gi, "Giornata intera"],
    [/\bArrival\b/gi, "Arrivo"], [/\bDeparture\b/gi, "Partenza"], [/\bFinal\b/gi, "Finale"], [/\bFirst\b/gi, "Prima"],
    [/\bMountain Biking\b/gi, "mountain bike"], [/\bMountain Bike\b/gi, "mountain bike"], [/\bE-MTB\b/gi, "e-MTB"], [/\bE-bike\b/gi, "e-bike"],
    [/\bRoad Cycling\b/gi, "ciclismo su strada"], [/\bCycling\b/gi, "ciclismo"], [/\bGravel\b/gi, "gravel"], [/\bEnduro\b/gi, "enduro"],
    [/\bMountain Trails\b/gi, "sentieri di montagna"], [/\bTrails\b/gi, "sentieri"], [/\bTrail\b/gi, "sentiero"],
    [/\bValleys\b/gi, "valli"], [/\bValley\b/gi, "valle"], [/\bGorges\b/gi, "gole"], [/\bGorge\b/gi, "gola"],
    [/\bVillages\b/gi, "villaggi"], [/\bVillage\b/gi, "villaggio"], [/\bDesert\b/gi, "deserto"], [/\bCoast\b/gi, "costa"],
    [/\bPasses\b/gi, "passi"], [/\bPass\b/gi, "passo"], [/\bRoads\b/gi, "strade"], [/\bRoad\b/gi, "strada"],
    [/\bTracks\b/gi, "piste"], [/\bTrack\b/gi, "pista"], [/\bMountains\b/gi, "montagne"], [/\bMountain\b/gi, "montagna"],
    [/\bClimbing\b/gi, "salita"], [/\bClimb\b/gi, "salita"], [/\bDescents\b/gi, "discese"], [/\bDescent\b/gi, "discesa"],
    [/\bJourney\b/gi, "viaggio"], [/\bAdventure\b/gi, "avventura"], [/\bExpedition\b/gi, "spedizione"], [/\bExperience\b/gi, "esperienza"],
    [/\bDiscover\b/gi, "Scopri"], [/\bExplore\b/gi, "Esplora"], [/\bMore\b/gi, "altri"], [/\band\b/gi, "e"],
    [/\s+to\s+/gi, " → "], [/\s+via\s+/gi, " via "], [/\bthe\b/gi, ""],
  ];
  for (const [pattern, replacement] of replacements) title = title.replace(pattern, replacement);
  return title.replace(/\s+/g, " ").replace(/\s+([–—,])/g, "$1").trim();
}

export function italianizeRiding(value: string, category: ItalianTourCategory): string {
  const durationMatch = value.match(/(?:\d+\s*[–-]\s*)?\d+\s*hours?|full[- ]day|half[- ]day|departure day/i);
  const duration = durationMatch?.[0]
    .replace(/hours?/i, "ore")
    .replace(/full[- ]day/i, "giornata intera")
    .replace(/half[- ]day/i, "mezza giornata")
    .replace(/departure day/i, "giorno di partenza");
  const source = value.toLowerCase();
  const notes = new Set<string>();
  if (/e-?mtb|electric/.test(source)) notes.add("e-MTB");
  else if (/e-bike|e-bike/.test(source)) notes.add("e-bike");
  else if (category === "gravel" || /gravel/.test(source)) notes.add("percorsi gravel");
  else if (category === "road" || /road cycling|mountain roads/.test(source)) notes.add("ciclismo su strada");
  else if (category === "mtb" || category === "family-mtb") notes.add("mountain bike");
  if (/singletrack/.test(source)) notes.add("singletrack");
  if (/enduro/.test(source)) notes.add("enduro");
  if (/technical|technical sections/.test(source)) notes.add("tratti tecnici");
  if (/mountain|atlas|pass|plateau/.test(source)) notes.add("sentieri e passi di montagna");
  if (/gravel/.test(source)) notes.add("piste gravel");
  if (/desert|oasis/.test(source)) notes.add("paesaggi desertici e oasi");
  if (/village|rural|valley|gorge/.test(source)) notes.add("villaggi e valli");
  if (/coast|coastal|ocean/.test(source)) notes.add("strade costiere");
  if (/climb|ascent|pass/.test(source)) notes.add("salite");
  if (/descent/.test(source)) notes.add("discese");
  if (/transfer|departure|airport/.test(source)) notes.add("trasferimenti organizzati");
  if (/family/.test(source) || category === "family-mtb") notes.add("ritmo adatto alle famiglie");
  if (notes.size === 0) notes.add(category === "gravel" ? "ciclismo gravel" : category === "road" ? "ciclismo su strada" : "pedalata guidata");
  return `${duration ? `${duration} · ` : ""}${Array.from(notes).join(" · ")}`;
}

export function italianizeElevation(value: string): string {
  return value.replace(/gain/gi, "di dislivello positivo").replace(/high point/gi, "quota massima").replace(/start at/gi, "partenza a").replace(/finish near/gi, "arrivo vicino a").replace(/ms+ands+/gi, "m e ");
}

export function italianizePackageItem(value: string, kind: "included" | "excluded"): string {
  const text = value.toLowerCase();
  if (/flight|travel to morocco|airport services/.test(text)) return "Voli internazionali e trasferimenti aeroportuali, se non indicati nella proposta";
  if (/insurance|medical cover|emergency/.test(text)) return "Assicurazione di viaggio e copertura medica personale";
  if (/guide/.test(text)) return "Guida ciclistica locale, secondo il programma confermato";
  if (/route planning|trip planning|pre-trip planning|itinerary coordination/.test(text)) return "Pianificazione del viaggio e coordinamento dell'itinerario";
  if (/bike|bicycle|e-mtb|e-bike|gravel bicycle|road bicycle/.test(text)) return kind === "included" ? "Noleggio bici, se espressamente indicato nella proposta" : "Bici personale o noleggio non incluso nella proposta";
  if (/helmet|equipment|accessories|protective|clothing|shoes|gear/.test(text)) return "Casco, protezioni e attrezzatura personale, salvo diversa indicazione";
  if (/battery|charging/.test(text)) return "Supporto e ricarica delle batterie secondo gli accordi";
  if (/accommodation|night|overnight/.test(text)) return kind === "included" ? "Pernottamenti indicati nel programma confermato" : "Pernottamenti aggiuntivi o fuori programma";
  if (/meal|food|drink|refreshment|water/.test(text)) return kind === "included" ? "Pasti e ristoro elencati nell'itinerario confermato" : "Pasti e bevande non indicati nell'itinerario";
  if (/transfer|vehicle|transport/.test(text)) return kind === "included" ? "Trasferimenti e veicolo di supporto, se confermati" : "Trasferimenti o veicolo di supporto non inclusi";
  if (/luggage|baggage/.test(text)) return "Trasporto bagagli, se previsto nel programma";
  if (/tip|personal expense|optional activit/.test(text)) return "Spese personali, mance e attività facoltative";
  if (/support|coordination|assistance|route/.test(text)) return kind === "included" ? "Assistenza e coordinamento del percorso secondo la proposta" : "Servizi aggiuntivi non indicati nella prenotazione";
  return kind === "included" ? "Servizio specificato nella proposta confermata" : "Servizio non incluso se non indicato nella proposta";
}

const categoryCopy: Record<ItalianTourCategory, string> = {
  mtb: "Pedala tra sentieri di montagna, piste e villaggi del Marocco con guide locali. Il percorso viene definito in base all'esperienza e al ritmo del gruppo.",
  "e-mtb": "Scopri i paesaggi marocchini in e-MTB. Il percorso e il supporto vengono pianificati considerando il terreno, il gruppo e l'autonomia delle batterie.",
  gravel: "Attraversa strade tranquille e piste sterrate tra montagne, villaggi e paesaggi del Marocco, con tappe organizzate per il tuo gruppo.",
  road: "Affronta strade panoramiche e passi di montagna in un tour guidato, pianificato secondo il ritmo e la preparazione del gruppo.",
  "family-mtb": "Un'esperienza in bici da condividere in famiglia, con percorsi e pause concordati in base all'età e all'esperienza dei partecipanti.",
  luxury: "Abbina il ciclismo guidato a sistemazioni e servizi organizzati secondo le preferenze del tuo viaggio.",
  "private-groups": "Organizza un'esperienza privata con date, stile di ciclismo e ritmo concordati per il tuo gruppo.",
};

const pageTours: ItalianTour[] = readdirSync(tripRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => {
    const slug = entry.name;
    let source = "";
    try { source = readFileSync(path.join(tripRoot, slug, "page.tsx"), "utf8"); } catch { return null; }
    const titleMatch = source.match(/title:\s*(?:\n\s*)?"([^"]+)"/)?.[1] ?? source.match(/title:\s*(?:\n\s*)?'([^']+)'/)?.[1] ?? slug.replaceAll("-", " ");
    const category = categoryFor(slug);
    const title = italianizeTitle(slug, titleMatch);
    const fileName = path.join(tripRoot, slug, "page.tsx");
    return {
      slug,
      title,
      duration: durationFor(slug),
      category,
      image: imageFor(source),
      description: `${title}: ${categoryCopy[category]}`,
      overview: [] as string[],
      itinerary: extractItinerary(source, fileName),
      inclusions: extractStrings(source, fileName, "inclusions"),
      exclusions: extractStrings(source, fileName, "exclusions"),
      facts: extractFacts(source, fileName),
      highlights: extractBullets(source, fileName, "highlights"),
      preparation: extractBullets(source, fileName, "preparation"),
      faqs: extractObjects(source, fileName, "faqs").map((value) => ({ question: asString(value.q ?? value.question), answer: asString(value.a ?? value.answer) })).filter((item) => item.question && item.answer),
    } satisfies ItalianTour;
  })
  .filter((tour): tour is ItalianTour => tour !== null)
  .sort((a, b) => a.title.localeCompare(b.title, "it"));

// The 16 newer tours are authored in the shared tour catalog rather than as
// itinerary arrays in their route files. Read their complete structured data
// directly so Italian routes do not fall back to empty, generic itineraries.
const additionalTours: ItalianTour[] = Object.values(additionalCyclingTours).map((sourceTour) => {
  const slug = sourceTour.href.split("/").filter(Boolean).at(-1) ?? "";
  const category = categoryFor(slug);
  const title = italianizeTitle(slug, sourceTour.title);
  const fileName = path.join(tripRoot, slug, "page.tsx");
  let pageSource = "";
  try { pageSource = readFileSync(fileName, "utf8"); } catch { /* shared catalog still supplies the tour content */ }
  return {
    slug,
    title,
    duration: sourceTour.duration.replace(/\bday\b/i, "giorno").replace(/\bdays\b/i, "giorni"),
    category,
    image: sourceTour.image,
    description: sourceTour.overview.join(" "),
    overview: sourceTour.overview,
    itinerary: sourceTour.stages.map((stage) => ({
      day: String(stage.day),
      title: stage.title,
      location: stage.route,
      distance: stage.distanceKm ? `≈ ${stage.distanceKm} km` : "0 km",
      elevation: stage.ascentM ? `≈ ${stage.ascentM} m gain` : "0 m",
      riding: stage.activity ?? sourceTour.cyclingType,
      text: stage.description,
      details: stage.dailyPlan,
    })),
    inclusions: extractStrings(pageSource, fileName, "included"),
    exclusions: extractStrings(pageSource, fileName, "excluded"),
    facts: [
      { label: "Destination", value: sourceTour.destination },
      { label: "Duration", value: sourceTour.duration },
      { label: "Difficulty", value: sourceTour.level },
      { label: "Tour type", value: sourceTour.cyclingType },
    ],
    highlights: sourceTour.highlights,
    preparation: [],
    faqs: extractObjects(pageSource, fileName, "faqItems").map((value) => ({ question: asString(value.q ?? value.question), answer: asString(value.a ?? value.answer) })).filter((item) => item.question && item.answer),
  };
});

const additionalSlugs = new Set(additionalTours.map((tour) => tour.slug));
export const italianTourCatalog: ItalianTour[] = [
  ...pageTours.filter((tour) => !additionalSlugs.has(tour.slug)),
  ...additionalTours,
].sort((a, b) => a.title.localeCompare(b.title, "it"));

export function getItalianToursForCategory(slug: string): ItalianTour[] {
  const target: Record<string, ItalianTourCategory | "atlas" | "marrakech"> = {
    mtb: "mtb", "high-atlas": "atlas", "e-mtb": "e-mtb", gravel: "gravel", road: "road",
    "family-mtb": "family-mtb", luxury: "luxury", "private-groups": "private-groups", "from-marrakech": "marrakech",
  };
  return italianTourCatalog.filter((tour) => {
    if (target[slug] === "atlas") return /atlas|imlil|toubkal|ouirgane/i.test(`${tour.slug} ${tour.title}`);
    if (target[slug] === "marrakech") return /marrakech|agafay/i.test(`${tour.slug} ${tour.title}`);
    if (target[slug] === "private-groups") return /private|group|corporate|bespoke|mixed-ability/i.test(tour.slug);
    return tour.category === target[slug];
  });
}

export function getItalianTour(slug: string): ItalianTour | undefined {
  return italianTourCatalog.find((tour) => tour.slug === slug);
}
