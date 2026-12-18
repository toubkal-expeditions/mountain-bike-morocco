import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "High Atlas Cycling Tours | Guided Morocco Trips",
  description:
    "Explore guided MTB, e-bike, gravel and road cycling tours through Morocco’s High Atlas Mountains, from village rides to multi-day trips.",
  alternates: {
    canonical: "/cycling-trips/high-atlas",
  },
  openGraph: {
    title: "High Atlas Cycling Tours | Mountain Bike Morocco",
    description:
      "Discover guided cycling tours across Morocco’s High Atlas Mountains.",
    url: "/cycling-trips/high-atlas",
    type: "website",
  },
};

const tripOptions = [
  {
    "number": "01",
    "duration": "6 days",
    "label": "MTB",
    "title": "Atlas Singletrack Mountain Bike Tour",
    "description": "Ride rocky singletrack and village trails through the High Atlas.",
    "image": "/images/atlas-mountains-cycling-expedition.jpg",
    "href": "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day"
  },
  {
    "number": "02",
    "duration": "2 days",
    "label": "MTB",
    "title": "Atlas Mountains MTB Tour",
    "description": "A short mountain biking escape on Atlas tracks and trails.",
    "image": "/images/mtb-tour-atlas-mountains.jpg",
    "href": "/cycling-trips/trip/2-day-atlas-mountains-mtb-tour"
  },
  {
    "number": "03",
    "duration": "8 days",
    "label": "MTB",
    "title": "Atlas Mountains MTB Expedition",
    "description": "Explore the mountains over eight days of varied riding.",
    "image": "/images/mountain-biking-atlas-mountains-morocco.jpg",
    "href": "/cycling-trips/trip/8-day-atlas-mountains-mtb-tour"
  },
  {
    "number": "04",
    "duration": "5 days",
    "label": "Enduro",
    "title": "Atlas Enduro MTB Tour",
    "description": "Focus on technical descents and rugged mountain trails.",
    "image": "/images/atlas-mountains-cycling-tour-morocco.jpg",
    "href": "/cycling-trips/trip/atlas-enduro-mtb-tour-5-day"
  },
  {
    "number": "05",
    "duration": "5 days",
    "label": "E-MTB",
    "title": "Atlas Villages by E-Bike",
    "description": "Ride between Atlas villages with electric assistance.",
    "image": "/images/atlas_mountain_ebike_tour_3days-6.jpg",
    "href": "/cycling-trips/trip/5-day-atlas-villages-by-ebike"
  },
  {
    "number": "06",
    "duration": "6 days",
    "label": "E-MTB",
    "title": "Atlas Mountains E-Bike Tour",
    "description": "Explore mountain valleys and climbs on an e-bike.",
    "image": "/images/e-bike-tour-atlas-mountains.jpg",
    "href": "/cycling-trips/trip/6-day-ebike-tour-atlas-mountains"
  },
  {
    "number": "07",
    "duration": "3 days",
    "label": "Gravel",
    "title": "Atlas Mountains Gravel Experience",
    "description": "Discover unpaved Atlas roads on a three-day gravel ride.",
    "image": "/images/gravel-cycling-atlas-mountains.jpg",
    "href": "/cycling-trips/trip/atlas-mountains-gravel-experience-3-day"
  },
  {
    "number": "08",
    "duration": "4 days",
    "label": "Gravel",
    "title": "Atlas Mountains Gravel Ride",
    "description": "Spend four days exploring gravel tracks in the Atlas.",
    "image": "/images/gravel-bike-atlas-mountains.JPG",
    "href": "/cycling-trips/trip/atlas-mountains-gravel-ride-4-day"
  },
  {
    "number": "09",
    "duration": "4 days",
    "label": "Road",
    "title": "Atlas Mountains Road Cycling Tour",
    "description": "Ride paved mountain roads and scenic Atlas climbs.",
    "image": "/images/atlas-mountains-road-cycling-tour.jpg",
    "href": "/cycling-trips/trip/atlas-mountains-road-cycling-tour-4-day"
  },
  {
    "number": "10",
    "duration": "6 days",
    "label": "Road",
    "title": "High Atlas Road Cycling Tour",
    "description": "A longer road cycling journey through the High Atlas.",
    "image": "/images/8-Day-Morocco-Cycling-Tour-Atlas-Mountains.jpg",
    "href": "/cycling-trips/trip/high-atlas-road-cycling-tour-6-day"
  },
  {
    "number": "11",
    "duration": "3 days",
    "label": "Village cycling",
    "title": "Atlas Berber Villages Cycling Tour",
    "description": "Discover mountain villages on a three-day cycling journey.",
    "image": "/images/atlas-berber-valley-bike.JPG",
    "href": "/cycling-trips/trip/atlas-berber-villages-cycling-tour-3-day"
  },
  {
    "number": "12",
    "duration": "3 days",
    "label": "MTB",
    "title": "Atlas Biking Expedition",
    "description": "Explore Atlas trails on a compact mountain biking expedition.",
    "image": "/images/singletrack-biking-morocco.jpg",
    "href": "/cycling-trips/trip/atlas-biking-expedition-3-day"
  }
];

