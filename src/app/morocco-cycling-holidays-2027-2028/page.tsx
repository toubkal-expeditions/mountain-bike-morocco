import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Morocco Cycling Holidays 2027/28: Guided Tours",
  description:
    "Explore selected guided cycling holidays in Morocco for 2027 and 2028: Atlas MTB, e-MTB, gravel, road, luxury and hike-and-bike tours. Ask about dates and availability.",
  alternates: { canonical: "/morocco-cycling-holidays-2027-2028" },
  openGraph: {
    title: "Morocco Cycling Holidays 2027/28: Guided Tours",
    description:
      "Compare a curated mix of guided MTB, e-MTB, gravel, road and mixed cycling tours in Morocco for your 2027 or 2028 travel plans.",
    url: "/morocco-cycling-holidays-2027-2028",
    type: "website",
  },
};

const featuredTours = [
  {
    number: "01",
    category: "MOUNTAIN BIKE · ATLAS",
    title: "Atlas Singletrack Mountain Bike Tour",
    description: "Ride High Atlas trails, mountain villages and natural singletrack on a guided multi-day journey.",
    duration: "6 days",
    level: "Intermediate to advanced",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
  {
    number: "02",
    category: "E-MTB · ATLAS",
    title: "6-Day e-Bike Tour in the Atlas Mountains",
    description: "Explore mountain tracks, climbs and villages with electric assistance across six days.",
    duration: "6 days",
    level: "Intermediate",
    image: "/images/eBike-tour-atlas-mountains-morocco.jpg",
    href: "/cycling-trips/trip/6-day-ebike-tour-atlas-mountains",
  },
  {
    number: "03",
    category: "LUXURY · MOUNTAIN BIKE",
    title: "8-Day Luxury Mountain Bike Morocco",
    description: "Pair Atlas riding with a considered pace, regional discovery and comfort-led trip planning.",
    duration: "8 days",
    level: "Intermediate",
    image: "/images/morocco-luxury-bike-tour.jpg",
    href: "/cycling-trips/trip/8-day-luxury-mountain-bike-morocco",
  },
  {
    number: "04",
    category: "GRAVEL · MARRAKECH TO COAST",
    title: "Marrakech to Essaouira Gravel Bike Tour",
    description: "Follow quieter roads and gravel tracks from Marrakech toward the Atlantic coast.",
    duration: "5 days",
    level: "Intermediate",
    image: "/images/gravel-adventure-bike-morocco.jpg",
    href: "/cycling-trips/trip/marrakech-to-essaouira-gravel-bike-tour-5-day",
  },
  {
    number: "05",
    category: "GRAVEL · ATLAS TO DESERT",
    title: "Atlas to Desert Gravel Cycling Tour",
    description: "Ride from mountain country toward southern Morocco through varied terrain and open landscapes.",
    duration: "8 days",
    level: "Experienced",
    image: "/images/atlas-to-desert-biking-tour.jpg",
    href: "/cycling-trips/trip/8-day-gravel-cycling-tour-atlas-to-desert",
  },
  {
    number: "06",
    category: "ROAD CYCLING · HIGH ATLAS",
    title: "Atlas Mountains Road Cycling Tour",
    description: "Take on scenic Atlas roads and mountain climbs on a guided four-day road tour.",
    duration: "4 days",
    level: "Intermediate to advanced",
    image: "/images/road-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/atlas-mountains-road-cycling-tour-4-day",
  },
  {
    number: "07",
    category: "ROAD CYCLING · MOROCCO",
    title: "Magic of Morocco Road Cycling Adventure",
    description: "Link mountain passes and changing regions on a week-long guided road cycling journey.",
    duration: "7 days",
    level: "Intermediate to advanced",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/magic-of-morocco-road-cycling-adventure-7-day",
  },
  {
    number: "08",
    category: "HIKE & BIKE · TOUBKAL & AGAFAY",
    title: "Hike & Bike: Toubkal & Agafay",
    description: "Combine a High Atlas hiking experience with guided cycling in Morocco’s varied landscapes.",
    duration: "8 days",
    level: "Moderate to challenging",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/cycling-trips/trip/hike-bike-toubkal-agafay-8-day",
  },
];

const planningNotes = [
  {
    number: "01",
    title: "Choose your cycling style",
    text: "Compare mountain biking, e-MTB, gravel, road and mixed hike-and-bike trips in one place.",
  },
  {
    number: "02",
    title: "Tell us your travel window",
    text: "Share your preferred dates in 2027 or 2028, group size and riding experience to check availability.",
  },
  {
    number: "03",
    title: "Confirm the trip details",
    text: "Before booking, ask us to confirm the itinerary, route metrics, inclusions and any available support for your selected tour.",
  },
];

export default function MoroccoCyclingHolidays2027Page() {
  return (
    <main className={`cycling-listing annual-cycling-page ${styles.page}`}>
      <section className="cl-hero annual-cycling-hero">
        <img
          className="cl-hero__image"
          src="/images/morocco-cycling-tour-hero.jpg"
          alt="Guided cycling holiday in Morocco’s Atlas Mountains"
          fetchPriority="high"
        />
        <div className="cl-hero__shade" />
        <div className="cl-wrap cl-hero__content">
          <p className="cl-eyebrow">MOROCCO · GUIDED CYCLING HOLIDAYS · 2027 &amp; 2028</p>
          <h1>Morocco Cycling Holidays 2027/28: Guided Tours</h1>
          <p className="cl-hero__intro">
            Plan ahead for two seasons of riding in Morocco. Explore a curated mix of Atlas mountain biking, e-MTB, gravel, road and hike-and-bike tours, then contact our local team to discuss dates, availability and the right route for your group.
          </p>
          <div className="cl-actions">
            <a className="cl-button cl-button--gold" href="#featured-tours">Explore 2027/28 tours</a>
            <Link className="cl-button cl-button--outline" href="/contact?request=2027-2028-cycling-holiday">Ask about dates</Link>
          </div>
          <div className="cl-hero__meta">
            <span>MTB · E-MTB · GRAVEL · ROAD</span>
            <span>SELECTED TOURS FROM OUR CATALOGUE</span>
            <span>DATES CONFIRMED ON ENQUIRY</span>
          </div>
        </div>
      </section>

      <section className="cl-intro cl-wrap annual-cycling-intro">
        <div className="cl-intro__heading">
          <p className="cl-eyebrow cl-eyebrow--dark">START PLANNING AHEAD</p>
          <h2>One destination. Several ways to ride it.</h2>
        </div>
        <div className="cl-intro__copy">
          <p>
            Morocco’s mountain trails, Atlas passes, rural gravel roads and southern landscapes offer different kinds of cycling holidays. This selection brings together tours already listed in our catalogue, so you can compare trip styles and durations before choosing where to start.
          </p>
          <p>
            The 2027/28 heading is for advance planning, not a calendar of confirmed group departures. Availability, prices, exact itineraries and included services depend on the tour and your chosen dates; confirm them with us before arranging travel.
          </p>
          <Link className="cl-text-link" href="/cycling-trips">Browse all cycling trips <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="annual-cycling-selection" id="featured-tours">
        <div className="cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">A MIX OF MOROCCO RIDING EXPERIENCES</p>
              <h2>Featured guided cycling tours for 2027 and 2028</h2>
            </div>
            <p>Choose a tour to see its full itinerary and enquire about dates for your group.</p>
          </div>

          <div className="cycling-home__tour-grid annual-cycling-tour-grid">
            {featuredTours.map((tour) => (
              <article className="cycling-home__tour-card english-tour-card" key={tour.href}>
                <Link href={tour.href} className="cycling-home__tour-image" aria-label={`View ${tour.title}`}>
                  <img src={tour.image} alt={tour.title} loading="lazy" />
                  <span className="cycling-home__tour-badge">{tour.category}</span>
                  <span className="cycling-home__tour-local">Morocco</span>
                </Link>
                <div className="cycling-home__tour-content">
                  <h3><Link href={tour.href}>{tour.title}</Link></h3>
                  <p>{tour.description}</p>
                  <div className="cycling-home__tour-included">
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3.2 3.2L15 6.8" /></svg>
                    <span>Guided cycling tour · enquire for 2027/28</span>
                  </div>
                  <div className="cycling-home__tour-bottom">
                    <div className="cycling-home__tour-info">
                      <span className="cycling-home__tour-info-label">DURATION · LEVEL</span>
                      <strong>{tour.duration}</strong>
                      <span className="cycling-home__tour-info-duration">{tour.level}</span>
                    </div>
                    <div className="cycling-home__tour-actions">
                      <Link className="cycling-home__tour-contact" href={`/contact?tour=${encodeURIComponent(tour.title)}&request=2027-2028-dates`} aria-label={`Enquire about ${tour.title}`}>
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

      <section className="annual-cycling-planning">
        <div className="cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">PLAN WITH CONFIDENCE</p>
              <h2>From choosing a ride to confirming your dates</h2>
            </div>
            <p>We’ll help you review the practical details for the tour you choose.</p>
          </div>
          <div className="annual-cycling-planning-grid">
            {planningNotes.map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cl-final-cta annual-cycling-cta">
        <img src="/images/group-cycling-atlas-mountains.jpg" alt="Cyclists riding together in Morocco" loading="lazy" />
        <div className="cl-final-cta__overlay" />
        <div className="cl-wrap cl-final-cta__content">
          <p className="cl-eyebrow">YOUR 2027/28 RIDE STARTS HERE</p>
          <h2>Find the Morocco cycling holiday that fits your plans.</h2>
          <p>Tell us which tour caught your eye, when you hope to travel and who is riding. We’ll help you check availability and confirm the trip details.</p>
          <div className="cl-actions">
            <Link className="cl-button cl-button--gold" href="/contact?request=2027-2028-cycling-holiday">Plan your 2027/28 trip</Link>
            <Link className="cl-button cl-button--outline" href="/cycling-trips">Explore all cycling tours</Link>
          </div>
        </div>
      </section>

    </main>
  );
}
