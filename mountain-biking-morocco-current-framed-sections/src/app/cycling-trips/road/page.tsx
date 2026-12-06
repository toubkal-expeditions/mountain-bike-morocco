import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Road Cycling Tours in Morocco | Atlas Mountain Passes & Cycling Holidays",
  description:
    "Discover guided road cycling tours in Morocco, from challenging High Atlas mountain passes to Marrakech, southern landscapes and Atlantic coastal roads. Explore private road cycling holidays and multi-day adventures.",
  alternates: {
    canonical: "/cycling-trips/road",
  },
  openGraph: {
    title: "Road Cycling Tours in Morocco | Mountain Bike Morocco",
    description:
      "Explore Morocco by road bike on guided cycling adventures through the High Atlas, mountain passes, rural valleys and Atlantic coast. Discover private tours and multi-day cycling holidays.",
    url: "https://mountain-bike-morocco.com/cycling-trips/road",
    siteName: "Mountain Bike Morocco",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/road-cycling-tour-morocco.jpg",
        alt: "Road cycling through the High Atlas Mountains in Morocco",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Road Cycling Tours in Morocco | Mountain Bike Morocco",
    description:
      "Guided road cycling holidays across Morocco, featuring Atlas Mountain climbs, scenic roads and multi-day cycling adventures.",
    images: ["/images/road-cycling-tour-morocco.jpg"],
  },
};

type Tour = {
  number: string;
  label: string;
  title: string;
  destination: string;
  duration: string;
  description: string;
  image: string;
  slug: string;
};

