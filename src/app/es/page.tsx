import type { Metadata } from "next";
import Link from "next/link";
import "./spanish-home-styles.css";

export const metadata: Metadata = {
  title: "Rutas en bicicleta por Marruecos | Mountain Bike Morocco",
  description:
    "Descubre Marruecos en bicicleta con guías locales. Explora rutas MTB y e-MTB en el Atlas, caminos de grava, recorridos de carretera y viajes privados.",
  alternates: { canonical: "/es", languages: { en: "/", es: "/es" } },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://mountain-bike-morocco.com/es",
    siteName: "Mountain Bike Morocco",
    title: "Rutas en bicicleta por Marruecos | Mountain Bike Morocco",
    description:
      "Rutas guiadas de MTB, e-MTB, gravel y carretera por el Atlas y otros paisajes de Marruecos.",
  },
};

const tours = [
  {
    category: "AVENTURA MTB",
    title: "Ruta MTB por las montañas del Atlas",
    description:
      "Recorre senderos de montaña, antiguas pistas y pueblos amazigh del Alto Atlas con guías locales. Adaptamos el itinerario a tu experiencia, ritmo y distancia preferida.",
    duration: "3–7 días",
    level: "Intermedio",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/es/cycling-trips/high-atlas",
  },
  {
    category: "AVENTURA MTB",
    title: "Expedición por los senderos del Alto Atlas",
    description:
      "Pedalea por senderos fluidos, caminos de montaña y valles remotos. Cada etapa combina paisajes cambiantes, cultura local y recorridos planificados para el grupo.",
    duration: "4–7 días",
    level: "Avanzado",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/es/cycling-trips/mtb",
  },
  {
    category: "EXPERIENCIA E-MTB",
    title: "Aventura e-MTB de tres valles",
    description: "Tres días de rutas por valles del Atlas con etapas acordadas para el grupo.",
    duration: "3 días",
    level: "Intermedio",
    image: "/images/e-mtb-tour-morocco.jpg",
    href: "/es/cycling-trips/trip/three-valley-e-bike-tour-3-day",
  },
  {
    category: "EXPERIENCIA E-MTB",
    title: "Aventura en e-MTB por el Atlas",
    description:
      "Explora caminos de montaña y valles panorámicos con asistencia eléctrica en las subidas. Planificamos la ruta según la autonomía, el terreno y el nivel del grupo.",
    duration: "2–6 días",
    level: "Flexible",
    image: "/images/e-mtb-tour-morocco.jpg",
    href: "/es/cycling-trips/e-mtb",
  },
  {
    category: "CICLISMO GRAVEL",
    title: "De las montañas del Atlas al desierto",
    description:
      "Sigue carreteras tranquilas y pistas de grava entre puertos de montaña, pueblos y valles del sur. Ajustamos cada etapa a tu ritmo y a la distancia que quieras recorrer.",
    duration: "5–9 días",
    level: "Intermedio",
    image: "/images/atlas-desert-mtb-tour.jpg",
    href: "/es/cycling-trips/gravel",
  },
  {
    category: "AVENTURA MTB",
    title: "Ruta MTB de seis días por el Atlas",
    description: "Una travesía guiada entre senderos, pueblos y valles del Alto Atlas, con etapas acordadas para el nivel del grupo.",
    duration: "6 días",
    level: "Intermedio",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/es/cycling-trips/mtb",
  },
  {
    category: "AVENTURA MTB",
    title: "Aventura de enduro por el Atlas",
    description: "Recorre senderos naturales y descensos de montaña con guía local y rutas seleccionadas según tu experiencia.",
    duration: "5 días",
    level: "Avanzado",
    image: "/images/enduro-morrocco-cycling-tour.jpg",
    href: "/es/cycling-trips/mtb",
  },
  {
    category: "AVENTURA MTB",
    title: "Aventura ciclista por el Anti-Atlas",
    description: "Descubre pistas remotas, pueblos y paisajes rocosos del sur en una ruta guiada de varios días.",
    duration: "8 días",
    level: "Intermedio",
    image: "/images/anti-atlas-cycling-tour.jpg",
    href: "/es/cycling-trips/mtb",
  },
  {
    category: "CICLISMO GRAVEL",
    title: "De Marrakech a Essaouira en gravel",
    description: "Pedalea desde el interior hasta la costa atlántica por carreteras tranquilas y pistas rurales.",
    duration: "5 días",
    level: "Intermedio",
    image: "/images/gravel-adventure-bike-morocco.jpg",
    href: "/es/cycling-trips/gravel",
  },
  {
    category: "AVENTURA MTB",
    title: "Ruta MTB de dos días por el Atlas",
    description: "Una escapada guiada por caminos y senderos de montaña, con etapas acordadas para tu grupo.",
    duration: "2 días",
    level: "Intermedio",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/es/cycling-trips/mtb",
  },
  {
    category: "AVENTURA MTB",
    title: "Expedición ciclista de tres días por el Atlas",
    description: "Pedalea entre valles y pueblos del Atlas en un viaje guiado de tres jornadas.",
    duration: "3 días",
    level: "Intermedio",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/es/cycling-trips/mtb",
  },
  {
    category: "AVENTURA MTB",
    title: "Ruta de enduro de un día en Imlil",
    description: "Descubre senderos de montaña alrededor de Imlil con un recorrido adecuado a tu experiencia.",
    duration: "1 día",
    level: "Avanzado",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/es/cycling-trips/mtb",
  },
  {
    category: "AVENTURA MTB",
    title: "Ruta MTB de ocho días por el Atlas",
    description: "Una expedición de varios días por senderos y valles de montaña con apoyo local.",
    duration: "8 días",
    level: "Avanzado",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/es/cycling-trips/mtb",
  },
  {
    category: "AVENTURA MTB",
    title: "Senderismo y mountain bike en Marruecos",
    description: "Combina etapas sobre la bicicleta y caminatas para conocer el Atlas a otro ritmo.",
    duration: "7 días",
    level: "Flexible",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/es/cycling-trips/mtb",
  },
  {
    category: "AVENTURA MTB",
    title: "Descenso del Atlas en enduro",
    description: "Tres días de terreno natural y descensos técnicos con guías locales.",
    duration: "3 días",
    level: "Avanzado",
    image: "/images/enduro-morrocco-cycling-tour.jpg",
    href: "/es/cycling-trips/mtb",
  },
  {
    category: "EXPERIENCIA E-MTB",
    title: "Excursión en e-bike desde Marrakech",
    description: "Sal de la ciudad para descubrir caminos rurales y paisajes de las estribaciones del Atlas.",
    duration: "1 día",
    level: "Flexible",
    image: "/images/day-ebike-tour-from-marrakech.jpg",
    href: "/es/cycling-trips/e-mtb",
  },
  {
    category: "EXPERIENCIA E-MTB",
    title: "Expedición eléctrica por el Alto Atlas",
    description: "Recorre pueblos y caminos de montaña con asistencia eléctrica y etapas planificadas para tu grupo.",
    duration: "3–5 días",
    level: "Flexible",
    image: "/images/atlas-mountains-ebike-tour.jpg",
    href: "/es/cycling-trips/e-mtb",
  },
  {
    category: "EXPERIENCIA E-MTB",
    title: "Seis días en e-bike por las montañas del Atlas",
    description: "Explora valles y ascensos del Atlas durante seis días con asistencia eléctrica.",
    duration: "6 días",
    level: "Intermedio",
    image: "/images/eBike-tour-atlas-mountains-morocco.jpg",
    href: "/es/cycling-trips/e-mtb",
  },
  {
    category: "EXPERIENCIA E-MTB",
    title: "Pueblos del Atlas en e-bike",
    description: "Una travesía de cinco días por pueblos y caminos de montaña en bicicleta eléctrica.",
    duration: "5 días",
    level: "Flexible",
    image: "/images/atlas-mountains-ebike-tour.jpg",
    href: "/es/cycling-trips/e-mtb",
  },
  {
    category: "CICLISMO GRAVEL",
    title: "Gravel del Anti-Atlas: Tafraoute a Legzira",
    description: "Conecta carreteras remotas, pueblos de montaña y la costa atlántica en cinco etapas.",
    duration: "5 días",
    level: "Avanzado",
    image: "/images/anti-atlas-cycling-tour.jpg",
    href: "/es/cycling-trips/gravel",
  },
  {
    category: "CICLISMO GRAVEL",
    title: "De Marrakech a Taroudant en gravel",
    description: "Cruza estribaciones y valles del sur por carreteras tranquilas y pistas rurales.",
    duration: "6 días",
    level: "Intermedio",
    image: "/images/south-morocco-cycling-trips.jpg",
    href: "/es/cycling-trips/gravel",
  },
  {
    category: "CICLISMO GRAVEL",
    title: "Del Atlas al desierto en gravel",
    description: "Sigue una ruta de varios días desde las montañas hacia los paisajes abiertos del sur.",
    duration: "8 días",
    level: "Avanzado",
    image: "/images/atlas-to-desert-biking-tour.jpg",
    href: "/es/cycling-trips/gravel",
  },
  {
    category: "CICLISMO GRAVEL",
    title: "Travesía gravel de once días por Marruecos",
    description: "Una ruta larga por regiones diversas, con etapas planificadas según el grupo.",
    duration: "11 días",
    level: "Avanzado",
    image: "/images/gravel-cycling-morocco.jpg",
    href: "/es/cycling-trips/gravel",
  },
];

