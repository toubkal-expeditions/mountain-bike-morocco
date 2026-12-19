import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "E-MTB Tours Morocco | Electric Mountain Bike Adventures",
  description:
    "Ride Morocco by electric mountain bike on guided E-MTB tours from Marrakech through the High Atlas, Agafay and southern valleys. Private day rides and multi-day trips.",
  keywords: [
    "E-MTB tours Morocco",
    "electric mountain bike tours Morocco",
    "e-bike tours from Marrakech",
    "Atlas Mountains E-MTB tours",
  ],
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/cycling-trips/e-mtb",
  },
  openGraph: {
    title: "E-MTB Tours Morocco | Atlas & Desert Electric Mountain Bike Adventures",
    description:
      "Explore Morocco on guided electric mountain bike tours through the High Atlas, Agafay and southern valleys, with private day rides and multi-day E-MTB adventures from Marrakech.",
    url: "https://mountain-bike-morocco.com/cycling-trips/e-mtb",
    siteName: "Mountain Bike Morocco",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/eBike-tour-atlas-mountains-morocco.jpg",
        alt: "Electric mountain bike adventure in Morocco's Atlas Mountains",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "E-MTB Tours Morocco | Mountain Bike Morocco",
    description:
      "Guided E-MTB adventures through the High Atlas, Agafay and southern Morocco, including private day rides and multi-day trips from Marrakech.",
    images: ["/images/eBike-tour-atlas-mountains-morocco.jpg"],
  },
};

