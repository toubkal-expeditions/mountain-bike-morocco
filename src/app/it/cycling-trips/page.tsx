import type { Metadata } from "next";
import { italianTourCatalog } from "@/data/italianTourCatalog";
import ItalianTourListing from "@/components/ItalianTourListing";

export const metadata: Metadata = { title: "Tutti i tour in bicicletta in Marocco | Mountain Bike Morocco", description: "Confronta tour MTB, e-MTB, gravel e su strada in Marocco. Itinerari guidati dai Monti dell'Atlante al deserto.", alternates: { canonical: "/it/cycling-trips", languages: { en: "/cycling-trips", es: "/es/cycling-trips", it: "/it/cycling-trips" } } };
export default function ItalianCyclingTripsPage() {
  return <ItalianTourListing eyebrow="TOUR GUIDATI · MAROCCO" title="Tour in bicicletta in Marocco" intro="Scopri mountain bike, e-MTB, gravel e ciclismo su strada con guide locali. Confronta gli itinerari e richiedi il programma aggiornato per le tue date." image="/images/mountain-bike-morocco-hero.jpg" tours={italianTourCatalog} />;
}
