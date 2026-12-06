import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Beginner Mountain Biking Morocco | Guided MTB Tours",
  description:
    "Try beginner-friendly mountain biking in Morocco with guided MTB experiences around Marrakech and the Atlas Mountains. Find routes suited to your cycling experience, fitness and confidence.",
  alternates: {
    canonical: "/beginner-mountain-biking-morocco",
  },
  openGraph: {
    title: "Beginner Mountain Biking Morocco | Mountain Bike Morocco",
    description:
      "Start mountain biking in Morocco with guided rides around Marrakech and the Atlas Mountains. Explore suitable routes based on your experience and confidence.",
    url: "https://mountain-bike-morocco.com/beginner-mountain-biking-morocco",
    siteName: "Mountain Bike Morocco",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
        alt: "Guided mountain biking experience in Morocco's Atlas Mountains",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beginner Mountain Biking Morocco | Mountain Bike Morocco",
    description:
      "Discover guided mountain biking in Morocco, with routes discussed around your experience, fitness and riding confidence.",
    images: ["/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg"],
  },
};

const tours = [
  {
    number: "01",
    duration: "1 day",
    label: "GUIDED MTB · ATLAS MOUNTAINS",
    destination: "MARRAKECH & ATLAS FOOTHILLS",
    title: "Atlas Mountain Bike Day Trip",
    description:
      "Ride the Atlas foothills on a guided day trip, with a route discussed around your cycling experience, fitness and preferred terrain.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/cycling-trips/trip/atlas-mountain-bike-day-trip-1-day",
  },
  {
    number: "02",
    duration: "2 days",
    label: "FAMILY MTB · ATLAS MOUNTAINS",
    destination: "IMLIL & TOUBKAL VALLEY",
    title: "Family-Friendly Atlas MTB Weekend",
    description:
      "Explore the Imlil and Toubkal Valley as a family, with the ride planned around the ages, confidence and experience of everyone taking part.",
    image: "/images/imlil-cycling-adventure-tour.jpeg",
    href: "/cycling-trips/trip/family-friendly-atlas-mtb-weekend-2-day",
  },
  {
    number: "03",
    duration: "3 days",
    label: "SCENIC MTB · HIGH ATLAS",
    destination: "HIGH ATLAS MOUNTAINS",
    title: "Atlas Villages and Gentle Trails",
    description:
      "Ride gentle tracks between High Atlas villages on a guided three-day trip, with daily distances matched to your group's ability.",
    image: "/images/Explore-Atlas-Mountains-bike.jpg",
    href: "/cycling-trips/trip/atlas-villages-and-gentle-trails-3-day",
  },
];

const destinations = [
  {
    title: "Marrakech & Atlas Foothills",
    text:
      "Marrakech is a convenient starting point for discovering mountain biking beyond the city. The surrounding countryside and Atlas foothills offer different landscapes and riding possibilities depending on route conditions, fitness and experience.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/destinations/marrakech",
  },
  {
    title: "Imlil & Toubkal Valley",
    text:
      "Discover the mountain scenery and traditional villages around Imlil and the Toubkal region. A guided route should be selected carefully according to your ability, fitness and the terrain available.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/destinations/imlil",
  },
  {
    title: "High Atlas Mountains",
    text:
      "Experience the landscapes of the High Atlas, from mountain tracks to rural valleys. There are different ways to explore the region, and route difficulty should always be matched to the riders taking part.",
    image: "/images/Explore-Atlas-Mountains-bike.jpg",
    href: "/destinations/atlas-mountains",
  },
];

