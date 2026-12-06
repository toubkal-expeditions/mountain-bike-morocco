import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enduro MTB Biking Tour Morocco | Atlas Mountains Enduro Adventures",
  description:
    "Discover enduro mountain biking in Morocco's Atlas Mountains. Explore guided enduro tours, technical singletrack, rocky descents and mountain trails around Imlil, Toubkal and the High Atlas.",
  alternates: {
    canonical: "/enduro-mtb-biking-tour-morocco",
  },
  openGraph: {
    title: "Enduro MTB Biking Tour Morocco | Mountain Bike Morocco",
    description:
      "Ride the spectacular trails of Morocco's Atlas Mountains. Discover guided enduro mountain biking adventures, technical descents and private MTB tours around Imlil and Toubkal.",
    url: "https://mountain-bike-morocco.com/enduro-mtb-biking-tour-morocco",
    siteName: "Mountain Bike Morocco",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
        alt: "Enduro mountain biking through the Atlas Mountains of Morocco",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enduro MTB Biking Tour Morocco | Mountain Bike Morocco",
    description:
      "Explore the High Atlas on guided enduro mountain bike adventures, from technical singletrack to rocky mountain descents and remote Berber valleys.",
    images: ["/images/toubkal-imlil-enduro-mtb-expedition.jpg"],
  },
};

