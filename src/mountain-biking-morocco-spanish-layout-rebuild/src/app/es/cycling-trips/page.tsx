import type { Metadata } from "next";
import Link from "next/link";
import SpanishIndexParitySections from "@/components/SpanishIndexParitySections";
import "../spanish-index-styles.css";

export const metadata: Metadata = {
  title: "Rutas en bicicleta por Marruecos | MTB, e-MTB, gravel y carretera",
  description:
    "Compara rutas MTB, e-MTB, gravel, carretera, familiares y privadas por Marruecos. Encuentra un viaje guiado por el Atlas, Marrakech y el sur.",
  alternates: {
    canonical: "/es/cycling-trips",
    languages: { en: "/cycling-trips", es: "/es/cycling-trips" },
  },
};

const categories = [
  { number: "01", label: "SENDERO Y SINGLETRACK", title: "Rutas de mountain bike", description: "Explora senderos de montaña, caminos rocosos y singletrack del Atlas. Elige una ruta de un día o una travesía de varias etapas por valles y pueblos de montaña, planificada según tu experiencia y el apoyo necesario.", image: "/images/mountain-bike-morocco-hero.jpg", href: "/es/cycling-trips/mtb", action: "Ver rutas MTB" },
  { number: "02", label: "ASISTENCIA ELÉCTRICA", title: "Rutas de e-MTB", description: "Pedalea por caminos de montaña y valles panorámicos con asistencia en las subidas. La autonomía, la carga, el desnivel, el terreno y el nivel del grupo se tienen en cuenta al planificar cada etapa.", image: "/images/eBike-tour-atlas-mountains-morocco.jpg", href: "/es/cycling-trips/e-mtb", action: "Ver rutas e-MTB" },
  { number: "03", label: "CARRETERAS TRANQUILAS Y PISTAS", title: "Rutas de gravel", description: "Descubre caminos rurales, carreteras de montaña y pistas sin asfaltar entre paisajes marroquíes cambiantes. Planifica la superficie, los neumáticos, las distancias diarias, las paradas de agua y los traslados.", image: "/images/gravel-adventure-bike-morocco.jpg", href: "/es/cycling-trips/gravel", action: "Ver rutas gravel" },
  { number: "04", label: "PUERTOS Y CARRETERAS ABIERTAS", title: "Ciclismo de carretera", description: "Recorre carreteras panorámicas, campo ondulado y puertos de montaña. Compara rutas de un día y travesías de varias etapas según tu forma física, ritmo y distancia preferida.", image: "/images/road-cycling-tour-morocco.jpg", href: "/es/cycling-trips/road", action: "Ver rutas de carretera" },
  { number: "05", label: "CONFORT Y EXPERIENCIAS LOCALES", title: "Viajes ciclistas de lujo", description: "Combina días sobre la bicicleta con alojamientos cuidados, traslados y tiempo para conocer Marruecos más allá de la ruta. Cuéntanos qué nivel de confort y servicios buscas.", image: "/images/morocco-luxury-bike-tour.jpg", href: "/es/cycling-trips/luxury", action: "Ver viajes de lujo" },
  { number: "06", label: "PEDALEAR EN FAMILIA", title: "Rutas MTB para familias", description: "Planifica una salida según la edad, confianza y experiencia de cada participante. Consideramos etapas accesibles, descansos y tiempo fuera de la bicicleta.", image: "/images/group-cycling-atlas-mountains.jpg", href: "/es/cycling-trips/family-mtb", action: "Ver rutas familiares" },
  { number: "07", label: "AMIGOS, CLUBES Y EQUIPOS", title: "Viajes para grupos privados", description: "Reúne a amigos, familiares o compañeros para un viaje organizado según vuestras fechas y prioridades. Habla con nosotros sobre modalidad, tamaño del grupo, alojamiento y apoyo.", image: "/images/group-cycling-tour-morocco.jpg", href: "/es/cycling-trips/private-groups", action: "Ver viajes privados" },
  { number: "08", label: "SALIDAS DESDE LA CIUDAD ROJA", title: "Rutas en bicicleta desde Marrakech", description: "Empieza en Marrakech y descubre el campo, los paisajes de Agafay o las rutas hacia el Atlas. Elige una salida de un día o consulta un viaje más largo.", image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg", href: "/es/cycling-trips/from-marrakech", action: "Ver rutas desde Marrakech" },
];

function CategoryCard({ category }: { category: (typeof categories)[number] }) {
  return (
    <article className="cycling-directory__card">
      <Link href={category.href} className="cycling-directory__card-image">
        <img src={category.image} alt={category.title} loading="lazy" />
        <span className="cycling-directory__card-badge">{category.label}</span>
        <span className="cycling-directory__card-local">Marruecos</span>
      </Link>
      <div className="cycling-directory__card-content">
        <h3><Link href={category.href}>{category.title}</Link></h3>
        <p>{category.description}</p>
        <div className="cycling-directory__card-included"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3.2 3.2L15 6.8" /></svg><span>Viajes guiados en Marruecos</span></div>
        <div className="cycling-directory__card-bottom"><div className="cycling-directory__card-actions">
          <Link className="cycling-directory__card-contact" href="/es/contact" aria-label={`Consultar sobre ${category.title}`}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" /><path d="M9 9.2c.5 2 1.8 3.3 3.8 4" /></svg></Link>
          <Link className="cycling-directory__card-view" href={category.href}><span>{category.action}</span><span className="cycling-directory__card-arrow" aria-hidden="true">→</span></Link>
        </div></div>
      </div>
    </article>
  );
}

export default function SpanishCyclingTripsPage() {
  return (
    <main className="cycling-listing all-cycling-tours-page">
      <section className="cl-hero">
        <img className="cl-hero__image" src="/images/mountain-bike-morocco-hero.jpg" alt="Ciclismo por las montañas del Atlas en Marruecos" fetchPriority="high" />
        <div className="cl-hero__shade" />
        <div className="cl-wrap cl-hero__content">
          <p className="cl-eyebrow">VIAJES EN BICICLETA · MARRUECOS</p>
          <h1>Encuentra tu ruta en bicicleta por Marruecos</h1>
          <p className="cl-hero__intro">Desde los senderos del Atlas y las subidas en e-MTB hasta las pistas gravel, las carreteras abiertas y los viajes privados, descubre distintas formas de recorrer Marruecos. Elige el estilo que encaje con tus intereses, experiencia y tiempo disponible.</p>
          <div className="cl-actions"><Link className="cl-button cl-button--gold" href="/es/contact?request=cycling-tour-planning">Planifica tu viaje</Link><Link className="cl-button cl-button--outline" href="#cycling-styles">Explora las modalidades</Link></div>
          <div className="cl-hero__meta"><span>MTB · E-MTB · GRAVEL · CARRETERA</span><span>SALIDAS DE UN DÍA Y VARIAS ETAPAS</span><span>OPCIONES PRIVADAS</span></div>
        </div>
      </section>

      <section className="cl-intro cl-wrap">
        <div className="cl-intro__heading"><p className="cl-eyebrow cl-eyebrow--dark">ELIGE CÓMO QUIERES RODAR</p><h2>Un país, muchas formas de explorarlo en bicicleta.</h2></div>
        <div className="cl-intro__copy"><p>Los paisajes ciclistas de Marruecos van desde valles de montaña y senderos rocosos hasta carreteras rurales, terrenos abiertos del sur y la costa atlántica. La mejor opción depende de la bicicleta que prefieras, el terreno que disfrutes y el tiempo del que dispongas.</p><p>Planificamos cada viaje con distancias realistas, desnivel, condiciones de la ruta, clima estacional y apoyo. En las travesías de varios días también cuentan los traslados, alojamientos, equipo y tiempo de recuperación. Explora las categorías y pregúntanos por los detalles del itinerario.</p><Link className="cl-text-link" href="/es/destinations">Explora los destinos ciclistas <span aria-hidden="true">↗</span></Link></div>
      </section>

      <section className="cl-tours" id="cycling-styles"><div className="cl-wrap">
        <div className="cl-section-heading"><div><p className="cl-eyebrow cl-eyebrow--dark">DESCUBRE TUS OPCIONES</p><h2>Encuentra la experiencia ciclista adecuada para tu viaje.</h2></div><p>Explora por modalidad o por la forma en que quieres viajar. Cada categoría ofrece rutas, aspectos prácticos e itinerarios distintos.</p></div>
        <div className="cycling-directory__card-grid">{categories.map((category) => <CategoryCard category={category} key={category.href} />)}</div>
      </div></section>

      <section className="cl-dark-band"><div className="cl-wrap cl-dark-band__inner"><div><p className="cl-eyebrow">TU BICICLETA. TU RITMO. TU MARRUECOS.</p><h2>Elige una ruta según la experiencia que buscas.</h2></div><div><p>La ruta adecuada depende de más que la región o la distancia. El tipo de bicicleta, la confianza al rodar, la superficie, las subidas, el esfuerzo diario y el tiempo para las paradas marcan la diferencia. Si tienes dudas, cuéntanos qué te gusta y hablaremos de las opciones.</p><Link className="cl-button cl-button--gold" href="/es/contact?request=cycling-tour-planning">Ayúdame a elegir</Link></div></div></section>

      <SpanishIndexParitySections kind="cycling" />

      <section className="cl-final-cta"><img src="/images/group-cycling-atlas-mountains.jpg" alt="Grupo de ciclistas en una ruta guiada por el Atlas" loading="lazy" /><div className="cl-final-cta__overlay" /><div className="cl-wrap cl-final-cta__content"><p className="cl-eyebrow">TU PRÓXIMA AVENTURA EMPIEZA AQUÍ</p><h2>Cuéntanos qué viaje tienes en mente.</h2><p>Comparte tus fechas, experiencia, tamaño del grupo y modalidad preferida. Te ayudaremos a valorar las opciones para tu viaje en bicicleta por Marruecos.</p><div className="cl-actions"><Link className="cl-button cl-button--gold" href="/es/contact">Contacta con nosotros</Link><Link className="cl-button cl-button--outline" href="/es">Volver al inicio</Link></div></div></section>
    </main>
  );
}