const roadTours: Tour[] = [
  {
    number: "01",
    label: "MOUNTAIN PASSES & PANORAMIC CLIMBS",
    title: "High Atlas Road Cycling Tour",
    destination: "HIGH ATLAS MOUNTAINS",
    slug: "high-atlas-road-cycling-tour-6-day",
    duration: "6 days",
    description:
      "Discover the High Atlas on a road cycling journey shaped around long climbs, mountain scenery and quiet stretches of road. The route can link valleys and high viewpoints while leaving time to recover and enjoy the places along the way. Daily distance, elevation gain and transfer requirements should be considered alongside your experience, the season and the group's preferred pace before an itinerary is confirmed.",
    image: "/images/road-cycling-tour-morocco.jpg",
  },
  {
    number: "02",
    label: "CLASSIC CLIMBING & OPEN VIEWS",
    title: "Tizi n'Test Mountain Pass Ride",
    destination: "TIZI N'TEST · HIGH ATLAS",
    slug: "tizi-n-test-mountain-pass-ride-1-day",
    duration: "1 day",
    description:
      "For road cyclists who enjoy sustained climbing and changing mountain scenery, the Tizi n'Test area can be a memorable focus for a ride. Road gradients, descent conditions, weather and traffic need to be considered carefully when planning this kind of route. Choose a realistic distance for the group and allow enough time for breaks, mechanical checks and safe progress across the pass.",
    image: "/images/road-cycling-holiday-tour-morocco.jpg",
  },
  {
    number: "03",
    label: "A ROAD RIDE FROM THE RED CITY",
    title: "Road Cycling from Marrakech",
    destination: "MARRAKECH & FOOTHILLS",
    slug: "road-cycling-from-marrakech-1-day",
    duration: "1 day",
    description:
      "Use Marrakech as a starting point for a road cycling outing into the surrounding countryside and foothills. Depending on the route, a ride can combine rolling roads, rural scenery and views towards the Atlas Mountains. Start times, transfer arrangements, traffic and climbing vary between options, so discuss your preferred distance, fitness and available time before selecting a ride.",
    image: "/images/road-cycling-morocco.jpg",
  },
  {
    number: "04",
    label: "CLIMBS, DESCENTS & MOUNTAIN SCENERY",
    title: "Atlas Mountain Passes Cycling Holiday",
    destination: "ATLAS MOUNTAIN PASSES",
    slug: "atlas-mountain-passes-cycling-holiday-7-day",
    duration: "7 days",
    description:
      "Build a road cycling holiday around the Atlas passes and the valleys that connect them. This style of trip can suit experienced riders who want challenging days, varied elevation and rewarding landscapes, with stages designed around realistic riding time. A practical plan must account for road surfaces, weather at altitude, support vehicles where arranged, accommodation and recovery between demanding rides.",
    image: "/images/road-bike-tour-morocco.jpg",
  },
  {
    number: "05",
    label: "VALLEYS & TRADITIONAL VILLAGES",
    title: "Imlil and Toubkal Road Cycling Escape",
    destination: "IMLIL & TOUBKAL",
    slug: "imlil-and-toubkal-road-cycling-escape-3-day",
    duration: "3 days",
    description:
      "Explore roads and valley approaches around the Imlil and Toubkal region, where mountain views and traditional settlements create a distinctive backdrop for cycling. The route should be planned around the group's climbing ability, road conditions, elevation and available daylight. This can form a shorter escape or one part of a longer Atlas itinerary, depending on your dates and preferred daily mileage.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
  },
  {
    number: "06",
    label: "MOUNTAINS TO SOUTHERN LANDSCAPES",
    title: "Atlas to Sahara Road Cycling Expedition",
    destination: "ATLAS TO SAHARA",
    slug: "atlas-to-sahara-road-cycling-expedition-8-day",
    duration: "8 days",
    description:
      "Connect the mountain landscapes of the Atlas with the drier regions of southern Morocco on a road cycling journey planned around changing scenery and manageable stages. Longer-distance trips require attention to transfer time, elevation, temperature, food, water and accommodation between towns. The final route should reflect the season, riding level and time available, with suitable flexibility for weather or road conditions.",
    image: "/images/8-Day-Morocco-Cycling-Tour-Atlas-Mountains.jpg",
  },
  {
    number: "07",
    label: "COASTAL ROADS & OCEAN AIR",
    title: "Atlantic Coast Road Cycling Tour",
    destination: "ATLANTIC COAST",
    slug: "atlantic-coast-road-cycling-tour-4-day",
    duration: "4 days",
    description:
      "Experience a different side of Morocco on coastal roads around the Atlantic, where ocean views, fishing communities and quieter stretches can offer a contrast to mountain climbing. Wind, road surface, traffic and the length of exposed sections all influence the riding experience. A well-paced itinerary makes room for breaks and local stops rather than focusing only on distance, and should be adapted to the group's experience and travel dates.",
    image: "/images/essaouira-cycling-holiday.jpg",
  },
  {
    number: "08",
    label: "SOUTHERN ROADS & WIDE HORIZONS",
    title: "South Morocco Road Cycling Journey",
    destination: "SOUTHERN MOROCCO",
    slug: "south-morocco-road-cycling-journey-6-day",
    duration: "6 days",
    description:
      "Ride through the wide landscapes of southern Morocco on a road cycling journey that can combine open stretches, dry valleys and traditional settlements. Temperature, water access, distances between services and the amount of climbing need to be considered carefully, particularly on longer stages. Discuss your expected daily mileage and support requirements so the itinerary can be shaped around realistic riding days.",
    image: "/images/south-morocco-cycling-expedition.jpg",
  },
  {
    number: "09",
    label: "YOUR GROUP, YOUR DISTANCE",
    title: "Private Morocco Road Cycling Holiday",
    destination: "YOUR CHOICE OF REGION",
    slug: "private-morocco-road-cycling-holiday-7-day",
    duration: "7 days",
    description:
      "Plan a private road cycling holiday around your preferred dates, group size, climbing goals and daily distances. Your journey might focus on a single region or connect several landscapes if the travel time allows. Share your riding experience, bike setup, accommodation preferences and support expectations so the route, stages and practical arrangements can be discussed before final decisions are made.",
    image: "/images/road-cycling-holiday-morocco.jpg",
  },
];

const destinations = [
  {
    title: "High Atlas Mountains",
    text:
      "The High Atlas offers mountain roads, long climbs and changing elevations. Route selection should consider gradient, road conditions, weather and the group's experience, with appropriate time for recovery between demanding stages.",
    image: "/images/road-cycling-tour-morocco.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Marrakech and the Foothills",
    text:
      "Marrakech can be a convenient starting point for shorter rides and longer road journeys towards the Atlas. Confirm the start point, transfer arrangements, traffic conditions and preferred daily mileage when planning your ride.",
    image: "/images/road-cycling-morocco.jpg",
    href: "/destinations/marrakech",
  },
  {
    title: "Imlil and Toubkal Region",
    text:
      "Mountain approaches around Imlil offer striking scenery and routes shaped by the terrain. Consider elevation, gradients, road surface and changing mountain weather when choosing a ride in this region.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/destinations/imlil-toubkal",
  },
  {
    title: "Atlantic Coast",
    text:
      "Coastal roads offer a different rhythm, with ocean air, open views and communities along the route. Wind, traffic, road conditions and exposed sections should be factored into daily stage planning.",
    image: "/images/essaouira-cycling-holiday.jpg",
    href: "/destinations/atlantic-coast",
  },
];