const tours = [
  {
    number: "01",
    duration: "5 days",
    label: "HIGH ATLAS · ENDURO RIDING",
    destination: "ATLAS MOUNTAINS",
    title: "Atlas Enduro MTB Tour",
    description:
      "Discover the challenging mountain trails of the High Atlas on an enduro-focused MTB journey. Ride technical sections, rocky paths and rewarding descents around Imlil and the Toubkal region. The itinerary is planned around your riding experience, fitness and preferred technical level, with route choices adapted to the conditions and terrain.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/cycling-trips/trip/atlas-enduro-mtb-tour-5-day",
  },
  {
    number: "02",
    duration: "8 days",
    label: "ATLAS · TECHNICAL SINGLETRACK",
    destination: "IMLIL & TOUBKAL",
    title: "Morocco Singletrack Atlas Mountains",
    description:
      "Spend more time exploring the High Atlas on an extended mountain biking adventure. Discover a variety of mountain trails, technical sections, rocky paths and remote valley routes around Imlil and the Toubkal region. This private guided experience is designed for riders who enjoy challenging terrain, mountain scenery and full days on the bike.",
    image: "/images/atlas-mountains-singletrack.jpg",
    href: "/cycling-trips/trip/morocco-singletrack-atlas-mountains-8-day",
  },
  {
    number: "03",
    duration: "6 days",
    label: "HIGH ATLAS · SINGLETRACK",
    destination: "HIGH ATLAS MOUNTAINS",
    title: "Atlas Singletrack Mountain Bike Tour",
    description:
      "Explore the mountain trails of the High Atlas on a guided MTB journey through spectacular valleys, traditional Berber villages and varied singletrack. Ride around Imlil and the foothills of Mount Toubkal, with routes selected according to your riding experience, fitness and preferred technical level. Enjoy rewarding climbs, flowing descents and memorable mountain scenery.",
    image: "/images/singletrack-biking-morocco.jpg",
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
  {
    number: "04",
    duration: "4 days",
    label: "ATLAS · E-MOUNTAIN BIKING",
    destination: "HIGH ATLAS & IMLIL",
    title: "Atlas Mountains E-Bike Adventure",
    description:
      "Explore the Atlas Mountains by electric mountain bike, covering more terrain while enjoying the spectacular scenery of the mountain valleys. E-MTB routes can combine climbs, village tracks and selected trails, with the daily riding plan adapted to battery range, elevation and trail conditions. A different way to experience the High Atlas and its mountain riding.",
    image: "/images/imlil-cycling-adventure-tour.jpeg",
    href: "/cycling-trips/e-mtb",
  },
];

const destinations = [
  {
    title: "Imlil and Mount Toubkal",
    text:
      "Imlil is one of the best-known mountain villages in the High Atlas and an excellent base for exploring the surrounding landscape by enduro mountain bike. Trails and mountain tracks lead through traditional settlements, terraced fields and dramatic valleys beneath Mount Toubkal. Route selection should consider elevation, technical difficulty and the experience of your group.",
    image: "/images/imlil-cycling-adventure-tour.jpeg",
    href: "/destinations/imlil",
  },
  {
    title: "High Atlas Mountains",
    text:
      "The High Atlas offers a varied enduro riding environment, with rocky tracks, mountain paths, remote valleys and challenging descents. The terrain changes with altitude and location, making route planning important. Riders can experience dramatic scenery and traditional mountain communities while exploring different types of trails.",
    image: "/images/mountain-biking-atlas-mountains-morocco.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Agafay Desert",
    text:
      "South of Marrakech, Agafay offers a different kind of off-road mountain biking experience. Its dry, rocky terrain, open landscapes and rolling tracks create opportunities for riding outside the higher mountain valleys. Routes should be selected with consideration for temperature, water, terrain and the technical ability of the group.",
    image: "/images/Agafay-desert-morocco.jpg",
    href: "/destinations/agafay-desert",
  },
  {
    title: "Marrakech and the Foothills",
    text:
      "The countryside around Marrakech provides access to foothill routes and mountain landscapes towards the High Atlas. It can be a useful starting point for shorter rides or for combining a city stay with an enduro mountain biking holiday. The best route depends on your available time, preferred terrain and transfer arrangements.",
    image: "/images/cycling-tour-from-marrakech.jpg",
    href: "/destinations/marrakech",
  },
];

const faqs = [
  {
    question: "Is Morocco a good destination for enduro mountain biking?",
    answer:
      "Yes. Morocco offers a varied environment for enduro mountain biking, particularly in the Atlas Mountains. The region has rocky mountain tracks, natural singletrack, technical descents, challenging climbs and traditional valley routes. The terrain varies considerably by location and altitude, so the best trails depend on your riding experience, preferred difficulty and the time of year.",
  },
  {
    question: "Where are the best places for enduro MTB in Morocco?",
    answer:
      "Imlil, the Toubkal region and the wider High Atlas offer different areas to explore by enduro mountain bike. The surrounding valleys provide varied terrain, from rocky paths and village tracks to more technical mountain trails and descents. The right starting point depends on your experience and the type of riding you enjoy.",
  },
  {
    question: "What level of experience do I need for an enduro MTB tour?",
    answer:
      "Enduro routes are generally more suitable for experienced mountain bikers who are confident on technical descents and uneven terrain. Some trails include rocky sections, loose surfaces, steep gradients and challenging turns. Your fitness, bike-handling skills and confidence on technical trails should guide route selection.",
  },
  {
    question: "What type of mountain bike should I bring?",
    answer:
      "A well-maintained full-suspension trail or enduro mountain bike is recommended for demanding mountain terrain. Appropriate tyres, reliable brakes, suitable gearing and a suspension setup suited to your riding style are important. Discuss the proposed trails and your bike setup before travelling so that equipment requirements can be checked.",
  },
  {
    question: "When is the best time for enduro mountain biking in Morocco?",
    answer:
      "Spring and autumn are generally popular periods for enduro mountain biking in the Atlas Mountains because temperatures are often more comfortable. Conditions vary with altitude and weather. Higher routes can be cold or affected by snow during winter, while summer temperatures can be demanding at lower elevations. Check the expected conditions for your planned routes and travel dates.",
  },
  {
    question: "Are the Atlas Mountains enduro trails technical?",
    answer:
      "Trail difficulty varies by location. Some routes follow mountain roads and village tracks, while others include rocky singletrack, loose surfaces, steep sections and technical descents. It is important to understand the expected terrain before choosing a tour. Your riding experience and confidence on technical trails should guide route selection.",
  },
  {
    question: "Can I book a private guided enduro mountain biking tour?",
    answer:
      "You can enquire about a private enduro mountain biking experience for yourself, a couple, friends or a group. Share your preferred dates, group size, riding experience, fitness and the type of trails you want to ride. These details help establish a suitable route and the practical support arrangements for your trip.",
  },
  {
    question: "Can I combine enduro riding with local cultural experiences?",
    answer:
      "Yes. Enduro mountain biking in the Atlas Mountains can include time in traditional Berber villages, mountain valleys and local communities. Depending on the itinerary, there may be opportunities to enjoy local food, take breaks at viewpoints and experience the region beyond the trails. The daily schedule should leave enough time for both riding and discovery.",
  },
  {
    question: "Are there enduro routes suitable for intermediate riders?",
    answer:
      "Some routes may suit intermediate riders, depending on their fitness, technical ability and experience on rocky terrain. Other enduro trails include sustained climbs, loose surfaces and more demanding descents. An honest assessment of your ability is important. Discuss the expected trail conditions and daily riding distances before choosing a tour.",
  },
  {
    question: "What should I check before booking an enduro MTB tour?",
    answer:
      "Ask about the daily riding distance, elevation gain, trail difficulty and expected terrain. Confirm the itinerary, accommodation, transfers, bike requirements and support arrangements. It is also useful to understand what is included in the price and how routes may be adjusted if weather or trail conditions change.",
  },
];

function EnduroMtbTourCard({ tour }: { tour: (typeof tours)[number] }) {
  const href = tour.href;
  const enquiryHref = {
    pathname: "/contact",
    query: { tour: tour.title, request: "booking" },
  };
  return (
    <article className="enduro-mtb-page__card">
      <Link href={href} className="enduro-mtb-page__card-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />

        <span className="enduro-mtb-page__card-badge">
          {tour.label}
        </span>
      </Link>

      <div className="enduro-mtb-page__card-content">
        <h3>
          <Link href={href}>{tour.title}</Link>
        </h3>

        <p>{tour.description}</p>

        <div className="enduro-mtb-page__card-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>Enduro MTB · {tour.destination}</span>
        </div>

        <div className="enduro-mtb-page__card-bottom">
          <div className="enduro-mtb-page__card-info">
            <span className="enduro-mtb-page__card-info-label">
              LOCATION
            </span>
            <strong>{tour.destination}</strong>
            {tour.duration && (
              <span className="enduro-mtb-page__card-info-duration">{tour.duration}</span>
            )}
          </div>

          <div className="enduro-mtb-page__card-actions">
            <Link
              className="enduro-mtb-page__card-contact"
              href={enquiryHref}
              aria-label={`Book ${tour.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>

            <Link className="enduro-mtb-page__card-view" href={href}>
              <span>More Details</span>
              <span className="enduro-mtb-page__card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function EnduroMtbBikingTourMoroccoPage() {
  return (
    <>
      <main className="cycling-listing gravel-page enduro-mtb-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/toubkal-imlil-enduro-mtb-expedition.jpg"
            alt="Enduro mountain biking through the spectacular Atlas Mountains of Morocco"
            fetchPriority="high"
          />

          <div className="cl-hero__shade" />

          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">
              ENDURO MOUNTAIN BIKING · HIGH ATLAS · MOROCCO
            </p>

            <h1>Enduro MTB Biking Tour Morocco</h1>

            <p className="cl-hero__intro">
              Discover the technical trails and spectacular descents
              of Morocco's Atlas Mountains. Ride rocky mountain paths,
              natural singletrack and challenging terrain around Imlil,
              Toubkal and the High Atlas. Explore guided enduro MTB
              tours and private mountain biking adventures, with
              routes shaped around your riding experience, preferred
              technical level and ambitions. From demanding descents
              to multi-day mountain journeys, discover a different
              side of Morocco on two wheels.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href="/contact"
              >
                Plan Your Enduro Adventure
              </Link>

              <Link
                className="cl-button cl-button--outline"
                href="#enduro-mtb-tours"
              >
                Explore Enduro Tours
              </Link>
            </div>

            <div className="cl-hero__meta">
              <span>TECHNICAL MOUNTAIN TRAILS</span>
              <span>ENDURO & SINGLETRACK</span>
              <span>GUIDED MTB ADVENTURES</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">
              RIDE THE HIGH ATLAS
            </p>

            <h2>
              Discover Morocco's enduro trails beneath the peaks of the Atlas.
            </h2>

            <img
              src="/images/atlas-mountains-singletrack.jpg"
              alt="Mountain biking on a technical singletrack trail in the High Atlas Mountains"
              loading="lazy"
              style={{
                display: "block",
                width: "100%",
                aspectRatio: "16 / 9",
                objectFit: "cover",
                marginTop: "24px",
              }}
            />
          </div>

          <div className="cl-intro__copy">
            <p>
              The Atlas Mountains offer a distinctive setting for
              enduro mountain biking in Morocco. High mountain
              valleys, rocky tracks, technical paths and dramatic
              descents create a varied environment for experienced
              riders who want to explore beyond the usual cycling
              routes. The region offers opportunities for challenging
              singletrack and rewarding enduro adventures.
            </p>

            <p>
              Around Imlil and Mount Toubkal, mountain trails wind
              through terraced fields, remote settlements and
              dramatic mountain scenery. The terrain can be rocky,
              uneven and demanding in places, so route selection
              should reflect your technical ability, fitness and
              experience on enduro mountain bikes.
            </p>

            <p>
              Different areas of the High Atlas offer different
              riding experiences. Some routes follow mountain
              tracks and village paths, while others include
              technical sections, loose surfaces and challenging
              descents. Elevation, weather and trail conditions
              all influence which routes are suitable.
            </p>

            <p>
              Whether you want a focused enduro ride or a longer
              mountain biking holiday, a well-planned itinerary
              should balance riding time, elevation, trail
              difficulty and opportunities to enjoy the landscape
              and local culture along the way.
            </p>

            <Link className="cl-text-link" href="/cycling-trips/mtb">
              Explore all mountain bike tours <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="enduro-mtb-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  CHOOSE YOUR ENDURO EXPERIENCE
                </p>

                <h2>
                  Guided enduro mountain biking tours in Morocco
                </h2>
              </div>

              <p>
                Explore mountain biking experiences ranging from
                enduro-focused journeys around Imlil to longer
                MTB adventures through the High Atlas. Each
                itinerary has different considerations, including
                daily distance, elevation, technical difficulty
                and trail conditions. Compare the options and
                enquire about the experience that best matches
                your riding.
              </p>
            </div>

            <div className="enduro-mtb-page__card-grid">
              {tours.map((tour) => (
                <EnduroMtbTourCard key={tour.number} tour={tour} />
              ))}
            </div>

            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  MORE MTB ADVENTURES
                </p>

                <h2>
                  Explore more mountain biking tours in Morocco
                </h2>
              </div>

              <p>
                Looking for a different destination or riding
                experience? Explore the full mountain biking
                collection for more guided routes, private
                itineraries and multi-day adventures across
                Morocco. Compare the available options and
                contact us to discuss a route around your dates,
                experience and group requirements.
              </p>
            </div>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--dark"
                href="/cycling-trips/mtb"
              >
                View All MTB Tours
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">
                TECHNICAL TRAILS. BIG MOUNTAINS. REAL ADVENTURE.
              </p>

              <h2>
                Find the right enduro trails for your riding level.
              </h2>
            </div>

            <div>
              <p>
                Enduro mountain biking in the Atlas Mountains can
                involve significant elevation changes, rocky
                tracks, loose surfaces and technical descents.
                A suitable itinerary takes account of your fitness,
                bike handling, preferred trail difficulty and
                the conditions on the ground. Choosing appropriate
                routes helps make the experience rewarding while
                keeping the riding within your capabilities.
              </p>

              <p>
                For multi-day journeys, daily distances and
                elevation need to be balanced with recovery,
                accommodation and transfers. Remote mountain
                stages also require practical planning for water,
                food, navigation and mechanical support.
              </p>

              <p>
                Before choosing a tour, discuss the expected
                trail difficulty, riding distance, elevation
                and your enduro bike setup. These details
                help establish whether the proposed routes
                are appropriate for your experience.
              </p>

              <Link
                className="cl-button cl-button--gold"
                href="/contact"
              >
                Discuss Your Enduro Requirements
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
                Explore enduro mountain biking destinations around the Atlas.
              </h2>
            </div>

            <p>
              From the mountain villages around Imlil to the
              wider High Atlas and the rocky terrain of Agafay,
              the region offers different environments to
              explore by enduro mountain bike. Each area has
              its own character, trail conditions and riding
              demands. The right destination depends on your
              experience, preferred terrain and available time.
            </p>
          </div>

          <div className="enduro-mtb-page__card-grid">
            {destinations.map((region) => (
              <article className="enduro-mtb-page__card" key={region.title}>
                <Link href={region.href} className="enduro-mtb-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="enduro-mtb-page__region-badge">Enduro MTB destination</span>
                </Link>
                <div className="enduro-mtb-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="enduro-mtb-page__region-link" href={region.href}>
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
              src="/images/atlas-berber-valley-bike.JPG"
              alt="Enduro mountain biking through a traditional Berber valley in Morocco"
              loading="lazy"
            />
          </div>

          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">
              MORE THAN THE TRAILS
            </p>

            <h2>
              Experience the mountain culture beyond the ride.
            </h2>

            <p>
              An enduro mountain biking journey in the Atlas is
              about more than the trails. Routes pass through
              mountain villages, cultivated terraces and dramatic
              valleys, offering opportunities to experience the
              region and its communities along the way. Time away
              from the bike can be just as memorable as the riding.
            </p>

            <p>
              Around Imlil and the Toubkal region, traditional
              settlements sit within a landscape of steep
              mountain slopes and changing elevations. Riding
              through these valleys offers a different perspective
              on the High Atlas, with views and surroundings
              that change throughout the journey.
            </p>

            <p>
              The best itinerary balances riding ambition with
              time to enjoy the places along the route. Trail
              conditions, elevation, weather and daily distances
              all influence how much riding fits comfortably
              into a day. A considered plan leaves room for
              breaks, local experiences and recovery.
            </p>

            <p>
              If scenery and local culture are important to
              your trip, ask how much time the itinerary allows
              for village stops, viewpoints and meals. The
              schedule should balance the riding objectives
              with the experience of travelling through the
              mountains.
            </p>

            <Link
              className="cl-button cl-button--dark"
              href="/about"
            >
              Learn About Our Approach
            </Link>
          </div>
        </section>

        <section className="cl-why">
          <div className="cl-wrap">
            <div className="cl-section-heading cl-section-heading--light">
              <div>
                <p className="cl-eyebrow">
                  PLAN WITH CONFIDENCE
                </p>

                <h2>
                  What to consider when planning an Atlas enduro adventure.
                </h2>
              </div>

              <p>
                A successful enduro mountain biking trip balances
                riding ambition with practical details. Clear
                conversations about experience, terrain,
                equipment and daily distances help shape a
                journey that suits your group. Before choosing
                a tour, make sure you understand the expected
                trails and the support arrangements needed
                for your preferred type of riding.
              </p>
            </div>

            <div className="cl-why-grid">
              <article>
                <span>01</span>

                <h3>Routes suited to your ability</h3>

                <p>
                  Discuss your technical experience, fitness,
                  confidence on rocky terrain and preferred
                  trail difficulty when considering route options.
                </p>
              </article>

              <article>
                <span>02</span>

                <h3>Trail-aware planning</h3>

                <p>
                  Consider elevation, surface conditions,
                  technical sections and seasonal weather
                  when selecting suitable mountain trails.
                </p>
              </article>

              <article>
                <span>03</span>

                <h3>Practical logistics</h3>

                <p>
                  Plan around water, food, repairs, accommodation,
                  transfers and the support needed for longer
                  or more remote mountain stages.
                </p>
              </article>

              <article>
                <span>04</span>

                <h3>Time to discover the Atlas</h3>

                <p>
                  Make space for mountain views, village life,
                  local food and the landscapes beyond the
                  trails themselves.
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
                Enduro mountain biking in Morocco: frequently asked questions
              </h2>

              <p>
                Find answers to common questions about Atlas
                enduro mountain biking, trail difficulty, bike
                setup, seasons and preparing for your MTB holiday.
                Understanding the routes and practical
                arrangements can help you choose an experience
                that suits your riding ability. For advice about
                a particular journey, contact us with your dates
                and riding preferences.
              </p>

              <Link className="cl-text-link" href="/contact">
                Ask us about your enduro tour <span aria-hidden="true">↗</span>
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
            src="/images/toubkal-imlil-enduro-mtb-expedition.jpg"
            alt="Enduro mountain bike adventure on the trails of the Atlas Mountains"
            loading="lazy"
          />

          <div className="cl-final-cta__overlay" />

          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">
              YOUR NEXT ENDURO ADVENTURE
            </p>

            <h2>
              Ready to ride the enduro trails of Morocco's Atlas?
            </h2>

            <p>
              Tell us when you would like to travel, what kind
              of trails you enjoy and your mountain biking
              experience. Share your group size, preferred
              riding level and bike setup so you can start
              discussing routes, destinations and practical
              arrangements for your Atlas Mountains enduro holiday.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href="/contact"
              >
                Plan Your Enduro Adventure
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
            <Link href="/destinations/imlil">Imlil &amp; Toubkal</Link>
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
        .enduro-mtb-page {
          --enduro-mtb-ink: #202a23;
          --enduro-mtb-muted: #525d54;
          --enduro-mtb-paper: #fbfaf6;
          --enduro-mtb-sand: #f2eee5;
          --enduro-mtb-green: #19392d;
          --enduro-mtb-gold: #e6bd79;
          --enduro-mtb-line: #e8e3d9;
          --enduro-mtb-display: var(--serif, Georgia, serif);
          background: var(--enduro-mtb-paper);
          color: var(--enduro-mtb-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .enduro-mtb-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .enduro-mtb-page .cl-hero__image {
          object-position: center 48%;
        }

        .enduro-mtb-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .enduro-mtb-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .enduro-mtb-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--enduro-mtb-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .enduro-mtb-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .enduro-mtb-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .enduro-mtb-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--enduro-mtb-gold);
        }

        .enduro-mtb-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .enduro-mtb-page .cl-button--gold {
          background: var(--enduro-mtb-gold);
          border-color: var(--enduro-mtb-gold);
          color: var(--enduro-mtb-ink);
        }

        .enduro-mtb-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--enduro-mtb-ink);
        }

        .enduro-mtb-page .cl-button--dark {
          background: var(--enduro-mtb-green);
          color: #fff;
        }

        .enduro-mtb-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--enduro-mtb-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .enduro-mtb-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .enduro-mtb-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .enduro-mtb-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--enduro-mtb-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .enduro-mtb-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--enduro-mtb-line);
        }

        .enduro-mtb-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--enduro-mtb-sand);
        }

        .enduro-mtb-page .cl-dark-band {
          background: var(--enduro-mtb-green);
        }

        .enduro-mtb-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .enduro-mtb-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .enduro-mtb-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .enduro-mtb-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .enduro-mtb-page .enduro-mtb-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .enduro-mtb-page .cl-hero {
            min-height: 580px;
          }

          .enduro-mtb-page .cl-hero__image {
            object-position: 56% center;
          }

          .enduro-mtb-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .enduro-mtb-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .enduro-mtb-page .cl-hero__meta {
            margin-top: 26px;
          }

          .enduro-mtb-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .enduro-mtb-page #enduro-mtb-tours {
          scroll-margin-top: 96px;
        }

        .enduro-mtb-page .enduro-mtb-page__card-grid + .cl-section-heading {
          margin-top: clamp(36px, 6vw, 80px);
        }

        /* TOUR CARDS */

        .enduro-mtb-page .enduro-mtb-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .enduro-mtb-page .enduro-mtb-page__card {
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

        .enduro-mtb-page .enduro-mtb-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .enduro-mtb-page .enduro-mtb-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .enduro-mtb-page .enduro-mtb-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .enduro-mtb-page .enduro-mtb-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .enduro-mtb-page .enduro-mtb-page__card:hover .enduro-mtb-page__card-image img {
          transform: scale(1.055);
        }

        .enduro-mtb-page .enduro-mtb-page__card-badge {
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

        .enduro-mtb-page .enduro-mtb-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .enduro-mtb-page .enduro-mtb-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .enduro-mtb-page .enduro-mtb-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .enduro-mtb-page .enduro-mtb-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .enduro-mtb-page .enduro-mtb-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .enduro-mtb-page .enduro-mtb-page__card-included {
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

        .enduro-mtb-page .enduro-mtb-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .enduro-mtb-page .enduro-mtb-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .enduro-mtb-page .enduro-mtb-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .enduro-mtb-page .enduro-mtb-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .enduro-mtb-page .enduro-mtb-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .enduro-mtb-page .enduro-mtb-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .enduro-mtb-page .enduro-mtb-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .enduro-mtb-page .enduro-mtb-page__card-contact {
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

        .enduro-mtb-page .enduro-mtb-page__card-contact:hover {
          background: #e1eee2;
        }

        .enduro-mtb-page .enduro-mtb-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .enduro-mtb-page .enduro-mtb-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--enduro-mtb-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .enduro-mtb-page .enduro-mtb-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .enduro-mtb-page .enduro-mtb-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .enduro-mtb-page .enduro-mtb-page__card-bottom {
          flex-wrap: wrap;
        }

        .enduro-mtb-page .enduro-mtb-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .enduro-mtb-page .enduro-mtb-page__card-actions {
          flex-wrap: wrap;
        }

        .enduro-mtb-page .enduro-mtb-page__region-badge {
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

        .enduro-mtb-page .enduro-mtb-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .enduro-mtb-page .enduro-mtb-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--enduro-mtb-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .enduro-mtb-page .enduro-mtb-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .enduro-mtb-page .enduro-mtb-page__region-content p {
          margin: 0 0 17px;
          color: var(--enduro-mtb-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .enduro-mtb-page .enduro-mtb-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .enduro-mtb-page :is(.enduro-mtb-page__region-link, .enduro-mtb-page__region-content h3 a):hover {
          color: var(--enduro-mtb-green);
          text-decoration: underline;
        }

        .enduro-mtb-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .enduro-mtb-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .enduro-mtb-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .enduro-mtb-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .enduro-mtb-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .enduro-mtb-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .enduro-mtb-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .enduro-mtb-page :is(.enduro-mtb-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .enduro-mtb-page :is(.enduro-mtb-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .enduro-mtb-page .enduro-mtb-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .enduro-mtb-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .enduro-mtb-page .cl-button,
          .enduro-mtb-page .enduro-mtb-page__card:hover,
          .enduro-mtb-page .enduro-mtb-page__card:hover .enduro-mtb-page__card-image img,
          .enduro-mtb-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