const emtbTours = [
  {
    number: "01",
    duration: "Day Tour",
    destination: "Marrakech",
    label: "DAY RIDES & FLEXIBLE ADVENTURES",
    title: "E-MTB Day Tours from Marrakech",
    description:
      "Discover the landscapes around Marrakech on an electric mountain bike adventure designed around your available time and riding experience. Explore countryside tracks, rolling foothills and scenic trails while enjoying assistance on climbs and longer stretches. Before your ride, discuss the terrain, battery range, transfers and equipment to ensure the route suits your group and the conditions of the day.",
    image: "/images/day-ebike-tour-from-marrakech.jpg",
    href: "/cycling-trips/trip/emtb-day-tours-from-marrakech-day-tour",
  },
  {
    number: "02",
    duration: "1 day",
    destination: "Ouirgane Valley",
    label: "VALLEY SCENERY & BERBER VILLAGES",
    title: "E-Bike Day Tour – Ouirgane Valley",
    description:
      "Discover the Ouirgane Valley and High Atlas Mountains on a private one-day e-bike tour. Ride through mountain villages, scenic valleys and spectacular Atlas landscapes. Enjoy the quieter countryside around Ouirgane while exploring a route planned around your riding experience, available time and preferred terrain.",
    image: "/images/ouirgane-valley-ebike-tour.jpg",
    href: "/cycling-trips/trip/e-bike-day-tour-ouirgane",
  },
  {
    number: "03",
    duration: "1 day",
    destination: "Kik Plateau",
    label: "PLATEAU LANDSCAPES & ATLAS FOOTHILLS",
    title: "Kik Plateau E-Bike Day Tour",
    description:
      "Discover the open landscapes of the Kik Plateau on a private one-day electric mountain bike adventure from the Marrakech region. Ride through the Atlas foothills, enjoy wide mountain views and pass traditional villages surrounded by rolling countryside. Electric assistance can help make the climbs more manageable while leaving time to appreciate the scenery. The route should be selected according to your riding experience, trail conditions and the battery range available on the day.",
    image: "/images/atlas-mountains-ebike-tour.jpg",
    href: "/cycling-trips/trip/e-bike-day-tour-kik-plateau",
  },
  {
    number: "04",
    duration: "1 day",
    destination: "Imlil Valley",
    label: "HIGH ATLAS VILLAGES & MOUNTAIN SCENERY",
    title: "E-Bike Day Tour – Imlil Valley",
    description:
      "Discover the Imlil Valley and High Atlas Mountains on a private one-day e-bike tour. Ride through mountain villages, scenic valleys and spectacular Atlas landscapes. Explore the mountain scenery around Imlil on a route planned around your riding experience, preferred pace and the conditions of the day.",
    image: "/images/imlil-cycling-adventure-tour.jpeg",
    href: "/cycling-trips/trip/e-bike-day-tour-imlil-valley",
  },
  {
    number: "05",
    duration: "Flexible duration",
    destination: "High Atlas",
    label: "HIGH MOUNTAINS & SCENIC TRAILS",
    title: "Atlas Mountains E-MTB Tours",
    description:
      "Explore the High Atlas by electric mountain bike, where mountain tracks, terraced valleys and traditional Amazigh villages create an unforgettable backdrop. Electric assistance can help you manage demanding climbs while leaving more energy to appreciate the scenery and enjoy the descent. Route selection should take account of elevation, trail conditions, battery capacity, technical difficulty and your group's experience.",
    image: "/images/eBike-tour-atlas-mountains-morocco.jpg",
    href: "/cycling-trips/trip/atlas-mountains-emtb-tours-flexible-duration",
  },
  {
    number: "06",
    duration: "3 days",
    destination: "High Atlas",
    label: "MULTI-DAY MOUNTAIN EXPLORATION",
    title: "Three-Day Atlas E-Bike Escape",
    description:
      "Spend several days discovering the Atlas Mountains with an itinerary that balances riding, mountain scenery and time in the villages along the route. A multi-day electric mountain bike trip requires careful planning for daily distances, charging arrangements, accommodation and luggage transfers where needed. The itinerary can be discussed around your dates, preferred pace and the kind of terrain you enjoy riding.",
    image: "/images/atlas_mountain_ebike_tour_3days-2.jpg",
    href: "/cycling-trips/trip/three-day-atlas-e-bike-escape-3-day",
  },
  {
    number: "07",
    duration: "Private itinerary",
    destination: "Morocco",
    label: "PERSONALISED CYCLING HOLIDAYS",
    title: "Private E-MTB Holidays",
    description:
      "A private electric mountain bike holiday gives your group greater flexibility over travel dates, destinations, daily distances and the balance between riding and exploring Morocco. It can suit friends, couples, families with appropriate riding experience or cycling groups who want to travel together. Share your preferred bike type, fitness, group size and accommodation expectations so the practical arrangements can be considered before an itinerary is confirmed.",
    image: "/images/group-ebike-tour-morocco.jpg",
    href: "/cycling-trips/trip/private-emtb-holidays-private-itinerary",
  },
  {
    number: "08",
    duration: "Flexible duration",
    destination: "Imlil & Ouirgane",
    label: "VILLAGES, VALLEYS & RURAL TRACKS",
    title: "Imlil and Ouirgane E-MTB Adventures",
    description:
      "Discover the quieter side of the Atlas through mountain villages, cultivated valleys and rural tracks around the Imlil and Ouirgane areas. Electric assistance can make some climbs more manageable, but rocky surfaces, steep sections and changing trail conditions still require suitable handling skills. A route should be selected according to the abilities of your group, available riding time and the support required along the way.",
    image: "/images/ouirgane-valley-ebike-tour.jpg",
    href: "/cycling-trips/trip/imlil-and-ouirgane-emtb-adventures-flexible-duration",
  },
  {
    number: "09",
    duration: "Flexible duration",
    destination: "Agafay & Southern Morocco",
    label: "OPEN LANDSCAPES & DESERT EDGE",
    title: "Agafay and Southern Morocco E-MTB",
    description:
      "Experience a different side of Morocco on electric-assisted rides through open, rocky landscapes and selected routes in the south. These environments offer wide horizons and a contrast to the greener mountain valleys, but exposed terrain and heat can increase the demands of a ride. Planning should account for water, temperature, battery range, route surfaces and support arrangements before departure.",
    image: "/images/saghro-morocco-e-bike-tour.jpg",
    href: "/cycling-trips/trip/agafay-and-southern-morocco-emtb-flexible-duration",
  },
  {
    number: "10",
    duration: "2 days",
    destination: "Atlas Mountains",
    label: "BERBER VILLAGES & VALLEY TRACKS",
    title: "Atlas Berber Valley E-Bike Tour",
    description:
      "Spend two days riding through the Atlas foothills, with routes planned around traditional Berber villages, cultivated terraces and valley scenery. Electric assistance can help on climbs, while the daily distance and trail difficulty should be matched to your riding experience. The itinerary can include time for village stops and landscape viewpoints, with transfers and overnight arrangements discussed before travel.",
    image: "/images/berber-villages-cycling-expeditions.jpg",
    href: "/cycling-trips/trip/atlas-berber-valley-e-bike-tour-2-day",
  },
  {
    number: "11",
    duration: "4 days",
    destination: "Atlas Mountains",
    label: "MOUNTAIN TRAILS & HIGH ATLAS SCENERY",
    title: "Atlas Mountains E-Bike Tour",
    description:
      "Explore the Atlas Mountains over four days of electric-assisted riding through mountain tracks, rural valleys and traditional settlements. Route planning should balance climbing, technical sections, daily distance and time to enjoy the landscape. Battery range, charging arrangements and support between stages need to be considered when shaping the final itinerary.",
    image: "/images/e-bike-tour-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-mountains-e-bike-tour-4-day",
  },
  {
    number: "12",
    duration: "8 days",
    destination: "Atlas & Desert",
    label: "MOUNTAINS TO DESERT LANDSCAPES",
    title: "Atlas & Desert E-MTB Tour",
    description:
      "Connect the High Atlas with the changing landscapes of southern Morocco on an eight-day journey concept. The trip can combine mountain riding, remote tracks and desert-edge scenery, with transfer time planned realistically between regions. Daily stages, battery logistics, water, accommodation and seasonal conditions all need to be reviewed before the route is confirmed.",
    image: "/images/sahara-desert-ebike-expeditions.jpg",
    href: "/cycling-trips/trip/atlas-and-desert-emtb-tour-8-day",
  },
  {
    number: "13",
    duration: "4 days",
    destination: "Morocco",
    label: "FAMILY RIDING & SHARED DISCOVERY",
    title: "Morocco Family E-Bike Tour",
    description:
      "Plan a four-day family cycling holiday around suitable routes, the ages and abilities of the riders, and the kind of experience everyone hopes to enjoy. Electric assistance may help eligible riders manage gentle climbs, but bike fit, handling skills and route selection remain important. The itinerary should include manageable stages, breaks, support arrangements and accommodation that work for your family.",
    image: "/images/group-ebike-tour-morocco.jpg",
    href: "/cycling-trips/trip/morocco-family-e-bike-tour-4-day",
  },
  {
    number: "14",
    duration: "5 days",
    destination: "Atlas Mountains",
    label: "COMFORT, SCENERY & PRIVATE RIDING",
    title: "Atlas Luxury E-Bike Tour",
    description:
      "Combine electric-assisted riding in the Atlas with a more comfort-focused holiday planned around your preferred accommodation and pace. A five-day itinerary can be discussed with attention to route quality, transfers, daily distances and time to enjoy the region away from the bike. The final inclusions, lodging and support arrangements should be agreed before booking.",
    image: "/images/luxury-biking-ebike-tours-morocco.jpg",
    href: "/cycling-trips/trip/atlas-luxury-e-bike-tour-5-day",
  },
  {
    number: "15",
    duration: "3 days",
    destination: "Morocco",
    label: "A SHORT MOROCCO CYCLING ESCAPE",
    title: "Morocco E-MTB Tour",
    description:
      "Make the most of a three-day trip with an electric mountain bike itinerary shaped around your experience and available time. Choose a suitable area, then discuss daily riding, transfers, charging opportunities and the balance between time on the trail and discovering local scenery. The route should reflect current conditions and the needs of your group.",
    image: "/images/e-mtb-tour-holiday-morocco.jpg",
    href: "/cycling-trips/trip/morocco-emtb-tour-3-day",
  },
  {
    number: "16",
    duration: "6 days",
    destination: "Atlas & Atlantic Coast",
    label: "FROM MOUNTAIN INTERIORS TO THE COAST",
    title: "Atlas to Atlantic Coast E-Bike Tour",
    description:
      "Discuss a six-day journey linking the Atlas region with Morocco's Atlantic coast, combining varied landscapes and electric-assisted riding. The itinerary needs to account for the distances between regions, transfer logistics and where suitable cycling stages fit. Daily routes, charging, accommodation and the season should all be considered before travel plans are finalised.",
    image: "/images/essaouira-cycling-holiday.jpg",
    href: "/cycling-trips/trip/atlas-to-atlantic-coast-e-bike-tour-6-day",
  },
  {
    number: "17",
    duration: "8 days",
    destination: "Southern Morocco",
    label: "SOUTHERN VALLEYS & OPEN TERRAIN",
    title: "South Morocco E-Bike Tour",
    description:
      "Explore southern Morocco over eight days with an itinerary designed around the region's valleys, mountain scenery and more open terrain. Route planning should allow for longer transfers, remote stretches, water, weather and charging needs. Share your preferred pace and the type of riding you enjoy so the proposed stages can be reviewed realistically.",
    image: "/images/south-ebike-tourmorocco.jpg",
    href: "/cycling-trips/trip/south-morocco-e-bike-tour-8-day",
  },
  {
    number: "18",
    duration: "3 days",
    destination: "Atlas Valleys",
    label: "VALLEY TRAILS & RURAL VILLAGES",
    title: "Three Valley E-Bike Tour",
    description:
      "Discover three contrasting valleys on a three-day electric mountain bike experience, with riding planned around the terrain and the group's confidence. The route can balance countryside tracks, climbs and time to stop in villages or at scenic viewpoints. Daily distances, battery requirements and any transfers should be confirmed as part of the itinerary.",
    image: "/images/ouirgane-valley-ebike-tour.jpg",
    href: "/cycling-trips/trip/three-valley-e-bike-tour-3-day",
  },
  {
    number: "19",
    duration: "7 days",
    destination: "Marrakech & Atlas",
    label: "CITY ACCESS & ATLAS EXPLORATION",
    title: "Atlas Marrakech E-Bike Tour",
    description:
      "Begin in Marrakech and explore selected countryside and Atlas routes on a seven-day electric mountain bike journey concept. A trip of this length gives room to discuss more than one riding area, while still allowing for realistic transfer times, battery planning and recovery. The final itinerary should match your travel dates, riding experience and preferred accommodation.",
    image: "/images/e-mtb-tour-from-marrakech.jpg",
    href: "/cycling-trips/trip/atlas-marrakech-e-bike-tour-7-day",
  },
  {
    number: "20",
    duration: "4 days",
    destination: "Atlas Mountains",
    label: "ATLAS MOUNTAIN RIDING",
    title: "E-Bike Tour Atlas Mountains",
    description:
      "Spend four days exploring selected Atlas Mountain routes by electric bike. The terrain may range from rural tracks to more demanding mountain sections, so route choice should reflect the group's skills, fitness and confidence. Discuss battery range, charging options, accommodation and support before choosing the stages for your trip.",
    image: "/images/atlas_mountain_ebike_tour_3days-6.jpg",
    href: "/cycling-trips/trip/e-bike-tour-atlas-mountains-4-day",
  },
  {
    number: "21",
    duration: "6 days",
    destination: "High Atlas Mountains",
    label: "SIX-DAY ATLAS E-BIKE TOUR",
    title: "6-Day e-Bike Tour in the Atlas Mountains",
    description: "Ride Atlas tracks and village routes over six days with electric assistance. The plan accounts for climbing, battery range and charging options.",
    image: "/images/eBike-tour-atlas-mountains-morocco.jpg",
    href: "/cycling-trips/trip/6-day-ebike-tour-atlas-mountains",
  },
  {
    number: "22",
    duration: "5 days",
    destination: "Atlas Mountains near Marrakech",
    label: "VILLAGES & VALLEY TRACKS",
    title: "5-Day Atlas Villages by E-Bike",
    description: "Explore Atlas villages, valley tracks and cultivated terraces on a five-day electric bike journey planned around your group.",
    image: "/images/atlas-mountains-ebike-tour.jpg",
    href: "/cycling-trips/trip/5-day-atlas-villages-by-ebike",
  },
  {
    number: "23",
    duration: "5 days / 4 nights",
    destination: "Agafay Desert & High Atlas",
    label: "DESERT TO MOUNTAIN EXPEDITION",
    title: "Agafay to Atlas by E-Mountain Bike",
    description:
      "Ride from the rocky Agafay Desert into the High Atlas on a supported 5-day E-MTB expedition through Amizmiz, Marigha and Imlil, with approximately 142 km of riding and 4,720 m of climbing.",
  image: "/images/ebike-riders-mountain-dirt-road.webp",
    href: "/cycling-trips/trip/agafay-to-atlas-e-mtb-tour-5-day",
  },
];

