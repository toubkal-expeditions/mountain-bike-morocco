import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ItalianTourListing from "@/components/ItalianTourListing";
import { italianCategories } from "../../content";
import { getItalianToursForCategory } from "@/data/italianTourCatalog";

export const instant = false;
export function generateStaticParams() { return Object.keys(italianCategories).map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const page = italianCategories[slug];
  if (!page) return { title: "Tour in bicicletta in Marocco | Mountain Bike Morocco" };
  return {
    title: `${page.title} | Mountain Bike Morocco`,
    description: page.intro,
    alternates: {
      canonical: `/it/cycling-trips/${slug}`,
      languages: { en: `/cycling-trips/${slug}`, it: `/it/cycling-trips/${slug}` },
    },
  };
}
export default async function ItalianCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const page = italianCategories[slug]; if (!page) notFound();
  const label = slug === "e-mtb" ? "E-MTB" : slug === "gravel" ? "Gravel" : slug === "road" ? "Ciclismo su strada" : slug === "luxury" ? "Tour premium" : slug === "private-groups" ? "Tour privato" : "Mountain bike";
  return <ItalianTourListing eyebrow={page.eyebrow} title={page.title} intro={page.intro} image={page.image ?? "/images/mountain-bike-morocco-hero.jpg"} tours={getItalianToursForCategory(slug)} categoryLabel={label}/>;
}