const styles = [
  { number: "01", id: "style-mountain-bike", title: "Rutas de mountain bike", text: "Senderos del Atlas, singletrack y descensos guiados.", href: "/es/cycling-trips/mtb", image: "/images/singletrack-mtb-atlas-mountains.jpg" },
  { number: "02", id: "style-emtb", title: "Rutas en e-MTB", text: "Más terreno y subidas con asistencia eléctrica.", href: "/es/cycling-trips/e-mtb", image: "/images/eBike-tour-atlas-mountains-morocco.jpg" },
  { number: "03", id: "style-gravel", title: "Ciclismo gravel", text: "Pistas rurales, carreteras de montaña y largas travesías.", href: "/es/cycling-trips/gravel", image: "/images/gravel-bike-atlas-mountains.JPG" },
  { number: "04", id: "style-road", title: "Ciclismo de carretera", text: "Puertos de montaña y rutas panorámicas por Marruecos.", href: "/es/cycling-trips/road", image: "/images/road-cycling-tour-morocco.jpg" },
  { number: "05", id: "luxury-adventures", title: "Ciclismo con más comodidad", text: "Combina jornadas de ciclismo con alojamiento y traslados organizados.", href: "/es/cycling-trips/luxury", image: "/images/group-cycling-tour-morocco.jpg" },
  { number: "06", id: "private-adventures", title: "Viajes privados en grupo", text: "Planifica fechas, ritmo y rutas según los intereses de tu grupo.", href: "/es/cycling-trips/private-groups", image: "/images/group-cycling-atlas-mountains.jpg" },
];

