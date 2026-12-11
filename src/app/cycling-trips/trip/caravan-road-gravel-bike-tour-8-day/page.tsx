import type { Metadata } from "next";
import { additionalCyclingTours } from "@/data/additionalCyclingTours";

export const metadata: Metadata = {
  title: "Guided Caravan Road Gravel Tour – 8 Days",
  description: "Ride Morocco’s old caravan routes on an eight-day gravel tour from Marrakech through Skoura, the Dades Gorges, Jebel Saghro and the Draa Valley.",
  alternates: { canonical: "/cycling-trips/trip/caravan-road-gravel-bike-tour-8-day" },
};

import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";

import { isValidElement, type ReactNode } from "react";

function renderTourHighlight(item: unknown): ReactNode {
  if (isValidElement(item)) return item;
  if (typeof item === "string" || typeof item === "number") return item;
  if (Array.isArray(item)) return item.map(renderTourHighlight);
  if (item && typeof item === "object") {
    const highlight = item as { title?: unknown; text?: unknown };
    if (typeof highlight.title === "string") {
      return (
        <>
          <strong>{highlight.title}</strong>
          {typeof highlight.text === "string" ? <> — {highlight.text}</> : null}
        </>
      );
    }
    if (typeof highlight.text === "string") return highlight.text;
  }
  return null;
}



export type TourStage = {
  day: number;
  title: string;
  route: string;
  distanceKm: number;
  ascentM: number;
  description: string;
  dailyPlan: string[];
  activity?: string;
};

export type TourDetail = {
  href: string;
  title: string;
  duration: string;
  destination: string;
  cyclingType: string;
  level: string;
  category: string;
  image: string;
  lead: string;
  overview: string[];
  highlights: { title: string; text: string }[];
  stages: TourStage[];
};

const included = [
  "Local cycling guide for the agreed itinerary",
  "Route planning and pre-trip coordination",
  "On-route support as listed in the confirmed proposal",
  "Accommodation, meals and transfers when specified in your proposal",
];

const excluded = [
  "International flights and travel insurance",
  "Personal cycling equipment unless specifically arranged",
  "Meals, accommodation or services not listed in the final proposal",
  "Personal expenses and optional activities",
];

const faqItems = [
  {
    q: "Are the distances and elevation figures final?",
    a: "They are indicative planning figures. The final route, distance and climbing are confirmed against the selected tracks, conditions, group ability and the agreed itinerary.",
  },
  {
    q: "Can I request a private departure?",
    a: "Yes. Share your preferred dates, group size and riding experience. The team can confirm availability and discuss adjustments to the stages and support arrangements.",
  },
  {
    q: "What is included in the tour?",
    a: "Inclusions depend on your final proposal. Accommodation, meals, transfers, bicycle hire and additional support should be confirmed in writing before booking.",
  },
  {
    q: "What bike and equipment should I bring?",
    a: "The right bike depends on the terrain and your chosen itinerary. Ask the team to confirm bicycle type, setup, protective equipment and any rental options before travelling.",
  },
];

function makeChart(stages: TourStage[]) {
  const totalDistance = stages.reduce((sum, stage) => sum + stage.distanceKm, 0);
  const maxAscent = Math.max(...stages.map((stage) => stage.ascentM), 1);
  const coordinates = stages
    .map((stage, index) => {
      const x = 70 + ((index + 0.5) / Math.max(stages.length, 1)) * 900;
      const y = 250 - (stage.ascentM / maxAscent) * 185;
      return { x, y, stage };
    });
  const points = coordinates.map(({ x, y }) => `${x},${y}`).join(" ");
  const area = `70,260 ${points} 970,260`;

  return (
    <svg className="at-elevation-chart" viewBox="0 0 1000 300" role="img" aria-label="Indicative daily climbing profile">
      {[65, 130, 195, 260].map((y) => <line key={`grid-${y}`} x1="70" y1={y} x2="970" y2={y} />)}
      <polygon className="at-elevation-area" points={area} />
      <polyline points={points} />
      {coordinates.map(({ x, y, stage }) => (
        <circle key={stage.day} cx={x} cy={y} r="5">
          <title>{`Day ${stage.day}: ${stage.ascentM} m ascent · ${stage.distanceKm} km`}</title>
        </circle>
      ))}
      <text x="4" y="70">{renderTourHighlight(maxAscent)} m</text>
      <text x="4" y="200">0 m</text>
      {[0, 1, 2, 3, 4, 5].map((tick) => (
        <text key={`distance-${tick}`} x={70 + tick * 180} y="292" textAnchor="middle">
          {`${Math.round(totalDistance * tick / 5)} km`}
        </text>
      ))}
    </svg>
  );
}

