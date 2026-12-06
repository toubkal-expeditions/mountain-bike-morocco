import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Atlas Mountains MTB Tours | Guided Mountain Biking Morocco",
  description:
    "Explore the Atlas Mountains by mountain bike. Discover guided MTB tours around Imlil and Toubkal, High Atlas singletrack, technical descents and multi-day adventures in Morocco.",
  alternates: {
    canonical: "/atlas-mountains-mtb-tours",
  },
  openGraph: {
    title: "Atlas Mountains MTB Tours | Mountain Bike Morocco",
    description:
      "Ride Morocco's High Atlas on guided mountain bike tours. Explore Imlil, the Toubkal region, remote Berber villages and mountain singletrack on private and multi-day MTB adventures.",
    url: "https://mountain-bike-morocco.com/atlas-mountains-mtb-tours",
    siteName: "Mountain Bike Morocco",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/atlas-mountains-singletrack.jpg",
        alt: "Mountain biking on singletrack trails in the Atlas Mountains",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas Mountains MTB Tours | Mountain Bike Morocco",
    description:
      "Explore the High Atlas by mountain bike, from Imlil and Toubkal trails to multi-day singletrack adventures in Morocco.",
    images: ["/images/atlas-mountains-singletrack.jpg"],
  },
};

const tours = [
  {
    number: "01",
    duration: "5 days",
    label: "ATLAS · ENDURO MTB",
    destination: "HIGH ATLAS MOUNTAINS",
    title: "Atlas Enduro MTB Tour",
    description:
      "Ride technical High Atlas trails, mountain passes and long descents on a guided enduro journey designed for experienced riders.",
    image: "/images/enduro-cycling-expeditions-morocco.jpg",
    href: "/cycling-trips/trip/atlas-enduro-mtb-tour-5-day",
  },
  {
    number: "02",
    duration: "6 days",
    label: "ATLAS · MOUNTAIN CYCLING",
    destination: "HIGH ATLAS MOUNTAINS",
    title: "Atlas Mountains Cycling Tour",
    description:
      "Cycle through Atlas villages, valleys and high passes with a local guide, discovering the region beyond the trail.",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/atlas-mountains-cycling-tour-6-day",
  },
  {
    number: "03",
    duration: "6 days",
    label: "HIGH ATLAS · SINGLETRACK",
    destination: "HIGH ATLAS SINGLETRACK",
    title: "Atlas Singletrack Mountain Bike Tour",
    description:
      "Ride selected Atlas singletrack through remote valleys and Amazigh villages, with stages matched to your group's ability.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
];

const destinations = [
  {
    title: "High Atlas Mountains",
    text:
      "The High Atlas is a varied mountain biking destination, with rocky tracks, remote village paths, mountain passes and challenging descents. Route selection depends on your riding experience, fitness, the season and the condition of the trails.",
    image: "/images/Explore-Atlas-Mountains-bike.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Imlil & Toubkal Valley",
    text:
      "Beneath Mount Toubkal, the Imlil Valley is surrounded by dramatic peaks, terraced fields and traditional Amazigh villages. Its mountain setting offers different riding possibilities, with routes selected according to elevation, trail surfaces and technical ability.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/destinations/imlil",
  },
  {
    title: "Marrakech & Atlas Foothills",
    text:
      "Marrakech is a convenient gateway to the Atlas Mountains and surrounding countryside. Depending on your itinerary, you can travel from the city to the mountain foothills and combine time in Marrakech with guided riding in the surrounding region.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/destinations/marrakech",
  },
];

const faqs = [
  {
    question: "Where are the best places for mountain biking in the Atlas Mountains?",
    answer:
      "The Imlil and Toubkal valleys, the surrounding High Atlas villages and mountain routes all offer different riding experiences. The best area for your trip depends on your preferred terrain, technical ability, fitness, available time and the season.",
  },
  {
    question: "What level of experience do I need for Atlas Mountains MTB tours?",
    answer:
      "The required experience depends on the itinerary. Some mountain tracks may suit recreational off-road riders, while technical singletrack, steep descents and demanding climbs require stronger bike-handling skills and fitness. Share your previous riding experience before selecting a route.",
  },
  {
    question: "When is the best time for mountain biking in the Atlas Mountains?",
    answer:
      "Spring and autumn are popular seasons for many Atlas mountain biking trips, with generally favourable conditions in several riding areas. Weather changes with altitude and location. Lower elevations can be hot in summer, while higher mountain routes may experience cold conditions or snow during winter.",
  },
  {
    question: "Are Atlas Mountains mountain bike tours guided?",
    answer:
      "These MTB adventures are organised around guided riding and local route knowledge. The guiding, support arrangements and itinerary depend on the selected tour and your group's requirements. Contact us to discuss the details before booking.",
  },
  {
    question: "Can I arrange a private Atlas Mountains MTB tour?",
    answer:
      "You can enquire about private mountain biking arrangements for individuals, couples and groups. Provide your preferred dates, group size, riding experience and preferred terrain so the itinerary and practical arrangements can be discussed.",
  },
  {
    question: "Can I start an Atlas Mountains MTB tour from Marrakech?",
    answer:
      "Yes. Marrakech is a common starting point for mountain biking journeys into the High Atlas. Travel time and transfer arrangements depend on the selected riding area, route and itinerary.",
  },
  {
    question: "Can I bring my own mountain bike?",
    answer:
      "You can discuss travelling with your own mountain bike when making an enquiry. Your bike should be suitable for the planned terrain and in good mechanical condition. Remember to confirm bike transport, spare parts and equipment arrangements before travelling.",
  },
  {
    question: "What should I bring for an Atlas Mountains MTB tour?",
    answer:
      "Bring a properly fitting helmet, gloves, suitable riding clothing, cycling shoes and sun protection. Protective equipment should match the terrain and technical difficulty of your chosen route. Depending on the season and altitude, warm layers and waterproof clothing may also be necessary.",
  },
];

export default function AtlasMountainsMtbToursPage() {
  return (
    <>
      <main className="cycling-listing atlas-mtb-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/atlas-mountains-singletrack.jpg"
            alt="Mountain biking on a singletrack trail in Morocco's Atlas Mountains"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />

          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">
              MOUNTAIN BIKING · HIGH ATLAS · MOROCCO
            </p>

            <h1>Atlas Mountains MTB Tours</h1>

            <p className="cl-hero__intro">
              Discover the High Atlas on a guided mountain biking
              adventure in Morocco. Ride mountain singletrack, explore
              remote valleys and traditional Amazigh villages, and
              experience the landscapes around Imlil and Mount Toubkal.
              From technical trail riding to multi-day MTB journeys,
              explore the Atlas on an adventure planned around your
              experience and riding preferences.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "Atlas Mountains MTB Tours",
                    request: "booking",
                  },
                }}
              >
                Plan Your Atlas MTB Adventure
              </Link>

              <Link
                className="cl-button cl-button--outline"
                href="#atlas-mtb-tours"
              >
                Explore MTB Tours
              </Link>
            </div>

            <div className="cl-hero__meta">
              <span>GUIDED MTB ADVENTURES</span>
              <span>HIGH ATLAS SINGLETRACK & MOUNTAIN TRAILS</span>
              <span>PRIVATE TOUR OPTIONS</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">
              RIDE THE HIGH ATLAS
            </p>
            <h2>
              Discover the Atlas Mountains, one trail at a time.
            </h2>
          </div>

          <div className="cl-intro__copy">
            <p>
              The Atlas Mountains are among Morocco's most distinctive
              mountain biking destinations. Rising above the plains of
              Marrakech, the High Atlas combines rugged peaks, mountain
              passes, rocky tracks and traditional villages connected
              by paths that cross the valleys and hillsides.
            </p>

            <p>
              Around Imlil and the Toubkal region, mountain bikers can
              discover varied terrain and dramatic scenery beneath
              North Africa's highest peak. Further across the High Atlas,
              longer journeys offer the opportunity to explore different
              valleys, experience rural mountain life and discover the
              changing character of the region.
            </p>

            <p>
              Choosing the right MTB adventure means considering more
              than distance. Trail difficulty, elevation, daily climbing,
              fitness and seasonal conditions all influence the ride.
              Whether you prefer technical singletrack or a longer
              mountain biking journey, your itinerary should reflect
              your experience and the type of terrain you enjoy.
            </p>

            <Link className="cl-text-link" href="/cycling-trips/mtb">
              Explore all mountain bike tours <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="atlas-mtb-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  GUIDED ATLAS MOUNTAIN BIKE ADVENTURES
                </p>
                <h2>
                  Discover mountain bike tours in the Atlas Mountains
                </h2>
              </div>

              <p>
                Find an Atlas MTB adventure to match your riding style.
                Explore enduro trail riding, a multi-day Atlas cycling
                journey and guided singletrack through the High Atlas.
              </p>
            </div>

            <div className="atlas-mtb-page__card-grid">
              {tours.map((tour) => (
                <article className="atlas-mtb-page__card" key={tour.number}>
                  <Link className="atlas-mtb-page__card-image" href={tour.href}>
                    <img
                      src={tour.image}
                      alt={tour.title}
                      loading="lazy"
                    />
                    <span className="atlas-mtb-page__card-badge">{tour.label}</span>
                  </Link>

                  <div className="atlas-mtb-page__card-content">
                    <h3>
                      <Link href={tour.href}>{tour.title}</Link>
                    </h3>

                    <p>{tour.description}</p>

                    <div className="atlas-mtb-page__card-included">
                      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        <path d="m5 10 3.2 3.2L15 6.8" />
                      </svg>
                      <span>Mountain bike tour</span>
                    </div>

                    <div className="atlas-mtb-page__card-bottom">
                      <div className="atlas-mtb-page__card-info">
                        <span className="atlas-mtb-page__card-info-label">LOCATION</span>
                        <strong>{tour.destination}</strong>
                        <span className="atlas-mtb-page__card-info-duration">{tour.duration}</span>
                      </div>

                      <div className="atlas-mtb-page__card-actions">
                        <Link
                          className="atlas-mtb-page__card-contact"
                          href={{
                            pathname: "/contact",
                            query: { tour: tour.title, request: "booking" },
                          }}
                          aria-label={`Contact us about ${tour.title}`}
                        >
                          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                            <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
                          </svg>
                        </Link>

                        <Link className="atlas-mtb-page__card-view" href={tour.href}>
                          <span>Explore Tour</span>
                          <span className="atlas-mtb-page__card-arrow" aria-hidden="true">→</span>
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
              <p className="cl-eyebrow">
                BEYOND THE ORDINARY
              </p>
              <h2>
                Experience Morocco's High Atlas on two wheels.
              </h2>
            </div>

            <div>
              <p>
                Mountain biking in the Atlas is an opportunity to
                experience a remarkable mountain landscape from a
                different perspective. Follow trails through remote
                valleys, pass traditional settlements and discover
                terrain that changes with every climb and descent.
                From flowing mountain tracks to more demanding technical
                sections, each ride has its own character. The best
                experience begins with choosing routes that suit your
                skills, fitness and expectations.
              </p>

              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "Private Atlas Mountains MTB Tour",
                    request: "booking",
                  },
                }}
              >
                Discuss Your Atlas MTB Trip
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">
                EXPLORE THE RIDING AREAS
              </p>
              <h2>
                Discover the mountain biking regions of the Atlas.
              </h2>
            </div>

            <p>
              The High Atlas covers a wide area, with different
              landscapes and riding conditions from one valley to
              another. Explore the mountain regions around Imlil,
              Toubkal and Marrakech to find the setting that best
              matches your MTB adventure.
            </p>
          </div>

          <div className="atlas-mtb-page__card-grid">
            {destinations.map((destination) => (
              <article className="atlas-mtb-page__card" key={destination.title}>
                <Link
                  className="atlas-mtb-page__card-image"
                  href={destination.href}
                  aria-label={destination.title}
                >
                  <img
                    src={destination.image}
                    alt={destination.title}
                    loading="lazy"
                  />
                  <span className="atlas-mtb-page__region-badge">MTB DESTINATION</span>
                </Link>

                <div className="atlas-mtb-page__region-content">
                  <h3>
                    <Link href={destination.href}>
                      {destination.title}
                    </Link>
                  </h3>

                  <p>{destination.text}</p>

                    <Link
                      className="atlas-mtb-page__region-link"
                      href={destination.href}
                    >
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
              src="/images/singletrack-biking-morocco.jpg"
              alt="Mountain biker riding a trail in the High Atlas Mountains"
              loading="lazy"
            />
          </div>

          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">
              THE ATLAS MOUNTAINS EXPERIENCE
            </p>

            <h2>
              Singletrack, mountain landscapes and traditional villages.
            </h2>

            <p>
              The High Atlas offers a distinctive environment for
              mountain biking. Rocky tracks, remote settlements,
              changing elevations and expansive mountain views create
              a riding experience shaped by the landscape. The character
              of each route depends on its surface, altitude, gradient
              and the valleys it crosses.
            </p>

            <p>
              A successful multi-day trip also needs thoughtful
              planning beyond the riding itself. Daily distances,
              climbing, transfers, rest stops, accommodation and
              support arrangements all contribute to the overall
              experience. Discussing these details in advance helps
              create an itinerary that works for your group.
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
                Atlas mountain trails vary in technical difficulty,
                climbing, distance and terrain. Taking these factors
                into account helps you choose a ride that is both
                rewarding and appropriate for your experience.
              </p>
            </div>

            <div className="cl-why-grid">
              <article>
                <span>01</span>
                <h3>Riding experience</h3>
                <p>
                  Consider your off-road experience, technical skills,
                  confidence on descents and ability to handle
                  changing mountain terrain.
                </p>
              </article>

              <article>
                <span>02</span>
                <h3>Terrain and difficulty</h3>
                <p>
                  Look at trail surfaces, elevation gain, technical
                  sections and daily riding distances before choosing
                  your mountain biking itinerary.
                </p>
              </article>

              <article>
                <span>03</span>
                <h3>Local route knowledge</h3>
                <p>
                  Discuss route conditions, seasonal factors, transfers
                  and the practical arrangements needed for your
                  chosen mountain ride.
                </p>
              </article>

              <article>
                <span>04</span>
                <h3>Private experiences</h3>
                <p>
                  Share your dates, group size and riding preferences
                  to discuss an itinerary that reflects your priorities
                  and travel plans.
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
                Atlas Mountains MTB tours: FAQs
              </h2>

              <p>
                Planning a mountain biking trip in Morocco? Find
                answers to common questions about riding levels,
                seasons, destinations and private tour arrangements.
                If you have a particular route or travel date in mind,
                contact us to discuss your options.
              </p>

              <Link className="cl-text-link" href="/contact">
                Ask us about your Atlas MTB trip <span aria-hidden="true">↗</span>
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
            src="/images/atlas-mountains-singletrack.jpg"
            alt="Mountain biking adventure in Morocco's Atlas Mountains"
            loading="lazy"
          />

          <div className="cl-final-cta__overlay" />

          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">
              YOUR NEXT ATLAS MOUNTAIN BIKE ADVENTURE
            </p>

            <h2>
              Ready to ride the Atlas Mountains?
            </h2>

            <p>
              Tell us when you plan to travel, how you like to ride
              and what kind of mountain biking experience you are
              looking for. Start planning a guided MTB adventure
              through Morocco's High Atlas.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "Atlas Mountains MTB Tours",
                    request: "booking",
                  },
                }}
              >
                Plan Your Atlas MTB Tour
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
.atlas-mtb-page {
          --atlas-mtb-ink: #202a23;
          --atlas-mtb-muted: #525d54;
          --atlas-mtb-paper: #fbfaf6;
          --atlas-mtb-sand: #f2eee5;
          --atlas-mtb-green: #19392d;
          --atlas-mtb-gold: #e6bd79;
          --atlas-mtb-line: #e8e3d9;
          --atlas-mtb-display: var(--serif, Georgia, serif);
          background: var(--atlas-mtb-paper);
          color: var(--atlas-mtb-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .atlas-mtb-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .atlas-mtb-page .cl-hero__image {
          object-position: center 48%;
        }

        .atlas-mtb-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .atlas-mtb-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .atlas-mtb-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--atlas-mtb-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .atlas-mtb-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .atlas-mtb-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .atlas-mtb-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--atlas-mtb-gold);
        }

        .atlas-mtb-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .atlas-mtb-page .cl-button--gold {
          background: var(--atlas-mtb-gold);
          border-color: var(--atlas-mtb-gold);
          color: var(--atlas-mtb-ink);
        }

        .atlas-mtb-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--atlas-mtb-ink);
        }

        .atlas-mtb-page .cl-button--dark {
          background: var(--atlas-mtb-green);
          color: #fff;
        }

        .atlas-mtb-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--atlas-mtb-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .atlas-mtb-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .atlas-mtb-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .atlas-mtb-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--atlas-mtb-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .atlas-mtb-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--atlas-mtb-line);
        }

        .atlas-mtb-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--atlas-mtb-sand);
        }

        .atlas-mtb-page .cl-dark-band {
          background: var(--atlas-mtb-green);
        }

        .atlas-mtb-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .atlas-mtb-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .atlas-mtb-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .atlas-mtb-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .atlas-mtb-page .atlas-mtb-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .atlas-mtb-page .cl-hero {
            min-height: 580px;
          }

          .atlas-mtb-page .cl-hero__image {
            object-position: 56% center;
          }

          .atlas-mtb-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .atlas-mtb-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .atlas-mtb-page .cl-hero__meta {
            margin-top: 26px;
          }

          .atlas-mtb-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .atlas-mtb-page #atlas-mtb-tours {
          scroll-margin-top: 96px;
        }

        .atlas-mtb-page .atlas-mtb-page__card-grid + .cl-section-heading {
          margin-top: clamp(36px, 6vw, 80px);
        }

        /* TOUR CARDS */

        .atlas-mtb-page .atlas-mtb-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .atlas-mtb-page .atlas-mtb-page__card {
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

        .atlas-mtb-page .atlas-mtb-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .atlas-mtb-page .atlas-mtb-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .atlas-mtb-page .atlas-mtb-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .atlas-mtb-page .atlas-mtb-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .atlas-mtb-page .atlas-mtb-page__card:hover .atlas-mtb-page__card-image img {
          transform: scale(1.055);
        }

        .atlas-mtb-page .atlas-mtb-page__card-badge {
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

        .atlas-mtb-page .atlas-mtb-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .atlas-mtb-page .atlas-mtb-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .atlas-mtb-page .atlas-mtb-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .atlas-mtb-page .atlas-mtb-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .atlas-mtb-page .atlas-mtb-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .atlas-mtb-page .atlas-mtb-page__card-included {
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

        .atlas-mtb-page .atlas-mtb-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .atlas-mtb-page .atlas-mtb-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .atlas-mtb-page .atlas-mtb-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .atlas-mtb-page .atlas-mtb-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .atlas-mtb-page .atlas-mtb-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .atlas-mtb-page .atlas-mtb-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .atlas-mtb-page .atlas-mtb-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .atlas-mtb-page .atlas-mtb-page__card-contact {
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

        .atlas-mtb-page .atlas-mtb-page__card-contact:hover {
          background: #e1eee2;
        }

        .atlas-mtb-page .atlas-mtb-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .atlas-mtb-page .atlas-mtb-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--atlas-mtb-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .atlas-mtb-page .atlas-mtb-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .atlas-mtb-page .atlas-mtb-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .atlas-mtb-page .atlas-mtb-page__card-bottom {
          flex-wrap: wrap;
        }

        .atlas-mtb-page .atlas-mtb-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .atlas-mtb-page .atlas-mtb-page__card-actions {
          flex-wrap: wrap;
        }

        .atlas-mtb-page .atlas-mtb-page__region-badge {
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

        .atlas-mtb-page .atlas-mtb-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .atlas-mtb-page .atlas-mtb-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--atlas-mtb-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .atlas-mtb-page .atlas-mtb-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .atlas-mtb-page .atlas-mtb-page__region-content p {
          margin: 0 0 17px;
          color: var(--atlas-mtb-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .atlas-mtb-page .atlas-mtb-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .atlas-mtb-page :is(.atlas-mtb-page__region-link, .atlas-mtb-page__region-content h3 a):hover {
          color: var(--atlas-mtb-green);
          text-decoration: underline;
        }

        .atlas-mtb-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .atlas-mtb-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .atlas-mtb-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .atlas-mtb-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .atlas-mtb-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .atlas-mtb-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .atlas-mtb-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .atlas-mtb-page :is(.atlas-mtb-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .atlas-mtb-page :is(.atlas-mtb-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .atlas-mtb-page .atlas-mtb-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .atlas-mtb-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .atlas-mtb-page .cl-button,
          .atlas-mtb-page .atlas-mtb-page__card:hover,
          .atlas-mtb-page .atlas-mtb-page__card:hover .atlas-mtb-page__card-image img,
          .atlas-mtb-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
