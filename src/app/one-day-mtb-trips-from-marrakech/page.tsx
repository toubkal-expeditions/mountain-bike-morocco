
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "One-Day Mountain Bike Trips from Marrakech | Guided MTB Morocco",
  description:
    "Book a guided one-day mountain bike trip from Marrakech and explore the Atlas Mountains, Imlil or nearby countryside. Find an MTB day ride shaped around your experience, preferred terrain and schedule.",
  alternates: {
    canonical: "/one-day-mtb-trips-from-marrakech",
  },
  openGraph: {
    title: "One-Day Mountain Bike Trips from Marrakech | Mountain Bike Morocco",
    description:
      "Ride beyond the city on a guided mountain bike day trip from Marrakech, with possible routes in the Atlas Mountains, Imlil and the surrounding countryside.",
    url: "https://mountain-bike-morocco.com/one-day-mtb-trips-from-marrakech",
    siteName: "Mountain Bike Morocco",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/cycling-tour-from-marrakech.jpg",
        alt: "Mountain biking day trip from Marrakech into the Atlas Mountains",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "One-Day Mountain Bike Trips from Marrakech | Mountain Bike Morocco",
    description:
      "Explore the Atlas foothills and countryside on a guided one-day mountain biking trip from Marrakech.",
    images: ["/images/cycling-tour-from-marrakech.jpg"],
  },
};

const tours = [
  {
    number: "01",
    duration: "1 day",
    label: "GUIDED MTB · HIGH ATLAS",
    destination: "HIGH ATLAS MOUNTAINS",
    title: "High Atlas Mountain Bike Day Trip",
    description:
      "Trade the city for the High Atlas on a guided mountain bike day trip from Marrakech. Ride mountain tracks and varied off-road terrain, with the route discussed around your experience, preferred challenge and time available.",
    image: "/images/biking-in-morocco-day.jpeg",
    href: "/cycling-trips/trip/atlas-mountain-bike-day-trip-1-day",
  },
  {
    number: "02",
    duration: "1 day",
    label: "MTB · MARRAKECH COUNTRYSIDE",
    destination: "MARRAKECH COUNTRYSIDE",
    title: "Marrakech Countryside Family MTB Day Ride",
    description:
      "Explore the countryside beyond Marrakech on a family-focused mountain bike day ride. Discuss the route, pace and terrain in advance so the experience can take account of each rider’s age, confidence and off-road experience.",
    image: "/images/mountain-biking-atlas-mountains.jpg",
    href: "/cycling-trips/trip/marrakech-family-mountain-bike-ride-1-day",
  },
  {
    number: "03",
    duration: "1 day",
    label: "PRIVATE MTB · MOROCCO",
    destination: "MARRAKECH & ATLAS",
    title: "Private MTB Day Trip from Marrakech",
    description:
      "Arrange a private mountain biking day around your group, riding level and preferred terrain. Share how much time you have and what kind of ride you want to experience so suitable options beyond Marrakech can be discussed.",
    image: "/images/atlas-cycling-adventure.jpg",
    href: "/cycling-trips/mtb",
  },
];

const destinations = [
  {
    title: "High Atlas Mountains",
    text:
      "Discover mountain tracks, rural landscapes and traditional villages in the High Atlas. A day trip from Marrakech offers an opportunity to explore the mountains, with the route selected according to your riding ability and current trail conditions.",
    image: "/images/atlas-valley-cycling-morocco.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Imlil & Toubkal Valley",
    text:
      "Explore the mountain scenery and villages around Imlil and the Toubkal region. This area offers a distinctive mountain biking environment, with route difficulty and daily riding plans depending on your experience and conditions.",
    image: "/images/morocco-berber-valley.jpg",
    href: "/destinations/imlil",
  },
  {
    title: "Marrakech & Surrounding Countryside",
    text:
      "Start your cycling day in Marrakech and discover the landscapes beyond the city. Depending on your preferences and available time, different countryside and foothill riding areas can be considered.",
    image: "/images/biking-in-morocco.jpeg",
    href: "/destinations/marrakech",
  },
];