const destinations = [
  {
    "title": "High Atlas Mountains",
    "tag": "Mountain trails",
    "text": "Explore mountain tracks, high passes and connected valleys. Choose a route around your climbing experience and the conditions.",
    "image": "/images/atlas-valley-cycling-morocco.jpg",
    "href": "/destinations/atlas-mountains",
    "link": "Explore the destination"
  },
  {
    "title": "Imlil Valley",
    "tag": "Village trails",
    "text": "Ride around the villages and terraced slopes of Imlil, beneath the peaks of the Toubkal massif.",
    "image": "/images/imlil-cycling-adventure-tour.jpeg",
    "href": "/destinations/imlil",
    "link": "Explore Imlil"
  },
  {
    "title": "Ouirgane Valley",
    "tag": "E-bike riding",
    "text": "Discover the red earth and quieter valley tracks around Ouirgane on an electric mountain bike.",
    "image": "/images/ouirgane-valley-ebike-tour.jpg",
    "href": "/cycling-trips/trip/e-bike-day-tour-ouirgane-valley",
    "link": "Explore the Ouirgane ride"
  },
  {
    "title": "Toubkal Region",
    "tag": "High mountain terrain",
    "text": "Explore the landscapes around Toubkal, where steep slopes and mountain paths call for careful route selection.",
    "image": "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    "href": "/destinations/toubkal",
    "link": "Explore Toubkal"
  }
];

const benefits = [
  {
    number: "01",
    title: "Varied Atlas terrain",
    text:
      "Choose mountain trails, gravel tracks or paved roads connecting valleys and Amazigh villages. Access and conditions can change with the season.",
  },
  {
    number: "02",
    title: "Climbs and descents",
    text:
      "Explore varied terrain and rewarding descents on routes selected to match your bike setup, handling skills and comfort on technical ground.",
  },
  {
    number: "03",
    title: "Thoughtful route planning",
    text:
      "Discuss daily distances, elevation, riding difficulty, accommodation and support before confirming the itinerary for your group.",
  },
  {
    number: "04",
    title: "More than the ride",
    text:
      "Make time for mountain scenery, traditional villages, local hospitality and the landscapes that give the High Atlas its distinctive character.",
  },
];

