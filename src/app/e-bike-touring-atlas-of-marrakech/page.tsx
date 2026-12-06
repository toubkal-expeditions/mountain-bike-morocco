import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "E-Bike Touring Atlas of Marrakech | E-MTB Tours Morocco",
  description:
    "Discover the Atlas Mountains by electric mountain bike from Marrakech. Explore guided E-MTB tours, traditional Berber villages, mountain valleys and scenic routes around Imlil and Toubkal.",
  alternates: {
    canonical: "/e-bike-touring-atlas-of-marrakech",
  },
  openGraph: {
    title: "E-Bike Touring Atlas of Marrakech | Mountain Bike Morocco",
    description:
      "Explore the High Atlas by electric mountain bike. Discover guided E-MTB day rides and multi-day adventures from Marrakech through Imlil and the surrounding valleys.",
    url: "https://mountain-bike-morocco.com/e-bike-touring-atlas-of-marrakech",
    siteName: "Mountain Bike Morocco",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/imlil-cycling-adventure-tour.jpeg",
        alt: "Electric mountain biking adventure in the Atlas Mountains near Marrakech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Bike Touring Atlas of Marrakech | Mountain Bike Morocco",
    description:
      "Ride the Atlas Mountains by electric mountain bike, exploring mountain passes, Berber villages and beautiful valleys from Marrakech.",
    images: ["/images/imlil-cycling-adventure-tour.jpeg"],
  },
};

const tours = [
  {
    number: "01",
    duration: "4 days",
    label: "HIGH ATLAS · E-MTB ADVENTURE",
    destination: "HIGH ATLAS MOUNTAINS",
    title: "Atlas Mountains E-Bike Tour",
    description:
      "Explore the High Atlas by electric mountain bike on a guided journey through mountain valleys, traditional villages and scenic mountain tracks. Electric assistance makes sustained climbs more accessible while preserving the experience of riding through the mountains. The itinerary can be adapted around your fitness, preferred riding pace and the terrain you want to discover.",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/atlas-mountains-e-bike-4-day",
  },
  {
    number: "02",
    duration: "Day Tour",
    label: "MARRAKECH · ATLAS DAY RIDE",
    destination: "IMLIL & TOUBKAL",
    title: "E-Bike Day Tour from Marrakech",
    description:
      "Leave Marrakech behind and discover the mountain scenery around Imlil on an electric mountain bike. Enjoy assisted climbs, mountain tracks and views across traditional villages and valleys beneath Mount Toubkal. A guided day ride can combine time on the bike with stops to enjoy the scenery and experience the local mountain culture.",
    image: "/images/imlil-cycling-adventure-tour.jpeg",
    href: "/cycling-trips/e-mtb",
  },
  {
    number: "03",
    duration: "3 days",
    label: "ATLAS · VALLEY EXPLORATION",
    destination: "ATLAS VALLEYS",
    title: "Atlas Valley E-Bike Adventure",
    description:
      "Discover the changing landscapes of the Atlas through a multi-day electric mountain biking experience. Ride between mountain villages, explore rural tracks and enjoy panoramic views across the valleys. Electric assistance can help manage longer climbs and varied elevations, while the daily route is planned around your experience, battery range and riding preferences.",
    image: "/images/atlas-berber-valley-bike.JPG",
    href: "/cycling-trips/e-mtb",
  },
  {
    number: "04",
    duration: "4 days",
    label: "MARRAKECH · PRIVATE E-MTB",
    destination: "MARRAKECH & HIGH ATLAS",
    title: "Private Atlas E-Bike Experience",
    description:
      "Enjoy a private electric mountain biking experience starting from Marrakech and exploring selected areas of the High Atlas. This option allows the itinerary to be discussed around your dates, group size, preferred daily distance and riding ability. Combine mountain tracks, village routes and scenic viewpoints with the flexibility of a privately planned adventure.",
    image: "/images/mountain-bike-morocco-hero.jpg",
    href: "/cycling-trips/e-mtb",
  },
];

