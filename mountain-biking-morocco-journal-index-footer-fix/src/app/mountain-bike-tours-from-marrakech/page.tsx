import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Mountain Bike Tours from Marrakech | Guided MTB Morocco",
  description:
    "Book a guided mountain bike tour from Marrakech and explore the Atlas Mountains, Imlil Valley and Agafay. Discover private MTB day trips and multi-day cycling adventures in Morocco.",
  alternates: {
    canonical: "/mountain-bike-tours-from-marrakech",
  },
  openGraph: {
    title: "Mountain Bike Tours from Marrakech | Mountain Bike Morocco",
    description:
      "Discover guided mountain bike tours from Marrakech. Explore Atlas Mountain trails, Imlil Valley and Agafay on private MTB day trips and multi-day adventures.",
    url: "https://mountain-bike-morocco.com/mountain-bike-tours-from-marrakech",
    siteName: "Mountain Bike Morocco",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
        alt: "Mountain biking in the Atlas Mountains from Marrakech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mountain Bike Tours from Marrakech | Mountain Bike Morocco",
    description:
      "Ride Morocco's Atlas Mountains on a guided MTB adventure from Marrakech. Explore private day rides and multi-day mountain biking tours.",
    images: ["/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg"],
  },
};

const tours = [
  {
    number: "01",
    duration: "8 days",
    label: "HIGH ATLAS · SINGLETRACK",
    destination: "HIGH ATLAS MOUNTAINS",
    title: "Morocco Singletrack Atlas Mountains",
    description:
      "Spend eight days exploring the mountain trails and landscapes of the High Atlas on a private guided mountain biking adventure. Discover varied terrain, traditional Amazigh villages and rewarding singletrack riding, with the itinerary organised around the group's experience and riding ability.",
    image: "/images/singletrack-biking-morocco.jpg",
    href: "/cycling-trips/trip/morocco-singletrack-atlas-mountains-8-day",
  },
  {
    number: "02",
    duration: "6 days",
    label: "ATLAS · TECHNICAL TRAILS",
    destination: "ATLAS MOUNTAINS",
    title: "Atlas Singletrack Mountain Bike Tour",
    description:
      "Explore the High Atlas on a six-day mountain biking journey through mountain landscapes, rural valleys and selected singletrack trails. The riding programme can be planned around your group's technical ability, fitness, preferred terrain and daily riding expectations.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
  {
    number: "03",
    duration: "Flexible",
    label: "PRIVATE MTB · CUSTOM ROUTE",
    destination: "MARRAKECH & ATLAS",
    title: "Private Mountain Bike Experience from Marrakech",
    description:
      "Prefer to organise your own riding schedule? Enquire about a private mountain biking experience starting from Marrakech. Whether you have a few hours or more time to explore, discuss your riding level, group size and preferred terrain to identify suitable options.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/cycling-trips/mtb",
  },
];

const destinations = [
  {
    title: "High Atlas Mountains",
    text:
      "Discover the mountain scenery of the High Atlas, where rocky tracks, village paths, mountain climbs and descents create a varied riding environment. Routes differ in distance, elevation and technical difficulty, making it important to choose an itinerary that matches your experience and the conditions.",
    image: "/images/Explore-Atlas-Mountains-bike.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Imlil Valley",
    text:
      "Located beneath Mount Toubkal, the Imlil Valley offers a dramatic mountain setting surrounded by traditional Amazigh villages and rugged landscapes. It is an appealing area to explore by mountain bike, with route selection depending on elevation, terrain, technical ability and available time.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/destinations/imlil",
  },
  {
    title: "Agafay Desert",
    text:
      "Experience a different side of Morocco in the rocky landscapes of the Agafay Desert. Its open scenery and dry terrain offer an alternative to the mountain valleys of the Atlas. Riding plans should take account of rocky surfaces, exposure, temperatures and the group's experience.",
    image: "/images/Agafay-desert-morocco.jpg",
    href: "/destinations/agafay-desert",
  },
];

const faqs = [
  {
    question: "Can I book a mountain bike tour starting in Marrakech?",
    answer:
      "Yes. Marrakech is a convenient starting point for guided mountain biking experiences in Morocco. You can enquire about a day ride or a longer adventure in the Atlas Mountains. Your departure arrangements, transfer requirements, riding area and itinerary can be discussed before booking.",
  },
  {
    question: "Where can I go mountain biking from Marrakech?",
    answer:
      "Popular areas to consider include the Atlas foothills, Imlil Valley, the High Atlas Mountains and Agafay Desert. Each destination offers a different landscape and riding experience. The best option depends on your available time, technical ability, preferred terrain and the conditions at the time of your trip.",
  },
  {
    question: "Are mountain bike tours from Marrakech suitable for beginners?",
    answer:
      "Some countryside and less technical routes may suit riders with limited mountain biking experience. However, steep descents, technical singletrack and demanding mountain terrain require greater confidence and ability. Tell us about your experience so that suitable route options can be discussed.",
  },
  {
    question: "What level of mountain biking experience do I need?",
    answer:
      "There is no single level required for every trip. Suitable experience depends on the selected route and its terrain. When enquiring, describe your off-road riding background, climbing fitness, confidence on descents and experience with technical trails. This helps determine which type of adventure is appropriate.",
  },
  {
    question: "When is the best time for mountain biking in the Atlas Mountains?",
    answer:
      "Spring and autumn are generally popular seasons for mountain biking in many parts of the Atlas Mountains, thanks to more moderate temperatures. Conditions can vary considerably with altitude and location. Lower areas can be hot in summer, while higher mountain routes may experience cold weather or snow during winter.",
  },
  {
    question: "Can I arrange a private mountain bike tour?",
    answer:
      "Yes. You can enquire about private mountain biking arrangements for individuals, couples, families and groups. Share your preferred dates, group size, riding experience and the type of terrain you want to explore. The route and practical arrangements can then be discussed around your requirements.",
  },
  {
    question: "Can I bring my own mountain bike?",
    answer:
      "You can discuss bringing your own mountain bike when planning your trip. Your bike should be suitable for the planned terrain and in good mechanical condition. Make sure to confirm bike transport, equipment requirements, spare parts and any support arrangements before travelling.",
  },
  {
    question: "What should I bring for an MTB tour?",
    answer:
      "Bring a properly fitting helmet, gloves, suitable cycling clothing, riding shoes and sun protection. For more technical routes, appropriate protective equipment may also be advisable. Depending on the season, altitude and expected weather, additional layers and waterproof clothing may be useful.",
  },
];

function MarrakechMtbTourCard({ tour }: { tour: (typeof tours)[number] }) {
  const href = tour.href;
  const enquiryHref = {
    pathname: "/contact",
    query: { tour: tour.title, request: "booking" },
  };
  return (
    <article className="marrakech-mtb-guide-page__card">
      <Link href={href} className="marrakech-mtb-guide-page__card-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />

        <span className="marrakech-mtb-guide-page__card-badge">
          {tour.label}
        </span>
      </Link>

      <div className="marrakech-mtb-guide-page__card-content">
        <h3>
          <Link href={href}>{tour.title}</Link>
        </h3>

        <p>{tour.description}</p>

        <div className="marrakech-mtb-guide-page__card-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>Mountain bike tour</span>
        </div>

        <div className="marrakech-mtb-guide-page__card-bottom">
          <div className="marrakech-mtb-guide-page__card-info">
            <span className="marrakech-mtb-guide-page__card-info-label">
              LOCATION
            </span>
            <strong>{tour.destination}</strong>
            {tour.duration && (
              <span className="marrakech-mtb-guide-page__card-info-duration">{tour.duration}</span>
            )}
          </div>

          <div className="marrakech-mtb-guide-page__card-actions">
            <Link
              className="marrakech-mtb-guide-page__card-contact"
              href={enquiryHref}
              aria-label={`Book ${tour.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>

            <Link className="marrakech-mtb-guide-page__card-view" href={href}>
              <span>Explore Tour</span>
              <span className="marrakech-mtb-guide-page__card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function MountainBikeToursFromMarrakechPage() {
  return (
    <>
      <main className="cycling-listing marrakech-cycling-page marrakech-mtb-guide-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg"
            alt="Mountain biking in the Atlas Mountains on a guided trip from Marrakech"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />

          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">
              MOUNTAIN BIKING · MARRAKECH · HIGH ATLAS
            </p>

            <h1>Mountain Bike Tours from Marrakech</h1>

            <p className="cl-hero__intro">
              Discover Morocco beyond the city on a guided mountain
              biking adventure from Marrakech. Ride through the Atlas
              foothills, explore the mountain landscapes around Imlil
              and experience the trails of the High Atlas. From private
              day rides to multi-day singletrack journeys, find a
              mountain biking experience planned around your riding
              ability, preferred terrain and available time.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "Mountain Bike Tours from Marrakech",
                    request: "booking",
                  },
                }}
              >
                Plan Your MTB Adventure
              </Link>

              <Link
                className="cl-button cl-button--outline"
                href="#marrakech-mtb-tours"
              >
                Explore MTB Tours
              </Link>
            </div>

            <div className="cl-hero__meta">
              <span>GUIDED MTB ADVENTURES</span>
              <span>ATLAS SINGLETRACK & MOUNTAIN TRAILS</span>
              <span>PRIVATE TOUR OPTIONS</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">
              YOUR MOUNTAIN BIKE ADVENTURE STARTS HERE
            </p>
            <h2>
              From Marrakech to the trails of the High Atlas.
            </h2>
          </div>

          <div className="cl-intro__copy">
            <p>
              Marrakech is an ideal starting point for exploring
              Morocco by mountain bike. Beyond the city, the
              surroundings open into rural countryside, rocky
              foothills, mountain valleys and traditional Amazigh
              villages. The nearby Atlas Mountains offer a striking
              change of scenery and opportunities to discover
              different types of off-road terrain.
            </p>

            <p>
              Depending on your plans, you can enquire about a
              shorter ride outside Marrakech or a longer mountain
              biking journey through the High Atlas. Some routes
              focus on scenic tracks and countryside riding, while
              others involve significant climbing, technical
              singletrack and demanding descents. Choosing the
              right route is an important part of planning your trip.
            </p>

            <p>
              Our mountain biking experiences can be discussed as
              private trips, with the programme shaped around your
              travel dates, group size, riding ability and preferred
              style of cycling. Whether you are visiting Marrakech
              for a few days or planning a dedicated MTB holiday,
              start by telling us what kind of ride you have in mind.
            </p>

            <Link className="cl-text-link" href="/cycling-trips/mtb">
              Explore all mountain bike tours <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="marrakech-mtb-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  GUIDED MOUNTAIN BIKE ADVENTURES
                </p>
                <h2>
                  Discover mountain bike tours from Marrakech
                </h2>
              </div>

              <p>
                Choose from selected MTB adventures in Morocco,
                including multi-day Atlas singletrack journeys
                and private mountain biking experiences. Compare
                the trips and enquire about the option that best
                matches your riding plans.
              </p>
            </div>

            <div className="marrakech-mtb-guide-page__card-grid">
              {tours.map((tour) => (
                <MarrakechMtbTourCard key={tour.number} tour={tour} />
              ))}
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">
                MORE THAN A CITY CYCLING TRIP
              </p>
              <h2>
                Discover Morocco's mountain landscapes on two wheels.
              </h2>
            </div>

            <div>
              <p>
                A mountain bike tour from Marrakech can take you
                well beyond the familiar city surroundings. Explore
                rural tracks in the foothills, ride through mountain
                valleys or plan a longer journey into the High Atlas.
                Each area offers a different character, from open
                landscapes and village routes to more technical
                mountain trails. The right experience starts with
                matching the route to your skills, fitness and
                expectations.
              </p>

              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "Private Mountain Bike Tour from Marrakech",
                    request: "booking",
                  },
                }}
              >
                Discuss Your MTB Trip
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">
                WHERE TO RIDE
              </p>
              <h2>
                Mountain biking destinations around Marrakech
              </h2>
            </div>

            <p>
              The areas surrounding Marrakech offer a variety
              of landscapes for off-road cycling. Discover the
              mountain scenery of the High Atlas, the villages
              around Imlil and the rocky desert environment of
              Agafay before deciding where you would like to ride.
            </p>
          </div>

          <div className="marrakech-mtb-guide-page__card-grid">
            {destinations.map((region) => (
              <article className="marrakech-mtb-guide-page__card" key={region.title}>
                <Link href={region.href} className="marrakech-mtb-guide-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="marrakech-mtb-guide-page__region-badge">Cycling destination</span>
                </Link>
                <div className="marrakech-mtb-guide-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="marrakech-mtb-guide-page__region-link" href={region.href}>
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
              src="/images/singletrack-mtb-atlas-mountains.jpg"
              alt="Mountain biking on a singletrack trail in the Atlas Mountains"
              loading="lazy"
            />
          </div>

          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">
              THE ATLAS MOUNTAINS EXPERIENCE
            </p>

            <h2>
              Ride beyond the ordinary and discover Morocco's mountain trails.
            </h2>

            <p>
              The High Atlas offers a memorable setting for
              mountain biking, with rugged mountain scenery,
              traditional settlements, rocky tracks and changing
              landscapes. Riding here is about more than distance.
              The character of the trails, the elevation and the
              scenery all contribute to the experience.
            </p>

            <p>
              A well-planned MTB itinerary should balance riding
              time with transfers, rest stops and the practical
              needs of the group. For a multi-day adventure,
              daily distances, accommodation and support
              arrangements should be considered alongside the
              route itself. This helps create a realistic riding
              programme suited to the group.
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
                  PLAN YOUR MOUNTAIN BIKE ADVENTURE
                </p>
                <h2>
                  The right route makes all the difference.
                </h2>
              </div>

              <p>
                Every mountain biking route has its own character.
                Technical difficulty, climbing, distance, surfaces
                and weather conditions all influence the ride.
                Planning around your experience and expectations
                helps identify an appropriate adventure.
              </p>
            </div>

            <div className="cl-why-grid">
              <article>
                <span>01</span>
                <h3>Riding experience</h3>
                <p>
                  Consider your technical skills, confidence on
                  descents and previous off-road riding experience
                  when choosing a route.
                </p>
              </article>

              <article>
                <span>02</span>
                <h3>Terrain and difficulty</h3>
                <p>
                  Think about trail surfaces, elevation, technical
                  sections and daily riding distances before
                  selecting your MTB adventure.
                </p>
              </article>

              <article>
                <span>03</span>
                <h3>Local route planning</h3>
                <p>
                  Take account of transfer times, seasonal
                  conditions, trail accessibility and the
                  practical arrangements needed for your ride.
                </p>
              </article>

              <article>
                <span>04</span>
                <h3>Private experiences</h3>
                <p>
                  Share your travel dates and group details to
                  discuss a mountain biking itinerary organised
                  around your riding priorities.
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
                Mountain bike tours from Marrakech: FAQs
              </h2>

              <p>
                Planning a mountain biking trip in Morocco?
                Find answers to common questions about starting
                from Marrakech, choosing a destination, riding
                ability, seasons and equipment. If you have
                particular dates or a route in mind, contact
                us to discuss your plans.
              </p>

              <Link className="cl-text-link" href="/contact">
                Ask us about your MTB trip <span aria-hidden="true">↗</span>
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
            src="/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg"
            alt="Mountain bike adventure from Marrakech into the Atlas Mountains"
            loading="lazy"
          />

          <div className="cl-final-cta__overlay" />

          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">
              YOUR NEXT MOUNTAIN BIKE ADVENTURE
            </p>

            <h2>
              Ready to explore Morocco by mountain bike?
            </h2>

            <p>
              Tell us when you are travelling, how you like to
              ride and what kind of mountain biking experience
              you are looking for. Share your dates, group size
              and riding level to start planning a guided MTB
              adventure from Marrakech into the Atlas Mountains.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "Mountain Bike Tours from Marrakech",
                    request: "booking",
                  },
                }}
              >
                Plan Your MTB Tour
              </Link>

              <Link
                className="cl-button cl-button--outline"
                href="/cycling-trips/mtb"
              >
                View All MTB Tours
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
        .marrakech-mtb-guide-page {
          --marrakech-mtb-guide-ink: #202a23;
          --marrakech-mtb-guide-muted: #525d54;
          --marrakech-mtb-guide-paper: #fbfaf6;
          --marrakech-mtb-guide-sand: #f2eee5;
          --marrakech-mtb-guide-green: #19392d;
          --marrakech-mtb-guide-gold: #e6bd79;
          --marrakech-mtb-guide-line: #e8e3d9;
          --marrakech-mtb-guide-display: var(--serif, Georgia, serif);
          background: var(--marrakech-mtb-guide-paper);
          color: var(--marrakech-mtb-guide-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .marrakech-mtb-guide-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .marrakech-mtb-guide-page .cl-hero__image {
          object-position: center 48%;
        }

        .marrakech-mtb-guide-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .marrakech-mtb-guide-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .marrakech-mtb-guide-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--marrakech-mtb-guide-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .marrakech-mtb-guide-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .marrakech-mtb-guide-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .marrakech-mtb-guide-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--marrakech-mtb-guide-gold);
        }

        .marrakech-mtb-guide-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .marrakech-mtb-guide-page .cl-button--gold {
          background: var(--marrakech-mtb-guide-gold);
          border-color: var(--marrakech-mtb-guide-gold);
          color: var(--marrakech-mtb-guide-ink);
        }

        .marrakech-mtb-guide-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--marrakech-mtb-guide-ink);
        }

        .marrakech-mtb-guide-page .cl-button--dark {
          background: var(--marrakech-mtb-guide-green);
          color: #fff;
        }

        .marrakech-mtb-guide-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--marrakech-mtb-guide-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .marrakech-mtb-guide-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .marrakech-mtb-guide-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .marrakech-mtb-guide-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--marrakech-mtb-guide-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .marrakech-mtb-guide-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--marrakech-mtb-guide-line);
        }

        .marrakech-mtb-guide-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--marrakech-mtb-guide-sand);
        }

        .marrakech-mtb-guide-page .cl-dark-band {
          background: var(--marrakech-mtb-guide-green);
        }

        .marrakech-mtb-guide-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .marrakech-mtb-guide-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .marrakech-mtb-guide-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .marrakech-mtb-guide-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .marrakech-mtb-guide-page .cl-hero {
            min-height: 580px;
          }

          .marrakech-mtb-guide-page .cl-hero__image {
            object-position: 56% center;
          }

          .marrakech-mtb-guide-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .marrakech-mtb-guide-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .marrakech-mtb-guide-page .cl-hero__meta {
            margin-top: 26px;
          }

          .marrakech-mtb-guide-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .marrakech-mtb-guide-page #marrakech-mtb-tours {
          scroll-margin-top: 96px;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-grid + .cl-section-heading {
          margin-top: clamp(36px, 6vw, 80px);
        }

        /* TOUR CARDS */

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card {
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

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card:hover .marrakech-mtb-guide-page__card-image img {
          transform: scale(1.055);
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-badge {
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

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-included {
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

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-contact {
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

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-contact:hover {
          background: #e1eee2;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--marrakech-mtb-guide-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-bottom {
          flex-wrap: wrap;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-actions {
          flex-wrap: wrap;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__region-badge {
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

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--marrakech-mtb-guide-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__region-content p {
          margin: 0 0 17px;
          color: var(--marrakech-mtb-guide-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .marrakech-mtb-guide-page .marrakech-mtb-guide-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .marrakech-mtb-guide-page :is(.marrakech-mtb-guide-page__region-link, .marrakech-mtb-guide-page__region-content h3 a):hover {
          color: var(--marrakech-mtb-guide-green);
          text-decoration: underline;
        }

        .marrakech-mtb-guide-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .marrakech-mtb-guide-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .marrakech-mtb-guide-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .marrakech-mtb-guide-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .marrakech-mtb-guide-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .marrakech-mtb-guide-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .marrakech-mtb-guide-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .marrakech-mtb-guide-page :is(.marrakech-mtb-guide-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .marrakech-mtb-guide-page :is(.marrakech-mtb-guide-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .marrakech-mtb-guide-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marrakech-mtb-guide-page .cl-button,
          .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card:hover,
          .marrakech-mtb-guide-page .marrakech-mtb-guide-page__card:hover .marrakech-mtb-guide-page__card-image img,
          .marrakech-mtb-guide-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
