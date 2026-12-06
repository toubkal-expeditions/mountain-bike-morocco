import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Private Mountain Bike Tours Morocco | Bespoke Guided MTB Adventures",
  description:
    "Book a private mountain bike tour in Morocco. Ride Atlas Mountain trails, Imlil and remote Berber valleys with a guided MTB itinerary tailored to your group, ability and travel dates.",
  alternates: {
    canonical: "/private-mountain-bike-tours-morocco",
  },
  openGraph: {
    title: "Private Mountain Bike Tours Morocco | Mountain Bike Morocco",
    description:
      "Discover private guided mountain biking in Morocco. Explore Atlas Mountain singletrack, Imlil and remote valleys on a tailor-made MTB adventure.",
    url: "https://mountain-bike-morocco.com/private-mountain-bike-tours-morocco",
    siteName: "Mountain Bike Morocco",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/singletrack-biking-morocco.jpg",
        alt: "Private guided mountain biking adventure in Morocco",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Mountain Bike Tours Morocco | Mountain Bike Morocco",
    description:
      "Plan a private guided MTB adventure in Morocco, with routes and itineraries shaped around your group.",
    images: ["/images/singletrack-biking-morocco.jpg"],
  },
};

const tours = [
  {
    number: "01",
    duration: "2–3 days",
    label: "PRIVATE MTB · HIGH ATLAS",
    destination: "HIGH ATLAS MOUNTAINS",
    title: "Private Atlas Mountain Bike Weekend",
    description:
      "Enjoy a private mountain biking escape in the High Atlas. Ride mountain tracks and discover traditional villages and scenic valleys with a route planned around your group's experience, available time and preferred terrain.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/cycling-trips/trip/private-atlas-mountain-bike-weekend-2-to-3-days",
  },
  {
    number: "02",
    duration: "Custom itinerary",
    label: "PRIVATE CYCLING · MOROCCO",
    destination: "MARRAKECH & MOROCCO",
    title: "Private Cycling Holiday from Marrakech",
    description:
      "Begin your private cycling holiday in Marrakech and plan a journey around the riding you want to experience. Discuss your preferred destinations, cycling style and travel dates to create an itinerary for your group.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/cycling-trips/trip/private-cycling-holiday-from-marrakech-custom-itinerary",
  },
  {
    number: "03",
    duration: "Custom itinerary",
    label: "BESPOKE · PRIVATE EXPEDITION",
    destination: "MOROCCO",
    title: "Bespoke Private Cycling Expedition",
    description:
      "Plan a private cycling expedition shaped around your interests and travel plans. Discuss mountain routes, destinations, daily riding and support arrangements to develop a journey that suits your group.",
    image: "/images/Explore-Atlas-Mountains-bike.jpg",
    href: "/cycling-trips/trip/bespoke-private-cycling-expedition-custom-itinerary",
  },
];

const destinations = [
  {
    title: "High Atlas Mountains",
    text:
      "Ride through the High Atlas and discover mountain tracks, remote valleys and traditional Berber villages. Private MTB routes can be considered according to your technical ability, fitness, preferred terrain and the season.",
    image: "/images/Explore-Atlas-Mountains-bike.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Imlil & Toubkal Valley",
    text:
      "Explore the mountain landscapes and villages around Imlil and Mount Toubkal. This area offers a distinctive setting for private guided mountain biking, with route choices depending on trail conditions and rider experience.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/destinations/imlil",
  },
  {
    title: "Marrakech & Atlas Foothills",
    text:
      "Start from Marrakech and head into the surrounding countryside and Atlas foothills. This is a convenient option for a private mountain biking experience combining access from the city with guided riding beyond it.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/destinations/marrakech",
  },
];

const faqs = [
  {
    question: "What is a private mountain bike tour in Morocco?",
    answer:
      "A private mountain bike tour is organised for your own group rather than as a scheduled shared departure. You can discuss the route, riding pace, trip duration and practical arrangements according to your dates, experience and preferences.",
  },
  {
    question: "Can I customise my private MTB itinerary?",
    answer:
      "Yes. You can discuss the riding areas, trip duration, preferred terrain and travel arrangements when making an enquiry. The final itinerary depends on your requirements, the season, trail conditions and available logistics.",
  },
  {
    question: "Where can we go mountain biking on a private tour?",
    answer:
      "The High Atlas, Imlil and the Toubkal region are among the mountain biking areas to consider. Other destinations may also be possible depending on your available time, riding preferences and the type of journey you want to plan.",
  },
  {
    question: "Can private MTB tours start from Marrakech?",
    answer:
      "Yes. Marrakech is a convenient starting point for private mountain biking trips into the Atlas foothills and mountain regions. Transfers and departure arrangements depend on the selected route and itinerary.",
  },
  {
    question: "Are private mountain bike tours suitable for different skill levels?",
    answer:
      "Routes can be discussed according to your group's experience and fitness. Share your technical ability, confidence on descents and previous off-road riding experience so that an appropriate itinerary can be considered.",
  },
  {
    question: "Can couples or small groups book a private MTB tour?",
    answer:
      "You can enquire about private arrangements for individuals, couples, friends and larger groups. Share your group size and preferred dates so the practical arrangements can be discussed.",
  },
  {
    question: "Can we bring our own mountain bikes?",
    answer:
      "You can discuss travelling with your own bikes when making an enquiry. Your bike should be suitable for the planned terrain and in good mechanical condition. Transport, spare parts and equipment requirements should be confirmed before departure.",
  },
  {
    question: "What is included in a private mountain bike tour?",
    answer:
      "Arrangements depend on the selected itinerary. When enquiring, you can discuss guiding, transfers, accommodation, meals, bike arrangements and any additional support required for your group. Confirm the inclusions before booking.",
  },
];

