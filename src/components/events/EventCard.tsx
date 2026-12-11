import Link from "next/link";
import type { LinkProps } from "next/link";

export type EventCardData = {
  title: string;
  image: string;
  discipline: string;
  duration: string;
  description: string;
  label: string;
  location: string;
};

export default function EventCard({
  card,
  href,
  enquiryHref,
  action,
}: {
  card: EventCardData;
  href: LinkProps["href"];
  enquiryHref: LinkProps["href"];
  action: string;
}) {
  return (
    <article className="cycling-home__tour-card english-tour-card">
      <Link href={href} className="cycling-home__tour-image">
        <img src={card.image} alt={card.title} loading="lazy" />
        <span className="cycling-home__tour-badge">{card.discipline}</span>
        <span className="cycling-home__tour-local">Local Guides</span>
      </Link>
      <div className="cycling-home__tour-content">
        <h3><Link href={href}>{card.title}</Link></h3>
        <p>{card.description}</p>
        <div className="cycling-home__tour-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>{card.label}</span>
        </div>
        <div className="cycling-home__tour-bottom">
          <div className="cycling-home__tour-info">
            <span className="cycling-home__tour-info-label">EVENT FORMAT</span>
            <strong>{card.duration}</strong>
            <span className="cycling-home__tour-info-duration">{card.location}</span>
          </div>
          <div className="cycling-home__tour-actions">
            <Link className="cycling-home__tour-contact" href={enquiryHref} aria-label={`Enquire about ${card.title}`}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>
            <Link className="cycling-home__tour-view" href={href} style={{ backgroundColor: "#263d30", color: "#fff" }}>
              <span>{action}</span><span className="cycling-home__tour-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
