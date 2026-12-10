import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ItalianLandingPage from "@/components/ItalianLandingPage";
import { italianEvents } from "../../content";
import { getItalianRouteDetail } from "@/data/italianRouteContent";
export const instant = false;
const extras: Record<string, string[]> = {
  "agafay-desert-cycling-challenge": ["Il percorso combina altipiani sassosi, letti di fiumi asciutti e piste in un paesaggio aperto.", "Prima della partenza conferma distanza, dislivello, bici consigliata e trasferimento da Marrakech."],
  "atlantic-coast-cycling-weekend": ["Il programma può collegare strade costiere, centri sul mare e campagne.", "Chiedi informazioni su punto d'incontro, alloggio, pasti e supporto."],
  "atlas-mountains-mtb-gathering": ["L'Alto Atlante offre percorsi panoramici e giornate con tratti tecnici.", "Condividi la tua esperienza e verifica date, alloggio, trasporto e assistenza."],
  "marrakech-to-sahara-e-mtb-caravan": ["Le tappe considerano distanza, dislivello, autonomia e opportunità di ricarica.", "Trasferimenti, bagagli e supporto si concordano secondo il percorso."],
  "morocco-desert-cycling-expedition": ["Le tappe possono attraversare valli, oasi e regioni aride.", "Chiedi il programma completo con bici, alloggi, trasporti e servizi inclusi."],
  "morocco-gravel-bike-caravan": ["L'itinerario combina fondi diversi e può includere salite di montagna.", "Conferma date, bici consigliata, alloggi, pasti e assistenza."],
  "private-group-team-cycling-event": ["Il programma può essere MTB, e-MTB, gravel o su strada, con tappe concordate per il gruppo.", "Indicaci numero di ciclisti, date e servizi desiderati per ricevere una proposta."],
  "school-cycling-sahara-expedition": ["Il programma viene elaborato con i responsabili, considerando età, distanze e tempi di trasferimento.", "La proposta specificherà condizioni, accompagnamento e servizi previsti."],
  "women-cycling-tour": ["Il viaggio può concentrarsi su MTB, e-MTB, gravel o strada.", "Chiedi informazioni sulle date e conferma alloggio, guida e servizi inclusi."],
};
export function generateStaticParams() { return italianEvents.map(([slug]) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = italianEvents.find(([key]) => key === slug);
  if (!event) return { title: "Evento ciclistico | Mountain Bike Morocco" };
  return {
    title: `${event[1]} | Mountain Bike Morocco`,
    description: event[2],
    alternates: {
      canonical: `/it/events/${slug}`,
      languages: { en: `/events/${slug}`, it: `/it/events/${slug}` },
    },
  };
}
export default async function ItalianEventPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const event = italianEvents.find(([key]) => key === slug); if (!event) notFound(); const details = extras[slug] ?? ["Itinerario e tappe si definiscono in base al gruppo e alle condizioni locali.", "Contatta il team per confermare date, percorso e servizi inclusi."]; return <ItalianLandingPage content={{ eyebrow: "EVENTO CICLISTICO · MAROCCO", title: event[1], intro: event[2], image: "/images/group-cycling-atlas-mountains.jpg", action: { label: "Richiedi informazioni", href: "/it/contact" }, sections: [{ title: "Il programma", body: details[0] }, { title: "Informazioni pratiche", body: details[1] }], detail:getItalianRouteDetail("events",slug) }}/>; }