const reasons = [
  ["01", "Conocimiento local", "Nuestros itinerarios se apoyan en el conocimiento de las rutas, pueblos, caminos y condiciones de cada región."],
  ["02", "Rutas para tu nivel", "Hablamos de tu experiencia y tus objetivos para orientarte hacia un recorrido, ritmo y etapa adecuados."],
  ["03", "Apoyo bien planificado", "Coordinamos los detalles prácticos y te ayudamos a prepararte para el terreno, el equipo y las jornadas."],
  ["04", "Marruecos más de cerca", "Descubre paisajes, comida local, pueblos tradicionales y la vida cotidiana a lo largo de la ruta."],
];

const galleryImages = [
  { src: "/images/singletrack-mtb-atlas-mountains.jpg", alt: "Ciclista en un sendero del Atlas" },
  { src: "/images/atlas-mountains-cycling-tour-morocco.jpg", alt: "Ruta ciclista por las montañas del Atlas" },
  { src: "/images/toubkal-imlil-enduro-mtb-expedition.jpg", alt: "Mountain bike cerca de Imlil y Toubkal" },
  { src: "/images/e-mtb-tour-morocco.jpg", alt: "Excursión en e-MTB por Marruecos" },
  { src: "/images/gravel-cycling-morocco.jpg", alt: "Ciclismo gravel en Marruecos" },
  { src: "/images/group-cycling-atlas-mountains.jpg", alt: "Grupo ciclista en las montañas del Atlas" },
];