const destinations = [
  {
    title: "Imlil and Mount Toubkal",
    text:
      "Imlil is an excellent starting point for exploring the High Atlas by electric mountain bike. Mountain tracks lead through traditional settlements, terraced fields and spectacular valleys beneath Mount Toubkal. Electric assistance can make longer climbs more manageable, while route choice should still reflect elevation, trail conditions and your experience.",
    image: "/images/imlil-cycling-adventure-tour.jpeg",
    href: "/destinations/imlil",
  },
  {
    title: "High Atlas Mountains",
    text:
      "The High Atlas offers a varied environment for E-MTB riding, with mountain roads, rocky tracks, village paths and changing elevations. Electric mountain bikes provide additional assistance on climbs, allowing riders to explore more of the landscape. The right route depends on your riding ability, battery range and preferred terrain.",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Agafay Desert",
    text:
      "The rocky landscapes of Agafay provide a different experience from the higher Atlas valleys. Explore open terrain, dry tracks and rolling hills on an electric mountain bike. Route planning should consider temperature, water, surface conditions and battery requirements, especially during warmer periods.",
    image: "/images/Agafay-desert-morocco.jpg",
    href: "/destinations/agafay-desert",
  },
  {
    title: "Marrakech and the Foothills",
    text:
      "The countryside around Marrakech offers opportunities to combine a city stay with electric mountain biking in the surrounding foothills. Depending on the route, rides can include quieter rural tracks, mountain views and traditional settlements. Transfers, riding distance and terrain can be considered when planning your experience.",
    image: "/images/cycling-tour-from-marrakech.jpg",
    href: "/destinations/marrakech",
  },
];

const faqs = [
  {
    question: "What is an E-MTB tour in the Atlas Mountains?",
    answer:
      "An E-MTB tour is a guided electric mountain biking experience using a mountain bike with pedal assistance. The electric motor supports your pedalling, particularly on climbs and longer mountain routes. You still ride, steer and control the bike yourself, but the assistance can make changes in elevation more manageable.",
  },
  {
    question: "Can I explore the Atlas Mountains by e-bike from Marrakech?",
    answer:
      "Yes. Marrakech provides a convenient starting point for guided electric mountain biking experiences in the High Atlas. Routes can include the Imlil area, mountain valleys and surrounding foothills. Depending on your chosen itinerary, transport from Marrakech to the riding area can be arranged as part of the experience.",
  },
  {
    question: "Do I need previous mountain biking experience?",
    answer:
      "You should be comfortable riding a bicycle and have enough confidence to control a mountain bike on the terrain selected for your tour. Some routes follow easier mountain tracks, while others include rocky or uneven sections. Your riding experience, fitness and confidence should help determine the most suitable itinerary.",
  },
  {
    question: "How difficult is electric mountain biking in the Atlas?",
    answer:
      "Difficulty depends on the route, elevation, surface and technical sections. Electric assistance helps with pedalling effort on climbs, but it does not remove the need for balance, bike handling and control. Some mountain tracks can be rocky or uneven, so discuss the expected terrain before choosing your tour.",
  },
  {
    question: "How far can an electric mountain bike travel?",
    answer:
      "Battery range depends on the battery capacity, assistance mode, rider weight, elevation, terrain, temperature and riding style. Long climbs and higher assistance settings generally use more energy. The daily route should be planned around the actual bike equipment and expected conditions, with charging or spare-battery arrangements considered for longer rides.",
  },
  {
    question: "When is the best time for an Atlas E-MTB tour?",
    answer:
      "Spring and autumn are often comfortable periods for electric mountain biking in the Atlas Mountains. Conditions vary with altitude and location. Winter can bring cold weather or snow to higher routes, while summer temperatures can be demanding at lower elevations. The itinerary should be selected according to your travel dates and the expected conditions.",
  },
  {
    question: "Are electric mountain bikes suitable for beginners?",
    answer:
      "Some guided routes may suit people with basic cycling experience, provided they are comfortable controlling a mountain bike. Electric assistance can help with climbing, but riders still need to manage braking, balance, corners and uneven surfaces. A suitable route should be chosen according to your confidence and experience.",
  },
  {
    question: "Can a group with different fitness levels ride together?",
    answer:
      "Electric assistance can help riders with different fitness levels enjoy the same journey, depending on their riding ability and the route. However, everyone should be comfortable handling a mountain bike on the planned terrain. Discuss the group's experience and preferences when arranging a private tour.",
  },
  {
    question: "What should I wear and bring for an E-MTB ride?",
    answer:
      "Wear comfortable cycling clothing, suitable shoes, a helmet and gloves. Bring water, sun protection and any personal medication you need. Depending on the altitude and season, an additional layer or rain protection may be useful. Your guide can advise on equipment requirements for the specific route.",
  },
  {
    question: "Can I book a private electric mountain bike tour?",
    answer:
      "You can enquire about a private E-MTB experience for individuals, couples, families or groups. Share your dates, group size, riding experience and preferred route length. This information helps establish suitable trails, bike requirements, transfers and support arrangements for your trip.",
  },
];