const faqs = [
  {
    question: "Can I go mountain biking from Marrakech for just one day?",
    answer:
      "Yes. You can enquire about guided one-day mountain biking experiences starting from Marrakech. The riding area and route depend on your experience, available time, preferred terrain and practical transfer arrangements.",
  },
  {
    question: "Where can I go mountain biking on a day trip from Marrakech?",
    answer:
      "The Atlas foothills, High Atlas and areas around Imlil are among the destinations to consider. The most suitable option depends on the type of riding you want, your experience and how much time you have available.",
  },
  {
    question: "How long does a one-day MTB trip take?",
    answer:
      "A day trip generally includes the necessary travel arrangements, riding time and return journey to Marrakech. The exact schedule depends on the selected destination, route length, terrain and transfer distance.",
  },
  {
    question: "Are one-day MTB trips suitable for beginners?",
    answer:
      "Some routes may be appropriate for less experienced riders, but not all mountain trails are suitable for beginners. Share your cycling background, fitness and confidence on off-road terrain so that an appropriate route can be discussed.",
  },
  {
    question: "Can experienced riders enjoy a one-day MTB trip?",
    answer:
      "Yes. Experienced riders can discuss routes with more challenging terrain, technical singletrack or longer riding distances, depending on the area and current trail conditions. Share your technical level and riding preferences when enquiring.",
  },
  {
    question: "Are the day trips private or shared?",
    answer:
      "Private arrangements can be discussed for individuals, couples, families and groups. Share your group size and preferred date when making an enquiry so that the available arrangements can be confirmed.",
  },
  {
    question: "Is transport from Marrakech included?",
    answer:
      "Transport arrangements depend on the selected trip. Discuss pickup arrangements, transfers to the riding area and return transport when making your enquiry. Confirm the final inclusions before booking.",
  },
  {
    question: "Can I bring my own mountain bike?",
    answer:
      "You can discuss bringing your own mountain bike when planning your trip. The bike should be suitable for the selected terrain and in good mechanical condition. Bike transport and any equipment requirements should be confirmed in advance.",
  },
];