const faqs = [
  {
    question: "Can beginners go mountain biking in Morocco?",
    answer:
      "Yes. Beginners can enquire about guided mountain biking experiences in Morocco. The most important step is choosing a route that matches your current fitness, off-road experience and confidence. Not every mountain trail is suitable for a first-time rider, so route selection should be discussed before departure.",
  },
  {
    question: "Do I need previous mountain biking experience?",
    answer:
      "Previous experience is helpful, but the requirements depend on the selected route. Tell us whether you have ridden off-road before, how comfortable you are on uneven surfaces and whether you have experience with descents. This information helps determine which options may be appropriate.",
  },
  {
    question: "Where can beginners go mountain biking near Marrakech?",
    answer:
      "Marrakech provides access to several surrounding riding areas, including parts of the Atlas foothills and mountain regions. The best location depends on your experience, fitness, available time and current trail conditions.",
  },
  {
    question: "Are Atlas Mountain trails suitable for beginners?",
    answer:
      "The Atlas Mountains contain a wide variety of terrain, from easier tracks to steep and technical trails. Not all routes are suitable for beginners. A route should be selected according to your riding ability and the conditions on the day.",
  },
  {
    question: "How fit do I need to be for a beginner MTB tour?",
    answer:
      "A reasonable level of general fitness is useful, particularly when a route includes climbing or longer distances. Requirements vary between trips, so share your usual activity level and any concerns when making an enquiry.",
  },
  {
    question: "Can I book a one-day beginner mountain bike trip?",
    answer:
      "You can enquire about a guided one-day mountain biking experience from Marrakech. Share your available date and riding experience so that suitable route possibilities can be discussed.",
  },
  {
    question: "Can families and children join beginner MTB tours?",
    answer:
      "Some family-focused trips may be suitable, depending on the ages, cycling experience and confidence of everyone taking part. Children should have suitable bikes and protective equipment, and the route must be appropriate for the youngest or least experienced rider.",
  },
  {
    question: "What equipment do I need for beginner mountain biking?",
    answer:
      "A suitable mountain bike, correctly fitted helmet, comfortable cycling clothing, gloves, water and appropriate footwear are important. The specific bike and equipment requirements depend on the selected route. Confirm rental or bike arrangements before your trip.",
  },
];