const destinations = [
  {
    title: "High Atlas Mountains",
    text:
      "Mountain scenery, traditional settlements and varied tracks make the High Atlas a natural starting point for an electric mountain bike holiday. The right route depends on altitude, trail conditions, climbing ability, battery range and the amount of time you have available.",
    image: "/images/eBike-tour-atlas-mountains-morocco.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Imlil and Toubkal Region",
    text:
      "Explore the mountain landscapes around Imlil, where terraced fields, village paths and rugged tracks create a distinctive setting for guided riding. Discuss the route surface and technical difficulty in advance, particularly where trails are steep, rocky or exposed.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/destinations/imlil-toubkal",
  },
  {
    title: "Marrakech and the Foothills",
    text:
      "Marrakech provides a convenient base for shorter E-MTB experiences and journeys into the surrounding countryside. Depending on the route, you can combine a city stay with guided riding, rural scenery and time exploring areas outside the busiest streets.",
    image: "/images/e-mtb-tour-from-marrakech.jpg",
    href: "/destinations/marrakech",
  },
  {
    title: "Agafay and Open Terrain",
    text:
      "The rocky landscapes around Agafay provide a contrast to the higher Atlas valleys. Route planning should take account of exposed conditions, loose stones, water requirements, temperature and battery capacity, particularly during warmer periods.",
    image: "/images/Agafay-desert-morocco.jpg",
    href: "/destinations/agafay-desert",
  },
];