const faqs = [
  {
    question: "What experience do I need to cycle in the High Atlas?",
    answer:
      "It depends on the route and bike. Technical singletrack requires confident mountain bike handling. For road, gravel and e-bike rides, discuss your fitness, distance preferences and comfort with climbs and descents.",
  },
  {
    question: "How long should I plan for the expedition?",
    answer:
      "Options range from short rides to multi-day mountain, e-bike, gravel and road tours. Confirm the riding days, transfers and overnight arrangements for your chosen trip.",
  },
  {
    question: "When is the best time to ride in the High Atlas?",
    answer:
      "Spring and autumn can be suitable for many routes, but conditions vary with altitude and location. Higher trails can experience cold, snow or changing weather, so discuss your intended route before choosing dates.",
  },
  {
    question: "Can I customise the itinerary?",
    answer:
      "You can enquire about a private trip based on your dates, group size, riding experience, preferred terrain and accommodation needs. The final plan should reflect route access and available support.",
  },
  {
    question: "Can I bring my own mountain bike?",
    answer:
      "You can discuss bringing your own bike when enquiring. Consider airline transport rules, transfers, assembly and spare parts. Share your bike type so the arrangements can be reviewed.",
  },
  {
    question: "What should I bring?",
    answer:
      "Bring a suitable helmet, gloves, riding clothing, eye protection, hydration and sun protection. Warm layers and waterproof clothing may be useful depending on the season and altitude. Request a packing list for your confirmed route.",
  },
];

function enquiryHref(request: "details" | "booking" = "details") {
  return `/contact?tour=${encodeURIComponent(
    "High Atlas Cycling Tours"
  )}&destination=${encodeURIComponent(
    "High Atlas Mountains, Morocco"
  )}&request=${request}`;
}