const faqs = [
  {
    question: "What is road cycling like in Morocco?",
    answer:
      "Road cycling in Morocco can include mountain passes, rolling countryside, open southern roads and coastal routes. The experience varies significantly by region, elevation, road surface and traffic. Share your preferred riding style and daily distance so the route can be discussed around your experience and the conditions expected during your trip.",
  },
  {
    question: "How fit do I need to be for a road cycling holiday?",
    answer:
      "Fitness requirements depend on the distance, climbing, altitude and number of consecutive riding days. A scenic day ride requires a different level of preparation from a journey with long mountain climbs. Be clear about your usual distance, climbing experience and preferred pace when planning an itinerary.",
  },
  {
    question: "When is the best time for road cycling in Morocco?",
    answer:
      "Spring and autumn are often comfortable periods for many routes, but conditions vary by region and elevation. Mountain passes can be cold or affected by changing weather, while lower and southern areas can become very hot in summer. Check conditions for the chosen route and dates before finalising travel plans.",
  },
  {
    question: "Can the route include the Atlas Mountains and the south?",
    answer:
      "A multi-region road cycling holiday can potentially link mountain and southern landscapes, provided there is enough time for transfers and riding days. The itinerary should avoid making daily distances or driving stages too demanding. Share your available dates and priorities to discuss a realistic plan.",
  },
  {
    question: "Can I bring my own road bike?",
    answer:
      "You can discuss travelling with your own road bike when enquiring. Airline policies, packing, transfers, assembly and any spare equipment should be considered in advance. Tell us your bike type and any special requirements so the practical arrangements can be reviewed against the planned route.",
  },
  {
    question: "Are private road cycling tours available?",
    answer:
      "You can enquire about a private ride for a couple, friends, a cycling club or a group travelling together. Useful details include dates, group size, experience, target distances, climbing preferences, bike setup and accommodation expectations. These details help shape an itinerary around your priorities.",
  },
  {
    question: "What should I bring for road cycling in Morocco?",
    answer:
      "Bring a well-maintained bike, helmet, gloves, suitable clothing, eye protection, sun protection, enough water capacity and basic repair equipment. Depending on the season and elevation, extra layers and a lightweight waterproof jacket may be useful. A route-specific packing list should reflect the expected conditions and support arrangements.",
  },
];

function tourDetailHref(slug: string) {
  return `/cycling-trips/trip/${slug}`;
}

function contactHref(tourTitle: string, request: "details" | "booking") {
  return `/contact?tour=${encodeURIComponent(tourTitle)}&request=${request}`;
}

