import { readFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";

export type RouteFact = { label: string; value: string };
export type RouteBullet = { title: string; text: string };
export type RouteStage = { day: string; title: string; location: string; distance: string; elevation: string; riding: string; text: string; details: string[] };
export type RouteFaq = { question: string; answer: string };
export type ItalianRouteDetail = {
  facts: RouteFact[];
  highlights: RouteBullet[];
  areas: RouteBullet[];
  stages: RouteStage[];
  included: string[];
  excluded: string[];
  preparation: RouteBullet[];
  faqs: RouteFaq[];
};
const empty: ItalianRouteDetail = { facts: [], highlights: [], areas: [], stages: [], included: [], excluded: [], preparation: [], faqs: [] };

function readValue(node: ts.Expression, sourceFile: ts.SourceFile): unknown {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (ts.isArrayLiteralExpression(node)) return node.elements.map((item) => readValue(item as ts.Expression, sourceFile));
  if (ts.isObjectLiteralExpression(node)) return Object.fromEntries(node.properties.flatMap((property) => {
    if (!ts.isPropertyAssignment(property)) return [];
    const key = property.name.getText(sourceFile).replace(/^['"]|['"]$/g, "");
    return [[key, readValue(property.initializer, sourceFile)]];
  }));
  if (ts.isParenthesizedExpression(node)) return readValue(node.expression, sourceFile);
  return undefined;
}
function arraysFromSource(filename: string): Record<string, unknown[]> {
  try {
    const source = readFileSync(filename, "utf8");
    const sf = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const arrays: Record<string, unknown[]> = {};
    const visit = (node: ts.Node) => {
      if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
        arrays[node.name.text] = node.initializer.elements.map((element) => readValue(element as ts.Expression, sf));
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
    return arrays;
  } catch { return {}; }
}
function str(value: unknown): string { return typeof value === "string" || typeof value === "number" ? String(value).trim() : ""; }
function objects(values: unknown[] | undefined): Record<string, unknown>[] { return (values ?? []).filter((value): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value)); }
function bullets(values: unknown[] | undefined): RouteBullet[] { return objects(values).map((v) => ({ title: str(v.title), text: str(v.text ?? v.description) })).filter((v) => v.title || v.text); }
function facts(values: unknown[] | undefined): RouteFact[] { return (values ?? []).flatMap((v) => Array.isArray(v) ? [{ label: str(v[0]), value: str(v[1]) }] : v && typeof v === "object" ? [{ label: str((v as Record<string,unknown>).label ?? (v as Record<string,unknown>).title), value: str((v as Record<string,unknown>).value ?? (v as Record<string,unknown>).text) }] : []).filter((v) => v.label || v.value); }
function stages(values: unknown[] | undefined): RouteStage[] { return objects(values).map((v, i) => { const distance = v.distance ?? v.distanceKm; const elevation = v.elevation ?? v.ascentM ?? v.elevationGain; return { day: str(v.day) || String(i + 1), title: str(v.title), location: str(v.location ?? v.route), distance: typeof distance === "number" ? `${distance} km` : str(distance), elevation: typeof elevation === "number" ? `${elevation} m` : str(elevation), riding: str(v.riding ?? v.activity), text: str(v.text ?? v.description ?? v.summary), details: Array.isArray(v.details) ? v.details.map(str).filter(Boolean) : Array.isArray(v.dailyPlan) ? v.dailyPlan.map(str).filter(Boolean) : [] }; }).filter((v) => v.title); }
function strings(values: unknown[] | undefined): string[] { return (values ?? []).map(str).filter(Boolean); }
function faqs(values: unknown[] | undefined): RouteFaq[] { return objects(values).map((v) => ({ question: str(v.question ?? v.q), answer: str(v.answer ?? v.a) })).filter((v) => v.question && v.answer); }

export function getItalianRouteDetail(kind: "destinations" | "events", slug: string): ItalianRouteDetail {
  const filename = path.join(process.cwd(), "src/app", kind, slug, "page.tsx");
  const data = arraysFromSource(filename);
  return {
    facts: facts(data.facts),
    highlights: bullets(data.highlights),
    areas: bullets(data.beyondTrail ?? data.regions),
    stages: stages(data.itinerary),
    included: strings(data.inclusions ?? data.included),
    excluded: strings(data.exclusions ?? data.excluded),
    preparation: bullets(data.preparation),
    faqs: faqs(data.faqs ?? data.faqItems),
  };
}