function MarrakechAtlasEbikeTourCard({ tour }: { tour: (typeof tours)[number] }) {
  const href = tour.href;
  const enquiryHref = {
    pathname: "/contact",
    query: { tour: tour.title, request: "booking" },
  };
  return (
    <article className="marrakech-atlas-ebike-page__card">
      <Link href={href} className="marrakech-atlas-ebike-page__card-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />

        <span className="marrakech-atlas-ebike-page__card-badge">
          {tour.label}
        </span>
      </Link>

      <div className="marrakech-atlas-ebike-page__card-content">
        <h3>
          <Link href={href}>{tour.title}</Link>
        </h3>

        <p>{tour.description}</p>

        <div className="marrakech-atlas-ebike-page__card-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>E-MTB · {tour.destination}</span>
        </div>

        <div className="marrakech-atlas-ebike-page__card-bottom">
          <div className="marrakech-atlas-ebike-page__card-info">
            <span className="marrakech-atlas-ebike-page__card-info-label">
              LOCATION
            </span>
            <strong>{tour.destination}</strong>
            {tour.duration && (
              <span className="marrakech-atlas-ebike-page__card-info-duration">{tour.duration}</span>
            )}
          </div>

          <div className="marrakech-atlas-ebike-page__card-actions">
            <Link
              className="marrakech-atlas-ebike-page__card-contact"
              href={enquiryHref}
              aria-label={`Book ${tour.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>

            <Link className="marrakech-atlas-ebike-page__card-view" href={href}>
              <span>More Details</span>
              <span className="marrakech-atlas-ebike-page__card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function EBikeTouringAtlasOfMarrakechPage() {
  return (
    <>
      <main className="cycling-listing gravel-page marrakech-atlas-ebike-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/imlil-cycling-adventure-tour.jpeg"
            alt="Electric mountain biking through the Atlas Mountains of Morocco"
            fetchPriority="high"
          />

          <div className="cl-hero__shade" />

          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">
              E-BIKE TOURS · ATLAS MOUNTAINS · MARRAKECH
            </p>

            <h1>E-Bike Touring in the Atlas Mountains of Marrakech</h1>

            <p className="cl-hero__intro">
              Discover the mountains surrounding Marrakech by
              electric mountain bike, riding through traditional
              Berber villages, scenic valleys and spectacular
              High Atlas landscapes. Explore guided E-MTB day
              rides and multi-day cycling adventures around
              Imlil and Mount Toubkal. Electric pedal assistance
              helps you enjoy longer climbs and changing
              elevations while experiencing the mountains at
              your own pace. Whether you are planning a short
              escape from Marrakech or a longer mountain
              adventure, find an experience that suits your
              riding ability and travel plans.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href="/contact"
              >
                Plan Your E-Bike Tour
              </Link>

              <Link
                className="cl-button cl-button--outline"
                href="#atlas-ebike-tours"
              >
                Explore E-Bike Tours
              </Link>
            </div>

            <div className="cl-hero__meta">
              <span>ELECTRIC MOUNTAIN BIKING</span>
              <span>GUIDED DAY & MULTI-DAY RIDES</span>
              <span>MARRAKECH & HIGH ATLAS</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">
              EXPLORE MORE WITH ELECTRIC ASSISTANCE
            </p>

            <h2>
              Discover the Atlas Mountains on an electric mountain bike.
            </h2>

            <img
              src="/images/atlas-mountains-cycling-tour-morocco.jpg"
              alt="Electric mountain biking in the Atlas Mountains near Marrakech"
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
              Electric mountain biking offers an exciting way
              to discover the Atlas Mountains around Marrakech.
              Pedal assistance helps reduce the effort required
              on sustained climbs, allowing riders to explore
              mountain tracks, traditional villages and scenic
              valleys while enjoying the experience of riding
              through the landscape.
            </p>

            <p>
              Around Imlil and the Toubkal region, mountain
              routes pass through terraced fields, remote
              settlements and spectacular high-altitude
              scenery. The terrain varies from accessible
              tracks to rougher mountain paths, so choosing
              the right route remains important regardless
              of electric assistance.
            </p>

            <p>
              E-MTB riding can also make it easier for people
              with different fitness levels to enjoy a shared
              cycling experience. However, bike handling,
              trail conditions, elevation and battery range
              still need to be considered when planning
              each day's ride.
            </p>

            <p>
              Whether you want a day ride from Marrakech or
              a multi-day adventure through the Atlas valleys,
              a well-planned itinerary balances riding time,
              battery capacity, elevation and opportunities
              to enjoy the mountain scenery and local culture.
            </p>

            <Link className="cl-text-link" href="/cycling-trips/e-mtb">
              Explore all E-MTB tours <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="atlas-ebike-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  CHOOSE YOUR E-BIKE EXPERIENCE
                </p>

                <h2>
                  Guided electric mountain bike tours from Marrakech
                </h2>
              </div>

              <p>
                Explore electric mountain biking experiences
                ranging from day rides near Marrakech to
                multi-day adventures through the High Atlas.
                Each itinerary has different practical
                considerations, including daily distance,
                elevation, terrain, battery range and
                accommodation. Explore the options and
                enquire about an experience that matches
                your riding preferences.
              </p>
            </div>

            <div className="marrakech-atlas-ebike-page__card-grid">
              {tours.map((tour) => (
                <MarrakechAtlasEbikeTourCard key={tour.number} tour={tour} />
              ))}
            </div>

            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  MORE E-MTB ITINERARIES
                </p>

                <h2>
                  Explore the full range of electric mountain bike tours
                </h2>
              </div>

              <p>
                Looking for a different duration or destination?
                Explore the complete E-MTB collection for more
                guided routes, private itineraries and multi-day
                cycling experiences across Morocco. Compare
                the available options and contact us to discuss
                a route around your dates, riding experience
                and group requirements.
              </p>
            </div>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--dark"
                href="/cycling-trips/e-mtb"
              >
                View All E-MTB Tours
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">
                MORE MOUNTAINS. MORE POSSIBILITIES.
              </p>

              <h2>
                Enjoy the climbs and discover more of the Atlas by e-bike.
              </h2>
            </div>

            <div>
              <p>
                Electric mountain bikes provide pedal assistance
                when climbing, helping riders manage sustained
                gradients and explore more varied terrain.
                However, the motor does not replace the need
                for suitable bike handling, balance and control,
                especially on rocky or uneven mountain tracks.
              </p>

              <p>
                Battery range is an important part of planning.
                Elevation, assistance settings, rider weight,
                temperature and terrain all influence how much
                energy a ride requires. Daily routes should
                be planned around the equipment being used
                and the support available.
              </p>

              <p>
                For multi-day rides, consider charging
                arrangements, spare batteries where available,
                accommodation, transfers and the distance
                between riding stages. A practical itinerary
                allows you to enjoy the mountains without
                making the days unnecessarily demanding.
              </p>

              <Link
                className="cl-button cl-button--gold"
                href="/contact"
              >
                Discuss Your E-Bike Requirements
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
                Discover electric mountain biking destinations around Marrakech.
              </h2>
            </div>

            <p>
              From the mountain villages around Imlil to the
              wider High Atlas and the rocky landscapes of
              Agafay, the region offers different environments
              to explore by electric mountain bike. Each
              destination has its own terrain, riding
              conditions and practical requirements.
              Choose an area that suits your experience,
              preferred distance and travel plans.
            </p>
          </div>

          <div className="marrakech-atlas-ebike-page__card-grid">
            {destinations.map((region) => (
              <article className="marrakech-atlas-ebike-page__card" key={region.title}>
                <Link href={region.href} className="marrakech-atlas-ebike-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="marrakech-atlas-ebike-page__region-badge">E-bike destination</span>
                </Link>
                <div className="marrakech-atlas-ebike-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="marrakech-atlas-ebike-page__region-link" href={region.href}>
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
              alt="Cycling through a traditional Berber village in the Atlas Mountains"
              loading="lazy"
            />
          </div>

          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">
              MORE THAN THE RIDE
            </p>

            <h2>
              Experience the mountain villages and landscapes beyond Marrakech.
            </h2>

            <p>
              An electric mountain biking journey in the Atlas
              is about more than reaching the next climb.
              Mountain tracks connect traditional settlements,
              cultivated terraces and spectacular viewpoints,
              offering opportunities to experience the region
              and its communities along the way.
            </p>

            <p>
              Around Imlil and the Toubkal region, villages
              sit within a landscape of steep slopes and
              dramatic mountain scenery. Riding through
              these valleys provides a different perspective
              on the High Atlas, with surroundings that
              change throughout the journey.
            </p>

            <p>
              Electric assistance can help make longer
              climbs more manageable, leaving more opportunity
              to enjoy the route and the places along the way.
              The best itinerary still balances riding
              ambitions with realistic daily distances,
              elevation and battery requirements.
            </p>

            <p>
              If local culture and scenery are important
              to your trip, ask how much time the itinerary
              allows for village stops, viewpoints and
              local meals. The daily schedule should make
              room for both the cycling experience and
              the mountain environment.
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
                  What to consider when planning an Atlas E-MTB holiday.
                </h2>
              </div>

              <p>
                A successful electric mountain biking trip
                balances riding ambitions with practical
                details. Clear conversations about experience,
                terrain, battery range and daily distances
                help shape a journey that suits your group.
                Before choosing a tour, make sure you
                understand the proposed routes and the
                equipment and support arrangements.
              </p>
            </div>

            <div className="cl-why-grid">
              <article>
                <span>01</span>

                <h3>Routes suited to your ability</h3>

                <p>
                  Discuss your cycling experience, fitness,
                  bike-handling confidence and preferred
                  terrain when considering route options.
                </p>
              </article>

              <article>
                <span>02</span>

                <h3>Battery-aware planning</h3>

                <p>
                  Consider battery capacity, assistance
                  settings, elevation and charging or
                  spare-battery arrangements for longer rides.
                </p>
              </article>

              <article>
                <span>03</span>

                <h3>Practical logistics</h3>

                <p>
                  Plan around transport, food, water,
                  accommodation, charging facilities and
                  the support needed during your journey.
                </p>
              </article>

              <article>
                <span>04</span>

                <h3>Time to enjoy the Atlas</h3>

                <p>
                  Make space for mountain views, traditional
                  villages, local food and the landscapes
                  beyond the riding routes.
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
                E-bike touring in the Atlas Mountains: frequently asked questions
              </h2>

              <p>
                Find answers to common questions about
                electric mountain biking, battery range,
                trail difficulty, seasons and preparing
                for an E-MTB holiday. Understanding the
                route and equipment requirements can help
                you choose an experience that suits your
                riding ability. For advice about a
                particular journey, contact us with
                your travel dates and preferences.
              </p>

              <Link className="cl-text-link" href="/contact">
                Ask us about your E-MTB tour <span aria-hidden="true">↗</span>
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
            src="/images/imlil-cycling-adventure-tour.jpeg"
            alt="Electric mountain bike adventure in the Atlas Mountains of Morocco"
            loading="lazy"
          />

          <div className="cl-final-cta__overlay" />

          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">
              YOUR NEXT E-BIKE ADVENTURE
            </p>

            <h2>
              Ready to explore the Atlas Mountains by electric bike?
            </h2>

            <p>
              Tell us when you would like to travel, what
              kind of terrain you enjoy and your cycling
              experience. Share your group size, preferred
              riding distance and e-bike requirements so
              you can start discussing routes, destinations
              and practical arrangements for your Atlas
              Mountains E-MTB holiday.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href="/contact"
              >
                Plan Your E-Bike Holiday
              </Link>

              <Link
                className="cl-button cl-button--outline"
                href="/cycling-trips/e-mtb"
              >
                View All E-MTB Tours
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
        .marrakech-atlas-ebike-page {
          --marrakech-atlas-ebike-ink: #202a23;
          --marrakech-atlas-ebike-muted: #525d54;
          --marrakech-atlas-ebike-paper: #fbfaf6;
          --marrakech-atlas-ebike-sand: #f2eee5;
          --marrakech-atlas-ebike-green: #19392d;
          --marrakech-atlas-ebike-gold: #e6bd79;
          --marrakech-atlas-ebike-line: #e8e3d9;
          --marrakech-atlas-ebike-display: var(--serif, Georgia, serif);
          background: var(--marrakech-atlas-ebike-paper);
          color: var(--marrakech-atlas-ebike-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .marrakech-atlas-ebike-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .marrakech-atlas-ebike-page .cl-hero__image {
          object-position: center 48%;
        }

        .marrakech-atlas-ebike-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .marrakech-atlas-ebike-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .marrakech-atlas-ebike-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--marrakech-atlas-ebike-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .marrakech-atlas-ebike-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .marrakech-atlas-ebike-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .marrakech-atlas-ebike-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--marrakech-atlas-ebike-gold);
        }

        .marrakech-atlas-ebike-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .marrakech-atlas-ebike-page .cl-button--gold {
          background: var(--marrakech-atlas-ebike-gold);
          border-color: var(--marrakech-atlas-ebike-gold);
          color: var(--marrakech-atlas-ebike-ink);
        }

        .marrakech-atlas-ebike-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--marrakech-atlas-ebike-ink);
        }

        .marrakech-atlas-ebike-page .cl-button--dark {
          background: var(--marrakech-atlas-ebike-green);
          color: #fff;
        }

        .marrakech-atlas-ebike-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--marrakech-atlas-ebike-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .marrakech-atlas-ebike-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .marrakech-atlas-ebike-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .marrakech-atlas-ebike-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--marrakech-atlas-ebike-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .marrakech-atlas-ebike-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--marrakech-atlas-ebike-line);
        }

        .marrakech-atlas-ebike-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--marrakech-atlas-ebike-sand);
        }

        .marrakech-atlas-ebike-page .cl-dark-band {
          background: var(--marrakech-atlas-ebike-green);
        }

        .marrakech-atlas-ebike-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .marrakech-atlas-ebike-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .marrakech-atlas-ebike-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .marrakech-atlas-ebike-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .marrakech-atlas-ebike-page .cl-hero {
            min-height: 580px;
          }

          .marrakech-atlas-ebike-page .cl-hero__image {
            object-position: 56% center;
          }

          .marrakech-atlas-ebike-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .marrakech-atlas-ebike-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .marrakech-atlas-ebike-page .cl-hero__meta {
            margin-top: 26px;
          }

          .marrakech-atlas-ebike-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .marrakech-atlas-ebike-page #atlas-ebike-tours {
          scroll-margin-top: 96px;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-grid + .cl-section-heading {
          margin-top: clamp(36px, 6vw, 80px);
        }

        /* TOUR CARDS */

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card {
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

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card:hover .marrakech-atlas-ebike-page__card-image img {
          transform: scale(1.055);
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-badge {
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

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-included {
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

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-contact {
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

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-contact:hover {
          background: #e1eee2;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--marrakech-atlas-ebike-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-bottom {
          flex-wrap: wrap;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-actions {
          flex-wrap: wrap;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__region-badge {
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

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--marrakech-atlas-ebike-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__region-content p {
          margin: 0 0 17px;
          color: var(--marrakech-atlas-ebike-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .marrakech-atlas-ebike-page :is(.marrakech-atlas-ebike-page__region-link, .marrakech-atlas-ebike-page__region-content h3 a):hover {
          color: var(--marrakech-atlas-ebike-green);
          text-decoration: underline;
        }

        .marrakech-atlas-ebike-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .marrakech-atlas-ebike-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .marrakech-atlas-ebike-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .marrakech-atlas-ebike-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .marrakech-atlas-ebike-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .marrakech-atlas-ebike-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .marrakech-atlas-ebike-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .marrakech-atlas-ebike-page :is(.marrakech-atlas-ebike-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .marrakech-atlas-ebike-page :is(.marrakech-atlas-ebike-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .marrakech-atlas-ebike-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marrakech-atlas-ebike-page .cl-button,
          .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card:hover,
          .marrakech-atlas-ebike-page .marrakech-atlas-ebike-page__card:hover .marrakech-atlas-ebike-page__card-image img,
          .marrakech-atlas-ebike-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