function RoadTourCard({ tour }: { tour: Tour }) {
  const href = tourDetailHref(tour.slug);
  const enquiryHref = contactHref(tour.title, "booking");
  return (
    <article className="road-page__card">
      <Link href={href} className="road-page__card-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />

        <span className="road-page__card-badge">
          {tour.label}
        </span>
      </Link>

      <div className="road-page__card-content">
        <h3>
          <Link href={href}>{tour.title}</Link>
        </h3>

        <p>{tour.description}</p>

        <div className="road-page__card-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>Road cycling · {tour.destination}</span>
        </div>

        <div className="road-page__card-bottom">
          <div className="road-page__card-info">
            <span className="road-page__card-info-label">
              LOCATION
            </span>
            <strong>{tour.destination}</strong>
            {tour.duration && (
              <span className="road-page__card-info-duration">{tour.duration}</span>
            )}
          </div>

          <div className="road-page__card-actions">
            <Link
              className="road-page__card-contact"
              href={enquiryHref}
              aria-label={`Book ${tour.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>

            <Link className="road-page__card-view" href={href}>
              <span>More Details</span>
              <span className="road-page__card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function RoadCyclingToursPage() {
  return (
    <>
      <main className="cycling-listing road-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/road-cycling-tour-morocco.jpg"
            alt="Road cycling through mountain landscapes in Morocco"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />
          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">ROAD CYCLING · MOUNTAIN PASSES · MOROCCO</p>
            <h1>Road Cycling Tours in Morocco</h1>
            <p className="cl-hero__intro">
              Discover Morocco by road bike, from the climbs and mountain passes
              of the Atlas to rural valleys, southern landscapes and Atlantic
              coastal roads. Explore a cycling holiday planned around your
              experience, preferred distance, elevation goals and the kind of
              journey you want to make.
            </p>
            <div className="cl-actions">
              <Link className="cl-button cl-button--gold" href="/contact">
                Plan Your Road Cycling Trip
              </Link>
              <Link className="cl-button cl-button--outline" href="#road-options">
                Explore Road Tours
              </Link>
            </div>
            <div className="cl-hero__meta">
              <span>SCENIC ROADS & CLIMBS</span>
              <span>PRIVATE OPTIONS</span>
              <span>ROUTES TO SUIT YOUR LEVEL</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">RIDE THE OPEN ROAD</p>
            <h2>Mountain passes, quiet valleys and unforgettable Moroccan landscapes.</h2>
          </div>
          <div className="cl-intro__copy">
            <p>
              Morocco offers road cyclists a varied setting for day rides and
              multi-day journeys. The Atlas Mountains bring challenging climbs
              and changing elevations, while the countryside around Marrakech
              provides access to rural roads and foothill scenery. Further south,
              wide horizons and drier landscapes create a different rhythm, and
              the Atlantic coast can offer a contrasting experience by the sea.
            </p>
            <p>
              The best trip is not simply the one with the most kilometres or
              the greatest amount of climbing. Road surface, weather, elevation,
              traffic, recovery time and distances between overnight stops all
              affect how a route feels. Sharing your riding background and
              preferred daily distance early helps make it possible to discuss
              realistic stages and useful support arrangements.
            </p>
            <p>
              Whether you want a focused climbing trip, a relaxed scenic escape
              or a longer journey connecting several regions, the route should
              leave room to enjoy the landscape as well as complete the ride.
            </p>
            <Link className="cl-text-link" href="/cycling-trips">
              Explore all cycling tours <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="road-options">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">CHOOSE YOUR ROAD CYCLING EXPERIENCE</p>
                <h2>Road cycling holidays, mountain climbs and scenic routes</h2>
              </div>
              <p>
                Choose the kind of ride that suits your goals, from a day on the
                roads near Marrakech to a multi-day journey through mountain
                passes or southern landscapes. Each option should be adapted to
                your fitness, available time and preferred daily mileage.
              </p>
            </div>
            <div className="road-page__card-grid">
              {roadTours.map((tour) => (
                <RoadTourCard key={tour.number} tour={tour} />
              ))}
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">YOUR DISTANCE. YOUR CLIMBS. YOUR PACE.</p>
              <h2>Plan a road cycling journey that challenges you in the right way.</h2>
            </div>
            <div>
              <p>
                Route distance alone does not tell the whole story. Elevation,
                road surface, wind, temperature and the number of consecutive
                riding days all influence the demands of a cycling holiday.
                Discuss your usual pace and experience so that the proposed
                stages can be considered realistically, with time for recovery
                and stops along the way.
              </p>
              <Link className="cl-button cl-button--gold" href="/contact">
                Discuss Your Riding Goals
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">WHERE TO RIDE</p>
              <h2>Explore road cycling destinations across Morocco</h2>
            </div>
            <p>
              Each region offers a different character, from high mountain
              climbs to countryside roads and coastal stretches. Consider your
              preferred terrain, available time and the season when choosing
              where to ride.
            </p>
          </div>
          <div className="road-page__card-grid">
            {destinations.map((region) => (
              <article className="road-page__card" key={region.title}>
                <Link href={region.href} className="road-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="road-page__region-badge">Road cycling destination</span>
                </Link>
                <div className="road-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="road-page__region-link" href={region.href}>
                    Explore Region <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cl-editorial">
          <div className="cl-editorial__image">
            <img
              src="/images/road-cycling-holiday-morocco.jpg"
              alt="Road cycling holiday in the Moroccan mountains"
              loading="lazy"
            />
          </div>
          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">MORE THAN THE MILEAGE</p>
            <h2>Ride for the climbs. Stay for the places along the way.</h2>
            <p>
              A memorable road cycling trip is about more than the numbers on a
              route profile. The view from a mountain pass, a break in a village
              and the changing character of the landscape all contribute to the
              experience. Morocco's regions offer a variety of settings for
              cyclists who want to combine focused riding with time to discover
              the places they travel through.
            </p>
            <p>
              Thoughtful planning creates room for both. Consider your daily
              distance alongside elevation, weather, transfer time, recovery
              and accommodation. On longer routes, a sensible stage plan and
              clear support arrangements help the group enjoy the ride without
              rushing through every stop.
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
                <h2>Local insight and practical planning for your road cycling holiday.</h2>
              </div>
              <p>
                Every cyclist has different goals. Clear conversations about
                fitness, climbing experience, daily distance and travel dates
                help shape an itinerary that is more likely to feel rewarding
                and manageable for the group.
              </p>
            </div>
            <div className="cl-why-grid">
              <article>
                <span>01</span>
                <h3>Routes matched to your goals</h3>
                <p>
                  Discuss climbing ambitions, preferred daily mileage and your
                  experience on long road rides before choosing a route.
                </p>
              </article>
              <article>
                <span>02</span>
                <h3>Realistic daily stages</h3>
                <p>
                  Consider elevation, weather, road conditions and recovery time
                  when planning consecutive riding days.
                </p>
              </article>
              <article>
                <span>03</span>
                <h3>Practical trip logistics</h3>
                <p>
                  Discuss accommodation, transfers, bike transport and any
                  support arrangements needed for the itinerary.
                </p>
              </article>
              <article>
                <span>04</span>
                <h3>Space to experience Morocco</h3>
                <p>
                  Leave room for mountain views, village stops, local food and
                  the landscapes that make each region distinctive.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="cl-faq">
          <div className="cl-wrap cl-faq__inner">
            <div className="cl-faq__intro">
              <p className="cl-eyebrow cl-eyebrow--dark">GOOD TO KNOW</p>
              <h2>Road cycling in Morocco: FAQs</h2>
              <p>
                Find answers to common questions about route difficulty, seasons
                and preparing for a road cycling holiday. For route-specific
                advice, contact us with your dates and riding preferences.
              </p>
              <Link className="cl-text-link" href="/contact">
                Ask us about your trip <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="cl-faq-list">
              {faqs.map((faq, index) => (
                <details className="cl-faq-item" key={faq.question} open={index === 0}>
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
            src="/images/7-days-cycling-road-from-marrakech.jpg"
            alt="Road cycling journey starting from Marrakech in Morocco"
            loading="lazy"
          />
          <div className="cl-final-cta__overlay" />
          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">YOUR NEXT ROAD CYCLING ADVENTURE</p>
            <h2>Ready to discover Morocco from the saddle?</h2>
            <p>
              Tell us when you want to travel, how far you like to ride and
              whether your ideal trip focuses on mountain climbs, scenic roads
              or a journey across several regions. We can start a conversation
              about a road cycling holiday shaped around your plans.
            </p>
            <div className="cl-actions">
              <Link className="cl-button cl-button--gold" href="/contact">
                Plan Your Road Cycling Holiday
              </Link>
              <Link className="cl-button cl-button--outline" href="/cycling-trips">
                View All Cycling Tours
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer cycling-listing__footer">
        <div className="page-width footer-grid">
          <div className="footer-brand">
            <Link className="brand" href="/">
              <img
                className="brand__logo"
                src="/images/mountain-bike-morocco-logo.png"
                alt="Mountain Bike Morocco"
              />
              <span>MOUNTAIN BIKE <em>MOROCCO</em></span>
            </Link>
            <p>
              Guided mountain biking, E-MTB, gravel and road cycling experiences
              across Morocco. Discover the landscapes, trails and local culture
              at your own pace.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/cycling-trips">All Cycling Tours</Link>
            <Link href="/cycling-trips/mtb">Mountain Bike Tours</Link>
            <Link href="/cycling-trips/e-mtb">E-MTB Tours</Link>
            <Link href="/cycling-trips/gravel">Gravel Cycling</Link>
            <Link href="/cycling-trips/road">Road Cycling</Link>
          </div>
          <div>
            <h3>Destinations</h3>
            <Link href="/destinations/atlas-mountains">Atlas Mountains</Link>
            <Link href="/destinations/imlil-toubkal">Imlil &amp; Toubkal</Link>
            <Link href="/destinations/marrakech">Marrakech</Link>
            <Link href="/destinations/agafay-desert">Agafay Desert</Link>
            <Link href="/destinations">All Destinations</Link>
          </div>
          <div>
            <h3>Let's Plan</h3>
            <Link href="/about">About Us</Link>
            <Link href="/journal">Journal</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/contact">Plan Your Trip</Link>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2026 Mountain Bike Morocco</span>
          <span>Morocco cycling adventures, thoughtfully planned.</span>
        </div>
      </footer>

      <style>{`
        .road-page {
          --road-ink: #202a23;
          --road-muted: #525d54;
          --road-paper: #fbfaf6;
          --road-sand: #f2eee5;
          --road-green: #19392d;
          --road-gold: #e6bd79;
          --road-line: #e8e3d9;
          --road-display: var(--serif, Georgia, serif);
          background: var(--road-paper);
          color: var(--road-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .road-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .road-page .cl-hero__image {
          object-position: center 48%;
        }

        .road-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .road-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .road-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--road-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .road-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .road-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .road-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--road-gold);
        }

        .road-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .road-page .cl-button--gold {
          background: var(--road-gold);
          border-color: var(--road-gold);
          color: var(--road-ink);
        }

        .road-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--road-ink);
        }

        .road-page .cl-button--dark {
          background: var(--road-green);
          color: #fff;
        }

        .road-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--road-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .road-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .road-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .road-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--road-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .road-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--road-line);
        }

        .road-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--road-sand);
        }

        .road-page .cl-dark-band {
          background: var(--road-green);
        }

        .road-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .road-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .road-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .road-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .road-page .road-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .road-page .cl-hero {
            min-height: 580px;
          }

          .road-page .cl-hero__image {
            object-position: 56% center;
          }

          .road-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .road-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .road-page .cl-hero__meta {
            margin-top: 26px;
          }

          .road-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .road-page #road-options {
          scroll-margin-top: 96px;
        }

        /* TOUR CARDS */

        .road-page .road-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .road-page .road-page__card {
          display: flex;
          min-width: 0;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid #e9e4da;
          border-radius: 16px;
          background: #fff;
          box-shadow: 0 3px 12px rgba(34, 39, 31, .045);
          transition: transform .25s ease, box-shadow .25s ease;
        }

        .road-page .road-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .road-page .road-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .road-page .road-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .road-page .road-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .road-page .road-page__card:hover .road-page__card-image img {
          transform: scale(1.055);
        }

        .road-page .road-page__card-badge {
          position: absolute;
          z-index: 2;
          top: 14px;
          left: 14px;
          max-width: calc(100% - 28px);
          padding: 8px 12px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.65);
          border-radius: 4px;
          background: #fff;
          color: #29382d;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .06em;
          line-height: 1.3;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .road-page .road-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .road-page .road-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .road-page .road-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .road-page .road-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .road-page .road-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .road-page .road-page__card-included {
          display: flex;
          min-height: 36px;
          align-items: center;
          gap: 9px;
          margin: 0 0 17px;
          padding: 8px 11px;
          border: 1px solid #dce9df;
          border-radius: 5px;
          background: #f3f8f2;
          color: #315c3e;
          font-size: 12px;
          font-weight: 700;
          line-height: 1.4;
        }

        .road-page .road-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .road-page .road-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .road-page .road-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .road-page .road-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .road-page .road-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .road-page .road-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .road-page .road-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .road-page .road-page__card-contact {
          display: flex;
          width: 42px;
          height: 44px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border: 1px solid #dce9df;
          border-radius: 7px;
          background: #f3f8f2;
          color: #39744d;
          text-decoration: none;
          transition: background .2s ease;
        }

        .road-page .road-page__card-contact:hover {
          background: #e1eee2;
        }

        .road-page .road-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .road-page .road-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--road-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .road-page .road-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .road-page .road-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .road-page .road-page__card-bottom {
          flex-wrap: wrap;
        }

        .road-page .road-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .road-page .road-page__card-actions {
          flex-wrap: wrap;
        }

        .road-page .road-page__region-badge {
          position: absolute;
          z-index: 2;
          bottom: 15px;
          left: 15px;
          padding: 8px 12px;
          border: 1px solid rgba(255, 255, 255, .25);
          border-radius: 4px;
          background: rgba(35, 57, 43, .92);
          color: #fff;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
          text-transform: uppercase;
        }

        .road-page .road-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .road-page .road-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--road-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .road-page .road-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .road-page .road-page__region-content p {
          margin: 0 0 17px;
          color: var(--road-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .road-page .road-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .road-page :is(.road-page__region-link, .road-page__region-content h3 a):hover {
          color: var(--road-green);
          text-decoration: underline;
        }

        .road-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .road-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .road-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .road-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .road-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .road-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .road-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .road-page :is(.road-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .road-page :is(.road-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .road-page .road-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .road-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .road-page .cl-button,
          .road-page .road-page__card:hover,
          .road-page .road-page__card:hover .road-page__card-image img,
          .road-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
