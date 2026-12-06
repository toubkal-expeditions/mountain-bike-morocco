import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mountain Biking Atlas Mountains Morocco | MTB Tours & Adventures",
  description:
    "Discover mountain biking in Morocco's Atlas Mountains. Explore guided MTB tours, technical singletrack, mountain trails and traditional Berber villages around Imlil, Toubkal and the High Atlas.",
  alternates: {
    canonical: "/mountain-biking-atlas-mountains",
  },
  openGraph: {
    title: "Mountain Biking Atlas Mountains Morocco | Mountain Bike Morocco",
    description:
      "Ride the spectacular trails of Morocco's Atlas Mountains. Discover guided mountain biking adventures, technical singletrack and private MTB tours around Imlil and Toubkal.",
    url: "https://mountain-bike-morocco.com/mountain-biking-atlas-mountains",
    siteName: "Mountain Bike Morocco",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/mountain-biking-atlas-mountains-morocco.jpg",
        alt: "Mountain biking through the Atlas Mountains of Morocco",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mountain Biking Atlas Mountains Morocco | Mountain Bike Morocco",
    description:
      "Explore the High Atlas on guided mountain bike adventures, from flowing singletrack to technical mountain trails and remote Berber valleys.",
    images: ["/images/mountain-biking-atlas-mountains-morocco.jpg"],
  },
};

