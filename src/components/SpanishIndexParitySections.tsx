import Link from "next/link";

type IndexKind = "cycling" | "destinations" | "events" | "journal";

const regionCards = [
  { title: "Montañas del Atlas", text: "Valles, puertos y caminos de montaña para rutas guiadas de MTB, e-MTB, gravel y carretera.", image: "/images/atlas-mountains-cycling-tour-morocco.jpg", href: "/es/destinations/atlas-mountains" },
  { title: "Marrakech y Agafay", text: "Combina la ciudad con pistas rurales y paisajes rocosos a poca distancia de Marrakech.", image: "/images/Desert-Agafay-Morocco.jpg", href: "/es/destinations/agafay-desert" },
  { title: "Sur y Sahara", text: "Descubre valles secos, oasis y rutas de varios días hacia las regiones meridionales.", image: "/images/sahara-morocco-cycling-holiday.jpg", href: "/es/destinations/sahara-desert" },
  { title: "Costa atlántica", text: "Carreteras costeras, pueblos junto al mar y rutas por el campo atlántico.", image: "/images/essaouira-cycling-holiday.jpg", href: "/es/destinations/atlantic-coast" },
];

const eventCards = [
  { title: "Encuentro MTB en el Alto Atlas", text: "Varios días de rutas de montaña para clubes y grupos, con itinerario y nivel acordados.", image: "/images/singletrack-mtb-atlas-mountains.jpg", href: "/es/events/atlas-mountains-mtb-gathering" },
  { title: "Desafío ciclista de Agafay", text: "Una salida de grupo por pistas rocosas y paisajes abiertos cerca de Marrakech.", image: "/images/events-race-cycling-desert-agafay.JPG", href: "/es/events/agafay-desert-cycling-challenge" },
  { title: "Caravana e-MTB al Sahara", text: "Una travesía guiada hacia el sur, con planificación de autonomía, carga y apoyo.", image: "/images/e-mtb-tour-morocco.jpg", href: "/es/events/marrakech-to-sahara-e-mtb-caravan" },
  { title: "Travesía gravel por Marruecos", text: "Etapas entre carreteras secundarias, pistas rurales y paisajes cambiantes.", image: "/images/gravel-desert-cycling-expedition.jpg", href: "/es/events/morocco-gravel-bike-caravan" },
];

const faqs: Record<IndexKind, { question: string; answer: string }[]> = {
  cycling: [
    { question: "¿Qué tipo de ruta puedo elegir?", answer: "Hay opciones de mountain bike, e-MTB, gravel y carretera, desde salidas de un día hasta viajes de varias etapas. La ruta concreta depende de tu experiencia, fechas y preferencias." },
    { question: "¿Pueden adaptar el itinerario a mi nivel?", answer: "Sí. Comparte tu experiencia, el terreno que prefieres y la distancia diaria que te resulta cómoda para hablar de una ruta apropiada para el grupo." },
    { question: "¿Puedo reservar un viaje privado?", answer: "Puedes consultar un viaje privado para tus fechas. El equipo confirmará disponibilidad, recorrido, servicios y condiciones en una propuesta." },
  ],
  destinations: [
    { question: "¿Qué destino es mejor para una ruta en bicicleta?", answer: "Depende de tu modalidad, experiencia, fechas y duración. El Atlas ofrece rutas de montaña; Agafay, terreno rocoso; el sur, travesías abiertas; y la costa, caminos junto al océano." },
    { question: "¿Se pueden combinar varias regiones?", answer: "Sí, si hay tiempo suficiente para los traslados y las jornadas de ciclismo. El itinerario debe equilibrar horas de ruta, descanso y condiciones locales." },
    { question: "¿Qué debo confirmar antes de viajar?", answer: "Confirma la superficie, distancia, desnivel, traslados, alojamiento y servicios de apoyo de cada etapa, además de las condiciones para tus fechas." },
  ],
  events: [
    { question: "¿Puedo organizar un evento privado para mi grupo?", answer: "Sí. Comparte el tamaño del grupo, la modalidad, las fechas y el nivel de experiencia para hablar de un programa adecuado." },
    { question: "¿Qué tipo de evento se puede organizar?", answer: "Se pueden consultar encuentros MTB, salidas gravel y de carretera, travesías e-MTB y viajes privados para clubes o equipos." },
    { question: "¿Cuándo queda confirmado un evento?", answer: "Cuando se han acordado la disponibilidad, el itinerario, los servicios incluidos, el precio y las condiciones de reserva." },
  ],
  journal: [
    { question: "¿Las guías confirman las condiciones actuales de una ruta?", answer: "No. Son información general para planificar. Confirma el estado de los caminos, el clima y los servicios disponibles para tus fechas." },
    { question: "¿Dónde puedo comparar rutas y modalidades?", answer: "Explora las páginas de MTB, e-MTB, gravel y carretera, y consulta los itinerarios concretos para revisar sus detalles." },
    { question: "¿Puedo pedir ayuda para planificar mi viaje?", answer: "Sí. Comparte tus fechas, experiencia, tamaño del grupo y estilo de ciclismo para conversar sobre las opciones." },
  ],
};