function PrivateMtbTourCard({ tour }: { tour: (typeof tours)[number] }) {
  const href = tour.href;
  const enquiryHref = {
    pathname: "/contact",
    query: { tour: tour.title, request: "booking" },
  };
  return (
    <article className="private-mtb-guide-page__card">
      <Link href={href} className="private-mtb-guide-page__card-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />

        <span className="private-mtb-guide-page__card-badge">
          {tour.label}
        </span>
      </Link>

      <div className="private-mtb-guide-page__card-content">
        <h3>
          <Link href={href}>{tour.title}</Link>
        </h3>

        <p>{tour.description}</p>

        <div className="private-mtb-guide-page__card-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>Mountain bike tour</span>
        </div>

        <div className="private-mtb-guide-page__card-bottom">
          <div className="private-mtb-guide-page__card-info">
            <span className="private-mtb-guide-page__card-info-label">
              LOCATION
            </span>
            <strong>{tour.destination}</strong>
            {tour.duration && (
              <span className="private-mtb-guide-page__card-info-duration">{tour.duration}</span>
            )}
          </div>

          <div className="private-mtb-guide-page__card-actions">
            <Link
              className="private-mtb-guide-page__card-contact"
              href={enquiryHref}
              aria-label={`Book ${tour.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>

            <Link className="private-mtb-guide-page__card-view" href={href}>
              <span>Explore Tour</span>
              <span className="private-mtb-guide-page__card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function PrivateMountainBikeToursMoroccoPage() {
  return (
    <>
      <main className="cycling-listing atlas-mtb-page private-mtb-guide-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/singletrack-biking-morocco.jpg"
            alt="Mountain biker exploring a trail in Morocco's Atlas Mountains"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />

          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">
              PRIVATE MTB · GUIDED RIDING · MOROCCO
            </p>

            <h1>Private Mountain Bike Tours in Morocco</h1>

            <p className="cl-hero__intro">
              Explore Morocco on a private mountain biking adventure
              planned around your group. Ride Atlas Mountain trails,
              discover remote valleys and pass through traditional
              Berber villages with an itinerary shaped by your riding
              experience, preferred terrain and travel dates. Whether
              you are planning a short MTB escape or a longer private
              expedition, discover a more personal way to ride Morocco.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "Private Mountain Bike Tours Morocco",
                    request: "booking",
                  },
                }}
              >
                Plan Your Private MTB Tour
              </Link>

              <Link
                className="cl-button cl-button--outline"
                href="#private-mtb-tours"
              >
                Explore Private Tours
              </Link>
            </div>

            <div className="cl-hero__meta">
              <span>PRIVATE GUIDED MTB ADVENTURES</span>
              <span>TAILOR-MADE RIDING ITINERARIES</span>
              <span>ATLAS MOUNTAINS & MOROCCO</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">
              YOUR OWN MOROCCO MTB ADVENTURE
            </p>
            <h2>
              Discover Morocco by mountain bike, on your own terms.
            </h2>
          </div>

          <div className="cl-intro__copy">
            <p>
              A private mountain bike tour gives you the freedom to
              explore Morocco with your own group and a journey planned
              around your interests. Instead of following a fixed shared
              departure, you can discuss the riding areas, trip duration,
              pace and practical arrangements that suit your plans.
            </p>

            <p>
              The Atlas Mountains provide a varied setting for mountain
              biking, with mountain tracks, singletrack, traditional
              villages and changing landscapes. Around Imlil and the
              Toubkal region, you can discover distinctive mountain
              scenery and consider different routes according to your
              riding experience and the conditions.
            </p>

            <p>
              Whether you are travelling as a couple, a group of friends
              or a private riding party, your itinerary should reflect
              the abilities and expectations of everyone taking part.
              Route difficulty, daily distances, transfers and support
              arrangements can be discussed during the planning process.
            </p>

            <Link className="cl-text-link" href="/cycling-trips/private-groups">
              Explore private cycling experiences <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="private-mtb-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  PRIVATE CYCLING ADVENTURES
                </p>
                <h2>
                  Discover private mountain biking experiences in Morocco
                </h2>
              </div>

              <p>
                Choose from private Atlas Mountain riding escapes and
                tailor-made cycling journeys starting in Marrakech.
                Each option offers an opportunity to discuss the route,
                duration and arrangements around your group.
              </p>
            </div>

            <div className="private-mtb-guide-page__card-grid">
              {tours.map((tour) => (
                <PrivateMtbTourCard key={tour.number} tour={tour} />
              ))}
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">
                YOUR GROUP · YOUR ROUTE
              </p>
              <h2>
                A private cycling experience shaped around you.
              </h2>
            </div>

            <div>
              <p>
                Every riding group has its own ambitions. Some riders
                are looking for technical singletrack and challenging
                mountain descents, while others prefer scenic mountain
                tracks and time to discover rural Morocco. A private
                itinerary gives you the opportunity to discuss the
                riding style, daily distances, pace and travel
                arrangements before confirming your adventure.
              </p>

              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "Private Mountain Bike Tour Morocco",
                    request: "booking",
                  },
                }}
              >
                Discuss Your Private Tour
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
                Explore Morocco's mountain biking destinations.
              </h2>
            </div>

            <p>
              Discover different landscapes for your private MTB
              journey, from the High Atlas mountains to the valleys
              around Imlil and the countryside beyond Marrakech.
            </p>
          </div>

          <div className="private-mtb-guide-page__card-grid">
            {destinations.map((region) => (
              <article className="private-mtb-guide-page__card" key={region.title}>
                <Link href={region.href} className="private-mtb-guide-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="private-mtb-guide-page__region-badge">Cycling destination</span>
                </Link>
                <div className="private-mtb-guide-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="private-mtb-guide-page__region-link" href={region.href}>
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
              src="/images/atlas-mountains-singletrack.jpg"
              alt="Mountain biking through the Atlas Mountains in Morocco"
              loading="lazy"
            />
          </div>

          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">
              THE PRIVATE MTB EXPERIENCE
            </p>

            <h2>
              More freedom to explore, with a journey built around your group.
            </h2>

            <p>
              Private mountain biking in Morocco allows you to experience
              the trails and landscapes at a pace that suits your group.
              Your preferred riding style, technical ability and available
              travel time all help determine which areas and routes are
              appropriate for your adventure.
            </p>

            <p>
              For a multi-day journey, consider daily distances, elevation,
              transfers and accommodation alongside the riding itself.
              Discussing these practical details in advance helps shape
              an itinerary that works for everyone taking part.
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
                  PLAN A PRIVATE MTB ADVENTURE
                </p>
                <h2>
                  The details that shape your private riding experience.
                </h2>
              </div>

              <p>
                A successful private MTB itinerary starts with
                understanding your group. Consider your riding level,
                preferred terrain, travel dates and practical
                requirements before selecting a route.
              </p>
            </div>

            <div className="cl-why-grid">
              <article>
                <span>01</span>
                <h3>Your riding level</h3>
                <p>
                  Share your technical experience, confidence on
                  descents and fitness so suitable routes can
                  be discussed.
                </p>
              </article>

              <article>
                <span>02</span>
                <h3>Your preferred terrain</h3>
                <p>
                  Discuss singletrack, mountain tracks, climbs,
                  descents and the type of riding you want
                  to experience.
                </p>
              </article>

              <article>
                <span>03</span>
                <h3>Your group and dates</h3>
                <p>
                  Share your travel dates, group size and available
                  time to help plan the practical details of
                  your journey.
                </p>
              </article>

              <article>
                <span>04</span>
                <h3>Your private itinerary</h3>
                <p>
                  Discuss destinations, transfers, accommodation
                  and support arrangements for your group's
                  mountain biking adventure.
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
                Private mountain bike tours in Morocco: FAQs
              </h2>

              <p>
                Find answers to common questions about private
                mountain biking in Morocco, including custom
                itineraries, destinations, group arrangements
                and riding levels. If you have a particular
                trip in mind, get in touch with your details.
              </p>

              <Link className="cl-text-link" href="/contact">
                Ask us about a private MTB tour <span aria-hidden="true">↗</span>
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
            src="/images/singletrack-biking-morocco.jpg"
            alt="Private mountain biking adventure in Morocco"
            loading="lazy"
          />

          <div className="cl-final-cta__overlay" />

          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">
              YOUR PRIVATE MOROCCO MTB ADVENTURE
            </p>

            <h2>
              Ready to plan your private mountain bike tour?
            </h2>

            <p>
              Tell us when you are travelling, who is riding
              and what kind of mountain biking experience you
              are looking for. Start planning a private guided
              adventure across Morocco.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "Private Mountain Bike Tours Morocco",
                    request: "booking",
                  },
                }}
              >
                Plan Your Private MTB Tour
              </Link>

              <Link
                className="cl-button cl-button--outline"
                href="/cycling-trips/private-groups"
              >
                View Private Cycling Tours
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
        .private-mtb-guide-page {
          --private-mtb-guide-ink: #202a23;
          --private-mtb-guide-muted: #525d54;
          --private-mtb-guide-paper: #fbfaf6;
          --private-mtb-guide-sand: #f2eee5;
          --private-mtb-guide-green: #19392d;
          --private-mtb-guide-gold: #e6bd79;
          --private-mtb-guide-line: #e8e3d9;
          --private-mtb-guide-display: var(--serif, Georgia, serif);
          background: var(--private-mtb-guide-paper);
          color: var(--private-mtb-guide-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .private-mtb-guide-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .private-mtb-guide-page .cl-hero__image {
          object-position: center 48%;
        }

        .private-mtb-guide-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .private-mtb-guide-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .private-mtb-guide-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--private-mtb-guide-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .private-mtb-guide-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .private-mtb-guide-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .private-mtb-guide-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--private-mtb-guide-gold);
        }

        .private-mtb-guide-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .private-mtb-guide-page .cl-button--gold {
          background: var(--private-mtb-guide-gold);
          border-color: var(--private-mtb-guide-gold);
          color: var(--private-mtb-guide-ink);
        }

        .private-mtb-guide-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--private-mtb-guide-ink);
        }

        .private-mtb-guide-page .cl-button--dark {
          background: var(--private-mtb-guide-green);
          color: #fff;
        }

        .private-mtb-guide-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--private-mtb-guide-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .private-mtb-guide-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .private-mtb-guide-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .private-mtb-guide-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--private-mtb-guide-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .private-mtb-guide-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--private-mtb-guide-line);
        }

        .private-mtb-guide-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--private-mtb-guide-sand);
        }

        .private-mtb-guide-page .cl-dark-band {
          background: var(--private-mtb-guide-green);
        }

        .private-mtb-guide-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .private-mtb-guide-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .private-mtb-guide-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .private-mtb-guide-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .private-mtb-guide-page .cl-hero {
            min-height: 580px;
          }

          .private-mtb-guide-page .cl-hero__image {
            object-position: 56% center;
          }

          .private-mtb-guide-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .private-mtb-guide-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .private-mtb-guide-page .cl-hero__meta {
            margin-top: 26px;
          }

          .private-mtb-guide-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .private-mtb-guide-page #private-mtb-tours {
          scroll-margin-top: 96px;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-grid + .cl-section-heading {
          margin-top: clamp(36px, 6vw, 80px);
        }

        /* TOUR CARDS */

        .private-mtb-guide-page .private-mtb-guide-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card {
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

        .private-mtb-guide-page .private-mtb-guide-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card:hover .private-mtb-guide-page__card-image img {
          transform: scale(1.055);
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-badge {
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

        .private-mtb-guide-page .private-mtb-guide-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-included {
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

        .private-mtb-guide-page .private-mtb-guide-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-contact {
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

        .private-mtb-guide-page .private-mtb-guide-page__card-contact:hover {
          background: #e1eee2;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--private-mtb-guide-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-bottom {
          flex-wrap: wrap;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .private-mtb-guide-page .private-mtb-guide-page__card-actions {
          flex-wrap: wrap;
        }

        .private-mtb-guide-page .private-mtb-guide-page__region-badge {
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

        .private-mtb-guide-page .private-mtb-guide-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .private-mtb-guide-page .private-mtb-guide-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--private-mtb-guide-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .private-mtb-guide-page .private-mtb-guide-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .private-mtb-guide-page .private-mtb-guide-page__region-content p {
          margin: 0 0 17px;
          color: var(--private-mtb-guide-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .private-mtb-guide-page .private-mtb-guide-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .private-mtb-guide-page :is(.private-mtb-guide-page__region-link, .private-mtb-guide-page__region-content h3 a):hover {
          color: var(--private-mtb-guide-green);
          text-decoration: underline;
        }

        .private-mtb-guide-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .private-mtb-guide-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .private-mtb-guide-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .private-mtb-guide-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .private-mtb-guide-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .private-mtb-guide-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .private-mtb-guide-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .private-mtb-guide-page :is(.private-mtb-guide-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .private-mtb-guide-page :is(.private-mtb-guide-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .private-mtb-guide-page .private-mtb-guide-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .private-mtb-guide-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .private-mtb-guide-page .cl-button,
          .private-mtb-guide-page .private-mtb-guide-page__card:hover,
          .private-mtb-guide-page .private-mtb-guide-page__card:hover .private-mtb-guide-page__card-image img,
          .private-mtb-guide-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