export default function BeginnerMountainBikingMoroccoPage() {
  return (
    <>
      <main className="cycling-listing beginner-mtb-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg"
            alt="Guided mountain biking in the Atlas Mountains near Marrakech"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />

          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">
              BEGINNER MTB · GUIDED RIDING · MOROCCO
            </p>

            <h1>Beginner Mountain Biking in Morocco</h1>

            <p className="cl-hero__intro">
              Discover mountain biking in Morocco with a guided
              experience suited to your cycling background and
              confidence. From the countryside around Marrakech
              to the mountain landscapes of the High Atlas, explore
              different riding areas with route options discussed
              around your fitness, experience and preferred terrain.
              Whether you are new to off-road cycling or building
              confidence on mountain trails, start with a route
              appropriate for your level.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "Beginner Mountain Biking in Morocco",
                    request: "booking",
                  },
                }}
              >
                Plan Your MTB Experience
              </Link>

              <Link
                className="cl-button cl-button--outline"
                href="#beginner-mtb-tours"
              >
                Explore MTB Tours
              </Link>
            </div>

            <div className="cl-hero__meta">
              <span>GUIDED MOUNTAIN BIKING</span>
              <span>ROUTES DISCUSSED FOR YOUR LEVEL</span>
              <span>MARRAKECH & ATLAS MOUNTAINS</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">
              START YOUR MTB ADVENTURE
            </p>
            <h2>
              Discover the trails of Morocco, one ride at a time.
            </h2>
          </div>

          <div className="cl-intro__copy">
            <p>
              Mountain biking in Morocco is not only for experienced
              riders. With an appropriate route and suitable guidance,
              it can be a rewarding way to discover the countryside,
              mountain landscapes and traditional villages beyond
              the main tourist routes.
            </p>

            <p>
              Around Marrakech, the Atlas foothills provide access
              to a variety of landscapes and off-road riding
              possibilities. Further into the mountains, areas
              around Imlil and the Toubkal region offer a different
              riding environment, with terrain that can become
              steep and technical.
            </p>

            <p>
              If you are new to mountain biking, it is important
              to be realistic about your fitness and technical
              ability. Share your previous cycling experience,
              confidence on uneven surfaces and expectations so
              that suitable options can be discussed before
              choosing a trip.
            </p>

            <Link className="cl-text-link" href="/cycling-trips/mtb">
              Explore all mountain bike tours <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="beginner-mtb-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  GUIDED MOUNTAIN BIKE EXPERIENCES
                </p>
                <h2>
                  Explore mountain biking tours in Morocco
                </h2>
              </div>

              <p>
                Discover day trips and multi-day riding experiences
                around Marrakech and the Atlas Mountains. Discuss
                your experience and fitness before selecting the
                most appropriate route.
              </p>
            </div>

            <div className="beginner-mtb-page__card-grid">
              {tours.map((tour) => (
                <article className="beginner-mtb-page__card" key={tour.number}>
                  <Link className="beginner-mtb-page__card-image" href={tour.href}>
                    <img
                      src={tour.image}
                      alt={tour.title}
                      loading="lazy"
                    />
                    <span className="beginner-mtb-page__card-badge">{tour.label}</span>
                  </Link>

                  <div className="beginner-mtb-page__card-content">
                    <h3>
                      <Link href={tour.href}>{tour.title}</Link>
                    </h3>

                    <p>{tour.description}</p>

                    <div className="beginner-mtb-page__card-included">
                      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        <path d="m5 10 3.2 3.2L15 6.8" />
                      </svg>
                      <span>Guided mountain bike experience</span>
                    </div>

                    <div className="beginner-mtb-page__card-bottom">
                      <div className="beginner-mtb-page__card-info">
                        <span className="beginner-mtb-page__card-info-label">LOCATION</span>
                        <strong>{tour.destination}</strong>
                        <span className="beginner-mtb-page__card-info-duration">{tour.duration}</span>
                      </div>

                      <div className="beginner-mtb-page__card-actions">
                      <Link
                          className="beginner-mtb-page__card-contact"
                          href={{
                            pathname: "/contact",
                            query: { tour: tour.title, request: "booking" },
                          }}
                          aria-label={`Enquire about ${tour.title}`}
                        >
                          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                            <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
                          </svg>
                        </Link>
                        <Link className="beginner-mtb-page__card-view" href={tour.href}>
                          <span>Explore Tour</span>
                          <span className="beginner-mtb-page__card-arrow" aria-hidden="true">→</span>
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
                BUILD YOUR RIDING CONFIDENCE
              </p>
              <h2>
                The right route makes all the difference.
              </h2>
            </div>

            <div>
              <p>
                Every rider starts somewhere. A suitable mountain
                biking experience should take account of your
                cycling background, fitness and confidence on
                off-road terrain. Some routes may involve loose
                surfaces, steep sections or technical descents,
                so it is important to discuss the difficulty
                honestly before selecting your ride.
              </p>

              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "Beginner Mountain Biking Morocco",
                    request: "booking",
                  },
                }}
              >
                Discuss Your Riding Level
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">
                DISCOVER WHERE TO RIDE
              </p>
              <h2>
                Explore mountain biking destinations around Marrakech.
              </h2>
            </div>

            <p>
              From the countryside near Marrakech to the mountain
              valleys of the High Atlas, discover different settings
              for a guided cycling experience. The right location
              depends on your riding ability and preferred terrain.
            </p>
          </div>

          <div className="beginner-mtb-page__card-grid">
            {destinations.map((destination) => (
              <article className="beginner-mtb-page__card" key={destination.title}>
                <Link
                  className="beginner-mtb-page__card-image"
                  href={destination.href}
                  aria-label={destination.title}
                >
                  <img
                    src={destination.image}
                    alt={destination.title}
                    loading="lazy"
                  />
                  <span className="beginner-mtb-page__region-badge">MTB DESTINATION</span>
                </Link>

                <div className="beginner-mtb-page__region-content">
                  <h3>
                    <Link href={destination.href}>
                      {destination.title}
                    </Link>
                  </h3>

                  <p>{destination.text}</p>

                    <Link
                      className="beginner-mtb-page__region-link"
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
              src="/images/imlil-cycling-adventure-tour.jpeg"
              alt="Cycling through the mountain landscapes around Imlil in Morocco"
              loading="lazy"
            />
          </div>

          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">
              YOUR FIRST MTB EXPERIENCE
            </p>

            <h2>
              Discover Morocco's mountain landscapes at your own pace.
            </h2>

            <p>
              Getting started with mountain biking is about more
              than choosing a destination. The route, surface,
              elevation and length of the ride all influence how
              challenging the experience will be. A guided ride
              should be selected with these factors in mind.
            </p>

            <p>
              The Atlas region offers a varied mountain environment.
              Some tracks are more accessible than others, while
              certain mountain routes include steep climbs, loose
              stones and technical descents. Discussing your
              experience in advance helps establish realistic
              expectations for your trip.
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
                  PREPARE FOR YOUR FIRST MTB RIDE
                </p>
                <h2>
                  What to consider before choosing your mountain bike tour.
                </h2>
              </div>

              <p>
                A good first experience starts with choosing a
                suitable ride. Consider your cycling background,
                physical fitness, equipment and confidence on
                different surfaces before selecting a route.
              </p>
            </div>

            <div className="cl-why-grid">
              <article>
                <span>01</span>
                <h3>Your cycling experience</h3>
                <p>
                  Explain whether you mainly ride on roads,
                  cycle paths, gravel or off-road trails.
                  Previous experience helps when discussing
                  suitable routes.
                </p>
              </article>

              <article>
                <span>02</span>
                <h3>Your fitness level</h3>
                <p>
                  Consider how comfortable you are with
                  longer rides, climbing and spending time
                  cycling on uneven terrain.
                </p>
              </article>

              <article>
                <span>03</span>
                <h3>Your riding confidence</h3>
                <p>
                  Share how comfortable you feel with loose
                  surfaces, uneven tracks, corners and
                  downhill sections.
                </p>
              </article>

              <article>
                <span>04</span>
                <h3>Your equipment</h3>
                <p>
                  Discuss the appropriate mountain bike,
                  helmet and protective equipment for the
                  selected route and riding conditions.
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
                Beginner mountain biking in Morocco: FAQs
              </h2>

              <p>
                Find answers to common questions about starting
                mountain biking in Morocco, including route
                difficulty, fitness, equipment and guided
                experiences around Marrakech and the Atlas
                Mountains. If you are unsure which ride may
                suit you, get in touch with your details.
              </p>

              <Link className="cl-text-link" href="/contact">
                Ask us about beginner MTB tours <span aria-hidden="true">↗</span>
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
            alt="Guided mountain biking adventure in Morocco"
            loading="lazy"
          />

          <div className="cl-final-cta__overlay" />

          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">
              START YOUR MOROCCO MTB ADVENTURE
            </p>

            <h2>
              Ready to discover mountain biking in Morocco?
            </h2>

            <p>
              Tell us about your cycling experience, when you
              are travelling and what kind of ride you have
              in mind. We can discuss suitable guided mountain
              biking options around Marrakech and the Atlas
              Mountains.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{
                  pathname: "/contact",
                  query: {
                    tour: "Beginner Mountain Biking in Morocco",
                    request: "booking",
                  },
                }}
              >
                Plan Your MTB Experience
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
.beginner-mtb-page {
          --beginner-mtb-ink: #202a23;
          --beginner-mtb-muted: #525d54;
          --beginner-mtb-paper: #fbfaf6;
          --beginner-mtb-sand: #f2eee5;
          --beginner-mtb-green: #19392d;
          --beginner-mtb-gold: #e6bd79;
          --beginner-mtb-line: #e8e3d9;
          --beginner-mtb-display: var(--serif, Georgia, serif);
          background: var(--beginner-mtb-paper);
          color: var(--beginner-mtb-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .beginner-mtb-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .beginner-mtb-page .cl-hero__image {
          object-position: center 48%;
        }

        .beginner-mtb-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .beginner-mtb-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .beginner-mtb-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--beginner-mtb-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .beginner-mtb-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .beginner-mtb-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .beginner-mtb-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--beginner-mtb-gold);
        }

        .beginner-mtb-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .beginner-mtb-page .cl-button--gold {
          background: var(--beginner-mtb-gold);
          border-color: var(--beginner-mtb-gold);
          color: var(--beginner-mtb-ink);
        }

        .beginner-mtb-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--beginner-mtb-ink);
        }

        .beginner-mtb-page .cl-button--dark {
          background: var(--beginner-mtb-green);
          color: #fff;
        }

        .beginner-mtb-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--beginner-mtb-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .beginner-mtb-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .beginner-mtb-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .beginner-mtb-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--beginner-mtb-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .beginner-mtb-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--beginner-mtb-line);
        }

        .beginner-mtb-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--beginner-mtb-sand);
        }

        .beginner-mtb-page .cl-dark-band {
          background: var(--beginner-mtb-green);
        }

        .beginner-mtb-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .beginner-mtb-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .beginner-mtb-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .beginner-mtb-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .beginner-mtb-page .beginner-mtb-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .beginner-mtb-page .cl-hero {
            min-height: 580px;
          }

          .beginner-mtb-page .cl-hero__image {
            object-position: 56% center;
          }

          .beginner-mtb-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .beginner-mtb-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .beginner-mtb-page .cl-hero__meta {
            margin-top: 26px;
          }

          .beginner-mtb-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .beginner-mtb-page #beginner-mtb-tours {
          scroll-margin-top: 96px;
        }

        .beginner-mtb-page .beginner-mtb-page__card-grid + .cl-section-heading {
          margin-top: clamp(36px, 6vw, 80px);
        }

        /* TOUR CARDS */

        .beginner-mtb-page .beginner-mtb-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .beginner-mtb-page .beginner-mtb-page__card {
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

        .beginner-mtb-page .beginner-mtb-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .beginner-mtb-page .beginner-mtb-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .beginner-mtb-page .beginner-mtb-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .beginner-mtb-page .beginner-mtb-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .beginner-mtb-page .beginner-mtb-page__card:hover .beginner-mtb-page__card-image img {
          transform: scale(1.055);
        }

        .beginner-mtb-page .beginner-mtb-page__card-badge {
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

        .beginner-mtb-page .beginner-mtb-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .beginner-mtb-page .beginner-mtb-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .beginner-mtb-page .beginner-mtb-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .beginner-mtb-page .beginner-mtb-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .beginner-mtb-page .beginner-mtb-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .beginner-mtb-page .beginner-mtb-page__card-included {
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

        .beginner-mtb-page .beginner-mtb-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .beginner-mtb-page .beginner-mtb-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .beginner-mtb-page .beginner-mtb-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .beginner-mtb-page .beginner-mtb-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .beginner-mtb-page .beginner-mtb-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .beginner-mtb-page .beginner-mtb-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .beginner-mtb-page .beginner-mtb-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .beginner-mtb-page .beginner-mtb-page__card-contact {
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

        .beginner-mtb-page .beginner-mtb-page__card-contact:hover {
          background: #e1eee2;
        }

        .beginner-mtb-page .beginner-mtb-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .beginner-mtb-page .beginner-mtb-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--beginner-mtb-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .beginner-mtb-page .beginner-mtb-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .beginner-mtb-page .beginner-mtb-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .beginner-mtb-page .beginner-mtb-page__card-bottom {
          flex-wrap: wrap;
        }

        .beginner-mtb-page .beginner-mtb-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .beginner-mtb-page .beginner-mtb-page__card-actions {
          flex-wrap: wrap;
        }

        .beginner-mtb-page .beginner-mtb-page__region-badge {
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

        .beginner-mtb-page .beginner-mtb-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .beginner-mtb-page .beginner-mtb-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--beginner-mtb-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .beginner-mtb-page .beginner-mtb-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .beginner-mtb-page .beginner-mtb-page__region-content p {
          margin: 0 0 17px;
          color: var(--beginner-mtb-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .beginner-mtb-page .beginner-mtb-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .beginner-mtb-page :is(.beginner-mtb-page__region-link, .beginner-mtb-page__region-content h3 a):hover {
          color: var(--beginner-mtb-green);
          text-decoration: underline;
        }

        .beginner-mtb-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .beginner-mtb-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .beginner-mtb-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .beginner-mtb-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .beginner-mtb-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .beginner-mtb-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .beginner-mtb-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .beginner-mtb-page :is(.beginner-mtb-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .beginner-mtb-page :is(.beginner-mtb-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .beginner-mtb-page .beginner-mtb-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .beginner-mtb-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .beginner-mtb-page .cl-button,
          .beginner-mtb-page .beginner-mtb-page__card:hover,
          .beginner-mtb-page .beginner-mtb-page__card:hover .beginner-mtb-page__card-image img,
          .beginner-mtb-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