function OneDayMtbTourCard({ tour }: { tour: (typeof tours)[number] }) {
  const href = tour.href;
  const enquiryHref = {
    pathname: "/contact",
    query: { tour: tour.title, request: "booking" },
  };
  return (
    <article className="one-day-mtb-page__card">
      <Link href={href} className="one-day-mtb-page__card-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />

        <span className="one-day-mtb-page__card-badge">
          {tour.label}
        </span>
      </Link>

      <div className="one-day-mtb-page__card-content">
        <h3>
          <Link href={href}>{tour.title}</Link>
        </h3>

        <p>{tour.description}</p>

        <div className="one-day-mtb-page__card-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>Mountain bike tour</span>
        </div>

        <div className="one-day-mtb-page__card-bottom">
          <div className="one-day-mtb-page__card-info">
            <span className="one-day-mtb-page__card-info-label">
              LOCATION
            </span>
            <strong>{tour.destination}</strong>
            {tour.duration && (
              <span className="one-day-mtb-page__card-info-duration">{tour.duration}</span>
            )}
          </div>

          <div className="one-day-mtb-page__card-actions">
            <Link
              className="one-day-mtb-page__card-contact"
              href={enquiryHref}
              aria-label={`Book ${tour.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>

            <Link className="one-day-mtb-page__card-view" href={href}>
              <span>Explore Tour</span>
              <span className="one-day-mtb-page__card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function OneDayMtbTripsFromMarrakechPage() {
  return (
    <>
      <main className="cycling-listing atlas-mtb-page one-day-mtb-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/cycling-tour-from-marrakech.jpg"
            alt="Mountain biking day trip from Marrakech in the Atlas Mountains"
            fetchPriority="high"
          />

          <div className="cl-hero__shade" />

          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">
              ONE-DAY MTB TRIPS · GUIDED RIDING · MARRAKECH
            </p>

            <h1>One-Day Mountain Bike Trips from Marrakech</h1>

            <p className="cl-hero__intro">
              Discover Morocco by mountain bike on a guided day
              trip from Marrakech. Explore the Atlas foothills,
              mountain valleys and countryside beyond the city
              on a ride planned around your available time,
              preferred terrain and riding experience. Whether
              you are looking for a scenic mountain biking
              experience or a more challenging day on the trails,
              discover the possibilities for a memorable MTB
              adventure in Morocco.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "One-Day MTB Trips from Marrakech",
                    request: "booking",
                  },
                }}
              >
                Plan Your MTB Day Trip
              </Link>

              <Link
                className="cl-button cl-button--outline"
                href="#one-day-mtb-tours"
              >
                Explore Day Trips
              </Link>
            </div>

            <div className="cl-hero__meta">
              <span>GUIDED ONE-DAY MTB ADVENTURES</span>
              <span>STARTING FROM MARRAKECH</span>
              <span>ATLAS MOUNTAINS & COUNTRYSIDE</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">
              DISCOVER MOROCCO BY MTB
            </p>
            <h2>
              Leave the city behind for a day on Morocco’s mountain bike trails.
            </h2>
          </div>

          <div className="cl-intro__copy">
            <p>
              A one-day mountain bike trip from Marrakech is an
              opportunity to discover a different side of Morocco.
              Leave the busy streets behind and explore mountain
              landscapes, rural tracks and traditional villages
              with a guided riding experience.
            </p>

            <p>
              The High Atlas offers a striking setting for
              mountain biking, with changing landscapes and
              different types of terrain. Areas around Imlil
              and the Toubkal region provide access to mountain
              environments where routes can vary considerably
              in difficulty and technical character.
            </p>

            <p>
              Whether you are visiting Marrakech for a short
              stay or adding a cycling experience to a longer
              holiday, a day trip can be planned around your
              schedule. Your riding experience, preferred
              terrain and available time all help determine
              which destination and route should be considered.
            </p>

            <Link className="cl-text-link" href="/cycling-trips/mtb">
              Explore mountain bike tours <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="one-day-mtb-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  GUIDED DAY RIDING EXPERIENCES
                </p>
                <h2>
                  Choose a guided MTB day ride from Marrakech
                </h2>
              </div>

              <p>
                Compare day-ride options for the High Atlas,
                Marrakech countryside and private groups. The
                right route depends on your riding experience,
                preferred terrain and available time.
              </p>
            </div>

            <div className="one-day-mtb-page__card-grid">
              {tours.map((tour) => (
                <OneDayMtbTourCard key={tour.number} tour={tour} />
              ))}
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">
                ONE DAY · A NEW PERSPECTIVE
              </p>
              <h2>
                Make the most of a day beyond Marrakech.
              </h2>
            </div>

            <div>
              <p>
                You do not need a multi-day cycling holiday to
                experience Morocco by mountain bike. A carefully
                planned day ride can introduce you to the
                landscapes beyond Marrakech, from rural
                countryside to the foothills and mountain
                valleys of the Atlas. The right itinerary
                depends on your riding level, available time
                and the distance you want to travel.
              </p>

              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "One-Day Mountain Bike Trip from Marrakech",
                    request: "booking",
                  },
                }}
              >
                Discuss Your Day Trip
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">
                CHOOSE YOUR RIDING AREA
              </p>
              <h2>
                Find a riding area for your Marrakech MTB day trip.
              </h2>
            </div>

            <p>
              Discover different landscapes within reach of
              Marrakech, from the mountain scenery of the
              High Atlas to the valleys around Imlil and
              the countryside beyond the city.
            </p>
          </div>

          <div className="one-day-mtb-page__card-grid">
            {destinations.map((region) => (
              <article className="one-day-mtb-page__card" key={region.title}>
                <Link href={region.href} className="one-day-mtb-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="one-day-mtb-page__region-badge">Cycling destination</span>
                </Link>
                <div className="one-day-mtb-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="one-day-mtb-page__region-link" href={region.href}>
                    Explore Destination <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cl-editorial">
          <div className="cl-editorial__image">
            <img
              src="/images/mtb-tour-atlas-mountains.jpg"
              alt="Mountain biking on a trail in Morocco's Atlas Mountains"
              loading="lazy"
            />
          </div>

          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">
              MORE THAN A DAY IN THE CITY
            </p>

            <h2>
              Discover a different side of Morocco on two wheels.
            </h2>

            <p>
              Marrakech is an excellent starting point for
              discovering the landscapes beyond the city.
              A guided mountain bike day trip gives you the
              opportunity to explore a different environment
              and experience Morocco from a new perspective.
            </p>

            <p>
              The riding experience can vary significantly
              depending on the destination. Mountain routes
              may include climbs, loose surfaces and technical
              descents, while other areas offer different
              types of countryside riding. Discussing your
              experience in advance helps identify a suitable
              option for your day.
            </p>

            <Link
              className="cl-button cl-button--dark"
              href="/destinations/atlas-mountains"
            >
              Discover the Atlas Mountains
            </Link>
          </div>
        </section>

        <section className="cl-why">
          <div className="cl-wrap">
            <div className="cl-section-heading cl-section-heading--light">
              <div>
                <p className="cl-eyebrow">
                  PLAN YOUR MTB DAY TRIP
                </p>
                <h2>
                  What makes a great one-day mountain biking experience?
                </h2>
              </div>

              <p>
                A successful day ride starts with the right
                planning. Consider your riding level, available
                time, preferred terrain and the practical
                arrangements needed to reach your chosen
                riding area.
              </p>
            </div>

            <div className="cl-why-grid">
              <article>
                <span>01</span>
                <h3>Your riding experience</h3>
                <p>
                  Share your mountain biking background and
                  technical ability so that suitable route
                  options can be discussed.
                </p>
              </article>

              <article>
                <span>02</span>
                <h3>Your preferred terrain</h3>
                <p>
                  Discuss whether you prefer mountain tracks,
                  singletrack, scenic countryside routes
                  or more technical riding.
                </p>
              </article>

              <article>
                <span>03</span>
                <h3>Your available time</h3>
                <p>
                  Consider your departure time, travel distance
                  and the amount of riding you want to include
                  in your day.
                </p>
              </article>

              <article>
                <span>04</span>
                <h3>Your practical arrangements</h3>
                <p>
                  Discuss transport, bike arrangements,
                  equipment and any additional support
                  required for your trip.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="cl-faq">
          <div className="cl-wrap cl-faq__inner">
            <div className="cl-faq__intro">
              <p className="cl-eyebrow cl-eyebrow--dark">
                GOOD TO KNOW
              </p>

              <h2>
                One-day mountain biking from Marrakech: FAQs
              </h2>

              <p>
                Find answers to common questions about guided
                mountain biking day trips from Marrakech,
                including destinations, route difficulty,
                transport and equipment. If you have a
                particular date or riding experience in mind,
                get in touch with your details.
              </p>

              <Link className="cl-text-link" href="/contact">
                Ask us about a day trip <span aria-hidden="true">↗</span>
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
            src="/images/biking-in-morocco.jpg"
            alt="Mountain biking adventure in the Atlas Mountains from Marrakech"
            loading="lazy"
          />

          <div className="cl-final-cta__overlay" />

          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">
              YOUR MOROCCO MTB DAY TRIP
            </p>

            <h2>
              Plan your one-day mountain bike trip from Marrakech.
            </h2>

            <p>
              Tell us when you are visiting Marrakech, who
              is riding and what kind of mountain biking
              experience you are looking for. Start planning
              a guided day trip into the landscapes beyond
              the city.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "One-Day MTB Trips from Marrakech",
                    request: "booking",
                  },
                }}
              >
                Plan Your MTB Day Trip
              </Link>

              <Link
                className="cl-button cl-button--outline"
                href="/cycling-trips/mtb"
              >
                View Mountain Bike Tours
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
              <span>
                MOUNTAIN BIKE <em>MOROCCO</em>
              </span>
            </Link>

            <p>
              Guided mountain biking, E-MTB, gravel and road cycling
              experiences across Morocco. Discover the landscapes,
              trails and local culture at your own pace.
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
            <Link href="/destinations/imlil">Imlil Valley</Link>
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
          <span>© {2026} Mountain Bike Morocco</span>
          <span>Morocco cycling adventures, thoughtfully planned.</span>
        </div>
      </footer>

      <style>{`
        .one-day-mtb-page {
          --one-day-mtb-ink: #202a23;
          --one-day-mtb-muted: #525d54;
          --one-day-mtb-paper: #fbfaf6;
          --one-day-mtb-sand: #f2eee5;
          --one-day-mtb-green: #19392d;
          --one-day-mtb-gold: #e6bd79;
          --one-day-mtb-line: #e8e3d9;
          --one-day-mtb-display: var(--serif, Georgia, serif);
          background: var(--one-day-mtb-paper);
          color: var(--one-day-mtb-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .one-day-mtb-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .one-day-mtb-page .cl-hero__image {
          object-position: center 48%;
        }

        .one-day-mtb-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .one-day-mtb-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .one-day-mtb-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--one-day-mtb-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .one-day-mtb-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .one-day-mtb-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .one-day-mtb-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--one-day-mtb-gold);
        }

        .one-day-mtb-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .one-day-mtb-page .cl-button--gold {
          background: var(--one-day-mtb-gold);
          border-color: var(--one-day-mtb-gold);
          color: var(--one-day-mtb-ink);
        }

        .one-day-mtb-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--one-day-mtb-ink);
        }

        .one-day-mtb-page .cl-button--dark {
          background: var(--one-day-mtb-green);
          color: #fff;
        }

        .one-day-mtb-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--one-day-mtb-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .one-day-mtb-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .one-day-mtb-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .one-day-mtb-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--one-day-mtb-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .one-day-mtb-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--one-day-mtb-line);
        }

        .one-day-mtb-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--one-day-mtb-sand);
        }

        .one-day-mtb-page .cl-dark-band {
          background: var(--one-day-mtb-green);
        }

        .one-day-mtb-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .one-day-mtb-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .one-day-mtb-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .one-day-mtb-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .one-day-mtb-page .one-day-mtb-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .one-day-mtb-page .cl-hero {
            min-height: 580px;
          }

          .one-day-mtb-page .cl-hero__image {
            object-position: 56% center;
          }

          .one-day-mtb-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .one-day-mtb-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .one-day-mtb-page .cl-hero__meta {
            margin-top: 26px;
          }

          .one-day-mtb-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .one-day-mtb-page #one-day-mtb-tours {
          scroll-margin-top: 96px;
        }

        .one-day-mtb-page .one-day-mtb-page__card-grid + .cl-section-heading {
          margin-top: clamp(36px, 6vw, 80px);
        }

        /* TOUR CARDS */

        .one-day-mtb-page .one-day-mtb-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .one-day-mtb-page .one-day-mtb-page__card {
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

        .one-day-mtb-page .one-day-mtb-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .one-day-mtb-page .one-day-mtb-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .one-day-mtb-page .one-day-mtb-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .one-day-mtb-page .one-day-mtb-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .one-day-mtb-page .one-day-mtb-page__card:hover .one-day-mtb-page__card-image img {
          transform: scale(1.055);
        }

        .one-day-mtb-page .one-day-mtb-page__card-badge {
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

        .one-day-mtb-page .one-day-mtb-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .one-day-mtb-page .one-day-mtb-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .one-day-mtb-page .one-day-mtb-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .one-day-mtb-page .one-day-mtb-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .one-day-mtb-page .one-day-mtb-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .one-day-mtb-page .one-day-mtb-page__card-included {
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

        .one-day-mtb-page .one-day-mtb-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .one-day-mtb-page .one-day-mtb-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .one-day-mtb-page .one-day-mtb-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .one-day-mtb-page .one-day-mtb-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .one-day-mtb-page .one-day-mtb-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .one-day-mtb-page .one-day-mtb-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .one-day-mtb-page .one-day-mtb-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .one-day-mtb-page .one-day-mtb-page__card-contact {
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

        .one-day-mtb-page .one-day-mtb-page__card-contact:hover {
          background: #e1eee2;
        }

        .one-day-mtb-page .one-day-mtb-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .one-day-mtb-page .one-day-mtb-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--one-day-mtb-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .one-day-mtb-page .one-day-mtb-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .one-day-mtb-page .one-day-mtb-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .one-day-mtb-page .one-day-mtb-page__card-bottom {
          flex-wrap: wrap;
        }

        .one-day-mtb-page .one-day-mtb-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .one-day-mtb-page .one-day-mtb-page__card-actions {
          flex-wrap: wrap;
        }

        .one-day-mtb-page .one-day-mtb-page__region-badge {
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

        .one-day-mtb-page .one-day-mtb-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .one-day-mtb-page .one-day-mtb-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--one-day-mtb-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .one-day-mtb-page .one-day-mtb-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .one-day-mtb-page .one-day-mtb-page__region-content p {
          margin: 0 0 17px;
          color: var(--one-day-mtb-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .one-day-mtb-page .one-day-mtb-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .one-day-mtb-page :is(.one-day-mtb-page__region-link, .one-day-mtb-page__region-content h3 a):hover {
          color: var(--one-day-mtb-green);
          text-decoration: underline;
        }

        .one-day-mtb-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .one-day-mtb-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .one-day-mtb-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .one-day-mtb-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .one-day-mtb-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .one-day-mtb-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .one-day-mtb-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .one-day-mtb-page :is(.one-day-mtb-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .one-day-mtb-page :is(.one-day-mtb-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .one-day-mtb-page .one-day-mtb-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .one-day-mtb-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .one-day-mtb-page .cl-button,
          .one-day-mtb-page .one-day-mtb-page__card:hover,
          .one-day-mtb-page .one-day-mtb-page__card:hover .one-day-mtb-page__card-image img,
          .one-day-mtb-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