export default function SpanishIndexParitySections({ kind }: { kind: IndexKind }) {
  const questions = faqs[kind];
  const cards = kind === "events" ? eventCards : regionCards;
  const title = {
    cycling: "Explora los lugares donde puedes pedalear.",
    destinations: "Combina terreno, bicicleta y experiencia.",
    events: "Reúne a tu grupo para descubrir Marruecos.",
    journal: "Sigue explorando Marruecos.",
  }[kind];
  const intro = {
    cycling: "El Atlas, los alrededores de Marrakech, el sur y la costa atlántica ofrecen paisajes distintos. Compara destinos y elige una región adecuada a tu modalidad y experiencia.",
    destinations: "Una misma región puede ofrecer distintos tipos de ciclismo, pero no todas las pistas o carreteras son adecuadas para cada bicicleta. Ten en cuenta el terreno, el desnivel y la experiencia del grupo.",
    events: "El formato del evento debe responder a las personas que participan, el equipo disponible y la experiencia que queréis compartir.",
    journal: "Empieza por una región que te interese y compara las rutas y modalidades disponibles para tus fechas.",
  }[kind];

  return <>
    {kind !== "journal" && <section className="cl-regions cl-wrap">
      <div className="cl-section-heading"><div><p className="cl-eyebrow cl-eyebrow--dark">DESCUBRE MARRUECOS</p><h2>{title}</h2></div><p>{intro}</p></div>
      <div className={kind === "destinations" ? "destinations-page__card-grid" : kind === "events" ? "events-page__card-grid" : "cycling-directory__card-grid"}>
        {cards.map((item, index) => <article className={kind === "destinations" ? "destinations-page__card" : kind === "events" ? "events-page__card" : "cycling-directory__card"} key={item.href}>
          <Link className={kind === "destinations" ? "destinations-page__card-image" : kind === "events" ? "events-page__card-image" : "cycling-directory__card-image"} href={item.href}><img src={item.image} alt={item.title} loading="lazy"/><span className={kind === "destinations" ? "destinations-page__region-badge" : kind === "events" ? "events-page__card-badge" : "cycling-directory__region-badge"}>{kind === "events" ? "IDEA PARA TU GRUPO" : "DESTINO CICLISTA"}</span></Link>
          <div className={kind === "destinations" ? "destinations-page__region-content" : kind === "events" ? "events-page__card-content" : "cycling-directory__region-content"}><span className="cl-eyebrow cl-eyebrow--dark">{String(index + 1).padStart(2, "0")}</span><h3><Link href={item.href}>{item.title}</Link></h3><p>{item.text}</p><Link className={kind === "destinations" ? "destinations-page__region-link" : kind === "events" ? "events-page__card-view" : "cycling-directory__region-link"} href={item.href}>Explorar <span aria-hidden="true">↗</span></Link></div>
        </article>)}
      </div>
    </section>}

    <section className="cl-editorial">
      <div className="cl-editorial__image"><img src="/images/group-cycling-tour-morocco.jpg" alt="Ciclistas recorriendo Marruecos en grupo" loading="lazy"/></div>
      <div className="cl-editorial__content"><p className="cl-eyebrow cl-eyebrow--dark">PLANIFICA CON CONFIANZA</p><h2>Un buen viaje empieza con detalles claros.</h2><p>{intro} Antes de confirmar, revisa el recorrido, el nivel esperado, los traslados y el apoyo disponible.</p><p>Comparte tus fechas, experiencia, bicicleta preferida y distancia diaria. Una propuesta clara te permitirá valorar si el itinerario y los servicios se ajustan a tu grupo.</p><Link className="cl-button cl-button--dark" href="/es/contact">Habla con el equipo</Link></div>
    </section>

    {kind === "destinations" && <section className="cl-why"><div className="cl-wrap"><div className="cl-section-heading cl-section-heading--light"><div><p className="cl-eyebrow">ANTES DE ELEGIR</p><h2>Ten en cuenta el viaje completo.</h2></div><p>La región es solo una parte de la decisión. Una buena planificación considera la bicicleta, la temporada, la distancia y la logística.</p></div><div className="cl-why-grid"><article><span>01</span><h3>Elige el terreno</h3><p>Busca una superficie adecuada a tu bicicleta, experiencia y reto preferido.</p></article><article><span>02</span><h3>Revisa la temporada</h3><p>La altitud y la temperatura cambian entre regiones y fechas.</p></article><article><span>03</span><h3>Calcula los traslados</h3><p>Reserva tiempo realista para moverte entre destinos y para descansar.</p></article><article><span>04</span><h3>Piensa en el grupo</h3><p>Adapta el itinerario a la experiencia, forma física y preferencias de quienes viajan.</p></article></div></div></section>}
    {kind === "events" && <section className="cl-planning cl-wrap"><div className="cl-section-heading"><div><p className="cl-eyebrow cl-eyebrow--dark">DE LA IDEA AL EVENTO</p><h2>Tres pasos para organizar una salida.</h2></div><p>Empieza con una idea general y concreta los detalles antes de confirmar.</p></div><div className="cl-steps"><article><span>PASO 01</span><h3>Cuéntanos quién participa</h3><p>Indica el número de personas, experiencia y modalidad preferida.</p></article><article><span>PASO 02</span><h3>Elige fechas y lugar</h3><p>Compara destinos, duración, condiciones estacionales y opciones de ruta.</p></article><article><span>PASO 03</span><h3>Confirma los servicios</h3><p>Revisa itinerario, disponibilidad, inclusiones, apoyo y condiciones de reserva.</p></article></div></section>}
    {kind === "journal" && <section className="journal-destination-band"><div className="cl-wrap"><div className="cl-section-heading"><div><p className="cl-eyebrow cl-eyebrow--dark">DESTINOS PARA SEGUIR EXPLORANDO</p><h2>{title}</h2></div><p>{intro}</p></div><div className="journal-destination-grid">{regionCards.map((item) => <Link href={item.href} className="journal-destination-card" key={item.href}><img src={item.image} alt={item.title} loading="lazy"/><span>MARRUECOS</span><h3>{item.title}</h3><b>Explorar destino ↗</b></Link>)}</div></div></section>}
    <section className={`cl-faq ${kind === "journal" ? "journal-faq" : ""}`}><div className="cl-wrap cl-faq__inner"><div className="cl-faq__intro"><p className="cl-eyebrow cl-eyebrow--dark">PREGUNTAS FRECUENTES</p><h2>¿Qué conviene saber antes de planificar?</h2><p>Consulta estas respuestas generales y contacta con el equipo para hablar de tus fechas y recorrido.</p><Link className="cl-text-link" href="/es/contact">Consultar sobre mi viaje <span aria-hidden="true">↗</span></Link></div><div className="cl-faq-list">{questions.map((faq, index) => <details className="cl-faq-item" key={faq.question} open={index === 0}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></div></section>
    {kind !== "cycling" && <section className={`cl-final-cta ${kind === "journal" ? "journal-final-cta" : ""}`}><img src="/images/group-cycling-atlas-mountains.jpg" alt="Ciclistas disfrutando de una ruta por Marruecos" loading="lazy"/><div className="cl-final-cta__overlay"/><div className="cl-wrap cl-final-cta__content"><p className="cl-eyebrow">TU PRÓXIMA AVENTURA</p><h2>¿Listo para descubrir Marruecos en bicicleta?</h2><p>Cuéntanos tus fechas, la modalidad que prefieres y quiénes viajarán contigo. Hablaremos de rutas, itinerario y servicios adecuados para el grupo.</p><div className="cl-actions"><Link className="cl-button cl-button--gold" href="/es/contact">Planifica tu viaje</Link><Link className="cl-button cl-button--outline" href="/es/cycling-trips">Ver rutas ciclistas</Link></div></div></section>}
  </>;
}
