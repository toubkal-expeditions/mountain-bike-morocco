import Link from "next/link";

export type EditorialGuideArticle = {
  slug: string;
  category: string;
  title: string;
  deck: string;
  lead: string;
  readTime: string;
  image: string;
  imageAlt: string;
  caption: string;
  tags: string;
  sections: { id: string; heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
  note: string;
  related: { category: string; title: string; text: string; image: string; href: string }[];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaText: string;
  ctaHref: string;
  ctaLabel: string;
};

export default function EditorialGuidePage({ article }: { article: EditorialGuideArticle }) {
  return (
    <main className="journal-article-page" id="top">
      <div className="article-breadcrumbs article-shell" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span><Link href="/journal">Journal</Link><span>/</span><span>{article.title}</span>
      </div>
      <header className="article-hero article-shell">
        <div className="article-hero-copy">
          <p className="article-eyebrow">{article.category} · MOROCCO</p>
          <h1>{article.title}</h1>
          <p className="article-deck">{article.deck}</p>
          <div className="article-meta"><span>{article.readTime.toUpperCase()}</span><span>{article.tags}</span></div>
        </div>
        <figure className="article-hero-image">
          <img src={article.image} alt={article.imageAlt} fetchPriority="high" />
          <figcaption>{article.caption}</figcaption>
        </figure>
      </header>
      <div className="article-main-grid article-shell">
        <aside className="article-toc">
          <p>IN THIS GUIDE</p>
          {article.sections.map((section) => <a href={`#${section.id}`} key={section.id}>{section.heading}</a>)}
          <a href="#faq">Frequently asked questions</a>
        </aside>
        <article className="article-body">
          <p className="article-lead">{article.lead}</p>
          {article.sections.map((section) => (
            <section id={section.id} key={section.id}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              {section.bullets && <ul className="article-checklist">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
          <section className="article-faq" id="faq" aria-labelledby={`${article.slug}-faq-title`}>
            <h2 id={`${article.slug}-faq-title`}>Frequently asked questions</h2>
            {article.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
          </section>
          <div className="article-author-note"><strong>Planning note</strong><p>{article.note}</p></div>
        </article>
      </div>
      <section className="article-related">
        <div className="article-shell">
          <div className="article-section-heading"><div><p className="article-eyebrow article-eyebrow-dark">KEEP EXPLORING</p><h2>More cycling guides</h2></div><Link href="/journal" className="article-text-link">Back to the Journal ↗</Link></div>
          <div className="article-related-grid">
            {article.related.map((item) => <article className="article-related-card" key={item.href}>
              <Link href={item.href} className="article-related-image"><img src={item.image} alt={item.title} loading="lazy" /></Link>
              <div className="article-related-content"><p className="article-eyebrow article-eyebrow-dark">{item.category}</p><h3><Link href={item.href}>{item.title}</Link></h3><p>{item.text}</p><Link href={item.href} className="article-text-link">Read guide ↗</Link></div>
            </article>)}
          </div>
        </div>
      </section>
      <section className="article-cta">
        <div className="article-shell article-cta-inner"><div><p className="article-eyebrow">{article.ctaEyebrow}</p><h2>{article.ctaTitle}</h2><p>{article.ctaText}</p></div><div className="article-cta-actions"><Link className="article-button article-button-light" href={article.ctaHref}>{article.ctaLabel}</Link><Link className="article-button article-button-outline" href="/contact">Ask a question</Link></div></div>
      </section>
    </main>
  );
}
