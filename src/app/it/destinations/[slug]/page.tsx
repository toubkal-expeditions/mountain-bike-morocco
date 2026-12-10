import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ItalianLandingPage from "@/components/ItalianLandingPage";
import { italianDestinations } from "../../content";
import { getItalianRouteDetail } from "@/data/italianRouteContent";
export const instant = false;
export function generateStaticParams() { return Object.keys(italianDestinations).map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = italianDestinations[slug];
  if (!item) return { title: "Destinazione ciclistica | Mountain Bike Morocco" };
  return {
    title: `${item.title} | Mountain Bike Morocco`,
    description: item.intro,
    alternates: {
      canonical: `/it/destinations/${slug}`,
      languages: { en: `/destinations/${slug}`, it: `/it/destinations/${slug}` },
    },
  };
}
export default async function ItalianDestinationPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const item = italianDestinations[slug]; if (!item) notFound(); return <ItalianLandingPage content={{...item, detail:getItalianRouteDetail("destinations",slug)}}/>; }