const guides = [
  { tag: "GUÍA DE DESTINO", title: "Descubre las montañas del Atlas", text: "Explora sus valles, pueblos y posibilidades para pedalear.", image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg", href: "/es/destinations/atlas-mountains" },
  { tag: "PLANIFICA TU VIAJE", title: "Empieza tu ruta en Marrakech", text: "Conoce las opciones para comenzar tu viaje ciclista en la ciudad.", image: "/images/day-ebike-tour-from-marrakech.jpg", href: "/es/cycling-trips/from-marrakech" },
  { tag: "CULTURA LOCAL", title: "Marruecos más allá de los senderos", text: "Descubre los pueblos, paisajes y experiencias locales del camino.", image: "/images/berber-villages-cycling-expeditions.jpg", href: "/es/journal" },
];

const faqs = [
  {
    question: "¿Se pueden adaptar las rutas a mi nivel?",
    answer:
      "Sí. Cuéntanos tu experiencia, el tipo de terreno que prefieres y la distancia diaria que te resulta cómoda. Propondremos un itinerario y un nivel de apoyo adecuados para el grupo.",
  },
  {
    question: "¿Desde dónde comienzan las rutas?",
    answer:
      "Muchas rutas comienzan en Marrakech o en las montañas del Atlas. El punto de salida, los traslados y el programa se confirman según el viaje elegido.",
  },
  {
    question: "¿Puedo organizar una salida privada?",
    answer:
      "Sí. Las salidas privadas se organizan para tus fechas y tu grupo. Indícanos el tamaño del grupo, el nivel de experiencia y el tipo de bicicleta que prefieres.",
  },
];

const destinations = [
  { title: "Alto Atlas", text: "Senderos de montaña, pueblos y valles para rutas de MTB, e-MTB y carretera.", image: "/images/atlas-mountains-cycling-tour-morocco.jpg", href: "/es/destinations/atlas-mountains" },
  { title: "Imlil y Toubkal", text: "Caminos de altura y paisajes de montaña alrededor de las aldeas del Atlas.", image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg", href: "/es/destinations/imlil-toubkal" },
  { title: "Marrakech y Agafay", text: "Combina la ciudad con rutas por el campo y el terreno rocoso de Agafay.", image: "/images/Desert-Agafay-Morocco.jpg", href: "/es/destinations/agafay-desert" },
  { title: "Sur de Marruecos", text: "Valles, pistas remotas y paisajes abiertos para travesías de varios días.", image: "/images/south-morocco-cycling-trips.jpg", href: "/es/destinations/sahara-desert" },
];

function TourCard({ tour }: { tour: (typeof tours)[number] }) {
  return (
    <article className="cycling-home__tour-card">
      <Link href={tour.href} className="cycling-home__tour-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />
        <span className="cycling-home__tour-badge">{tour.category}</span>
        <span className="cycling-home__tour-local">Guías locales</span>
      </Link>
      <div className="cycling-home__tour-content">
        <h3><Link href={tour.href}>{tour.title}</Link></h3>
        <p>{tour.description}</p>
        <div className="cycling-home__tour-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3.2 3.2L15 6.8" /></svg>
          <span>Experiencia ciclista guiada</span>
        </div>
        <div className="cycling-home__tour-bottom">
          <div className="cycling-home__tour-info">
            <span className="cycling-home__tour-info-label">NIVEL</span>
            <strong>{tour.level}</strong>
            <span className="cycling-home__tour-info-duration">{tour.duration}</span>
          </div>
          <div className="cycling-home__tour-actions">
            <Link className="cycling-home__tour-contact" href="/es/contact" aria-label={`Consultar sobre ${tour.title}`}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" /><path d="M9 9.2c.5 2 1.8 3.3 3.8 4" /></svg>
            </Link>
            <Link className="cycling-home__tour-view" href={tour.href}><span>Ver ruta</span><span className="cycling-home__tour-arrow" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function SpanishHomePage() {
  return (
    <main className="cycling-home">
      <section className="cycling-home__hero">
        <img className="cycling-home__hero-image" src="/images/morocco-cycling-tour-hero.jpg" alt="Ciclistas de montaña en el Atlas marroquí" fetchPriority="high" />
        <div className="cycling-home__hero-shade" />
        <div className="cycling-home__hero-content page-width">
          <p className="cycling-home__eyebrow">MARRUECOS · ALTO ATLAS · SÁHARA</p>
          <h1>Marruecos <span>en bicicleta</span></h1>
          <p>Descubre Marruecos en bicicleta. Recorre senderos del Atlas, explora pistas de grava y pueblos tradicionales, o planifica un viaje privado adaptado a tu experiencia.</p>
          <div className="cycling-home__hero-actions">
            <Link className="cycling-home__button cycling-home__button--gold" href="/es/cycling-trips">Explorar rutas</Link>
            <Link className="cycling-home__button cycling-home__button--light" href="/es/contact">Planifica tu viaje</Link>
          </div>
        </div>
      </section>

      <nav className="cycling-home__ride-nav" aria-label="Explorar por modalidad">
        <div className="page-width cycling-home__ride-nav-inner">
          <a href="#mountain-bike-tours">Mountain bike <span aria-hidden="true">↓</span></a>
          <a href="#emtb-adventures">E-MTB <span aria-hidden="true">↓</span></a>
          <a href="#gravel-adventures">Gravel <span aria-hidden="true">↓</span></a>
          <Link href="/es/cycling-trips/road">Carretera <span aria-hidden="true">↗</span></Link>
        </div>
      </nav>

      <section className="cycling-home__intro" id="intro">
        <div className="page-width cycling-home__intro-layout">
          <div className="cycling-home__intro-main">
            <div className="cycling-home__intro-image"><img src="/images/group-cycling-atlas-mountains.jpg" alt="Grupo de ciclistas en el Alto Atlas" loading="lazy" /></div>
            <div className="cycling-home__intro-story">
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">GUÍAS LOCALES · RUTAS A MEDIDA</p>
              <h2>Recorre Marruecos con quienes conocen sus caminos</h2>
              <p>Desde las montañas del Atlas hasta los paisajes abiertos del sur, cada viaje combina ciclismo guiado, conocimiento local y una planificación pensada para tu grupo.</p>
              <Link className="cycling-home__text-link" href="/es/about">Conócenos <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="cycling-home__intro-features">
            <article className="cycling-home__intro-feature"><span className="cycling-home__intro-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M9 4h14v5a7 7 0 0 1-14 0V4Z"/><path d="M9 7H4v3a6 6 0 0 0 6 6M23 7h5v3a6 6 0 0 1-6 6M16 16v6M11 28h10M13 22h6v6h-6z"/></svg></span><div><h3>Guías locales</h3><p>Conocen el terreno, los pueblos y las condiciones de cada ruta.</p></div></article>
            <article className="cycling-home__intro-feature"><span className="cycling-home__intro-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M5 27V5M6 6h19l-4 6 4 6H6"/><path d="M11 10h5M11 14h8"/></svg></span><div><h3>Rutas a tu medida</h3><p>Etapas pensadas para tu experiencia, ritmo y fechas.</p></div></article>
            <article className="cycling-home__intro-feature"><span className="cycling-home__intro-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><circle cx="8" cy="23" r="5"/><circle cx="24" cy="23" r="5"/><path d="m8 23 6-11 5 11H8l5-8h8l3 8M12 8h4M18 8h3"/></svg></span><div><h3>Bicicleta y preparación</h3><p>Conversa sobre tu equipo y los preparativos antes de viajar.</p></div></article>
            <article className="cycling-home__intro-feature"><span className="cycling-home__intro-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M16 3 27 7v8c0 7-4.7 11.7-11 14-6.3-2.3-11-7-11-14V7l11-4Z"/><path d="m11 16 3.5 3.5L21 13"/></svg></span><div><h3>Apoyo y seguridad</h3><p>Planificación clara y apoyo acordado para cada itinerario.</p></div></article>
          </div>
        </div>
      </section>

      <section className="cycling-home__section cycling-home__section--sand">
        <div className="page-width">
          <div className="cycling-home__section-heading"><div><p className="cycling-home__eyebrow cycling-home__eyebrow--dark">ELIGE TU FORMA DE RODAR</p><h2>Descubre Marruecos en bicicleta</h2></div><p>Elige el terreno y el estilo de viaje que mejor se adapten a ti.</p></div>
          <div className="cycling-home__style-grid">
            {styles.map((style) => (
              <article className="cycling-home__style-card" id={style.id} key={style.number}>
                <Link href={style.href} className="cycling-home__style-image"><img src={style.image} alt={style.title} loading="lazy" /></Link>
                <div className="cycling-home__style-content"><span>{style.number}</span><h3>{style.title}</h3><p>{style.text}</p><Link className="cycling-home__text-link" href={style.href}>Ver rutas <span aria-hidden="true">↗</span></Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cycling-home__section">
        <div className="page-width">
          <div className="cycling-home__section-heading"><div><p className="cycling-home__eyebrow cycling-home__eyebrow--dark">DESTINOS PARA RODAR</p><h2>¿Dónde te gustaría pedalear?</h2></div><p>Cada región ofrece un paisaje distinto. Explora las zonas y habla con el equipo para elegir una ruta adecuada a tu experiencia.</p></div>
          <div className="cycling-home__destination-grid">{destinations.map((destination) => <article className="cycling-home__destination-card" key={destination.title}><Link href={destination.href} className="cycling-home__destination-image"><img src={destination.image} alt={destination.title} loading="lazy"/><span>DESTINO CICLISTA</span></Link><div><h3><Link href={destination.href}>{destination.title}</Link></h3><p>{destination.text}</p><Link className="cycling-home__text-link" href={destination.href}>Explorar destino <span aria-hidden="true">↗</span></Link></div></article>)}</div>
        </div>
      </section>

      <section className="cycling-home__section" id="popular-tours">
        <div className="page-width">
          <div className="cycling-home__section-heading"><div><p className="cycling-home__eyebrow cycling-home__eyebrow--dark">VIAJES DESTACADOS</p><h2>Rutas populares en Marruecos</h2></div><p>Explora una selección de viajes MTB, e-MTB y gravel. Confirma con nuestro equipo el itinerario y los detalles para tus fechas.</p></div>
          <div className="cycling-home__tour-grid">{tours.slice(0, 6).map((tour) => <TourCard key={tour.title} tour={tour} />)}</div>
          <div className="cycling-home__center-action"><Link className="cycling-home__button cycling-home__button--dark" href="/es/cycling-trips">Ver todas las rutas</Link></div>
        </div>
      </section>

      <section className="cycling-home__section" id="mountain-bike-tours">
        <div className="page-width"><div className="cycling-home__section-heading"><div><p className="cycling-home__eyebrow cycling-home__eyebrow--dark">AVENTURAS MTB Y ENDURO</p><h2>Descubre las rutas MTB de Marruecos</h2></div><p>Explora el Alto Atlas y el Anti-Atlas por senderos de montaña, singletrack y caminos remotos con guías locales.</p></div><div className="cycling-home__tour-grid">{tours.filter((tour) => tour.category === "AVENTURA MTB").map((tour) => <TourCard key={tour.title} tour={tour}/>)}</div><div className="cycling-home__center-action"><Link className="cycling-home__button cycling-home__button--dark" href="/es/cycling-trips/mtb">Ver todas las rutas MTB</Link></div></div>
      </section>

      <section className="cycling-home__section cycling-home__section--sand" id="emtb-adventures">
        <div className="page-width"><div className="cycling-home__section-heading"><div><p className="cycling-home__eyebrow cycling-home__eyebrow--dark">BICICLETA DE MONTAÑA ELÉCTRICA</p><h2>Explora más con aventuras e-MTB</h2></div><p>Recorre las montañas de Marruecos con asistencia eléctrica, ascensos panorámicos y etapas adaptadas al grupo.</p></div><div className="cycling-home__tour-grid">{tours.filter((tour) => tour.category === "EXPERIENCIA E-MTB").map((tour) => <TourCard key={tour.title} tour={tour}/>)}</div><div className="cycling-home__center-action"><Link className="cycling-home__button cycling-home__button--dark" href="/es/cycling-trips/e-mtb">Ver todas las rutas e-MTB</Link></div></div>
      </section>

      <section className="cycling-home__section" id="gravel-adventures">
        <div className="page-width"><div className="cycling-home__section-heading"><div><p className="cycling-home__eyebrow cycling-home__eyebrow--dark">CICLISMO GRAVEL EN MARRUECOS</p><h2>Descubre las aventuras gravel</h2></div><p>Pedalea por carreteras tranquilas y pistas remotas entre las montañas del Atlas y los paisajes del sur.</p></div><div className="cycling-home__tour-grid">{tours.filter((tour) => tour.category === "CICLISMO GRAVEL").map((tour) => <TourCard key={tour.title} tour={tour}/>)}</div><div className="cycling-home__center-action"><Link className="cycling-home__button cycling-home__button--dark" href="/es/cycling-trips/gravel">Ver todas las rutas gravel</Link></div></div>
      </section>

      <section className="cycling-home__about">
        <div className="page-width"><div className="cycling-home__about-heading"><div><p className="cycling-home__eyebrow">SOBRE MOUNTAIN BIKE MOROCCO</p><h2>Conocimiento local. Planificación cuidada. Rutas con más sentido.</h2></div><p>Un viaje ciclista memorable requiere algo más que una ruta bonita: también necesita una preparación realista y conocimiento de los lugares y las personas del camino.</p></div><div className="cycling-home__reason-grid">{reasons.map(([number,title,text])=><article className="cycling-home__reason-card" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="cycling-home__about-bottom"><p>Cuéntanos tu experiencia, el terreno que prefieres y tus planes para encontrar opciones adecuadas.</p><Link className="cycling-home__button cycling-home__button--gold" href="/es/about">Conoce al equipo</Link></div></div>
      </section>

      <section className="cycling-home__section">
        <div className="page-width"><div className="cycling-home__section-heading"><div><p className="cycling-home__eyebrow cycling-home__eyebrow--dark">MARRUECOS SOBRE DOS RUEDAS</p><h2>Escenas de nuestras rutas</h2></div><p>Senderos de montaña, carreteras remotas y los paisajes que hacen diferente cada viaje ciclista.</p></div><div className="cycling-home__gallery">{galleryImages.map((photo,index)=><Link href="/es/journal" className={`cycling-home__gallery-item cycling-home__gallery-item--${index+1}`} key={photo.src} aria-label={`Ver historias ciclistas: ${photo.alt}`}><img src={photo.src} alt={photo.alt} loading="lazy"/></Link>)}</div><div className="cycling-home__center-action"><Link className="cycling-home__button cycling-home__button--dark" href="/es/journal">Explorar la revista</Link></div></div>
      </section>

      <section className="cycling-home__section cycling-home__section--sand">
        <div className="page-width"><div className="cycling-home__section-heading"><div><p className="cycling-home__eyebrow cycling-home__eyebrow--dark">PLANIFICA TU VIAJE</p><h2>Conoce Marruecos antes de pedalear</h2></div><p>Descubre las regiones y experiencias que te ayudarán a preparar tu viaje con confianza.</p></div><div className="cycling-home__guide-grid">{guides.map((guide)=><article className="cycling-home__guide-card" key={guide.title}><Link href={guide.href} className="cycling-home__guide-image"><img src={guide.image} alt={guide.title} loading="lazy"/></Link><div><span>{guide.tag}</span><h3><Link href={guide.href}>{guide.title}</Link></h3><p>{guide.text}</p><Link className="cycling-home__text-link" href={guide.href}>Leer más <span aria-hidden="true">↗</span></Link></div></article>)}</div></div>
      </section>

      <section className="cycling-home__faq">
        <div className="page-width cycling-home__faq-grid">
          <div><p className="cycling-home__eyebrow cycling-home__eyebrow--dark">INFORMACIÓN ÚTIL</p><h2>Preguntas frecuentes</h2><p>Encuentra respuestas sobre las rutas en bicicleta por Marruecos. Si tienes un viaje concreto en mente, escríbenos y hablamos de los detalles.</p><Link className="cycling-home__text-link" href="/es/contact">Haznos una pregunta <span aria-hidden="true">↗</span></Link></div>
          <div className="cycling-home__faq-list">{faqs.map((faq, index) => <details key={faq.question} open={index === 0}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div>
        </div>
      </section>

      <section className="cycling-home__cta">
        <img src="/images/group-cycling-atlas-mountains.jpg" alt="Ciclistas recorriendo juntos las montañas del Atlas" loading="lazy" />
        <div className="cycling-home__cta-shade" />
        <div className="page-width cycling-home__cta-content"><p className="cycling-home__eyebrow">TU PRÓXIMA AVENTURA EMPIEZA AQUÍ</p><h2>¿Listo para descubrir Marruecos en bicicleta?</h2><p>Cuéntanos qué tipo de ruta tienes en mente. Comparte tus fechas, experiencia y tamaño del grupo para empezar a planificar tu viaje.</p><div className="cycling-home__hero-actions"><Link className="cycling-home__button cycling-home__button--gold" href="/es/contact">Planificar mi viaje</Link><Link className="cycling-home__button cycling-home__button--light" href="/es/cycling-trips">Ver todas las rutas</Link></div></div>
      </section>
    </main>
  );
}