export default function HighAtlasCyclingPage() {
  return (
    <>
      <main className="cycling-listing mtb-page high-atlas-page">
        <style>{`
          .high-atlas-page .cl-region-card {
            display: flex;
            flex-direction: column;
            overflow: hidden;
            border: 1px solid #e9e4da;
            border-radius: 16px;
            background: #fff;
            box-shadow: 0 3px 12px rgba(34,39,31,.045);
            transition: transform .25s ease, box-shadow .25s ease;
          }
          .high-atlas-page .cl-region-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 14px 32px rgba(34,39,31,.11);
          }
          .high-atlas-page .cl-region-card__image-wrap { aspect-ratio: 1.45 / 1; }
          .high-atlas-page .cl-region-card__image-wrap span {
            bottom: 12px;
            left: 12px;
            padding: 6px 10px;
            border-radius: 4px;
            background: #263d30;
            color: #fff;
            font: 700 12px/1.3 Arial, sans-serif;
            text-shadow: none;
          }
          .high-atlas-page .cl-region-card__body {
            display: flex;
            flex: 1;
            flex-direction: column;
            align-items: flex-start;
            padding: 20px;
          }
          .high-atlas-page .cl-region-card__body > p {
            font-size: 15px;
            line-height: 1.6;
          }
          .high-atlas-page .cl-region-card__body > .cl-text-link { margin-top: auto; }
        `}</style>
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/singletrack-cycling-morocco.jpg"
            alt="Mountain biking through the High Atlas Mountains of Morocco"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />
          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">
              MTB · E-MTB · GRAVEL · ROAD
            </p>
            <h1>High Atlas Cycling Tours</h1>
            <p className="cl-hero__intro">
              Explore Morocco’s High Atlas on mountain bikes, e-bikes, gravel bikes
              or road bikes. Ride through mountain valleys and Amazigh villages
              on a trip matched to your experience and travel dates.
            </p>
            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={enquiryHref("booking")}
              >
                Enquire About a Tour
              </Link>
              <Link
                className="cl-button cl-button--outline"
                href="#high-atlas-tours"
              >
                Explore Cycling Tours
              </Link>
            </div>
            <div className="cl-hero__meta">
              <span>HIGH ATLAS CYCLING</span>
              <span>PRIVATE TRIP OPTIONS</span>
              <span>ROUTES TO SUIT YOUR LEVEL</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">
              RIDE THE HIGH ATLAS
            </p>
            <h2>Cycling shaped by the landscape.</h2>
          </div>
          <div className="cl-intro__copy">
            <p>
              The High Atlas offers rocky mountain trails, quiet paved climbs,
              gravel tracks and village roads. The right route depends on
              your bike, your preferred distance and the elevation you want
              to ride each day.
            </p>
            <p>
              Choose technical singletrack and enduro descents, an assisted
              e-bike climb, a gravel valley ride or a road cycling journey.
              Short rides can fit around a Marrakech stay, while multi-day
              tours leave time to explore several valleys.
            </p>
            <p>
              Trail access, weather, altitude and local conditions can affect
              the final itinerary. Distances, elevation, accommodation and
              support should be confirmed for your selected trip before
              booking.
            </p>
            <Link className="cl-text-link" href="/cycling-trips">
              Explore all cycling tours <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="high-atlas-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  CHOOSE YOUR ADVENTURE
                </p>
                <h2>Explore High Atlas cycling tours</h2>
              </div>
              <p>
                Compare mountain biking, E-MTB, gravel and road trips across the Atlas, from short village rides to multi-day expeditions.
              </p>
            </div>

            <div className="cycling-home__tour-grid cycling-home__tour-grid--related">
              {tripOptions.map((tour) => (
                <article className="cycling-home__tour-card english-tour-card" key={tour.number}>
                  <Link href={tour.href} className="cycling-home__tour-image" data-bike-type={tour.label === "E-MTB" ? "emtb" : tour.label === "Gravel" ? "gravel" : tour.label === "Road" ? "road" : "mtb"}>
                    <img src={tour.image} alt={tour.title} loading="lazy" />
                    <span className="cycling-home__tour-badge">{tour.label}</span>
                    <span className="cycling-home__tour-local">Local Guides</span>
                  </Link>
                  <div className="cycling-home__tour-content">
                    <h3><Link href={tour.href}>{tour.title}</Link></h3>
                    <p>{tour.description}</p>
                    <div className="cycling-home__tour-included">
                      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        <path d="m5 10 3.2 3.2L15 6.8" />
                      </svg>
                      <span>Guided Cycling Experience</span>
                    </div>
                    <div className="cycling-home__tour-bottom">
                      <div className="cycling-home__tour-info">
                        <span className="cycling-home__tour-info-label">DURATION</span>
                        <strong>{tour.duration}</strong>
                        <span className="cycling-home__tour-info-duration">High Atlas</span>
                      </div>
                      <div className="cycling-home__tour-actions">
                        <Link
                          className="cycling-home__tour-contact"
                          href={{ pathname: "/contact", query: { tour: tour.title, destination: "High Atlas Mountains, Morocco", request: "booking" } }}
                          aria-label={`Enquire about ${tour.title}`}
                        >
                          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                            <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
                          </svg>
                        </Link>
                        <Link className="cycling-home__tour-view" href={tour.href}>
                          <span>View Tour</span>
                          <span className="cycling-home__tour-arrow" aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">BEYOND THE TRAIL</p>
              <h2>Discover Morocco one mountain valley at a time.</h2>
            </div>
            <div>
              <p>
                A High Atlas cycling trip connects valleys and villages. The
                landscape shifts between mountain ridges, terraced fields,
                traditional villages and wide-open valleys. Between rides,
                there may be time to enjoy local hospitality and experience
                the character of mountain life.
              </p>
              <p>
                Your route should balance riding ambitions with sensible
                daily stages, rest stops and practical logistics. The final
                itinerary should reflect the conditions and arrangements
                agreed for your trip.
              </p>
              <Link
                className="cl-button cl-button--gold"
                href={enquiryHref("details")}
              >
                Discuss Your Route
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap" id="high-atlas-riding-areas">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">
                WHERE TO RIDE
              </p>
              <h2>Where to ride in the High Atlas</h2>
            </div>
            <p>
              From Imlil’s village paths to Ouirgane’s valley tracks, explore the riding areas and find a route that suits your trip.
            </p>
          </div>

          <div className="cl-region-grid">
            {destinations.map((destination) => (
              <article className="cl-region-card" key={destination.title}>
                <Link
                  className="cl-region-card__image-wrap"
                  href={destination.href}
                  aria-label={destination.title}
                >
                  <img
                    src={destination.image}
                    alt={destination.title}
                    loading="lazy"
                  />
                  <span>{destination.tag}</span>
                </Link>
                <div className="cl-region-card__body">
                  <h3>
                    <Link href={destination.href}>
                      {destination.title}
                    </Link>
                  </h3>
                  <p>{destination.text}</p>
                  <Link className="cl-text-link" href={destination.href}>
                    {destination.link} <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cl-editorial">
          <div className="cl-editorial__image">
            <img
              src="/images/Explore-Atlas-Mountains-by-bike.jpg"
              alt="Mountain biking through the rugged Atlas Mountains"
              loading="lazy"
            />
          </div>
          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">
              THE EXPERIENCE
            </p>
            <h2>Discover the trails, villages and quieter side of Morocco.</h2>
            <p>
              A High Atlas mountain biking holiday offers the chance to travel
              through changing landscapes, pause at mountain viewpoints and
              discover rural Morocco beyond the main roads. Depending on the
              route, the journey can combine challenging riding with village
              visits, local hospitality and time to appreciate the scenery.
            </p>
            <p>
              A well-planned itinerary gives attention to daily distances,
              elevation, technical difficulty, recovery time and transfers.
              These practical details are especially important when riding
              remote trails or connecting different valleys. Discussing them
              in advance helps establish realistic stages for your group.
            </p>
            <Link className="cl-button cl-button--dark" href="/about">
              Learn About Our Approach
            </Link>
          </div>
        </section>

        <section className="cl-why">
          <div className="cl-wrap">
            <div className="cl-section-heading cl-section-heading--light">
              <div>
                <p className="cl-eyebrow">WHY PLAN YOUR RIDE WITH US</p>
                <h2>Local insight for your Atlas cycling holiday.</h2>
              </div>
              <p>
                Discuss your bike type, experience, preferred terrain and
                daily riding goals to find a route that suits your group.
              </p>
            </div>

            <div className="cl-why-grid">
              {benefits.map((benefit) => (
                <article key={benefit.number}>
                  <span>{benefit.number}</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cl-faq">
          <div className="cl-wrap cl-faq__inner">
            <div className="cl-faq__intro">
              <p className="cl-eyebrow cl-eyebrow--dark">
                GOOD TO KNOW
              </p>
              <h2>High Atlas cycling: frequently asked questions.</h2>
              <p>
                Find answers to common questions about trail difficulty,
                trip duration, seasonal conditions and preparing for your
                expedition. For advice about a particular journey, contact
                us with your dates and riding preferences.
              </p>
              <Link className="cl-text-link" href="/contact">
                Ask us about your trip <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="cl-faq-list">
              {faqs.map((faq, index) => (
                <details
                  className="cl-faq-item"
                  key={faq.question}
                  open={index === 0}
                >
                  <summary>
                    {faq.question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="cl-final-cta">
          <img
            src="/images/toubkal-cycling-expedition.jpg"
            alt="Cycling landscapes in Morocco’s High Atlas"
            loading="lazy"
          />
          <div className="cl-final-cta__overlay" />
          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">YOUR NEXT CYCLING ADVENTURE</p>
            <h2>Ready to ride the High Atlas?</h2>
            <p>
              Tell us your travel dates, group size, riding experience and
              preferred terrain. We can discuss suitable routes, accommodation,
              transfers and support before you decide on your expedition.
            </p>
            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={enquiryHref("booking")}
              >
                Enquire About a Tour
              </Link>
              <Link
                className="cl-button cl-button--outline"
                href="/cycling-trips"
              >
                Explore MTB Tours
              </Link>
            </div>
          </div>
        </section>
      </main>

    </>
  );
}
