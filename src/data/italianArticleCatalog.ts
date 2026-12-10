import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export type ItalianArticle = { slug: string; title: string; summary: string; image: string; topic: string };
const root = path.join(process.cwd(), "src/app/journal");
const translations: Array<[RegExp,string]> = [
  [/\bA Complete Rider'?s Guide\b/gi, "guida completa per ciclisti"], [/\bComplete\b/gi, "completa"], [/\bGuide\b/gi, "guida"], [/\bGuides\b/gi, "guide"],
  [/\bBest\b/gi, "migliori"], [/\bMountain Biking\b/gi, "mountain bike"], [/\bMountain Bike\b/gi, "mountain bike"], [/\bCycling\b/gi, "ciclismo"],
  [/\bCycling Tours?\b/gi, "tour in bici"], [/\bBike Tours?\b/gi, "tour in bici"], [/\bBike\b/gi, "bici"], [/\bE-MTB\b/gi, "e-MTB"], [/\bE-Bike\b/gi, "e-bike"],
  [/\bMorocco\b/gi, "Marocco"], [/\bAtlas Mountains\b/gi, "Monti dell'Atlante"], [/\bHigh Atlas\b/gi, "Alto Atlante"], [/\bMount Toubkal\b/gi, "Monte Toubkal"],
  [/\bDesert\b/gi, "deserto"], [/\bTrails?\b/gi, "sentieri"], [/\bRoutes?\b/gi, "percorsi"], [/\bFrom\b/gi, "da"], [/\bIn\b/gi, "in"], [/\bFor\b/gi, "per"],
  [/\bTo\b/gi, "a"], [/\bAnd\b/gi, "e"], [/\bWith\b/gi, "con"], [/\bThe\b/gi, "il"], [/\bWhat to Pack\b/gi, "cosa mettere in valigia"],
  [/\bPlanning\b/gi, "pianificare"], [/\bHow to\b/gi, "come"], [/\bWhen to\b/gi, "quando"], [/\bBest Time\b/gi, "periodo migliore"],
  [/\bFamily\b/gi, "famiglia"], [/\bLuxury\b/gi, "lusso"], [/\bRoad\b/gi, "strada"], [/\bGravel\b/gi, "gravel"], [/\bSeptember\b/gi, "settembre"], [/\bOctober\b/gi, "ottobre"], [/\bNovember\b/gi, "novembre"], [/\bSpring\b/gi, "primavera"],
];
function titleFor(source: string, slug: string) {
  const clean = source.replace(/\s*[|–-]\s*Mountain Bike Morocco.*$/i, "").replace(/\s*[|–-]\s*Mountain Bike Morocco$/i, "").trim();
  return translations.reduce((value,[pattern,replacement])=>value.replace(pattern,replacement), clean || slug.replaceAll("-"," ")).replace(/\s+/g," ").trim();
}
function summaryFor(slug: string, title: string): string {
  if (/gravel/.test(slug)) return `${title}: una guida per confrontare piste, fondo, pneumatici, dislivello e rifornimenti prima di partire. Pianifica tappe realistiche e verifica logistica e assistenza per la regione scelta.`;
  if (/e-?bike|e-?mtb|electric/.test(slug)) return `${title}: scopri come valutare autonomia, batterie, ricarica, dislivello e supporto per un viaggio in e-bike in Marocco. Il terreno e il ritmo incidono sulla distanza percorribile ogni giorno.`;
  if (/road|strada/.test(slug)) return `${title}: informazioni su salite, condizioni delle strade, traffico, tappe e veicolo di supporto. Confronta distanza e dislivello con la tua preparazione prima di scegliere l'itinerario.`;
  if (/family|women|womens/.test(slug)) return `${title}: consigli per pianificare un viaggio in bici considerando esperienza, ritmo, sicurezza, alloggi e necessità del gruppo. Richiedi un programma chiaro per le date scelte.`;
  if (/season|spring|september|october|november|time/.test(slug)) return `${title}: valuta temperature, altitudine, ore di luce e condizioni stagionali per scegliere quando pedalare. Le condizioni cambiano tra montagne, costa e regioni meridionali.`;
  if (/pack|bring-your-bike|equipment/.test(slug)) return `${title}: prepara bici, abbigliamento, protezioni, ricambi e idratazione per il terreno e la stagione. Verifica in anticipo attrezzatura disponibile e servizi inclusi.`;
  if (/training|difficulty|technical/.test(slug)) return `${title}: valuta forma fisica, esperienza tecnica, distanza e dislivello per affrontare le tappe con un ritmo sostenibile. Chiedi profili giornalieri e descrizioni del terreno.`;
  if (/marrakech|atlas|toubkal|sahara|saghro|coast|essaouira|destination|trail|route/.test(slug)) return `${title}: esplora regioni, percorsi e caratteristiche del terreno in Marocco. Confronta altitudine, superfici, distanze e trasferimenti per scegliere una tappa adatta al tuo viaggio.`;
  return `${title}: informazioni pratiche per organizzare un viaggio ciclistico in Marocco. Confronta percorso, preparazione, attrezzatura, supporto e servizi prima di confermare.`;
}
export const italianArticleCatalog: ItalianArticle[] = readdirSync(root,{withFileTypes:true}).filter((entry)=>entry.isDirectory()).flatMap((entry)=>{
  const file=path.join(root,entry.name,"page.tsx"); let text=""; try{text=readFileSync(file,"utf8");}catch{return [] as ItalianArticle[];}
  const sourceTitle=text.match(/title:\s*(?:\n\s*)?"([^"]+)"/)?.[1] ?? text.match(/title:\s*(?:\n\s*)?'([^']+)'/)?.[1] ?? entry.name.replaceAll("-"," ");
  const image=text.match(/images:\s*\[\s*["']([^"']+)["']/)?.[1] ?? text.match(/image:\s*["']([^"']+)["']/)?.[1] ?? "/images/mountain-bike-morocco-hero.jpg";
  const topic=entry.name.split("-").slice(0,3).join(" ");
  const title=titleFor(sourceTitle,entry.name);
  return [{slug:entry.name,title,summary:summaryFor(entry.name,title),image,topic}];
}).sort((a,b)=>a.title.localeCompare(b.title,"it"));
export function getItalianArticle(slug:string){return italianArticleCatalog.find((article)=>article.slug===slug);}