const faqs = [
  {
    question: "What is an E-MTB tour in Morocco?",
    answer:
      "An E-MTB tour uses an electric mountain bike to assist your pedalling while you explore trails, mountain tracks and countryside routes. Assistance can help on climbs and longer rides, but you still need to pedal, control the bike and ride within your abilities. The suitable route depends on your fitness, handling skills, the terrain and the conditions on the day.",
  },
  {
    question: "Do I need experience riding an electric mountain bike?",
    answer:
      "Experience with a mountain bike is useful because electric assistance does not remove the challenges of rocky surfaces, steep gradients, loose stones or technical descents. Riders new to E-MTBs should become familiar with the bike's weight, braking and assistance settings before attempting difficult terrain. Tell us about your experience so the route can be discussed appropriately.",
  },
  {
    question: "How far can I ride on an E-MTB battery?",
    answer:
      "Battery range varies with the bike and battery, rider weight, elevation, assistance setting, temperature, trail surface and riding style. Long climbs and high assistance levels can use more energy than easier terrain. Your itinerary should allow a realistic battery margin and account for available charging or other support where required.",
  },
  {
    question: "When is the best time for an E-MTB holiday in Morocco?",
    answer:
      "Spring and autumn are often suitable periods for many lower and mid-altitude routes, but the best dates depend on the region and elevation. Higher mountain areas may be cold or affected by snow, while lower terrain can become very hot in summer. Check conditions for your intended route and travel dates before confirming your trip.",
  },
  {
    question: "Can beginners join an electric mountain bike tour?",
    answer:
      "Some easier routes may suit recreational riders with basic cycling skills, but not every mountain trail is appropriate for beginners. Electric assistance helps with pedalling but does not make technical descents or difficult surfaces automatically easy. Share the group's experience, fitness and confidence so a more appropriate route can be considered.",
  },
  {
    question: "Can I bring my own electric mountain bike?",
    answer:
      "You can discuss travelling with your own E-MTB when making an enquiry. Airline battery policies, transport arrangements, charging requirements and the bike's condition all need consideration. Provide the bike model, battery details and any special equipment needs so the arrangements can be reviewed before travel.",
  },
  {
    question: "Can an E-MTB trip be organised for a private group?",
    answer:
      "You can enquire about a private trip for friends, a cycling club or a group travelling together. Useful details include your travel dates, number of riders, experience levels, preferred regions, bike requirements and accommodation preferences. If riders have different abilities or battery requirements, these should be considered during route planning.",
  },
];

const emtbSeoSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://mountain-bike-morocco.com/cycling-trips/e-mtb#webpage",
      url: "https://mountain-bike-morocco.com/cycling-trips/e-mtb",
      name: "E-MTB Tours Morocco | Electric Mountain Bike Adventures",
      description:
        "Guided electric mountain bike tours from Marrakech through Morocco's High Atlas, Agafay and southern valleys.",
      isPartOf: { "@id": "https://mountain-bike-morocco.com/#website" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://mountain-bike-morocco.com/" },
        { "@type": "ListItem", position: 2, name: "Cycling Trips", item: "https://mountain-bike-morocco.com/cycling-trips" },
        { "@type": "ListItem", position: 3, name: "E-MTB Tours Morocco", item: "https://mountain-bike-morocco.com/cycling-trips/e-mtb" },
      ],
    },
    {
      "@type": "ItemList",
      name: "E-MTB tours in Morocco",
      itemListElement: emtbTours.map((tour, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "TouristTrip",
          name: tour.title,
          description: tour.description,
          url: `https://mountain-bike-morocco.com${tour.href}`,
          image: `https://mountain-bike-morocco.com${tour.image}`,
        },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

function EmtbTourCard({ tour }: { tour: (typeof emtbTours)[number] }) {
  const enquiryHref = {
    pathname: "/contact",
    query: { tour: tour.title, request: "booking" },
  };
  return (
    <article className="emtb-page__card english-tour-card">
      <Link href={tour.href} className="emtb-page__card-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />

        <span className="emtb-page__card-badge">
          {tour.label}
        </span>

        <span className="emtb-page__card-local">
          {tour.destination}
        </span>
      </Link>

      <div className="emtb-page__card-content">
        <h3>
          <Link href={tour.href}>{tour.title}</Link>
        </h3>

        <p>{tour.description}</p>

        <div className="emtb-page__card-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>Mountain Bike Morocco</span>
        </div>

        <div className="emtb-page__card-bottom">
          <div className="emtb-page__card-info">
            <span className="emtb-page__card-info-label">
              LOCATION
            </span>
            <strong>{tour.destination}</strong>
            {tour.duration && (
              <span className="emtb-page__card-info-duration">{tour.duration}</span>
            )}
          </div>

          <div className="emtb-page__card-actions">
            <Link
              className="emtb-page__card-contact"
              href={enquiryHref}
              aria-label={`Book ${tour.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>

            <Link className="emtb-page__card-view" href={tour.href}>
              <span>More Details</span>
              <span className="emtb-page__card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ElectricMountainBikeToursPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(emtbSeoSchema) }}
      />
      <main className="cycling-listing emtb-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/eBike-tour-atlas-mountains-morocco.jpg"
            alt="Electric mountain bike adventure in Morocco's Atlas Mountains"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />
          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">E-MTB · ATLAS MOUNTAINS · MOROCCO</p>
            <h1>Electric Mountain Bike Tours in Morocco</h1>
            <p className="cl-hero__intro">
              Discover Morocco on an electric mountain bike, from Atlas Mountain
              trails and traditional villages to scenic countryside routes near
              Marrakech. Explore more of the landscape with a ride planned around
              your experience, preferred terrain, battery range and the kind of
              adventure you want.
            </p>
            <div className="cl-actions">
              <Link className="cl-button cl-button--gold" href="/contact">
                Plan Your E-MTB Trip
              </Link>
              <Link className="cl-button cl-button--outline" href="#emtb-options">
                Explore E-MTB Tours
              </Link>
            </div>
            <div className="cl-hero__meta">
              <span>ELECTRIC-ASSISTED RIDING</span>
              <span>PRIVATE OPTIONS</span>
              <span>ROUTES TO SUIT YOUR LEVEL</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">RIDE FURTHER. DISCOVER MORE.</p>
            <h2>Explore Morocco's mountain landscapes with electric assistance.</h2>
          </div>
          <div className="cl-intro__copy">
            <p>
              An electric mountain bike can open up different ways to experience
              Morocco. Pedal-assisted riding can help on long climbs and make it
              easier to maintain a steady pace across varied terrain. In the
              Atlas Mountains, this can create more opportunities to enjoy
              mountain views, pass through traditional villages and explore
              remote countryside without making every climb the main focus of
              the day.
            </p>
            <p>
              Choosing the right E-MTB journey still requires careful planning.
              Bike handling, elevation, trail surface, battery range and the
              availability of charging all affect how a ride feels. We recommend
              sharing your riding experience, preferred bike type, travel dates
              and expectations at the beginning so that the route and practical
              arrangements can be discussed realistically.
            </p>
            <p>
              Whether you have time for a guided day ride or want to discuss a
              longer mountain itinerary, the aim is to find an experience that
              balances enjoyable riding with the landscapes and local culture
              you want to discover.
            </p>
            <Link className="cl-text-link" href="/cycling-trips">
              Explore all cycling tours <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="emtb-options">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">CHOOSE YOUR E-MTB EXPERIENCE</p>
                <h2>Electric mountain bike holidays and guided riding experiences</h2>
              </div>
              <p>
                Choose from day rides and multi-day journeys through Morocco's
                mountain regions, valleys, desert landscapes and coast. Each
                itinerary should be matched to your riding experience, battery
                requirements, available time and preferred terrain.
              </p>
            </div>

            <div className="emtb-page__card-grid">
              {emtbTours.map((tour) => (
                <EmtbTourCard key={tour.number} tour={tour} />
              ))}
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">YOUR BATTERY. YOUR ROUTE. YOUR PACE.</p>
              <h2>Good E-MTB planning means more confidence on every ride.</h2>
            </div>
            <div>
              <p>
                Electric assistance can help you enjoy longer climbs, but battery
                use depends on elevation, terrain, assistance level and riding
                conditions. A realistic plan considers your bike's range,
                charging opportunities, daily distance and the support available
                along the route. We can discuss these details with you before
                your itinerary is confirmed.
              </p>
              <Link className="cl-button cl-button--gold" href="/contact">
                Discuss Your E-MTB Requirements
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">WHERE TO RIDE</p>
              <h2>Explore E-MTB destinations across Morocco</h2>
            </div>
            <p>
              The best destination depends on your preferred riding style, the
              amount of climbing you enjoy, the available time and seasonal
              conditions. Explore these regions as a starting point for planning
              an electric mountain bike experience.
            </p>
          </div>

          <div className="emtb-page__card-grid">
            {destinations.map((region) => (
              <article className="emtb-page__card" key={region.href}>
                <Link href={region.href} className="emtb-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="emtb-page__region-badge">E-MTB destination</span>
                </Link>
                <div className="emtb-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <div className="emtb-page__region-actions">
                    <Link className="emtb-page__region-link" href={region.href}>
                      Explore Destination <span aria-hidden="true">↗</span>
                    </Link>
                    <Link className="emtb-page__region-link" href="/contact">
                      Plan a Ride <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cl-editorial">
          <div className="cl-editorial__image">
            <img src="/images/group-ebike-tour-morocco.jpg" alt="Riders enjoying an electric-assisted cycling adventure in Morocco" loading="lazy" />
          </div>
          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">BEYOND THE BATTERY</p>
            <h2>Discover the landscapes, villages and quieter trails of Morocco.</h2>
            <p>
              An E-MTB holiday is about more than electric assistance. It is an
              opportunity to travel through changing landscapes, pause at
              mountain viewpoints and experience rural Morocco at a pace that
              leaves space for discovery. The journey can include village visits,
              time to appreciate the scenery and opportunities to experience
              local food and culture between rides.
            </p>
            <p>
              A well-planned itinerary allows the practical details to support
              the experience. Distances, elevation, battery capacity, charging,
              recovery time and transfers all deserve attention. These
              considerations are especially important when a route connects
              different valleys or travels away from regular services. Planning
              them in advance helps establish realistic stages for your group.
            </p>
            <Link className="cl-button cl-button--dark" href="/about">Learn About Our Approach</Link>
          </div>
        </section>

        <section className="cl-why">
          <div className="cl-wrap">
            <div className="cl-section-heading cl-section-heading--light">
              <div>
                <p className="cl-eyebrow">WHY PLAN YOUR RIDE WITH US</p>
                <h2>Local insight and practical planning for your E-MTB holiday.</h2>
              </div>
              <p>
                Electric mountain bike trips require a balance between riding
                ambition and practical details. Clear conversations about
                experience, terrain, equipment and battery range help you prepare
                for a journey that suits your group.
              </p>
            </div>
            <div className="cl-why-grid">
              <article><span>01</span><h3>Routes suited to your ability</h3><p>Discuss riding confidence, fitness and preferred terrain so that the route can be considered around your experience.</p></article>
              <article><span>02</span><h3>Battery-aware planning</h3><p>Consider daily elevation, distance, assistance settings and charging options when planning each stage of the journey.</p></article>
              <article><span>03</span><h3>Thoughtful logistics</h3><p>Talk through bike requirements, transfers, accommodation and any support needed for your chosen route.</p></article>
              <article><span>04</span><h3>More than the ride</h3><p>Make time for mountain views, village life, local food and the places that give your Moroccan journey its character.</p></article>
            </div>
          </div>
        </section>

        <section className="cl-faq">
          <div className="cl-wrap cl-faq__inner">
            <div className="cl-faq__intro">
              <p className="cl-eyebrow cl-eyebrow--dark">GOOD TO KNOW</p>
              <h2>Electric mountain biking in Morocco: FAQs</h2>
              <p>
                Find answers to common questions about E-MTB riding, batteries,
                route difficulty and preparing for a cycling holiday. For advice
                about a particular journey, contact us with your dates and riding
                preferences.
              </p>
              <Link className="cl-text-link" href="/contact">Ask us about your trip <span aria-hidden="true">↗</span></Link>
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
          <img src="/images/mountain-biking-atlas-mountains-morocco.jpg" alt="Atlas Mountain scenery for an electric mountain bike holiday" loading="lazy" />
          <div className="cl-final-cta__overlay" />
          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">YOUR NEXT E-MTB ADVENTURE</p>
            <h2>Ready to discover Morocco on an electric mountain bike?</h2>
            <p>
              Tell us when you would like to travel, how you prefer to ride and
              what kind of landscape you want to explore. We can start a
              conversation about the routes, equipment and practical arrangements
              for an E-MTB holiday that fits your plans.
            </p>
            <div className="cl-actions">
              <Link className="cl-button cl-button--gold" href="/contact">Plan Your E-MTB Holiday</Link>
              <Link className="cl-button cl-button--outline" href="/cycling-trips">View All Cycling Tours</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer cycling-listing__footer">
        <div className="page-width footer-grid">
          <div className="footer-brand">
            <Link className="brand" href="/">
              <img className="brand__logo" src="/images/mountain-bike-morocco-logo.png" alt="Mountain Bike Morocco" />
              <span>MOUNTAIN BIKE <em>MOROCCO</em></span>
            </Link>
            <p>Guided mountain biking, E-MTB, gravel and road cycling experiences across Morocco. Discover the landscapes, trails and local culture at your own pace.</p>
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
            <Link href="/destinations/toubkal">Imlil &amp; Toubkal</Link>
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
          © 2026 Mountain Bike Morocco
          <span>Morocco cycling adventures, thoughtfully planned.</span>
        </div>
      </footer>

      <style>{`
        .emtb-page {
          --emtb-ink: #202a23;
          --emtb-muted: #525d54;
          --emtb-paper: #fbfaf6;
          --emtb-sand: #f2eee5;
          --emtb-green: #19392d;
          --emtb-gold: #e6bd79;
          --emtb-line: #e8e3d9;
          --emtb-display: var(--serif, Georgia, serif);
          background: var(--emtb-paper);
          color: var(--emtb-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .emtb-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .emtb-page .cl-hero__image {
          object-position: center 48%;
        }

        .emtb-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .emtb-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .emtb-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--emtb-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .emtb-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .emtb-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .emtb-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--emtb-gold);
        }

        .emtb-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .emtb-page .cl-button--gold {
          background: var(--emtb-gold);
          border-color: var(--emtb-gold);
          color: var(--emtb-ink);
        }

        .emtb-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--emtb-ink);
        }

        .emtb-page .cl-button--dark {
          background: var(--emtb-green);
          color: #fff;
        }

        .emtb-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--emtb-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .emtb-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .emtb-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .emtb-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--emtb-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .emtb-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--emtb-line);
        }

        .emtb-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--emtb-sand);
        }

        .emtb-page .cl-dark-band {
          background: var(--emtb-green);
        }

        .emtb-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .emtb-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .emtb-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .emtb-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .emtb-page .emtb-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .emtb-page .cl-hero {
            min-height: 580px;
          }

          .emtb-page .cl-hero__image {
            object-position: 56% center;
          }

          .emtb-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .emtb-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .emtb-page .cl-hero__meta {
            margin-top: 26px;
          }

          .emtb-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .emtb-page #emtb-options {
          scroll-margin-top: 96px;
        }

        /* TOUR CARDS */

        .emtb-page .emtb-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .emtb-page .emtb-page__card {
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

        .emtb-page .emtb-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .emtb-page .emtb-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .emtb-page .emtb-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .emtb-page .emtb-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .emtb-page .emtb-page__card:hover .emtb-page__card-image img {
          transform: scale(1.055);
        }

        .emtb-page .emtb-page__card-badge {
          position: absolute;
          z-index: 2;
          top: 14px;
          left: 14px;
          max-width: calc(100% - 125px);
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

        .emtb-page .emtb-page__card-local {
          position: absolute;
          z-index: 2;
          top: 14px;
          right: 14px;
          padding: 8px 11px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 4px;
          background: rgba(36, 59, 44, .94);
          color: #fff;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .07em;
          text-transform: uppercase;
        }

        .emtb-page .emtb-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .emtb-page .emtb-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .emtb-page .emtb-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .emtb-page .emtb-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .emtb-page .emtb-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .emtb-page .emtb-page__card-included {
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

        .emtb-page .emtb-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .emtb-page .emtb-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .emtb-page .emtb-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .emtb-page .emtb-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .emtb-page .emtb-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .emtb-page .emtb-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .emtb-page .emtb-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .emtb-page .emtb-page__card-contact {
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

        .emtb-page .emtb-page__card-contact:hover {
          background: #e1eee2;
        }

        .emtb-page .emtb-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .emtb-page .emtb-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--emtb-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .emtb-page .emtb-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .emtb-page .emtb-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .emtb-page .emtb-page__card-bottom {
          flex-wrap: wrap;
        }

        .emtb-page .emtb-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .emtb-page .emtb-page__card-local {
          max-width: 100px;
          overflow-wrap: anywhere;
        }

        .emtb-page .emtb-page__card-local {
          line-height: 1.35;
        }

        .emtb-page .emtb-page__card-actions {
          flex-wrap: wrap;
        }

        .emtb-page .emtb-page__region-badge {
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

        .emtb-page .emtb-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .emtb-page .emtb-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--emtb-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .emtb-page .emtb-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .emtb-page .emtb-page__region-content p {
          margin: 0 0 17px;
          color: var(--emtb-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .emtb-page .emtb-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .emtb-page :is(.emtb-page__region-link, .emtb-page__region-content h3 a):hover {
          color: var(--emtb-green);
          text-decoration: underline;
        }

        .emtb-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .emtb-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .emtb-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .emtb-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .emtb-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .emtb-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .emtb-page .cl-steps {
          gap: 25px;
        }

        .emtb-page .cl-steps article {
          padding: 23px 24px 25px;
          border: 1px solid #e9e4da;
          border-radius: 16px;
          background: #fff;
          box-shadow: 0 3px 12px rgba(34, 39, 31, .045);
        }

        .emtb-page .cl-steps article h3 {
          color: var(--emtb-ink);
          font-size: 17px;
        }

        .emtb-page .cl-steps article p,
        .emtb-page .cl-why-grid article p {
          font-size: 14px;
        }

        .emtb-page .emtb-page__region-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 18px;
          margin-top: auto;
        }

        @media (max-width: 1000px) {
          .emtb-page :is(.emtb-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .emtb-page :is(.emtb-page__card-grid, .cl-why-grid, .cl-steps) {
            grid-template-columns: minmax(0, 1fr);
          }

          .emtb-page .emtb-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .emtb-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .emtb-page .cl-button,
          .emtb-page .emtb-page__card:hover,
          .emtb-page .emtb-page__card:hover .emtb-page__card-image img,
          .emtb-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
