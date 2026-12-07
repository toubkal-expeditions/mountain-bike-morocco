import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";
import { getSpanishTour, spanishTourCatalog } from "@/data/spanishTourCatalog";

export const instant = false;

export function generateStaticParams() {
  return spanishTourCatalog
    .filter((tour) => tour.slug !== "three-valley-e-bike-tour-3-day")
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tour = getSpanishTour(slug);
  if (!tour) return { title: "Ruta ciclista no encontrada | Mountain Bike Morocco" };
  return {
    title: `${tour.title} | Mountain Bike Morocco`,
    description: tour.description,
    alternates: {
      canonical: `/es/cycling-trips/trip/${slug}`,
      languages: { en: `/cycling-trips/trip/${slug}`, es: `/es/cycling-trips/trip/${slug}` },
    },
  };
}

export default async function SpanishTourPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = getSpanishTour(slug);
  if (!tour) notFound();

  const categoryLabel: Record<string, string> = {
    mtb: "Mountain bike",
    "e-mtb": "E-MTB",
    gravel: "Gravel",
    road: "Ciclismo de carretera",
    "family-mtb": "Ciclismo en familia",
    luxury: "Viaje premium",
    "private-groups": "Viaje privado",
  };

  const relatedTours = spanishTourCatalog
    .filter((item) => item.category === tour.category && item.slug !== tour.slug)
    .slice(0, 3);

  return (
    <main className="atlas-tour at-editorial-tour">
      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo"><img src={tour.image} alt={`${tour.title} en Marruecos`} fetchPriority="high" /></figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <Link className="at-hero-back" href={`/es/cycling-trips/${tour.category}`}>← Ver rutas relacionadas</Link>
            <span className="at-eyebrow">MARRUECOS · {categoryLabel[tour.category]} · {tour.duration}</span>
            <h1>{tour.title}</h1>
            <p className="at-landscape-lead">Una experiencia guiada en bicicleta por Marruecos.</p>
            <p className="at-hero-description">{tour.description}</p>
            <div className="at-hero-actions"><a className="at-button" href="#consulta">Consultar disponibilidad <span aria-hidden="true">→</span></a><a className="at-hero-itinerary" href="#itinerary">Información del viaje</a></div>
          </div>
        </div>
      </section>

      <section className="at-trip-summary" aria-label="Resumen del viaje">
        <div className="at-trip-duration"><strong>{tour.duration.split(" ")[0]}</strong><span>{tour.duration.split(" ").slice(1).join(" ") || "días"}</span></div>
        <div className="at-trip-summary-copy"><h2>{tour.title}</h2><div className="at-trip-proof"><span>Marruecos</span><span>{categoryLabel[tour.category]}</span><span>Ruta guiada</span></div></div>
        <div className="at-trip-actions"><a className="at-trip-action" href="#overview">Descripción</a><a className="at-trip-action at-trip-action-primary" href="#consulta">Consultar ahora <span aria-hidden="true">→</span></a></div>
      </section>

      <section className="at-section at-summary-section at-overview-v2" id="overview">
        <div className="at-container at-overview-v2-grid">
          <div className="at-overview-v2-main">
            <section className="at-tour-information-card"><h2>Información del viaje</h2><div className="at-tour-information-grid">
              <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">⌖</span><div><span>Destino</span><strong>Marruecos</strong></div></div>
              <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">◷</span><div><span>Duración</span><strong>{tour.duration}</strong></div></div>
              <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">△</span><div><span>Modalidad</span><strong>{categoryLabel[tour.category]}</strong></div></div>
              <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">◇</span><div><span>Formato</span><strong>Guiado; detalles por confirmar</strong></div></div>
            </div></section>
            <section className="at-tour-highlights-card"><h2>Lo más destacado</h2><ul>
              <li><span className="at-tour-highlight-check" aria-hidden="true">✓</span><span>Una ruta seleccionada para descubrir paisajes y caminos de Marruecos.</span></li>
              <li><span className="at-tour-highlight-check" aria-hidden="true">✓</span><span>Planificación conversada según modalidad, experiencia y fechas.</span></li>
              <li><span className="at-tour-highlight-check" aria-hidden="true">✓</span><span>Posibilidad de consultar el apoyo, el alojamiento y el equipo disponibles.</span></li>
            </ul></section>
            <div className="at-overview-copy-card"><h2>Sobre este viaje</h2><p className="at-copy">{tour.description}</p><p className="at-copy">El recorrido, las etapas y los servicios pueden variar según la temporada, las condiciones locales y las necesidades del grupo. Antes de reservar, solicita el itinerario confirmado con las distancias, el desnivel, el alojamiento, las comidas, los traslados y el apoyo incluidos.</p><p className="at-copy">Comparte tu experiencia ciclista, las fechas previstas y el tipo de bicicleta que quieres utilizar para que el equipo local pueda orientarte sobre la ruta.</p></div>
          </div>
          <aside className="at-overview-form" id="consulta"><div className="at-overview-form-intro"><span className="at-overview-form-intro-icon" aria-hidden="true">▣</span><div><strong>Consulta tus fechas</strong><p>Cuéntanos el tamaño del grupo y tus preferencias para recibir información de este viaje.</p></div></div><ContactEnquiryForm locale="es" tourName={tour.title} destination="Marruecos" cyclingType={categoryLabel[tour.category]} /></aside>
        </div>
      </section>

      <section className="at-section at-itinerary-section" id="itinerary"><div className="at-container"><div className="at-section-head"><div><span className="at-eyebrow">PLANIFICA TU RUTA</span><h2 className="at-heading">Itinerario y detalles diarios</h2></div><p>El equipo confirmará el recorrido etapa por etapa para tus fechas, incluyendo las distancias, el desnivel y los servicios de cada día.</p></div><div className="at-overview-copy-card"><h3>Solicita el programa completo</h3><p className="at-copy">Las páginas de este catálogo se están completando con itinerarios verificados. Para evitar publicar distancias o desniveles no confirmados, solicita el programa detallado de {tour.title}; te indicaremos las etapas, las condiciones de la ruta y qué está incluido antes de reservar.</p><a className="at-text-link" href="#consulta">Pedir el itinerario detallado →</a></div></div></section>

      <section className="at-section" id="included"><div className="at-container"><div className="at-section-head"><div><span className="at-eyebrow">ANTES DE RESERVAR</span><h2 className="at-heading">Servicios incluidos</h2></div><p>Los servicios dependen de la propuesta confirmada para tus fechas.</p></div><div className="at-inclusions-grid"><div className="at-inclusion-card"><h3>Confirma con el equipo</h3><ul><li><span>+</span>Guía local y apoyo en ruta</li><li><span>+</span>Bicicleta, talla y equipo disponibles</li><li><span>+</span>Alojamiento y comidas</li><li><span>+</span>Traslados y transporte del equipaje</li></ul></div><div className="at-inclusion-card"><h3>Detalles del viaje</h3><ul><li><span>+</span>Distancia y desnivel de cada etapa</li><li><span>+</span>Nivel técnico y ritmo diario</li><li><span>+</span>Fechas, tamaño del grupo y condiciones</li></ul></div></div></div></section>

      <section className="at-section at-faq-section" id="faqs"><div className="at-container at-faq-layout"><div><span className="at-eyebrow">INFORMACIÓN PRÁCTICA</span><h2 className="at-heading">Preguntas frecuentes</h2></div><div className="at-faq-list"><details><summary>¿Cómo confirmo el itinerario y las distancias?</summary><p>Solicita el programa actualizado para tus fechas. La propuesta confirmada debe detallar las etapas, la distancia, el desnivel y los servicios incluidos.</p></details><details><summary>¿Puedo viajar en fechas privadas?</summary><p>Consulta las fechas y el tamaño de tu grupo. El equipo confirmará la disponibilidad y las opciones para este viaje.</p></details><details><summary>¿Qué bicicleta y equipo necesito?</summary><p>Indica qué bicicleta tienes previsto utilizar y tu experiencia. Pregunta por alquiler, tallas, equipo y apoyo disponibles antes de reservar.</p></details></div></div></section>

      {relatedTours.length > 0 && <section className="at-related-section"><div className="at-container"><div className="at-section-head"><div><span className="at-eyebrow">EXPLORA MÁS</span><h2 className="at-heading">Más rutas de {categoryLabel[tour.category]}</h2></div></div><div className="cycling-home__tour-grid cycling-home__tour-grid--related">{relatedTours.map((related) => <article className="cycling-home__tour-card" key={related.slug}><Link className="cycling-home__tour-image" href={`/es/cycling-trips/trip/${related.slug}`}><img src={related.image} alt={related.title} loading="lazy"/><span className="cycling-home__tour-badge">{related.duration}</span></Link><div className="cycling-home__tour-content"><h3><Link href={`/es/cycling-trips/trip/${related.slug}`}>{related.title}</Link></h3><p>{related.description}</p><Link className="cycling-home__tour-view" href={`/es/cycling-trips/trip/${related.slug}`}>Ver viaje →</Link></div></article>)}</div></div></section>}
    </main>
  );
}
