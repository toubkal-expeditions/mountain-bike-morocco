import Link from "next/link";

export type JournalGuideSection = {
  id: string;
  title: string;
  paragraphs: string[];
  subheadings?: { title: string; paragraphs: string[] }[];
  bullets?: string[];
  tip?: { title: string; text: string };
};

export type JournalGuideArticleProps = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  deck: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  lead: string;
  sections: JournalGuideSection[];
  faqs: { question: string; answer: string }[];
  related: { title: string; text: string; image: string; href: string; category: string }[];
  ctaTitle: string;
  ctaText: string;
};

export default function JournalGuideArticle(article: JournalGuideArticleProps) {
  return (
    <main className="journal-article-page" id="top">
      <div className="article-shell article-breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span><Link href="/journal">Journal</Link><span>/</span><span>{article.title}</span>
      </div>

      <header className="article-shell article-hero">
        <div className="article-hero-copy">
          <p className="article-eyebrow">{article.category} · MOROCCO CYCLING GUIDE</p>
          <h1>{article.title}</h1>
          <p className="article-deck">{article.deck}</p>
          <div className="article-meta"><span>{article.readTime.toUpperCase()}</span><span>ROUTE PLANNING · RIDER ADVICE</span></div>
        </div>
        <figure className="article-hero-image">
          <img src={article.image} alt={article.imageAlt} fetchPriority="high" />
          <figcaption>{article.imageCaption}</figcaption>
        </figure>
      </header>

      <div className="article-shell article-main-grid">
        <aside className="article-toc" aria-label="Contents">
          <p>IN THIS GUIDE</p>
          {article.sections.map((section) => <a href={`#${section.id}`} key={section.id}>{section.title}</a>)}
          <a href="#faq">Frequently asked questions</a>
        </aside>

        <article className="article-body">
          <p className="article-lead">{article.lead}</p>
          {article.sections.map((section) => (
            <section id={section.id} key={section.id}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph, index) => <p key={`${section.id}-p-${index}`}>{paragraph}</p>)}
              {section.subheadings?.map((subheading) => (
                <div key={subheading.title}>
                  <h3>{subheading.title}</h3>
                  {subheading.paragraphs.map((paragraph, index) => <p key={`${subheading.title}-${index}`}>{paragraph}</p>)}
                </div>
              ))}
              {section.bullets && <ul className="article-checklist">{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
              {section.tip && <div className="article-tip"><strong>{section.tip.title}</strong><p>{section.tip.text}</p></div>}
            </section>
          ))}
          <section id="faq" className="article-faq">
            <h2>Frequently asked questions</h2>
            {article.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
          </section>
          <div className="article-author-note">
            <strong>Planning note</strong>
            <p>This guide is general preparation advice, not a live weather, route-access or trail-condition report. Confirm current local conditions and the specific arrangements for your trip before departure.</p>
          </div>
        </article>
      </div>

      <section className="article-related">
        <div className="article-shell">
          <div className="article-section-heading">
            <div><p className="article-eyebrow article-eyebrow-dark">KEEP EXPLORING</p><h2>More cycling guides for Morocco.</h2></div>
            <Link className="article-text-link" href="/journal">View all articles ↗</Link>
          </div>
          <div className="article-related-grid">
            {article.related.map((item) => (
              <article className="article-related-card" key={item.href}>
                <Link className="article-related-image" href={item.href}><img src={item.image} alt={item.title} loading="lazy" /></Link>
                <div className="article-related-content">
                  <p className="article-eyebrow article-eyebrow-dark">{item.category}</p>
                  <h3><Link href={item.href}>{item.title}</Link></h3>
                  <p>{item.text}</p>
                  <Link className="article-text-link" href={item.href}>Read more ↗</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="article-cta">
        <div className="article-shell article-cta-inner">
          <div><p className="article-eyebrow">PLAN YOUR RIDE</p><h2>{article.ctaTitle}</h2><p>{article.ctaText}</p></div>
          <div className="article-cta-actions"><Link className="article-button article-button-light" href="/contact">Plan your trip ↗</Link><Link className="article-button article-button-outline" href="/cycling-trips">Explore cycling tours</Link></div>
        </div>
      </section>
    </main>
  );
}
