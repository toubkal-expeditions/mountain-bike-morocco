import type { Metadata } from "next";
import Link from "next/link";
import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";
import "../../contact/contact-page.css";

export const metadata: Metadata = {
  title: "Contacto | Planifica tu viaje en bicicleta por Marruecos",
  description:
    "Contacta con Mountain Bike Morocco para planificar una ruta MTB, e-MTB, gravel o de carretera. Comparte tus fechas, experiencia y tamaño del grupo.",
  alternates: {
    canonical: "/es/contact",
    languages: { en: "/contact", es: "/es/contact" },
  },
};

const planningSteps = [
  { number: "01", title: "Cuéntanos tu idea", text: "Comparte tus fechas, modalidad ciclista, tamaño del grupo, destinos y un resumen de tu experiencia." },
  { number: "02", title: "Hablemos de los detalles", text: "Valoraremos las rutas según la temporada, el terreno, el desnivel, la distancia diaria, los traslados, el equipo y el apoyo que necesita el grupo." },
  { number: "03", title: "Revisa la propuesta", text: "Antes de reservar, solicita por escrito el itinerario, los servicios incluidos y excluidos, el precio, las condiciones de pago y la política de cancelación." },
];

const faqItems = [
  { question: "¿Qué información debo incluir en mi primera consulta?", answer: "Si ya los sabes, indica tus fechas de viaje, tamaño del grupo, modalidad preferida, experiencia, destinos y duración aproximada. Añade cualquier requisito sobre bicicleta, alojamiento o traslados." },
  { question: "¿Tengo que saber qué ruta quiero antes de contactar?", answer: "No. Describe el tipo de viaje que tienes en mente y te ayudaremos a comparar opciones de MTB, e-MTB, gravel y carretera. La ruta adecuada depende de tus fechas, experiencia, objetivos y las condiciones previstas." },
  { question: "¿Pueden organizar un viaje privado para mi grupo?", answer: "Sí. Podemos estudiar una salida privada para amigos, familias o grupos ciclistas. Comparte el número de participantes, las fechas, el nivel del grupo y la experiencia que buscas." },
  { question: "¿Enviar una consulta confirma la reserva?", answer: "No. La consulta sirve para hablar de opciones y disponibilidad. El viaje queda confirmado cuando se acuerdan el itinerario, el precio, los servicios, las condiciones de pago y la reserva." },
];

const categories = [
  { title: "Rutas de mountain bike", description: "Senderos de montaña, descensos rocosos, rutas por pueblos y singletrack cuando las condiciones y el nivel lo permiten.", href: "/es/cycling-trips/mtb" },
  { title: "Rutas de e-MTB", description: "Ciclismo de montaña con asistencia eléctrica y planificación de subidas, autonomía, carga y apoyo mecánico.", href: "/es/cycling-trips/e-mtb" },
  { title: "Ciclismo gravel", description: "Carreteras rurales y pistas sin asfaltar, con atención al terreno, neumáticos, abastecimiento y distancias diarias.", href: "/es/cycling-trips/gravel" },
  { title: "Ciclismo de carretera", description: "Rutas asfaltadas, puertos y etapas de varios días adaptadas a tu ritmo, desnivel y distancia preferida.", href: "/es/cycling-trips/road" },
];

