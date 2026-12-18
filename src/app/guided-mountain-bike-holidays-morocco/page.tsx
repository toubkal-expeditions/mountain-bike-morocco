import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Guided Mountain Bike Vacations in Morocco | Atlas MTB Tours",
  description:
    "Explore guided mountain bike vacations in Morocco, from Atlas singletrack and enduro trails to Anti-Atlas and Saghro adventures. Compare tours and ask about private dates.",
  alternates: { canonical: "/guided-mountain-bike-holidays-morocco" },
  openGraph: {
    title: "Guided Mountain Bike Vacations in Morocco",
    description:
      "Find guided MTB vacations across Morocco, with Atlas, enduro, Anti-Atlas and Saghro routes for different trip lengths and riding styles.",
    url: "/guided-mountain-bike-holidays-morocco",
    type: "website",
  },
};

const tours = [
  {
    category: "ATLAS · SINGLETRACK",
    title: "Atlas Singletrack Mountain Bike Tour",
    description: "Ride High Atlas trails, village paths and natural singletrack on a guided multi-day journey.",
    days: "6 days",
    level: "Intermediate to advanced",
    image: "/images/atlas-mountains-singletrack.jpg",
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
  {
    category: "ATLAS · SHORT MTB ESCAPE",
    title: "2-Day Atlas Mountains MTB Tour",
    description: "Fit two guided mountain-bike stages among Atlas tracks, valleys and village scenery.",
    days: "2 days",
    level: "Intermediate",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/2-day-atlas-mountains-mtb-tour",
  },
  {
    category: "ATLAS · MTB EXPEDITION",
    title: "Atlas Biking Expedition",
    description: "Link foothills, high villages and mountain trails on a three-day guided MTB trip.",
    days: "3 days",
    level: "Intermediate to experienced",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-biking-expedition-3-day",
  },
  {
    category: "HIGH ATLAS · WEEK-LONG RIDE",
    title: "8-Day Atlas Mountains MTB Tour",
    description: "Explore mountain passes, remote valleys and village trails on a week-long expedition.",
    days: "8 days",
    level: "Experienced",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/8-day-atlas-mountains-mtb-tour",
  },
  {
    category: "ATLAS · ENDURO",
    title: "Atlas Enduro MTB Tour",
    description: "Combine mountain climbs with technical descents and rugged Atlas trail terrain.",
    days: "5 days",
    level: "Advanced",
    image: "/images/atlas-mountains-enduro-biking-tour.jpg",
    href: "/cycling-trips/trip/atlas-enduro-mtb-tour-5-day",
  },
  {
    category: "IMLIL · ENDURO",
    title: "Enduro: 3-Day Atlas Descent",
    description: "Focus a long weekend on natural singletrack and technical descents near Imlil.",
    days: "3 days",
    level: "Advanced",
    image: "/images/enduro-morrocco-cycling-tour.jpg",
    href: "/cycling-trips/trip/enduro-3-day-atlas-descent",
  },
  {
    category: "ANTI-ATLAS · MTB",
    title: "Anti-Atlas Mountain Bike Tour",
    description: "Ride southern mountain tracks, rocky landscapes and quiet rural routes.",
    days: "8 days",
    level: "Intermediate to experienced",
    image: "/images/anti-atlas-morocco-cycling-tour.jpg",
    href: "/cycling-trips/trip/anti-atlas-mountain-bike-tour-8-day",
  },
  {
    category: "JBEL SAGHRO · MTB EXPEDITION",
    title: "Saghro Cycling Adventure",
    description: "Explore rugged southern terrain on a multi-day route through the Saghro region.",
    days: "7 days",
    level: "Experienced",
    image: "/images/saghro-morocco-bike-tour.jpg",
    href: "/cycling-trips/trip/saghro-cycling-adventure-7-day",
  },
  {
    category: "TOUBKAL & MGOUN · EXPEDITION",
    title: "Toubkal & Mgoun MTB Expedition",
    description: "Take on a longer mountain journey connecting dramatic High Atlas areas and valleys.",
    days: "10 days",
    level: "Experienced",
    image: "/images/toubkal-cycling-expedition.jpg",
    href: "/cycling-trips/trip/toubkal-and-mgoun-mtb-expedition-10-day",
  },
];

const faqs = [
  { question: "What is included in a guided MTB holiday?", answer: "Inclusions vary by tour. Check the selected itinerary or ask us to confirm guiding, accommodation, meals, transfers, luggage handling, bike support and any vehicle support before booking." },
  { question: "Are the mountain bike holidays suitable for beginners?", answer: "Some routes may suit riders with basic off-road skills, while technical singletrack, enduro trails and long mountain stages require more experience. Share your riding background so the route can be assessed for your ability." },
  { question: "Which regions can I ride?", answer: "The catalogue includes Atlas and Imlil routes, as well as Anti-Atlas and Saghro trips. Availability and the most suitable region depend on your dates, preferred terrain and the current route conditions." },
  { question: "Can we book a private group trip?", answer: "Ask about private dates and group arrangements. Include your group size, preferred tour, dates, rider levels and any equipment or support needs so the team can confirm what is available." },
  { question: "Are the tour distances and elevation fixed?", answer: "Published figures are planning information and can depend on the final route and conditions. Confirm the daily itinerary and route metrics for your dates before arranging travel." },
];

const marrakechGuide = [
  { number: "01", title: "A city base with mountain access", text: "Marrakech places you close to the Atlas foothills while giving you time to enjoy the medina, souks, gardens and riads before or after your ride." },
  { number: "02", title: "From day rides to expeditions", text: "Choose a short outing, a singletrack journey or a supported multi-day route. The surrounding Atlas valleys offer options for different trip lengths and riding goals." },
  { number: "03", title: "Different landscapes in one trip", text: "Routes can move from mountain tracks and village paths to open plateaus, palm-filled valleys and desert-edge landscapes in southern Morocco." },
  { number: "04", title: "A route for your experience", text: "Non-technical rides, family-friendly terrain, long climbs, singletrack and technical descents are all possible. We help match the route to your handling skills and fitness." },
];

export default function GuidedMountainBikeHolidaysMoroccoPage() {
  return (
    <main className={`cycling-listing guided-mtb-holidays ${styles.page}`}>
      <section className="cl-hero guided-mtb-hero">
        <img
          className="cl-hero__image"
          src="/images/mountain-biking-atlas-mountains-morocco.jpg"
          alt="Guided mountain biking in Morocco’s High Atlas"
          fetchPriority="high"
        />
        <div className="cl-hero__shade" />
        <div className="cl-wrap cl-hero__content">
          <p className="cl-eyebrow">MOROCCO · GUIDED MTB VACATIONS</p>
          <h1>Guided Mountain Bike Vacations in Morocco</h1>
          <p className="cl-hero__intro">
            Ride Atlas singletrack, mountain trails and southern landscapes with a trip planned around your experience and the terrain you want to explore. Compare guided MTB and enduro holidays, then ask about dates, route details and the support available for your chosen tour.
          </p>
          <div className="cl-actions">
            <a className="cl-button cl-button--gold" href="#mtb-holiday-tours">Explore MTB holidays</a>
            <Link className="cl-button cl-button--outline" href="/contact?request=guided-mtb-holiday">Plan your MTB trip</Link>
          </div>
          <div className="cl-hero__meta">
            <span>ATLAS · ANTI-ATLAS · SAGHRO</span>
            <span>MTB &amp; ENDURO ROUTES</span>
            <span>PRIVATE DATES BY ENQUIRY</span>
          </div>
        </div>
      </section>

      <section className="cl-intro cl-wrap guided-mtb-intro">
        <div className="cl-intro__heading">
          <p className="cl-eyebrow cl-eyebrow--dark">MOROCCO BY MOUNTAIN BIKE</p>
          <h2>Choose the terrain. Set your pace. Discover more of Morocco.</h2>
        </div>
        <div className="cl-intro__copy">
          <p>
            A guided mountain bike vacation can take you from the trails and villages of the High Atlas to the rocky landscapes of the Anti-Atlas and the remote terrain of Jbel Saghro. Each region has a different character, so route, season, altitude and daily riding should be considered together.
          </p>
          <p>
            The tour collection below includes short MTB breaks, singletrack journeys, enduro-focused trips and longer mountain expeditions. Technical difficulty and support vary by itinerary. Tell us what you have ridden before and we can discuss which vacation is a sensible fit.
          </p>
          <Link className="cl-text-link" href="/cycling-trips/mtb">Browse all MTB options <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="guided-mtb-selection" id="mtb-holiday-tours">
        <div className="cl-wrap">
          <div className="cl-section-heading">
            <div>
            <p className="cl-eyebrow cl-eyebrow--dark">FIND YOUR MTB VACATION</p>
              <h2>Guided mountain bike tours across Morocco</h2>
            </div>
            <p>Open a tour for its itinerary, then ask us to confirm availability and trip arrangements for your dates.</p>
          </div>

          <div className="cycling-home__tour-grid guided-mtb-tour-grid">
            {tours.map((tour) => (
              <article className="cycling-home__tour-card english-tour-card" key={tour.href}>
                <Link href={tour.href} className="cycling-home__tour-image" aria-label={`View ${tour.title}`}>
                  <img src={tour.image} alt={tour.title} loading="lazy" />
                  <span className="cycling-home__tour-badge">{tour.category}</span>
                  <span className="cycling-home__tour-local">Guided MTB</span>
                </Link>
                <div className="cycling-home__tour-content">
                  <h3><Link href={tour.href}>{tour.title}</Link></h3>
                  <p>{tour.description}</p>
                  <div className="cycling-home__tour-included">
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3.2 3.2L15 6.8" /></svg>
                    <span>Ask about dates and route details</span>
                  </div>
                  <div className="cycling-home__tour-bottom">
                    <div className="cycling-home__tour-info">
                      <span className="cycling-home__tour-info-label">DURATION · LEVEL</span>
                      <strong>{tour.days}</strong>
                      <span className="cycling-home__tour-info-duration">{tour.level}</span>
                    </div>
                    <div className="cycling-home__tour-actions">
                      <Link className="cycling-home__tour-contact" href={`/contact?tour=${encodeURIComponent(tour.title)}&request=guided-mtb-holiday`} aria-label={`Enquire about ${tour.title}`}>
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" /><path d="M9 9.2c.5 2 1.8 3.3 3.8 4" /></svg>
                      </Link>
                      <Link className="cycling-home__tour-view" href={tour.href}><span>View Tour</span><span className="cycling-home__tour-arrow" aria-hidden="true">→</span></Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="guided-mtb-guide">
        <div className="cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">WHY START IN MARRAKECH?</p>
              <h2>A practical base for mountain biking in Morocco</h2>
            </div>
            <p>Marrakech combines a rich city stay with quick access to the Atlas and the wider Moroccan riding landscape. Choose the riding style, region and pace that suit your group.</p>
          </div>
          <div className="guided-mtb-guide-grid">
            {marrakechGuide.map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cl-faq guided-mtb-faq" id="faqs">
        <div className="cl-wrap cl-faq__inner">
          <div className="cl-faq__intro">
            <p className="cl-eyebrow cl-eyebrow--dark">GOOD TO KNOW</p>
            <h2>Mountain bike vacations in Morocco: FAQs</h2>
            <p>Check the practical details with us before you choose your tour and travel dates.</p>
            <Link className="cl-text-link" href="/contact">Ask about an MTB vacation <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="cl-faq-list">
            {faqs.map((item, index) => <details className="cl-faq-item" key={item.question} open={index === 0}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}
          </div>
        </div>
      </section>

      <section className="cl-final-cta guided-mtb-cta">
        <img src="/images/group-cycling-atlas-mountains.jpg" alt="Mountain bikers exploring the Atlas Mountains" loading="lazy" />
        <div className="cl-final-cta__overlay" />
        <div className="cl-wrap cl-final-cta__content">
          <p className="cl-eyebrow">YOUR NEXT TRAIL STARTS HERE</p>
          <h2>Ready to plan your mountain bike vacation in Morocco?</h2>
          <p>Tell us which tour interests you, when you want to travel and what kind of trails you enjoy. We’ll help you check the details and availability.</p>
          <div className="cl-actions">
            <Link className="cl-button cl-button--gold" href="/contact?request=guided-mtb-holiday">Plan your MTB holiday</Link>
            <Link className="cl-button cl-button--outline" href="/cycling-trips/mtb">Explore all MTB tours</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