function TourDetailPage({ tour }: { tour: TourDetail }) {
  const totalDistance = tour.stages.reduce((sum, stage) => sum + stage.distanceKm, 0);
  const totalAscent = tour.stages.reduce((sum, stage) => sum + stage.ascentM, 0);
  const highestAscent = Math.max(...tour.stages.map((stage) => stage.ascentM));
  const lowestAscent = Math.min(...tour.stages.map((stage) => stage.ascentM));
  const otherTours = Object.values(additionalCyclingTours).filter((item) => item.href !== tour.href);
  const relatedTours = [...otherTours.filter((item) => item.category === tour.category), ...otherTours.filter((item) => item.category !== tour.category)].slice(0, 3);

  return (
    <main className="atlas-tour at-editorial-tour">
      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={tour.image} alt={`${tour.title} in Morocco`} fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">{tour.category} · MOROCCO</span>
            <h1>{tour.title}</h1>
            <p className="at-landscape-lead">{tour.lead}</p>
            <p className="at-hero-description">A guided Moroccan cycling experience with route planning, local knowledge and a day-by-day programme tailored to the confirmed group.</p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration"><strong>{tour.duration.split(" ")[0]}</strong><span>Days</span></div>
        <div className="at-trip-summary-copy">
          <h2>{tour.title}</h2>
          <div className="at-trip-proof"><span>{tour.destination}</span><span>{tour.cyclingType}</span><span>Private guided departure</span></div>
        </div>
        <div className="at-trip-actions">
          <a className="at-trip-action" href="#itinerary">View itinerary</a>
          <a className="at-trip-action at-trip-action-primary" href="#overview-form">Enquire now <span aria-hidden="true">→</span></a>
        </div>
      </section>


      <section className="at-section at-summary-section at-overview-v2" id="overview">
        <div className="at-container at-overview-v2-grid">
          <div className="at-overview-v2-main">
            <section className="at-tour-information-card" aria-labelledby="tour-information-heading">
              <h2 id="tour-information-heading">Tour Information</h2>
              <div className="at-tour-information-grid">
                {[
                  ["⌖", "Destination", tour.destination],
                  ["◷", "Duration", tour.duration],
                  ["△", "Difficulty", tour.level],
                  ["◇", "Tour type", tour.cyclingType],
                ].map(([icon, label, value]) => (
                  <div className="at-tour-information-item" key={label}>
                    <span className="at-tour-information-icon" aria-hidden="true">{renderTourHighlight(icon)}</span>
                    <div><span>{renderTourHighlight(label)}</span><strong>{renderTourHighlight(value)}</strong></div>
                  </div>
                ))}
              </div>
            </section>
            <section className="at-tour-highlights-card" aria-labelledby="tour-highlights-heading">
              <h2 id="tour-highlights-heading">Tour Highlights</h2>
              <ul>{tour.highlights.map((highlight) => <li key={highlight.title}><span className="at-tour-highlight-check" aria-hidden="true">✓</span><span><strong>{highlight.title}</strong> — {highlight.text}</span></li>)}</ul>
            </section>
            <section className="at-overview-copy-card">
              <h2>About This Tour</h2>
              {tour.overview.map((paragraph) => <p className="at-copy" key={paragraph}>{renderTourHighlight(paragraph)}</p>)}
              <p className="at-copy">The itinerary below gives indicative daily distance and elevation. Final route figures should be checked against the agreed route and current conditions before travel.</p>
            </section>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro"><span className="at-overview-form-intro-icon" aria-hidden="true">▣</span><div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div></div>
            <ContactEnquiryForm tourName={tour.title} destination={tour.destination} cyclingType={tour.cyclingType} />
          </aside>
        </div>
      </section>

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head"><div><span className="at-eyebrow">DAY BY DAY</span><h2 className="at-heading">{tour.duration} {tour.title} Itinerary</h2></div><p>Indicative stage plan with daily ride distance and climbing.</p></div>
          <p className="at-itinerary-intro">Distances and elevation are planning estimates, not surveyed GPX measurements. The final itinerary is agreed with your group and may change with weather, trail access and route conditions.</p>
          <div className="at-itinerary-table-head"><span>Day</span><span>Stage &amp; Highlights</span></div>
          <div className="at-itinerary-list">
            {tour.stages.map((stage) => (
              <article className="at-day" id={`itinerary-day-${stage.day}`} key={stage.day}>
                <details className="at-stage" open>
                  <summary><span className="at-stage-index">Day {stage.day}</span><span className="at-stage-heading"><span className="at-stage-title">{stage.title}</span><span className="at-stage-location">{stage.route}</span></span><span className="at-stage-toggle" aria-hidden="true"/><span className="at-stage-route-note">{stage.activity || `Guided ${tour.cyclingType.toLowerCase()}`}</span></summary>
                  <div className="at-day-content">
                    <dl className="at-day-stats"><div><dt>Ride distance</dt><dd>{stage.distanceKm > 0 ? `≈ ${stage.distanceKm} km` : "No cycling"}</dd></div>{stage.ascentM > 0 ? <div><dt>Elevation gain</dt><dd>≈ {stage.ascentM} m</dd></div> : null}</dl>
                    <p>{stage.description}</p><h4 className="at-day-agenda">Day plan</h4><ul>{stage.dailyPlan.map((item) => <li key={item}>{renderTourHighlight(item)}</li>)}</ul>
                  </div>
                </details>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="at-section at-elevation-profile" id="elevation-profile" aria-labelledby="elevation-profile-heading">
        <div className="at-elevation-heading-wrap"><h2 id="elevation-profile-heading">Elevation Profile</h2><p className="at-elevation-lead">Indicative day-by-day climbing based on the proposed itinerary.</p></div>
        <div className="at-container"><div className="at-elevation-panel">
          <div className="at-elevation-metrics">
            <div className="at-elevation-metric"><span>Total distance</span><strong>≈ {renderTourHighlight(totalDistance)} km</strong></div>
            <div className="at-elevation-metric"><span>Total ascent</span><strong>≈ {renderTourHighlight(totalAscent)} m</strong></div>
            <div className="at-elevation-metric"><span>Highest daily gain</span><strong>≈ {renderTourHighlight(highestAscent)} m</strong></div>
            <div className="at-elevation-metric"><span>Lowest daily gain</span><strong>≈ {renderTourHighlight(lowestAscent)} m</strong></div>
          </div>
          {makeChart(tour.stages)}
          <p className="at-elevation-note">Indicative daily ascent only; actual route altitude and climbing depend on the final track.</p>
        </div></div>
      </section>

      <section className="at-section" id="included">
        <div className="at-container"><div className="at-section-head"><div><span className="at-eyebrow">YOUR TRIP ARRANGEMENTS</span><h2 className="at-heading">What Is Included?</h2></div><p>Confirm the final services and costs in your written proposal before booking.</p></div>
          <div className="at-inclusions-grid"><div className="at-inclusion-card"><h3>Included when listed in your proposal</h3><ul>{included.map((item) => <li key={item}><span>+</span>{renderTourHighlight(item)}</li>)}</ul></div><div className="at-inclusion-card"><h3>Not included unless agreed</h3><ul>{excluded.map((item) => <li key={item}><span>−</span>{renderTourHighlight(item)}</li>)}</ul></div></div>
        </div>
      </section>

      <section className="at-section at-packing-section" id="packing-list"><div className="at-container"><div className="at-packing-card"><h2 id="packing-list-heading">Packing List</h2><ul className="at-packing-list"><li>Bike and helmet suited to the selected route</li><li>Cycling clothing, gloves and comfortable shoes</li><li>Reusable water bottles or hydration pack</li><li>Sun protection and a lightweight waterproof layer</li><li>Warm layer for mountain mornings and evenings</li><li>Personal medication and small day essentials</li></ul></div></div></section>

      <section className="at-section at-faq-section" id="faqs"><div className="at-container at-faq-layout"><div><span className="at-eyebrow">GOOD TO KNOW</span><h2 className="at-heading">Frequently Asked Questions</h2><p className="at-copy">Questions about the route, riding level or arrangements? Contact the team before confirming your trip.</p><a className="at-text-link" href="/contact">Ask us a question →</a></div><div className="at-faq-list">{faqItems.map((item, index) => <details key={item.q} open={index === 0}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div></div></section>

      <section className="at-related-section" aria-labelledby="explore-more-heading">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading" id="explore-more-heading">More Cycling Tours in Morocco</h2>
            </div>
            <p>Explore related rides and compare routes, cycling styles and trip lengths across Morocco.</p>
          </div>
          <div className="cycling-home__tour-grid cycling-home__tour-grid--related">
            {relatedTours.map((related) => (
              <article className="cycling-home__tour-card english-tour-card" key={related.href}>
                <a className="cycling-home__tour-image" href={related.href} aria-label={related.title}>
                  <img src={related.image} alt={related.title} loading="lazy" />
                  <span className="cycling-home__tour-badge">{related.category}</span>
                  <span className="cycling-home__tour-local">Local Guides</span>
                </a>
                <div className="cycling-home__tour-content">
                  <h3><a href={related.href}>{related.title}</a></h3>
                  <p>{related.lead}</p>
                  <div className="cycling-home__tour-included">
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3.2 3.2L15 6.8" /></svg>
                    <span>Guided Cycling Experience</span>
                  </div>
                  <div className="cycling-home__tour-bottom">
                    <div className="cycling-home__tour-info">
                      <span className="cycling-home__tour-info-label">TOUR LEVEL</span>
                      <strong>{related.level}</strong>
                      <span className="cycling-home__tour-info-duration">{related.duration}</span>
                    </div>
                    <div className="cycling-home__tour-actions">
                      <a className="cycling-home__tour-contact" href="/contact" aria-label={`Enquire about ${related.title}`}>↗</a>
                      <a className="cycling-home__tour-view" href={related.href}><span>View Tour</span><span className="cycling-home__tour-arrow" aria-hidden="true">→</span></a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="at-section at-available-departures" id="available-departures"><div className="at-container at-available-departures-heading"><h2>Available Departures</h2><a href="#overview-form">Ask about other dates ↗</a></div><div className="at-container at-available-departures-inner"><span className="at-available-departures-icon" aria-hidden="true">▦</span><h3>Private Departures Available Year-Round</h3><p>Choose dates that work for your group. Share your preferred travel window and the team can confirm availability and discuss the schedule.</p><a className="at-available-departures-link" href="#overview-form">Request Custom Dates <span aria-hidden="true">→</span></a></div></section>

      <section className="at-section at-private-bike-offer" id="private-bike-tours" aria-labelledby="private-bike-offer-heading">
        <div className="at-private-bike-offer-inner">
          <h2 id="private-bike-offer-heading">Now Offering 100% Private Bike Tours</h2>
          <p className="at-private-bike-offer-lead">Ride Morocco on a trip planned around your own group, dates and cycling style. Contact us to discuss a private mountain bike, e-bike, gravel or road cycling experience.</p>
          <div className="at-private-bike-benefits">
            <article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">⌁</span><strong>Personalized Itineraries</strong><p>Tailor your ride to fit your schedule and preferences.</p></article>
            <article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">♙</span><strong>Dedicated Guide &amp; Porter</strong><p>Ride with local guides and support planned around your route.</p></article>
            <article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">♡</span><strong>Safety &amp; Health Benefits</strong><p>Plan suitable stages, recovery time and support for your group.</p></article>
            <article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">▦</span><strong>Flexible Schedule</strong><p>Choose your dates and ride at your own pace.</p></article>
            <article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">⚙</span><strong>Privacy &amp; Comfort</strong><p>Enjoy a private trip with your family, friends or cycling group.</p></article>
          </div>
          <a className="at-private-bike-offer-link" href="#overview-form">Plan a private bike tour <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <footer className="at-footer">
        <div className="at-container at-footer-main">
          <div className="at-footer-brand">
            <img src="/images/logo-mountain-bike-morocco-footer.png" alt="Mountain Bike Morocco" />
            <p>Discover Morocco by bike. Explore the Atlas Mountains, remote valleys and unforgettable landscapes with Mountain Bike Morocco.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="at-footer-links">
              <a href="/cycling-trips">All Cycling Tours</a>
              <a href="/cycling-trips/mtb">Mountain Bike Tours</a>
              <a href="/cycling-trips/e-mtb">E-MTB Tours</a>
              <a href="/cycling-trips/gravel">Gravel Cycling</a>
            </div>
          </div>
          <div>
            <h3>Destinations</h3>
            <div className="at-footer-links">
              <a href="/destinations">All Destinations</a>
              <a href="/destinations/atlas-mountains">Atlas Mountains</a>
              <a href="/destinations/imlil">Imlil</a>
              <a href="/destinations/marrakech">Marrakech</a>
            </div>
          </div>
          <div>
            <h3>Get in Touch</h3>
            <div className="at-footer-links">
              <a href="/about">About Us</a>
              <a href="/contact">Contact</a>
              <a href="/contact">Plan Your Trip</a>
              <a href="/cycling-trips">Explore Cycling Tours</a>
            </div>
          </div>
        </div>
        <div className="at-container at-footer-bottom">
          <span>© 2026 Mountain Bike Morocco. All rights reserved.</span>
          <span>Ride the Atlas. Feel the Freedom.</span>
        </div>
      </footer>

      <a className="at-button at-floating-enquiry" href={`https://wa.me/212707222426?text=${encodeURIComponent(`Hello, I would like to check availability for ${tour.title}.`)}`} target="_blank" rel="noopener noreferrer">Check availability on WhatsApp</a>
    </main>
  );
}


export default function CaravanRoadGravelBikeTourPage() {
  return <TourDetailPage tour={additionalCyclingTours.caravanRoadGravel8Day} />;
}