const tours = [
  {
    number: "01",
    duration: "6 days",
    label: "HIGH ATLAS · SINGLETRACK",
    destination: "HIGH ATLAS MOUNTAINS",
    title: "Atlas Singletrack Mountain Bike Tour",
    description:
      "Discover the mountain trails of the High Atlas on a guided MTB journey through spectacular valleys, traditional Berber villages and varied singletrack. Ride around Imlil and the foothills of Mount Toubkal, with routes selected according to your riding experience, fitness and preferred technical level. The itinerary combines rewarding climbs, flowing descents and time to experience the mountain landscape.",
    image: "/images/singletrack-biking-morocco.jpg",
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
  {
    number: "02",
    duration: "8 days",
    label: "ATLAS · TECHNICAL SINGLETRACK",
    destination: "IMLIL & TOUBKAL",
    title: "Morocco Singletrack Atlas Mountains",
    description:
      "Spend more time exploring the High Atlas on an extended mountain biking adventure. Discover a variety of mountain trails, technical sections, rocky paths and remote valley routes around Imlil and the Toubkal region. This private guided experience is designed around riders who enjoy challenging terrain, mountain scenery and full days on the bike.",
    image: "/images/atlas-mountains-singletrack.jpg",
    href: "/cycling-trips/trip/morocco-singletrack-atlas-mountains-8-day",
  },
  {
    number: "03",
    duration: "5 days",
    label: "HIGH ATLAS · ENDURO RIDING",
    destination: "ATLAS MOUNTAINS",
    title: "Atlas Enduro MTB Tour",
    description:
      "Explore the High Atlas through an enduro-focused mountain biking experience featuring challenging trails, rocky descents and varied mountain terrain. Routes are planned around your riding level and the conditions on the ground, with attention to elevation, trail difficulty and the balance between climbing and descending. Enjoy the mountain landscape while discovering some of Morocco's most rewarding riding areas.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/cycling-trips/trip/atlas-enduro-mtb-tour-5-day",
  },
  {
    number: "04",
    duration: "4 days",
    label: "ATLAS · E-MOUNTAIN BIKING",
    destination: "HIGH ATLAS & IMLIL",
    title: "Atlas Mountains E-Bike Adventure",
    description:
      "Explore the Atlas Mountains by electric mountain bike, covering more terrain while enjoying the spectacular scenery of the mountain valleys. E-MTB routes can combine climbs, village tracks and selected trails, with the daily riding plan adapted to battery range, elevation and trail conditions. It is a different way to experience the High Atlas while still enjoying the character of mountain riding.",
    image: "/images/imlil-cycling-adventure-tour.jpeg",
    href: "/cycling-trips/e-mtb",
  },
];

const destinations = [
  {
    title: "Imlil and Mount Toubkal",
    text:
      "Imlil is one of the best-known mountain villages in the High Atlas and an excellent base for exploring the surrounding landscape by mountain bike. Trails and mountain tracks lead through traditional settlements, terraced fields and dramatic valleys beneath Mount Toubkal. Route selection should consider elevation, technical difficulty and the experience of your group.",
    image: "/images/imlil-cycling-adventure-tour.jpeg",
    href: "/destinations/imlil",
  },
  {
    title: "High Atlas Mountains",
    text:
      "The High Atlas offers a varied mountain biking environment, with rocky tracks, mountain paths, remote valleys and challenging climbs. The terrain changes with altitude and location, making route planning important. Riders can experience dramatic scenery and traditional mountain communities while exploring different types of trails.",
    image: "/images/mountain-biking-atlas-mountains-morocco.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Agafay Desert",
    text:
      "South of Marrakech, Agafay offers a different kind of mountain biking experience. Its dry, rocky terrain, open landscapes and rolling tracks create opportunities for off-road riding outside the higher mountain valleys. Routes should be selected with consideration for temperature, water, terrain and the technical ability of the group.",
    image: "/images/Agafay-desert-morocco.jpg",
    href: "/destinations/agafay-desert",
  },
  {
    title: "Marrakech and the Foothills",
    text:
      "The countryside around Marrakech provides access to foothill routes and mountain landscapes towards the High Atlas. It can be a useful starting point for shorter rides or for combining a city stay with a mountain biking holiday. The best route depends on your available time, preferred terrain and transfer arrangements.",
    image: "/images/cycling-tour-from-marrakech.jpg",
    href: "/destinations/marrakech",
  },
];

const faqs = [
  {
    question: "Is the Atlas Mountains a good destination for mountain biking?",
    answer:
      "Yes. The Atlas Mountains offer a varied environment for mountain biking, with rocky mountain tracks, singletrack, technical descents, climbs and traditional valley routes. The terrain varies considerably by location and altitude, so the best trails depend on your riding experience, preferred difficulty and the time of year.",
  },
  {
    question: "Where are the best places to go mountain biking in the Atlas Mountains?",
    answer:
      "Imlil, the Toubkal region and the wider High Atlas offer excellent areas to explore by mountain bike. The surrounding valleys provide different types of terrain, from village tracks and rocky paths to more technical mountain trails. The right starting point depends on the route, your experience and the type of riding you enjoy.",
  },
  {
    question: "What level of mountain biking experience do I need?",
    answer:
      "The required experience depends on the route. Some mountain tracks may suit confident recreational riders, while technical singletrack and enduro routes require stronger bike-handling skills, fitness and experience on uneven terrain. Share your usual riding level and the trails you enjoy so that a suitable itinerary can be discussed.",
  },
  {
    question: "What type of mountain bike should I bring?",
    answer:
      "A suitable mountain bike depends on the terrain and technical difficulty of the planned route. A well-maintained trail or enduro bike with appropriate tyres, reliable brakes and suitable gearing is important for rough mountain terrain. Discuss the proposed trails and your bike setup before travelling so that equipment requirements can be checked.",
  },
  {
    question: "When is the best time for mountain biking in the Atlas Mountains?",
    answer:
      "Spring and autumn are generally popular periods for mountain biking in the Atlas Mountains because temperatures are often more comfortable. Conditions vary with altitude and weather. Higher routes can be cold or affected by snow during winter, while summer temperatures can be demanding at lower elevations. Check the expected conditions for your planned route and travel dates.",
  },
  {
    question: "Are the Atlas Mountains trails technical?",
    answer:
      "Trail difficulty varies by location. Some routes follow mountain roads and village tracks, while others include rocky singletrack, loose surfaces, steep sections and technical descents. It is important to understand the expected terrain before choosing a tour. Your riding experience and confidence on technical trails should guide route selection.",
  },
  {
    question: "Can I book a private guided mountain biking tour?",
    answer:
      "You can enquire about a private mountain biking experience for yourself, a couple, friends or a group. Share your preferred dates, group size, riding experience, fitness and the type of trails you want to ride. These details help establish a suitable route and the practical support arrangements for your trip.",
  },
  {
    question: "Can I combine mountain biking with local cultural experiences?",
    answer:
      "Yes. Mountain biking in the Atlas Mountains can include time in traditional Berber villages, mountain valleys and local communities. Depending on the itinerary, there may be opportunities to enjoy local food, take breaks at viewpoints and experience the region beyond the trails. The daily schedule should leave enough time for both riding and discovery.",
  },
  {
    question: "Are there mountain biking tours suitable for intermediate riders?",
    answer:
      "There are routes that may suit intermediate riders, depending on their fitness, technical ability and experience on rocky terrain. Some trails include sustained climbs, loose surfaces and technical descents, so an honest assessment of your ability is important. Discuss the expected trail conditions and daily riding distances before choosing a tour.",
  },
  {
    question: "What should I check before booking an Atlas mountain biking tour?",
    answer:
      "Ask about the daily riding distance, elevation gain, trail difficulty and expected terrain. Confirm the itinerary, accommodation, transfers, bike requirements and support arrangements. It is also useful to understand what is included in the price and how routes may be adjusted if weather or trail conditions change.",
  },
];

function AtlasMtbTourCard({ tour }: { tour: (typeof tours)[number] }) {
  const href = tour.href;
  const enquiryHref = {
    pathname: "/contact",
    query: { tour: tour.title, request: "booking" },
  };
  return (
    <article className="atlas-mtb-guide-page__card">
      <Link href={href} className="atlas-mtb-guide-page__card-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />

        <span className="atlas-mtb-guide-page__card-badge">
          {tour.label}
        </span>
      </Link>

      <div className="atlas-mtb-guide-page__card-content">
        <h3>
          <Link href={href}>{tour.title}</Link>
        </h3>

        <p>{tour.description}</p>

        <div className="atlas-mtb-guide-page__card-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>Mountain bike · {tour.destination}</span>
        </div>

        <div className="atlas-mtb-guide-page__card-bottom">
          <div className="atlas-mtb-guide-page__card-info">
            <span className="atlas-mtb-guide-page__card-info-label">
              LOCATION
            </span>
            <strong>{tour.destination}</strong>
            {tour.duration && (
              <span className="atlas-mtb-guide-page__card-info-duration">{tour.duration}</span>
            )}
          </div>

          <div className="atlas-mtb-guide-page__card-actions">
            <Link
              className="atlas-mtb-guide-page__card-contact"
              href={enquiryHref}
              aria-label={`Book ${tour.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>

            <Link className="atlas-mtb-guide-page__card-view" href={href}>
              <span>More Details</span>
              <span className="atlas-mtb-guide-page__card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function MountainBikingAtlasMountainsPage() {
  return (
    <>
      <main className="cycling-listing gravel-page atlas-mtb-guide-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/mountain-biking-atlas-mountains-morocco.jpg"
            alt="Mountain biking through the spectacular Atlas Mountains of Morocco"
            fetchPriority="high"
          />

          <div className="cl-hero__shade" />

          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">
              MOUNTAIN BIKING · HIGH ATLAS · MOROCCO
            </p>

            <h1>Mountain Biking in the Atlas Mountains</h1>

            <p className="cl-hero__intro">
              Discover the High Atlas on two wheels, riding mountain
              trails through dramatic valleys, traditional Berber
              villages and spectacular landscapes beneath Mount
              Toubkal. Explore guided mountain biking tours,
              technical singletrack and enduro adventures around
              Imlil and the surrounding mountains. Whether you are
              looking for a challenging multi-day MTB journey or
              a shorter experience on the mountain trails, find
              a route shaped around your riding level, preferred
              terrain and ambitions.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href="/contact"
              >
                Plan Your MTB Adventure
              </Link>

              <Link
                className="cl-button cl-button--outline"
                href="#atlas-mtb-tours"
              >
                Explore MTB Tours
              </Link>
            </div>

            <div className="cl-hero__meta">
              <span>ATLAS MOUNTAIN TRAILS</span>
              <span>SINGLETRACK & ENDURO</span>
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
              Discover Morocco's mountain trails beneath the peaks of the Atlas.
            </h2>

            <img
              src="/images/atlas-mountains-singletrack.jpg"
              alt="Mountain biking on a singletrack trail in the High Atlas Mountains"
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
              mountain biking in Morocco. High mountain valleys,
              rocky tracks, traditional villages and changing
              landscapes create a varied environment for riders
              who want to explore beyond the usual cycling routes.
              The region offers opportunities for everything from
              scenic mountain rides to more demanding singletrack
              and enduro adventures.
            </p>

            <p>
              Around Imlil and Mount Toubkal, mountain trails wind
              through terraced fields, remote settlements and
              dramatic mountain scenery. The terrain can be rocky,
              uneven and demanding in places, so route selection
              should reflect your technical ability, fitness and
              experience on mountain bikes.
            </p>

            <p>
              Different areas of the High Atlas offer different
              riding experiences. Some routes follow mountain
              tracks and village paths, while others include
              technical sections, loose surfaces and rewarding
              descents. Elevation, weather and trail conditions
              all influence which routes are suitable.
            </p>

            <p>
              Whether you want a short guided ride or a longer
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

        <section className="cl-tours" id="atlas-mtb-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  CHOOSE YOUR MTB EXPERIENCE
                </p>

                <h2>
                  Guided mountain biking tours in the Atlas Mountains
                </h2>
              </div>

              <p>
                Explore mountain biking experiences ranging from
                singletrack journeys around Imlil to longer MTB
                adventures through the High Atlas. Each itinerary
                has different considerations, including daily
                distance, elevation, technical difficulty and
                trail conditions. Compare the options and enquire
                about the experience that best matches your riding.
              </p>
            </div>

            <div className="atlas-mtb-guide-page__card-grid">
              {tours.map((tour) => (
                <AtlasMtbTourCard key={tour.number} tour={tour} />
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
                YOUR BIKE. YOUR TRAILS. YOUR ADVENTURE.
              </p>

              <h2>
                Find the right mountain trails for your riding level.
              </h2>
            </div>

            <div>
              <p>
                Mountain biking in the Atlas Mountains can involve
                significant elevation changes, rocky tracks,
                loose surfaces and technical descents. A suitable
                itinerary takes account of your fitness, bike
                handling, preferred trail difficulty and the
                conditions on the ground. Choosing appropriate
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
                and your mountain bike setup. These details
                help establish whether the proposed routes
                are appropriate for your experience.
              </p>

              <Link
                className="cl-button cl-button--gold"
                href="/contact"
              >
                Discuss Your MTB Requirements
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
                Explore mountain biking destinations around the Atlas.
              </h2>
            </div>

            <p>
              From the mountain villages around Imlil to the
              wider High Atlas and the rocky terrain of Agafay,
              the region offers different environments to
              explore by mountain bike. Each area has its own
              character, trail conditions and riding demands.
              The right destination depends on your experience,
              preferred terrain and available time.
            </p>
          </div>

          <div className="atlas-mtb-guide-page__card-grid">
            {destinations.map((region) => (
              <article className="atlas-mtb-guide-page__card" key={region.title}>
                <Link href={region.href} className="atlas-mtb-guide-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="atlas-mtb-guide-page__region-badge">Cycling destination</span>
                </Link>
                <div className="atlas-mtb-guide-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="atlas-mtb-guide-page__region-link" href={region.href}>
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
              alt="Mountain biking through a traditional Berber valley in Morocco"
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
              A mountain biking journey in the Atlas is about
              more than the trails. Routes pass through mountain
              villages, cultivated terraces and dramatic valleys,
              offering opportunities to experience the region
              and its communities along the way. Time away from
              the bike can be just as memorable as the riding.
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
                  What to consider when planning an Atlas MTB adventure.
                </h2>
              </div>

              <p>
                A successful mountain biking trip balances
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
                Mountain biking in the Atlas Mountains: frequently asked questions
              </h2>

              <p>
                Find answers to common questions about Atlas
                mountain biking, trail difficulty, bike setup,
                seasons and preparing for your MTB holiday.
                Understanding the routes and practical
                arrangements can help you choose an experience
                that suits your riding ability. For advice about
                a particular journey, contact us with your dates
                and riding preferences.
              </p>

              <Link className="cl-text-link" href="/contact">
                Ask us about your MTB tour <span aria-hidden="true">↗</span>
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
            alt="Mountain bike adventure on the trails of the Atlas Mountains"
            loading="lazy"
          />

          <div className="cl-final-cta__overlay" />

          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">
              YOUR NEXT MTB ADVENTURE
            </p>

            <h2>
              Ready to ride the mountain trails of Morocco's Atlas?
            </h2>

            <p>
              Tell us when you would like to travel, what kind
              of trails you enjoy and your mountain biking
              experience. Share your group size, preferred
              riding level and bike setup so you can start
              discussing routes, destinations and practical
              arrangements for your Atlas Mountains MTB holiday.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href="/contact"
              >
                Plan Your MTB Adventure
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
        .atlas-mtb-guide-page {
          --atlas-mtb-guide-ink: #202a23;
          --atlas-mtb-guide-muted: #525d54;
          --atlas-mtb-guide-paper: #fbfaf6;
          --atlas-mtb-guide-sand: #f2eee5;
          --atlas-mtb-guide-green: #19392d;
          --atlas-mtb-guide-gold: #e6bd79;
          --atlas-mtb-guide-line: #e8e3d9;
          --atlas-mtb-guide-display: var(--serif, Georgia, serif);
          background: var(--atlas-mtb-guide-paper);
          color: var(--atlas-mtb-guide-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .atlas-mtb-guide-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .atlas-mtb-guide-page .cl-hero__image {
          object-position: center 48%;
        }

        .atlas-mtb-guide-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .atlas-mtb-guide-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .atlas-mtb-guide-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--atlas-mtb-guide-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .atlas-mtb-guide-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .atlas-mtb-guide-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .atlas-mtb-guide-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--atlas-mtb-guide-gold);
        }

        .atlas-mtb-guide-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .atlas-mtb-guide-page .cl-button--gold {
          background: var(--atlas-mtb-guide-gold);
          border-color: var(--atlas-mtb-guide-gold);
          color: var(--atlas-mtb-guide-ink);
        }

        .atlas-mtb-guide-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--atlas-mtb-guide-ink);
        }

        .atlas-mtb-guide-page .cl-button--dark {
          background: var(--atlas-mtb-guide-green);
          color: #fff;
        }

        .atlas-mtb-guide-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--atlas-mtb-guide-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .atlas-mtb-guide-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .atlas-mtb-guide-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .atlas-mtb-guide-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--atlas-mtb-guide-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .atlas-mtb-guide-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--atlas-mtb-guide-line);
        }

        .atlas-mtb-guide-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--atlas-mtb-guide-sand);
        }

        .atlas-mtb-guide-page .cl-dark-band {
          background: var(--atlas-mtb-guide-green);
        }

        .atlas-mtb-guide-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .atlas-mtb-guide-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .atlas-mtb-guide-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .atlas-mtb-guide-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .atlas-mtb-guide-page .cl-hero {
            min-height: 580px;
          }

          .atlas-mtb-guide-page .cl-hero__image {
            object-position: 56% center;
          }

          .atlas-mtb-guide-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .atlas-mtb-guide-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .atlas-mtb-guide-page .cl-hero__meta {
            margin-top: 26px;
          }

          .atlas-mtb-guide-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .atlas-mtb-guide-page #atlas-mtb-tours {
          scroll-margin-top: 96px;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-grid + .cl-section-heading {
          margin-top: clamp(36px, 6vw, 80px);
        }

        /* TOUR CARDS */

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card {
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

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card:hover .atlas-mtb-guide-page__card-image img {
          transform: scale(1.055);
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-badge {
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

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-included {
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

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-contact {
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

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-contact:hover {
          background: #e1eee2;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--atlas-mtb-guide-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-bottom {
          flex-wrap: wrap;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__card-actions {
          flex-wrap: wrap;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__region-badge {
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

        .atlas-mtb-guide-page .atlas-mtb-guide-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--atlas-mtb-guide-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__region-content p {
          margin: 0 0 17px;
          color: var(--atlas-mtb-guide-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .atlas-mtb-guide-page .atlas-mtb-guide-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .atlas-mtb-guide-page :is(.atlas-mtb-guide-page__region-link, .atlas-mtb-guide-page__region-content h3 a):hover {
          color: var(--atlas-mtb-guide-green);
          text-decoration: underline;
        }

        .atlas-mtb-guide-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .atlas-mtb-guide-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .atlas-mtb-guide-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .atlas-mtb-guide-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .atlas-mtb-guide-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .atlas-mtb-guide-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .atlas-mtb-guide-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .atlas-mtb-guide-page :is(.atlas-mtb-guide-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .atlas-mtb-guide-page :is(.atlas-mtb-guide-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .atlas-mtb-guide-page .atlas-mtb-guide-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .atlas-mtb-guide-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .atlas-mtb-guide-page .cl-button,
          .atlas-mtb-guide-page .atlas-mtb-guide-page__card:hover,
          .atlas-mtb-guide-page .atlas-mtb-guide-page__card:hover .atlas-mtb-guide-page__card-image img,
          .atlas-mtb-guide-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
