import Link from "next/link";

export type SpanishLandingContent = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: { title: string; body: string }[];
  image?: string;
  action?: { label: string; href: string };
};

export default function SpanishLandingPage({ content, pageClassName = "spanish-localized-page" }: { content: SpanishLandingContent; pageClassName?: string }) {
  return (
    <main className={`cycling-listing spanish-localized-page ${pageClassName}`}>
      <section className="cl-hero">
        {content.image ? <img className="cl-hero__image" src={content.image} alt="" fetchPriority="high" /> : <div className="cl-hero__image" aria-hidden="true" />}
        <div className="cl-hero__shade" />
        <div className="cl-wrap cl-hero__content">
          <p className="cl-eyebrow">{content.eyebrow}</p>
          <h1>{content.title}</h1>
          <p className="cl-hero__intro">{content.intro}</p>
          {content.action && <div className="cl-actions"><Link className="cl-button cl-button--gold" href={content.action.href}>{content.action.label}<span aria-hidden="true"> ↗</span></Link></div>}
        </div>
      </section>

      <section className="cl-intro cl-wrap">
        <div className="cl-intro__heading">
          <p className="cl-eyebrow cl-eyebrow--dark">MOUNTAIN BIKE MOROCCO</p>
          <h2>{content.title}</h2>
        </div>
        <div className="cl-intro__copy"><p>{content.intro}</p></div>
      </section>

      <section className="cl-tours spanish-localized-sections">
        <div className="cl-wrap">
          <div className="cl-section-heading"><div><p className="cl-eyebrow cl-eyebrow--dark">DESCUBRE LA REGIÓN</p><h2>Una experiencia preparada para tu viaje</h2></div><p>Conoce el terreno, planifica cada etapa y conversa con el equipo local antes de confirmar.</p></div>
          <div className="spanish-localized-sections__grid">
            {content.sections.map((section, index) => (
              <article className="spanish-localized-sections__card" key={`${section.title}-${index}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{section.title}</h3>
                <p>{section.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cl-dark-band spanish-localized-cta">
        <div className="cl-wrap cl-dark-band__inner"><div><p className="cl-eyebrow">PLANIFICACIÓN LOCAL</p><h2>Diseñemos una ruta adecuada para tu grupo.</h2></div><div><p>Comparte tus fechas, experiencia y preferencias. Te ayudaremos a revisar las rutas, los traslados y los servicios que pueden formar parte del viaje.</p><Link className="cl-button cl-button--gold" href="/es/contact">Hablar con el equipo <span aria-hidden="true">↗</span></Link></div></div>
      </section>
    </main>
  );
}