export default function SpanishContactPage() {
  return (
    <main className="cycling-listing contact-page contact-page--current-style" id="top">
      <section className="cl-hero" aria-labelledby="contact-hero-title">
        <img className="cl-hero__image" src="/images/mountain-bike-morocco-hero.jpg" alt="Ciclistas recorriendo el paisaje montañoso del Atlas" fetchPriority="high" />
        <div className="cl-hero__shade" />
        <div className="cl-wrap cl-hero__content">
          <p className="cl-eyebrow">CONTACTO · PLANIFICACIÓN · MARRUECOS</p>
          <h1 id="contact-hero-title">Planifiquemos tu viaje en bicicleta.</h1>
          <p className="cl-hero__intro">Cuéntanos qué buscas: una escapada MTB por el Atlas, una aventura e-MTB, una travesía gravel, una ruta de carretera o un viaje privado en grupo. Comparte tus fechas e ideas y hablaremos de las opciones.</p>
          <div className="cl-actions"><Link className="cl-button cl-button--gold" href="#enquiry-form">Enviar una consulta</Link><Link className="cl-button cl-button--outline" href="#cycling-styles">Explorar modalidades</Link></div>
          <div className="cl-hero__meta"><span>MTB · E-MTB · GRAVEL · CARRETERA</span><span>VIAJES PRIVADOS Y EN GRUPO</span><span>PLANIFICACIÓN PERSONALIZADA</span></div>
        </div>
      </section>

      <section className="cl-intro cl-wrap" aria-labelledby="contact-intro-title">
        <div className="cl-intro__heading"><p className="cl-eyebrow cl-eyebrow--dark">EMPECEMOS CON UNA CONVERSACIÓN</p><h2>Un buen viaje ciclista empieza con las preguntas adecuadas.</h2></div>
        <div className="cl-intro__copy"><p>Marruecos ofrece muchas formas de explorar sobre dos ruedas: desde senderos técnicos en el Alto Atlas hasta rutas con asistencia eléctrica, pistas gravel entre pueblos y largas etapas de carretera. Tu experiencia, ritmo y tiempo disponible nos ayudan a valorar qué plan puede encajar.</p><p>Usa el formulario para contarnos lo que ya sabes. No hace falta tener un itinerario cerrado: unas fechas aproximadas, tamaño del grupo, terreno preferido y lugares que te gustaría visitar son un buen comienzo.</p></div>
      </section>

      <section className="contact-page__direct cl-wrap" aria-labelledby="contact-direct-title">
        <div className="contact-page__section-heading"><p className="cl-eyebrow cl-eyebrow--dark">CONTACTA DIRECTAMENTE</p><h2>¿Prefieres WhatsApp, teléfono o correo?</h2><p>Elige cómo contactar con Mountain Bike Morocco y cuéntanos qué viaje tienes en mente.</p></div>
        <div className="contact-page__direct-grid">
          <article className="contact-page__direct-card"><span className="contact-page__direct-label">RESPUESTA RÁPIDA</span><h3>WhatsApp</h3><p>Escríbenos sobre una ruta, haz una pregunta o empieza a planificar tu viaje por Marruecos.</p><a className="contact-page__direct-link" href="https://wa.me/212707222426?text=Hola%2C%20quiero%20planificar%20un%20viaje%20en%20bicicleta%20por%20Marruecos." target="_blank" rel="noreferrer">Escribir por WhatsApp <span aria-hidden="true">↗</span></a><p className="contact-page__direct-detail">+212 707 22 24 26</p></article>
          <article className="contact-page__direct-card"><span className="contact-page__direct-label">CONTACTO TELEFÓNICO</span><h3>Llámanos</h3><p>Si prefieres hablar directamente, podemos comentar tu modalidad ciclista, fechas y dudas sobre el viaje.</p><a className="contact-page__direct-link" href="tel:+212707222426">+212 707 22 24 26 <span aria-hidden="true">↗</span></a><p className="contact-page__direct-detail">Formato internacional: +212 707 22 24 26</p></article>
          <article className="contact-page__direct-card"><span className="contact-page__direct-label">CONSULTAS DETALLADAS</span><h3>Correo electrónico</h3><p>Envíanos tus fechas, tamaño del grupo, preferencias y cualquier pregunta antes de reservar.</p><a className="contact-page__direct-link" href="mailto:mountainbikemorocco@gmail.com?subject=Consulta%20sobre%20un%20viaje%20en%20bicicleta">mountainbikemorocco@gmail.com <span aria-hidden="true">↗</span></a><p className="contact-page__direct-detail">Indica la ruta o el destino que te interesa.</p></article>
        </div>
      </section>

      <section className="contact-page__form-section" id="enquiry-form" aria-labelledby="enquiry-heading">
        <div className="cl-wrap contact-page__form-layout">
          <div className="contact-page__form-copy"><p className="cl-eyebrow cl-eyebrow--dark">TU VIAJE, A TU MANERA</p><h2>Cuéntanos qué ruta te gustaría hacer.</h2><p>Cuantos más detalles compartas, más útil será la primera conversación y más fácil será identificar los aspectos prácticos que debemos confirmar.</p><div className="contact-page__checklist"><h3>Datos útiles para incluir</h3><ul><li>Fechas o un periodo flexible</li><li>Número de ciclistas y experiencia general</li><li>Modalidad y destinos preferidos</li><li>Distancia diaria o duración ideal</li><li>Alquiler de bicicletas, alojamiento, traslados o apoyo</li></ul></div><p className="contact-page__note">Enviar una consulta no confirma una salida ni una reserva. Revisa el itinerario, los servicios, el precio y las condiciones antes de confirmar el viaje.</p></div>
          <div className="contact-page__form-panel"><ContactEnquiryForm locale="es" /></div>
        </div>
      </section>

      <section className="contact-page__steps cl-wrap" aria-labelledby="planning-steps-title"><div className="contact-page__section-heading"><p className="cl-eyebrow cl-eyebrow--dark">DE LA IDEA AL ITINERARIO</p><h2>Cómo planificamos tu viaje</h2><p>Una buena preparación ayuda a definir la ruta, el apoyo y las expectativas del grupo.</p></div><div className="contact-page__steps-grid">{planningSteps.map((step) => <article className="contact-page__step-card" key={step.number}><span className="contact-page__number">{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></section>

      <section className="contact-page__styles" id="cycling-styles"><div className="cl-wrap"><div className="contact-page__section-heading"><p className="cl-eyebrow">ELIGE TU FORMA DE RODAR</p><h2>Cuatro formas de explorar Marruecos en bicicleta.</h2><p>Consulta las rutas y dinos cuál te interesa en el formulario.</p></div><div className="contact-page__style-grid">{categories.map((category) => <article className="contact-page__style-card" key={category.title}><h3>{category.title}</h3><p>{category.description}</p><Link href={category.href} className="cl-text-link">Ver rutas <span aria-hidden="true">↗</span></Link></article>)}</div></div></section>

      <section className="cl-faq"><div className="cl-wrap cl-faq__inner"><div className="cl-faq__intro"><p className="cl-eyebrow cl-eyebrow--dark">ANTES DE ESCRIBIRNOS</p><h2>Preguntas frecuentes sobre consultas y planificación</h2><p>Respuestas rápidas para preparar tu consulta y saber qué ocurre antes de confirmar un viaje.</p><Link className="cl-button cl-button--gold" href="#enquiry-form">Consultar sobre mi viaje</Link></div><div className="cl-faq-list">{faqItems.map((faq, index) => <details className="cl-faq-item" key={faq.question} open={index === 0}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></div></section>

      <section className="cl-final-cta"><img src="/images/group-cycling-atlas-mountains.jpg" alt="Ciclistas compartiendo una ruta guiada en el Atlas" loading="lazy" /><div className="cl-final-cta__overlay" /><div className="cl-wrap cl-final-cta__content"><p className="cl-eyebrow">TU PRÓXIMA AVENTURA EMPIEZA AQUÍ</p><h2>Cuéntanos la idea. Hablemos de la ruta.</h2><p>Viajes en solitario, con amigos, en familia o con un club: comparte tus prioridades y preguntas para empezar a planificar según tus fechas y preferencias.</p><div className="cl-actions"><Link className="cl-button cl-button--gold" href="#enquiry-form">Enviar una consulta</Link><Link className="cl-button cl-button--outline" href="/es/cycling-trips">Ver todas las rutas</Link></div></div></section>
    </main>
  );
}
