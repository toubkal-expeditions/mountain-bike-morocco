
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Morocco Gravel Bike Tours | Guided Trips",
  description:
    "Discover guided gravel cycling tours in Morocco, from Atlas Mountain roads and rural tracks to Agafay and the southern desert.",
  alternates: {
    canonical: "/cycling-trips/gravel",
  },
  openGraph: {
    title: "Gravel Cycling Tours in Morocco | Mountain Bike Morocco",
    description:
      "Explore Morocco by gravel bike on guided rides through the High Atlas, rural valleys, Agafay and southern landscapes. Discover day rides and private multi-day gravel holidays.",
    url: "https://mountain-bike-morocco.com/cycling-trips/gravel",
    siteName: "Mountain Bike Morocco",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/gravel-adventure-bike-morocco.jpg",
        alt: "Gravel cycling adventure through the landscapes of Morocco",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gravel Cycling Tours in Morocco | Mountain Bike Morocco",
    description:
      "Guided gravel cycling adventures across Morocco, from Atlas Mountain roads to remote valleys and desert landscapes.",
    images: ["/images/gravel-adventure-bike-morocco.jpg"],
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

const gravelTours: Tour[] = [
  {
    number: "01",
    label: "MOUNTAIN ROADS & RURAL TRACKS",
    title: "Atlas Mountains Gravel Ride",
    destination: "HIGH ATLAS MOUNTAINS",
    slug: "atlas-mountains-gravel-ride-4-day",
    duration: "4 days",
    description:
      "Explore the changing landscapes of the High Atlas on a gravel cycling journey that can combine paved mountain roads, quieter rural tracks and views across traditional valleys. Route choice depends on road surface, elevation, distance and your experience on mixed terrain. Share your preferred pace and daily mileage so the itinerary can balance rewarding climbs with time to enjoy the scenery and villages along the way.",
    image: "/images/gravel-bike-atlas-mountains.JPG",
  },
  {
    number: "02",
    label: "REMOTE LANDSCAPES & OPEN HORIZONS",
    title: "Atlas to Desert Gravel Adventure",
    destination: "ATLAS TO SOUTHERN MOROCCO",
    slug: "atlas-to-desert-gravel-adventure-5-day",
    duration: "5 days",
    description:
      "Connect mountain scenery with the drier landscapes of southern Morocco on a gravel journey planned around the regions you want to explore. These longer routes require realistic planning for transfers, surface changes, elevation, water and accommodation between stages. The exact itinerary should reflect your travel dates, riding level and available time rather than trying to cover too much distance each day.",
    image: "/images/gravel-desert-cycling-expedition.jpg",
  },
  {
    number: "03",
    label: "A SHORT BREAK ON TWO WHEELS",
    title: "Gravel Cycling from Marrakech",
    destination: "MARRAKECH & ATLAS FOOTHILLS",
    slug: "gravel-cycling-from-marrakech-1-day",
    duration: "1 day",
    description:
      "Use Marrakech as a starting point for a gravel ride into the surrounding countryside and foothills. Depending on the route, a day can include quiet roads, rural tracks and views towards the Atlas Mountains, with time to stop and experience the area beyond the city. Start points, transfers and surface conditions vary, so discuss your preferred distance and the bike you plan to use before choosing a route.",
    image: "/images/cycling-tour-from-marrakech.jpg",
  },
  {
    number: "04",
    label: "GRANITE LANDSCAPES & QUIET ROADS",
    title: "Anti-Atlas Gravel Discovery",
    destination: "ANTI-ATLAS MOUNTAINS",
    slug: "anti-atlas-gravel-discovery-4-day",
    duration: "4 days",
    description:
      "Discover the rugged character of the Anti-Atlas through quiet roads, dry valleys, rocky hills and small settlements. The region can suit riders looking for a less familiar cycling landscape, but distances between services and the condition of remote tracks need careful consideration. A suitable plan takes account of temperature, water, tyre choice, repair equipment and the pace your group wants to maintain.",
    image: "/images/gravel-adventure-bike-morocco.jpg",
  },
  {
    number: "05",
    label: "VALLEYS, VILLAGES & MOUNTAIN VIEWS",
    title: "Three Valleys Gravel Tour",
    destination: "ATLAS THREE VALLEYS",
    slug: "three-valleys-gravel-tour-4-day",
    duration: "4 days",
    description:
      "Build a gravel itinerary around several Atlas valleys, linking rural roads and selected tracks with time to stop in villages and enjoy the mountain setting. Elevation and surface can vary noticeably between valleys, so daily stages should be planned for your fitness, bike setup and available time. Transfers may be needed to connect riding areas or keep the journey at a comfortable pace.",
    image: "/images/gravel-biking-atlas-morocco.jpg",
  },
  {
    number: "06",
    label: "LONGER DISTANCES & WIDE LANDSCAPES",
    title: "South Morocco Gravel Expedition",
    destination: "SOUTHERN MOROCCO",
    slug: "south-morocco-gravel-expedition-5-day",
    duration: "5 days",
    description:
      "Ride through the broad landscapes of southern Morocco on a journey that can combine quiet tarmac, gravel roads and selected remote tracks. Longer stages call for careful planning around water, food, heat, mechanical support and overnight stops. The route should be confirmed around the time of year, group experience and current conditions, with enough flexibility to adjust daily mileage when needed.",
    image: "/images/south-morocco-cycling-expedition.jpg",
  },
  {
    number: "07",
    label: "ROCKY TERRAIN NEAR THE RED CITY",
    title: "Agafay Gravel Escape",
    destination: "AGAFAY DESERT",
    slug: "agafay-gravel-escape-1-day",
    duration: "1 day",
    description:
      "Explore the open, rocky landscapes around Agafay on a gravel ride that feels very different from the higher Atlas valleys. Stony tracks and exposed conditions can make a route more demanding than its distance suggests, especially in warm weather. A good plan accounts for hydration, sun protection, tyre suitability, navigation and realistic timing, and should match the surface to your bike and experience.",
    image: "/images/Agafay-desert-morocco.jpg",
  },
  {
    number: "08",
    label: "SCENIC ROADS & CHANGING TERRAIN",
    title: "High Atlas and Ouirgane Gravel Tour",
    destination: "OUIRGANE & HIGH ATLAS",
    slug: "high-atlas-and-ouirgane-gravel-tour-4-day",
    duration: "4 days",
    description:
      "Explore the western Atlas around Ouirgane and nearby valleys, where cultivated land, village roads and mountain views create a quieter cycling experience. A route can be planned for a short escape or as part of a longer holiday, depending on how much climbing and distance you prefer. The final route should account for surface conditions, weather, support and the pace of everyone in the group.",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  },
  {
    number: "09",
    label: "PRIVATE RIDING & FLEXIBLE ROUTES",
    title: "Private Morocco Gravel Holiday",
    destination: "YOUR CHOICE OF REGION",
    slug: "private-morocco-gravel-holiday-5-day",
    duration: "5 days (customisable)",
    description:
      "Plan a private gravel holiday around your travel dates, preferred riding distances and the landscapes you want to experience. The trip can focus on one region or consider a route connecting several areas, as long as driving time, road surfaces, accommodation and daily mileage remain practical. Share your group size, bike setup and experience so the itinerary can be discussed around your priorities.",
    image: "/images/gravel-cycling-holiday-morocco.jpg",
  },
  {
    number: "10",
    label: "MARRAKECH TO THE ATLANTIC",
    title: "Marrakech to Essaouira Gravel Bike Tour – 5 Days",
    destination: "MARRAKECH & ATLANTIC COAST",
    slug: "marrakech-to-essaouira-gravel-bike-tour-5-day",
    duration: "5 days",
    description: "Ride west from Marrakech through rural landscapes toward Essaouira, combining quiet roads and selected gravel tracks.",
    image: "/images/gravel-adventure-bike-morocco.jpg",
  },
  {
    number: "11",
    label: "ANTI-ATLAS TO ATLANTIC",
    title: "Anti-Atlas Gravel Tour: Tafraoute to Legzira – 5 Days",
    destination: "TAFRAOUTE, ANTI-ATLAS & LEGZIRA",
    slug: "anti-atlas-gravel-tour-tafraoute-to-legzira-5-day",
    duration: "5 days",
    description: "Cross the Anti-Atlas from Tafraoute toward the Atlantic on a guided gravel route through granite country and rural villages.",
    image: "/images/anti-atlas-cycling-tour.jpg",
  },
  {
    number: "12",
    label: "MARRAKECH TO TAROUDANT",
    title: "6-Day Gravel Bike Tour: Marrakech to Taroudant",
    destination: "ATLAS FOOTHILLS & TAROUDANT",
    slug: "6-day-gravel-bike-tour-marrakech-to-taroudant",
    duration: "6 days",
    description: "Follow gravel roads and quieter lanes from Marrakech through the Atlas foothills and southern valleys to Taroudant.",
    image: "/images/south-morocco-cycling-trips.jpg",
  },
  {
    number: "13",
    label: "MOUNTAINS TO DESERT",
    title: "8-Day Atlas to Desert Gravel Cycling Tour",
    destination: "HIGH ATLAS & SOUTHERN MOROCCO",
    slug: "8-day-gravel-cycling-tour-atlas-to-desert",
    duration: "8 days",
    description: "Travel by gravel bike from Atlas mountain country toward the south, linking mountain roads, valleys and desert-edge landscapes.",
    image: "/images/atlas-to-desert-biking-tour.jpg",
  },
  {
    number: "14",
    label: "EXTENDED MOROCCO GRAVEL JOURNEY",
    title: "11-Day Morocco Gravel Cycling Tour",
    destination: "ATLAS & SOUTHERN MOROCCO",
    slug: "11-day-morocco-gravel-cycling-tour",
    duration: "11 days",
    description: "Take a longer supported gravel journey across Morocco, with mountain passes, valleys and southern landscapes connected by practical daily stages.",
    image: "/images/gravel-cycling-morocco.jpg",
  },
  {
    number: "15",
    label: "MOROCCO’S OLD CARAVAN ROUTES",
    title: "Caravan Road Gravel Bike Tour",
    destination: "SKOURA, DADES, JEBEL SAGHRO & DRAA VALLEY",
    slug: "caravan-road-gravel-bike-tour-8-day",
    duration: "8 days",
    description: "Ride from Marrakech across the High Atlas and along southern caravan routes through Skoura Oasis, the Dades Gorges, Jebel Saghro and the Draa Valley.",
    image: "/images/gravel-desert-cycling-morocco.JPG",
  },

  {
    number: "16",
    label: "THREE ATLAS VALLEYS",
    title: "Atlas Mountains Gravel Experience",
    destination: "ASNI, TAHA & OURIKA VALLEYS",
    slug: "atlas-mountains-gravel-experience-3-day",
    duration: "3 days",
    description: "Ride through three contrasting Atlas valleys on a guided gravel escape from Marrakech.",
    image: "/images/gravel-biking-atlas-morocco.jpg",
  },
  {
    number: "17",
    label: "A TWO-DAY ATLAS ESCAPE",
    title: "Atlas Gravel Cycling Escape",
    destination: "AGAFAY, AMIZMIZ & KIK PLATEAU",
    slug: "atlas-gravel-cycling-escape-2-day",
    duration: "2 days",
    description: "Link Agafay, Lake Lalla Takerkoust and the Kik Plateau on a two-day gravel ride.",
    image: "/images/gravel-bike-atlas-mountains.JPG",
  },
  {
    number: "18",
    label: "ATLAS TO ANTI-ATLAS",
    title: "Morocco Gravel Bike Tour: Atlas to Anti-Atlas",
    destination: "MARRAKECH TO AGADIR",
    slug: "morocco-gravel-bike-tour-atlas-to-anti-atlas-7-day",
    duration: "7 days",
    description: "A week-long gravel journey from Marrakech across the Atlas and south to the Atlantic.",
    image: "/images/atlas-to-desert-biking-tour.jpg",
  },
  {
    number: "19",
    label: "THE HIGH ATLAS · 7 RIDE DAYS",
    title: "Morocco’s Atlas Mountain Gravel Bike Tour",
    destination: "DADES, IMILCHIL & HAPPY VALLEY",
    slug: "moroccos-atlas-mountain-gravel-bike-tour-9-day",
    duration: "9 days · 7 ride days",
    description: "Ride 523 km through the High Atlas, Dades Gorge, Imilchil and Happy Valley.",
    image: "/images/gravel-bike-atlas-mountains.JPG",
  },
  {
    number: "20",
    label: "KASBAH COUNTRY · JBEL SAGHRO",
    title: "Authentic Morocco by Bicycle",
    destination: "HIGH ATLAS · DADES · JBEL SAGHRO",
    slug: "authentic-morocco-by-bicycle-8-day",
    duration: "8 days · 5 ride days",
    description: "Ride the Ounila Valley, Skoura, Dades and Jbel Saghro on mixed surfaces.",
    image: "/images/atlas-to-desert-biking-tour.jpg",
  },
];

const destinations = [
  {
    title: "High Atlas Mountains",
    text:
      "Mountain roads and selected tracks lead through changing elevations, terraced valleys and traditional settlements. Route planning should consider gradients, surface, weather and the riding experience of your group.",
    image: "/images/gravel-bike-atlas-mountains.JPG",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Marrakech and the Foothills",
    text:
      "The countryside around Marrakech can provide a starting point for shorter gravel outings and longer journeys towards the Atlas. Confirm start locations, transfers, surfaces and traffic conditions when planning your ride.",
    image: "/images/cycling-tour-from-marrakech.jpg",
    href: "/destinations/marrakech",
  },
  {
    title: "Agafay and Open Terrain",
    text:
      "Agafay offers open views and rocky terrain on the edge of the city. Temperature, water, tyre choice and the exact condition of tracks are important considerations for an enjoyable ride.",
    image: "/images/Agafay-desert-morocco.jpg",
    href: "/destinations/agafay-desert",
  },
  {
    title: "Southern Morocco",
    text:
      "The south offers wide horizons, dry valleys and routes that can connect remote communities and distinctive landscapes. Longer journeys need practical staging, water planning and reliable logistics.",
    image: "/images/south-morocco-cycling-expedition.jpg",
    href: "/destinations",
  },
];

const faqs = [
  {
    question: "What is gravel cycling like in Morocco?",
    answer:
      "Gravel cycling can combine quiet paved roads, compact dirt, rocky tracks and rural routes, depending on the region. Conditions vary, so the planned route should fit your bike, tyres, handling skills and experience. Discuss the intended surface and daily distance before confirming your trip.",
  },
  {
    question: "Do I need to be an experienced cyclist?",
    answer:
      "The experience required depends on the route, distance, elevation and surface. Some shorter rides may suit recreational cyclists, while remote or mountainous itineraries can require stronger fitness, confident bike handling and experience with longer days. Share your usual riding distance and terrain preferences so the route can be considered appropriately.",
  },
  {
    question: "What type of gravel bike should I bring?",
    answer:
      "The best setup depends on the specific route and its surfaces. Tyre width, gearing, braking, carrying capacity and the condition of the bike all matter, especially on rougher tracks. Tell us what bike you ride and the terrain you prefer so equipment needs can be discussed against the proposed itinerary.",
  },
  {
    question: "When is the best time for a gravel cycling holiday?",
    answer:
      "Spring and autumn are often comfortable periods for many Moroccan regions, but conditions vary with altitude and location. Mountain routes can be cold or affected by snow, while lower and desert-edge areas can become very hot in summer. Check the expected conditions for your route and dates before confirming travel.",
  },
  {
    question: "Can I book a private gravel tour?",
    answer:
      "You can enquire about a private route for a couple, friends, club or group. Useful details include dates, group size, preferred daily distance, bike setup, fitness and accommodation expectations. Those details help shape a practical itinerary and identify any transfers or support arrangements that may be needed.",
  },
  {
    question: "What should I carry on a gravel ride in Morocco?",
    answer:
      "Carry suitable water capacity, sun protection, basic repair tools, spare tubes or a tubeless repair kit, a pump or inflator and essential personal items. Depending on the season and elevation, extra layers or rain protection may be needed. Remote routes require particular attention to navigation, food, water and mechanical preparation.",
  },
  {
    question: "Can a gravel trip combine several regions?",
    answer:
      "A multi-region journey may be possible, but driving time between areas needs to be balanced against riding days and recovery. The right plan depends on your total time, desired distances, road conditions and the areas you want to visit. An itinerary should avoid adding more regions than can be enjoyed comfortably.",
  },
];

function contactHref(tourTitle: string, request: "details" | "booking") {
  return `/contact?tour=${encodeURIComponent(tourTitle)}&request=${request}`;
}

function GravelTourCard({ tour }: { tour: Tour }) {
  const href = `/cycling-trips/trip/${tour.slug}`;
  const enquiryHref = contactHref(tour.title, "booking");
  return (
    <article className="gravel-page__card english-tour-card">
      <Link href={href} className="gravel-page__card-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />

        <span className="gravel-page__card-badge">
          {tour.label}
        </span>
      </Link>

      <div className="gravel-page__card-content">
        <h3>
          <Link href={href}>{tour.title}</Link>
        </h3>

        <p>{tour.description}</p>

        <div className="gravel-page__card-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>Gravel cycling · {tour.destination}</span>
        </div>

        <div className="gravel-page__card-bottom">
          <div className="gravel-page__card-info">
            <span className="gravel-page__card-info-label">
              LOCATION
            </span>
            <strong>{tour.destination}</strong>
            {tour.duration && (
              <span className="gravel-page__card-info-duration">{tour.duration}</span>
            )}
          </div>

          <div className="gravel-page__card-actions">
            <Link
              className="gravel-page__card-contact"
              href={enquiryHref}
              aria-label={`Book ${tour.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>

            <Link className="gravel-page__card-view" href={href}>
              <span>More Details</span>
              <span className="gravel-page__card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function GravelCyclingToursPage() {
  return (
    <>
      <main className="cycling-listing gravel-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/gravel-adventure-bike-morocco.jpg"
            alt="Gravel cyclist exploring the landscapes of Morocco"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />
          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">GRAVEL · MOUNTAIN ROADS · MOROCCO</p>
            <h1>Gravel Cycling Tours in Morocco</h1>
            <p className="cl-hero__intro">
              Discover Morocco on two wheels, following quiet roads, rural tracks
              and wide-open landscapes from the Atlas Mountains to the south.
              Explore gravel routes planned around your experience, preferred
              distance and the type of adventure you want from your cycling
              holiday.
            </p>
            <div className="cl-actions">
              <Link className="cl-button cl-button--gold" href="/contact">
                Plan Your Gravel Trip
              </Link>
              <Link className="cl-button cl-button--outline" href="#gravel-options">
                Explore Gravel Tours
              </Link>
            </div>
            <div className="cl-hero__meta">
              <span>QUIET ROADS & TRACKS</span>
              <span>PRIVATE OPTIONS</span>
              <span>ROUTES TO SUIT YOUR LEVEL</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">BEYOND THE BEATEN ROAD</p>
            <h2>Ride between mountain valleys, rural tracks and wide Moroccan horizons.</h2>
          </div>
          <div className="cl-intro__copy">
            <p>
              Gravel cycling offers a flexible way to experience the contrasts
              of Morocco. A single journey can pass through farming landscapes,
              traditional villages, mountain foothills and dry open terrain.
              Quiet roads and selected tracks provide the opportunity to travel
              beyond the busiest routes while experiencing the changing scenery
              at a pace that leaves room for discovery.
            </p>
            <p>
              Each region has its own demands. Gradients, surface quality,
              distance between services, weather and transfers can all affect
              the ride. Your preferred daily mileage, bike setup, fitness and
              confidence on rough terrain should help shape the itinerary. On
              remote stages, planning for water, navigation and basic repairs is
              particularly important.
            </p>
            <p>
              Whether you want a short ride near Marrakech or a multi-day trip
              through mountain and southern landscapes, the aim is to choose a
              route that feels rewarding and realistic for your group.
            </p>
            <Link className="cl-text-link" href="/cycling-trips">
              Explore all cycling tours <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="gravel-options">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">CHOOSE YOUR GRAVEL EXPERIENCE</p>
                <h2>Gravel cycling holidays and routes across Morocco</h2>
              </div>
              <p>
                Choose from short rides, Atlas Mountain routes and longer
                journeys through changing landscapes. The day counts shown are
                suggested itinerary lengths and can be tailored to your group.
                Final routes, surface conditions, daily distance, elevation, bike
                suitability and logistics should be confirmed before booking.
              </p>
            </div>
            <div className="gravel-page__card-grid">
              {gravelTours.map((tour) => (
                <GravelTourCard key={tour.number} tour={tour} />
              ))}
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">YOUR BIKE. YOUR PACE. YOUR ROUTE.</p>
              <h2>Make the most of every kilometre with thoughtful route planning.</h2>
            </div>
            <div>
              <p>
                Gravel routes can change quickly from smooth roads to stony or
                uneven tracks. A well-considered itinerary matches the surface
                to your equipment, keeps daily distances realistic and allows
                for water, food, repairs and recovery. For multi-day rides,
                transfer times and accommodation also need to fit the journey.
              </p>
              <Link className="cl-button cl-button--gold" href="/contact">
                Discuss Your Gravel Trip
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">WHERE TO RIDE</p>
              <h2>Explore gravel cycling regions in Morocco</h2>
            </div>
            <p>
              From mountain roads to dry southern landscapes, each region offers
              a different kind of ride. Consider your travel dates, available
              time, preferred surface and daily distance when deciding where to
              begin.
            </p>
          </div>
          <div className="gravel-page__card-grid">
            {destinations.map((region) => (
              <article className="gravel-page__card" key={region.title}>
                <Link href={region.href} className="gravel-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="gravel-page__region-badge">Gravel destination</span>
                </Link>
                <div className="gravel-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="gravel-page__region-link" href={region.href}>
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
              src="/images/gravel-cycling-holiday-morocco.jpg"
              alt="Gravel cycling holiday through Morocco's varied landscapes"
              loading="lazy"
            />
          </div>
          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">MORE THAN THE MILEAGE</p>
            <h2>Leave room to experience the places between the roads.</h2>
            <p>
              A memorable gravel trip is not only about distance. Rural tracks
              connect landscapes and communities, and there is value in having
              time to stop for views, explore a village or enjoy a break between
              riding stages. Morocco's changing terrain gives each region its
              own character, from mountain valleys to dry open horizons.
            </p>
            <p>
              The best itinerary balances ambition with practicality. Terrain,
              gradients, weather, access to services and time spent transferring
              between regions all shape how much riding fits comfortably into a
              day. A considered plan makes space for both the ride and the
              experience of travelling through the country.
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
                <h2>Local knowledge and practical details for your gravel holiday.</h2>
              </div>
              <p>
                A good gravel itinerary begins with an honest conversation about
                the terrain you enjoy, how far you want to ride and what support
                the journey requires. Those details help make the plan suited to
                your group and the realities of the route.
              </p>
            </div>
            <div className="cl-why-grid">
              <article>
                <span>01</span>
                <h3>Routes that fit your riding</h3>
                <p>Consider your preferred daily distance, climbing, bike handling and comfort on mixed surfaces when discussing route options.</p>
              </article>
              <article>
                <span>02</span>
                <h3>Surface-aware planning</h3>
                <p>Choose a suitable route and equipment with consideration for rough tracks, loose sections, road conditions and seasonal weather.</p>
              </article>
              <article>
                <span>03</span>
                <h3>Practical logistics</h3>
                <p>Plan around water, food, repairs, accommodation, transfers and the support needed for longer or more remote stages.</p>
              </article>
              <article>
                <span>04</span>
                <h3>Time to discover Morocco</h3>
                <p>Make space for mountain views, village life, local food and the changing landscapes beyond the route itself.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="cl-faq">
          <div className="cl-wrap cl-faq__inner">
            <div className="cl-faq__intro">
              <p className="cl-eyebrow cl-eyebrow--dark">GOOD TO KNOW</p>
              <h2>Gravel cycling in Morocco: FAQs</h2>
              <p>
                Find practical answers about gravel terrain, equipment, seasons
                and planning a multi-day ride. For route-specific advice, get in
                touch with your travel dates and riding preferences.
              </p>
              <Link className="cl-text-link" href="/contact">
                Ask us about your trip <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="cl-faq-list">
              {faqs.map((faq, index) => (
                <details className="cl-faq-item" key={faq.question} open={index === 0}>
                  <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="cl-final-cta">
          <img
            src="/images/gravel-desert-cycling-expedition.jpg"
            alt="Open landscapes along a gravel cycling route in Morocco"
            loading="lazy"
          />
          <div className="cl-final-cta__overlay" />
          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">YOUR NEXT GRAVEL ADVENTURE</p>
            <h2>Ready to explore Morocco beyond the beaten road?</h2>
            <p>
              Tell us when you want to travel, what kind of terrain you enjoy and
              how far you prefer to ride each day. We can start a conversation
              about gravel routes, regions and practical arrangements for your
              Morocco cycling holiday.
            </p>
            <div className="cl-actions">
              <Link className="cl-button cl-button--gold" href="/contact">
                Plan Your Gravel Holiday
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
          <span>© {2026} Mountain Bike Morocco</span>
          <span>Morocco cycling adventures, thoughtfully planned.</span>
        </div>
      </footer>

      <style>{`
        .gravel-page {
          --gravel-ink: #202a23;
          --gravel-muted: #525d54;
          --gravel-paper: #fbfaf6;
          --gravel-sand: #f2eee5;
          --gravel-green: #19392d;
          --gravel-gold: #e6bd79;
          --gravel-line: #e8e3d9;
          --gravel-display: var(--serif, Georgia, serif);
          background: var(--gravel-paper);
          color: var(--gravel-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .gravel-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .gravel-page .cl-hero__image {
          object-position: center 48%;
        }

        .gravel-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .gravel-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .gravel-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--gravel-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .gravel-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .gravel-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .gravel-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--gravel-gold);
        }

        .gravel-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .gravel-page .cl-button--gold {
          background: var(--gravel-gold);
          border-color: var(--gravel-gold);
          color: var(--gravel-ink);
        }

        .gravel-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--gravel-ink);
        }

        .gravel-page .cl-button--dark {
          background: var(--gravel-green);
          color: #fff;
        }

        .gravel-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--gravel-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .gravel-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .gravel-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .gravel-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--gravel-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .gravel-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--gravel-line);
        }

        .gravel-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--gravel-sand);
        }

        .gravel-page .cl-dark-band {
          background: var(--gravel-green);
        }

        .gravel-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .gravel-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .gravel-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .gravel-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .gravel-page .gravel-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .gravel-page .cl-hero {
            min-height: 580px;
          }

          .gravel-page .cl-hero__image {
            object-position: 56% center;
          }

          .gravel-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .gravel-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .gravel-page .cl-hero__meta {
            margin-top: 26px;
          }

          .gravel-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .gravel-page #gravel-options {
          scroll-margin-top: 96px;
        }

        /* TOUR CARDS */

        .gravel-page .gravel-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .gravel-page .gravel-page__card {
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

        .gravel-page .gravel-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .gravel-page .gravel-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .gravel-page .gravel-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .gravel-page .gravel-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .gravel-page .gravel-page__card:hover .gravel-page__card-image img {
          transform: scale(1.055);
        }

        .gravel-page .gravel-page__card-badge {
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

        .gravel-page .gravel-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .gravel-page .gravel-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .gravel-page .gravel-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .gravel-page .gravel-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .gravel-page .gravel-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .gravel-page .gravel-page__card-included {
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

        .gravel-page .gravel-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .gravel-page .gravel-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .gravel-page .gravel-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .gravel-page .gravel-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .gravel-page .gravel-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .gravel-page .gravel-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .gravel-page .gravel-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .gravel-page .gravel-page__card-contact {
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

        .gravel-page .gravel-page__card-contact:hover {
          background: #e1eee2;
        }

        .gravel-page .gravel-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .gravel-page .gravel-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--gravel-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .gravel-page .gravel-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .gravel-page .gravel-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .gravel-page .gravel-page__card-bottom {
          flex-wrap: wrap;
        }

        .gravel-page .gravel-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .gravel-page .gravel-page__card-actions {
          flex-wrap: wrap;
        }

        .gravel-page .gravel-page__region-badge {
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

        .gravel-page .gravel-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .gravel-page .gravel-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--gravel-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .gravel-page .gravel-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .gravel-page .gravel-page__region-content p {
          margin: 0 0 17px;
          color: var(--gravel-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .gravel-page .gravel-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .gravel-page :is(.gravel-page__region-link, .gravel-page__region-content h3 a):hover {
          color: var(--gravel-green);
          text-decoration: underline;
        }

        .gravel-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .gravel-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .gravel-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .gravel-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .gravel-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .gravel-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .gravel-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .gravel-page :is(.gravel-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .gravel-page :is(.gravel-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .gravel-page .gravel-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .gravel-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .gravel-page .cl-button,
          .gravel-page .gravel-page__card:hover,
          .gravel-page .gravel-page__card:hover .gravel-page__card-image img,
          .gravel-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
