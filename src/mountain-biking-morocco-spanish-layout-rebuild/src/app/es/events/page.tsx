import type { Metadata } from "next";
import Link from "next/link";
import SpanishIndexParitySections from "@/components/SpanishIndexParitySections";
import "../spanish-index-styles.css";
import "../spanish-pages.css";

export const metadata: Metadata = {
  title: "Eventos ciclistas en Marruecos | Mountain Bike Morocco",
  description: "Descubre encuentros, expediciones y viajes ciclistas organizados en Marruecos. Consulta eventos de MTB, e-MTB, gravel y carretera.",
  alternates: { canonical: "/es/events", languages: { en: "/events", es: "/es/events" } },
};

const events = [
  ["agafay-desert-cycling-challenge", "Desafío ciclista del desierto de Agafay", "Una jornada para recorrer las pistas rocosas y los paisajes abiertos de Agafay. Consulta el itinerario, nivel, fechas y apoyo disponible."],
  ["atlantic-coast-cycling-weekend", "Fin de semana ciclista en la costa atlántica", "Combina rutas junto al océano, pueblos costeros y tiempo para disfrutar de la región en una escapada guiada."],
  ["atlas-mountains-mtb-gathering", "Encuentro MTB en las montañas del Atlas", "Comparte varios días de rutas de montaña con ciclistas y guías locales en el espectacular Alto Atlas."],
  ["marrakech-to-sahara-e-mtb-caravan", "Caravana e-MTB de Marrakech al Sahara", "Una travesía en bicicleta eléctrica que conecta Marrakech, las montañas y los paisajes del sur de Marruecos."],
  ["morocco-desert-cycling-expedition", "Expedición ciclista por el desierto de Marruecos", "Explora el sur en una experiencia de varios días con rutas planificadas y logística acordada para el grupo."],
  ["morocco-gravel-bike-caravan", "Travesía gravel por Marruecos", "Recorre carreteras secundarias y pistas rurales en una aventura gravel guiada por paisajes cambiantes."],
  ["private-group-team-cycling-event", "Evento ciclista privado para grupos y equipos", "Planifica una experiencia para tu club, equipo o grupo de amigos con fechas y ritmo acordados de antemano."],
  ["school-cycling-sahara-expedition", "Expedición escolar en bicicleta por el Sahara", "Una propuesta de viaje activo para grupos educativos, con itinerario, apoyo y detalles de seguridad acordados con los responsables."],
  ["women-cycling-tour", "Viaje ciclista para mujeres", "Descubre Marruecos en bicicleta con un viaje organizado en torno a las preferencias, fechas y experiencia del grupo."],
];

export default function SpanishEventsPage() {
  const images = ["/images/events-race-cycling-desert-agafay.JPG", "/images/atlantic-coast-cycling-tour-morocco.jpg", "/images/singletrack-mtb-atlas-mountains.jpg", "/images/e-mtb-tour-morocco.jpg", "/images/gravel-desert-cycling-expedition.jpg", "/images/gravel-desert-cycling-morocco.JPG", "/images/group-cycling-tour-morocco.jpg", "/images/Desert-Agafay-Morocco.jpg", "/images/cycling-holiday-trip-from-marrakech.jpg"];
  return <main className="cycling-listing events-page"><section className="cl-hero"><img className="cl-hero__image" src="/images/group-cycling-atlas-mountains.jpg" alt="Grupo ciclista en el Atlas" fetchPriority="high"/><div className="cl-hero__shade"/><div className="cl-wrap cl-hero__content"><p className="cl-eyebrow">EVENTOS · ENCUENTROS · EXPEDICIONES</p><h1>Eventos ciclistas en Marruecos</h1><p className="cl-hero__intro">Encuentra una salida organizada o reúne a tu grupo para planificar una aventura privada. Consulta cada evento para conocer el formato y los detalles del viaje.</p><div className="cl-actions"><Link className="cl-button cl-button--gold" href="#events">Explorar eventos</Link><Link className="cl-button cl-button--outline" href="/es/contact">Planificar un evento privado</Link></div></div></section><section className="cl-intro cl-wrap"><div className="cl-intro__heading"><p className="cl-eyebrow cl-eyebrow--dark">PARA CICLISTAS Y GRUPOS</p><h2>Comparte Marruecos sobre dos ruedas.</h2></div><div className="cl-intro__copy"><p>Los eventos pueden reunir a clubes, amigos, equipos y viajeros para explorar rutas de montaña, costa y desierto. El programa, la dificultad y el apoyo se acuerdan según el grupo, la modalidad y las fechas.</p></div></section><section className="cl-tours" id="events"><div className="cl-wrap"><div className="cl-section-heading"><div><p className="cl-eyebrow cl-eyebrow--dark">PRÓXIMAS EXPERIENCIAS</p><h2>Encuentros y viajes organizados</h2></div><p>Consulta disponibilidad, itinerario y servicios antes de planificar tu participación.</p></div><div className="cycling-home__tour-grid spanish-destination-grid">{events.map(([slug,title,description],index)=><article className="cycling-home__tour-card" key={slug}><Link href={`/es/events/${slug}`} className="cycling-home__tour-image"><img src={images[index]} alt="" loading="lazy"/><span className="cycling-home__tour-badge">EVENTO CICLISTA</span><span className="cycling-home__tour-local">Marruecos</span></Link><div className="cycling-home__tour-content"><h3><Link href={`/es/events/${slug}`}>{title}</Link></h3><p>{description}</p><div className="cycling-home__tour-bottom"><div className="cycling-home__tour-info"><span className="cycling-home__tour-info-label">FORMATO</span><strong>Grupo guiado</strong></div><div className="cycling-home__tour-actions"><Link className="cycling-home__tour-view" href={`/es/events/${slug}`}><span>Ver evento</span><span className="cycling-home__tour-arrow" aria-hidden="true">↗</span></Link></div></div></div></article>)}</div></div></section><SpanishIndexParitySections kind="events"/></main>;
}
