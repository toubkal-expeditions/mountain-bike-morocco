import type { Metadata } from "next";
import Link from "next/link";
import HomeHeroCarousel from "@/components/HomeHeroCarousel";

export const metadata: Metadata = {
  title: "Morocco Bike Tours: MTB, E-MTB, Gravel & Road",
  description:
    "Discover guided Morocco cycling tours, from Atlas Mountains MTB and E-MTB adventures to gravel, road bike and private rides from Marrakech.",
  alternates: {
    canonical: "/",
    languages: { en: "/", es: "/es" },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://mountain-bike-morocco.com/",
    siteName: "Mountain Bike Morocco",
    title: "Mountain Bike Tours in Morocco | Mountain Bike Morocco",
    description:
      "Explore the Atlas Mountains and beyond on guided MTB, E-MTB and gravel cycling adventures with local Moroccan guides.",
    images: [
      {
        url: "/images/morocco-cycling-tour-hero.jpg",
        alt: "Mountain biking in Morocco's Atlas Mountains",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mountain Bike Tours in Morocco | Mountain Bike Morocco",
    description:
      "Guided MTB, E-MTB and gravel cycling adventures across Morocco.",
    images: ["/images/morocco-cycling-tour-hero.jpg"],
  },
};

const tours = [
  {
    category: "MTB ADVENTURE",
    title: "Atlas Mountains Mountain Bike Tour",
    description:
      "Explore the spectacular trails of Morocco's High Atlas Mountains on a guided mountain biking adventure. Ride ancient mule tracks, discover traditional Amazigh villages, cross dramatic valleys and enjoy panoramic mountain scenery with experienced local guides. Each itinerary can be adapted to your experience, technical ability and preferred riding distance.",
    duration: "3–7 days",
    level: "Intermediate",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/cycling-trips/high-atlas",
  },
  {
    category: "MTB ADVENTURE",
    title: "High Atlas Singletrack Expedition",
    description:
      "Spend several days discovering the riding potential of the High Atlas. Each stage reveals a different landscape, from rocky mountain paths to terraced farmland and remote villages. We plan the route, local stays and support around your group's needs, creating a multi-day experience that balances riding, scenery and cultural discovery.",
    duration: "4–7 days",
    level: "Experienced",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/high-atlas",
  },
  {
    category: "MTB ADVENTURE",
    title: "Anti-Atlas Mountain Bike Tour",
    description:
      "Discover the rugged landscapes of southern Morocco on a mountain biking journey through the Anti-Atlas. Explore rocky tracks, remote valleys and traditional villages while enjoying the distinctive scenery of this quieter mountain region. Your itinerary can be adapted to your riding experience, preferred daily distances and available travel time.",
    duration: "3–6 days",
    level: "Intermediate",
    image: "/images/anti-atlas-cycling-tour.jpg",
    href: "/cycling-trips/mtb",
  },
  {
    category: "E-MTB EXPERIENCE",
    title: "Atlas Mountains E-MTB Adventure",
    description:
      "Discover more of Morocco with the assistance of a modern electric mountain bike. Explore scenic singletrack, remote mountain villages and rewarding descents, with flexible itineraries suited to different fitness levels. Enjoy the freedom to cover more terrain while experiencing the landscapes and culture of the Atlas Mountains.",
    duration: "2–6 days",
    level: "All levels",
    image: "/images/e-mtb-tour-morocco.jpg",
    href: "/cycling-trips/e-mtb",
  },
  {
    category: "E-MTB EXPERIENCE",
    title: "E-Bike Day Tour from Marrakech",
    description:
      "Escape the busy streets of Marrakech and discover the surrounding countryside on an electric bike. Ride through foothills, rural tracks and traditional villages on a route selected according to your experience, available time and preferred riding style. Enjoy a rewarding day outdoors with assistance on the climbs and time to appreciate the scenery.",
    duration: "1 day",
    level: "Flexible",
    image: "/images/day-ebike-tour-from-marrakech.jpg",
    href: "/cycling-trips/from-marrakech",
  },
  {
    category: "E-MTB EXPERIENCE",
    title: "High Atlas Electric Bike Expedition",
    description:
      "Explore the High Atlas on an electric mountain bike journey designed to combine scenic climbs, mountain trails and visits to traditional villages. Electric assistance can help you cover more ground while keeping the experience focused on the landscape and the ride. Routes and daily distances can be adapted to your group and riding goals.",
    duration: "3–5 days",
    level: "All levels",
    image: "/images/atlas-mountains-ebike-tour.jpg",
    href: "/cycling-trips/e-mtb",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Gravel Roads from the Atlas to the Desert",
    description:
      "Follow quiet mountain roads, remote gravel tracks and spectacular routes through changing Moroccan landscapes. Connect mountain passes, rural communities and wide-open valleys on a journey planned around your preferred pace, daily distance and cycling experience.",
    duration: "5–9 days",
    level: "Intermediate",
    image: "/images/gravel-cycling-morocco.jpg",
    href: "/cycling-trips/gravel",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Southern Morocco Gravel Expedition",
    description:
      "Ride across the varied landscapes of southern Morocco on a gravel adventure linking quiet roads, remote tracks and open countryside. Experience the changing scenery, discover rural communities and enjoy long days in the saddle away from busy highways. Your itinerary can be tailored to your preferred distance and level of challenge.",
    duration: "5–8 days",
    level: "Intermediate",
    image: "/images/south-morocco-cycling-trips.jpg",
    href: "/cycling-trips/gravel",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Atlas Mountains Gravel Adventure",
    description:
      "Discover the Atlas Mountains on a gravel bike, following quiet roads, mountain passes and tracks through traditional villages and dramatic valleys. This journey combines rewarding climbs, sweeping views and opportunities to experience local life along the route. Choose an itinerary suited to your riding experience, preferred pace and available time.",
    duration: "3–7 days",
    level: "Intermediate",
    image: "/images/gravel-bike-atlas-mountains.JPG",
    href: "/cycling-trips/gravel",
  },
  {
    category: "MTB ADVENTURE",
    title: "2-Day Atlas Mountains MTB Tour",
    description:
      "Ride Atlas mountain tracks, village paths and scenic descents on a two-day guided escape from Marrakech.",
    duration: "2 days",
    level: "Intermediate",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/2-day-atlas-mountains-mtb-tour",
  },
  {
    category: "MTB ADVENTURE",
    title: "Atlas Biking Expedition 3-Day",
    description:
      "A three-day mountain biking journey through High Atlas trails, traditional villages and rugged valley scenery.",
    duration: "3 days",
    level: "Intermediate",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-biking-expedition-3-day",
  },
  {
    category: "MTB ADVENTURE",
    title: "Imlil Enduro Biking Day Tour",
    description:
      "Spend a day riding enduro trails around Imlil, with mountain views and route choices suited to your experience.",
    duration: "1 day",
    level: "Advanced",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/cycling-trips/trip/imlil-enduro-biking-day-tour",
  },
  {
    category: "MTB ADVENTURE",
    title: "8-Day Atlas Mountains MTB Tour",
    description:
      "Link remote valleys, high passes and village trails on a week-long guided mountain biking expedition.",
    duration: "8 days",
    level: "Experienced",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/8-day-atlas-mountains-mtb-tour",
  },
  {
    category: "E-MTB EXPERIENCE",
    title: "6-Day e-Bike Tour in the Atlas Mountains",
    description:
      "Explore Atlas climbs and mountain villages over six days, with electric assistance for the longer stages.",
    duration: "6 days",
    level: "Intermediate",
    image: "/images/eBike-tour-atlas-mountains-morocco.jpg",
    href: "/cycling-trips/trip/6-day-ebike-tour-atlas-mountains",
  },
  {
    category: "MTB ADVENTURE",
    title: "8-Day Luxury Mountain Bike Morocco",
    description:
      "Pair a week of Atlas mountain biking with considered accommodation, private support and time to enjoy local culture.",
    duration: "8 days",
    level: "Intermediate",
    image: "/images/morocco-luxury-bike-tour.jpg",
    href: "/cycling-trips/trip/8-day-luxury-mountain-bike-morocco",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Marrakech to Essaouira Gravel Bike Tour – 5 Days",
    description:
      "Ride five days from Marrakech toward the Atlantic, following quieter roads and gravel tracks across changing landscapes.",
    duration: "5 days",
    level: "Intermediate",
    image: "/images/gravel-adventure-bike-morocco.jpg",
    href: "/cycling-trips/trip/marrakech-to-essaouira-gravel-bike-tour-5-day",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Anti-Atlas Gravel Tour: Tafraoute to Legzira – 5 Days",
    description:
      "Cross the Anti-Atlas over five days on remote gravel roads between Tafraoute, mountain villages and the Atlantic coast.",
    duration: "5 days",
    level: "Experienced",
    image: "/images/anti-atlas-cycling-tour.jpg",
    href: "/cycling-trips/trip/anti-atlas-gravel-tour-tafraoute-to-legzira-5-day",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Marrakech to Taroudant Gravel Bike Tour – 6 Days",
    description:
      "Connect Marrakech and Taroudant on a six-day gravel journey through foothills, rural tracks and southern valleys.",
    duration: "6 days",
    level: "Intermediate",
    image: "/images/south-morocco-cycling-trips.jpg",
    href: "/cycling-trips/trip/6-day-gravel-bike-tour-marrakech-to-taroudant",
  },
  {
    category: "GRAVEL CYCLING",
    title: "8-Day Atlas to Desert Gravel Cycling Tour",
    description:
      "Ride from the Atlas toward the desert over eight days, linking mountain roads, gravel tracks and open southern scenery.",
    duration: "8 days",
    level: "Experienced",
    image: "/images/atlas-to-desert-biking-tour.jpg",
    href: "/cycling-trips/trip/8-day-gravel-cycling-tour-atlas-to-desert",
  },
  {
    category: "GRAVEL CYCLING",
    title: "11-Day Morocco Gravel Cycling Tour",
    description:
      "Take a longer gravel journey across Morocco, with varied terrain, village stops and stages planned around your group.",
    duration: "11 days",
    level: "Experienced",
    image: "/images/gravel-cycling-morocco.jpg",
    href: "/cycling-trips/trip/11-day-morocco-gravel-cycling-tour",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Caravan Road Gravel Bike Tour",
    description:
      "Follow old caravan routes from the High Atlas through Skoura, the Dades Gorges, Jebel Saghro and the Draa Valley.",
    duration: "8 days",
    level: "Moderate",
    image: "/images/gravel-desert-cycling-morocco.JPG",
    href: "/cycling-trips/trip/caravan-road-gravel-bike-tour-8-day",
  },
  {
    category: "MTB ADVENTURE",
    title: "7-Day Hike & Bike Morocco",
    description:
      "Combine guided mountain biking with selected walks to experience Atlas trails, villages and landscapes at different paces.",
    duration: "7 days",
    level: "Flexible",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/trip/7-day-hike-and-bike-morocco",
  },
  {
    category: "MTB ADVENTURE",
    title: "Hike & Bike: Toubkal & Agafay",
    description:
      "Climb Mount Toubkal, then ride Atlas trails and the rocky Agafay Desert on an eight-day mixed adventure.",
    duration: "8 days",
    level: "Moderate to hard",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/cycling-trips/trip/hike-bike-toubkal-agafay-8-day",
  },
  {
    category: "MTB ADVENTURE",
    title: "Enduro: 3-Day Atlas Descent",
    description:
      "Ride three days of Atlas enduro terrain, with technical descents, mountain scenery and local guide support.",
    duration: "3 days",
    level: "Advanced",
    image: "/images/enduro-morrocco-cycling-tour.jpg",
    href: "/cycling-trips/trip/enduro-3-day-atlas-descent",
  },
  {
    category: "E-MTB EXPERIENCE",
    title: "5-Day Atlas Villages by E-Bike",
    description:
      "Explore Atlas villages, mountain tracks and valley scenery on a five-day electric bike journey.",
    duration: "5 days",
    level: "Flexible",
    image: "/images/atlas-mountains-ebike-tour.jpg",
    href: "/cycling-trips/trip/5-day-atlas-villages-by-ebike",
  },
];

const destinations = [
  {
    title: "High Atlas Mountains",
    description:
      "Ride through high mountain passes, deep valleys and dramatic landscapes. The Atlas offers a varied network of tracks and trails, with routes for adventurous riders looking for remote scenery and meaningful encounters with local communities.",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/destinations/atlas-mountains",
    tag: "MOUNTAIN TRAILS",
  },
  {
    title: "Imlil and Mount Toubkal",
    description:
      "Discover the mountain villages around Imlil and the rugged foothills of Mount Toubkal. This region combines traditional architecture, terraced fields and spectacular mountain views.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/destinations/imlil",
    tag: "VILLAGES & VALLEYS",
  },
  {
    title: "Agafay and the Desert",
    description:
      "Explore open, rocky terrain and wide horizons outside Marrakech. The Agafay region offers scenic tracks, changing light and a striking contrast to the high mountain trails.",
    image: "/images/Desert-Agafay-Morocco.jpg",
    href: "/destinations/agafay-desert",
    tag: "DESERT LANDSCAPES",
  },
];

const rideStyles = [
  {
    number: "01",
    title: "Mountain Bike Tours",
    description:
      "Ride ancient mule tracks, rocky singletrack and flowing mountain paths through the High Atlas and beyond.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/mtb",
    tag: "MTB ADVENTURES",
  },
  {
    number: "02",
    title: "E-MTB Tours",
    description:
      "Explore longer climbs, mountain villages and rewarding descents with the assistance of an electric mountain bike.",
    image: "/images/e-mtb-tour-morocco.jpg",
    href: "/cycling-trips/e-mtb",
    tag: "ELECTRIC MOUNTAIN BIKING",
  },
  {
    number: "03",
    title: "Gravel Cycling",
    description:
      "Connect quiet roads, remote tracks and wide-open landscapes on a route planned around your riding goals.",
    image: "/images/gravel-cycling-morocco.jpg",
    href: "/cycling-trips/gravel",
    tag: "GRAVEL JOURNEYS",
  },
  {
    number: "04",
    title: "Road Cycling",
    description:
      "Discover mountain climbs, open roads and changing scenery on a road cycling holiday across Morocco.",
    image: "/images/road-cycling-morocco.jpg",
    href: "/cycling-trips/road",
    tag: "ROAD RIDES",
  },
  {
    number: "05",
    title: "Luxury Cycling",
    description:
      "Combine rewarding days in the saddle with considered accommodation, transfers and personal trip planning.",
    image: "/images/group-cycling-tour-morocco.jpg",
    href: "/cycling-trips/luxury",
    tag: "COMFORT & SERVICE",
  },
  {
    number: "06",
    title: "Private Group Tours",
    description:
      "Plan a cycling journey around your group's preferred dates, experience, destinations and pace.",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/private-groups",
    tag: "YOUR GROUP, YOUR RIDE",
  },
];

const reasons = [
  {
    number: "01",
    title: "Local knowledge",
    text: "Our itineraries are shaped by knowledge of the region, its villages, tracks and changing conditions. We help you discover routes and places that make sense for your group, not simply follow a fixed checklist.",
  },
  {
    number: "02",
    title: "Rides for your level",
    text: "From relaxed scenic rides to technical mountain trails and longer gravel journeys, we discuss your experience and goals before recommending a suitable route, pace and itinerary.",
  },
  {
    number: "03",
    title: "Thoughtful support",
    text: "Good planning makes an adventure more enjoyable. We coordinate the practical details of your trip, explain what to expect and help you prepare for the terrain, weather, equipment and daily riding.",
  },
  {
    number: "04",
    title: "A closer look at Morocco",
    text: "Cycling creates time to appreciate everyday life beyond the main roads. Discover mountain scenery, local food, traditional villages and the different landscapes that make Morocco such a rewarding place to explore.",
  },
];

const faqs = [
  {
    question: "When is the best time for cycling in Morocco?",
    answer:
      "Spring and autumn are popular periods for many Moroccan cycling routes because temperatures are often more comfortable. Conditions vary by altitude and region, however. Mountain areas can be cold, while lower and desert regions can be hot. We recommend choosing dates according to your destination, riding style and preferred daily distances.",
  },
  {
    question: "Do I need to be an experienced mountain biker?",
    answer:
      "Not for every trip. The technical difficulty and daily effort depend on the itinerary. Some routes suit confident beginners and recreational riders, while remote singletrack and long mountain stages require more experience. Tell us about your riding background so the route can be matched to your abilities.",
  },
  {
    question: "Can I arrange a private or custom cycling holiday?",
    answer:
      "Yes. A private itinerary can be planned around your dates, group size, preferred bike type, accommodation and the places you want to visit. The route and support arrangements should also reflect your experience, fitness and the conditions expected during your trip.",
  },
  {
    question: "Can cycling tours start from Marrakech?",
    answer:
      "Many itineraries can begin in or near Marrakech, depending on the route. The city provides access to the foothills of the Atlas Mountains and other surrounding landscapes. Your proposed itinerary should confirm transfers, meeting points, riding locations and the time needed for each stage.",
  },
  {
    question: "What should I bring on a cycling tour?",
    answer:
      "Bring suitable cycling clothing, gloves, eye protection, comfortable footwear, sun protection and a reusable water bottle or hydration system. Depending on the season and altitude, you may also need warm layers and rain protection. We can provide a more specific equipment list once your route is selected.",
  },
];

const riderReviews = [
  {
    title: "A week that exceeded expectations",
    summary:
      "Chris praised the Imlil-based Atlas week for careful planning, attentive guiding, varied trails and fresh meals prepared along the route.",
    name: "Chris B",
    date: "May 2025",
  },
  {
    title: "Singletrack, scenery and local hospitality",
    summary:
      "Bengt highlighted flexible trip planning, a friendly guide and support crew, memorable singletrack, mountain scenery and local food.",
    name: "Bengt_10",
    date: "November 2024",
  },
  {
    title: "Three days of views and village trails",
    summary:
      "Trail674128 described a well-organized three-day ride, with beautiful villages, mountain views and welcoming support from Marrakech pickup to the finish.",
    name: "Trail674128",
    date: "April 2026",
  },
  {
    title: "An Atlas week, smoothly organized",
    summary:
      "Catherine praised a guided mountain bike week covering Atlas highlights and the thoughtful organization from airport arrival through the end of the trip.",
    name: "catherine c",
    date: "April 2026",
  },
  {
    title: "A memorable Ouirgane e-bike ride",
    summary:
      "Viktorija remembered the Ouirgane Valley ride for its striking views, energetic local guide and stories shared along the route.",
    name: "Viktorija P",
    date: "November 2025",
  },
  {
    title: "A warm welcome in the mountains",
    summary:
      "Lisa valued the friendly local guides and the chance to learn about mountain village life, including local food and farming.",
    name: "Lisa",
    date: "October 2025",
  },
];

const galleryImages = [
  {
    src: "/images/singletrack-mtb-atlas-mountains.jpg",
    alt: "Mountain bikers riding a rocky Atlas Mountains trail",
  },
  {
    src: "/images/mountain-bike-morocco-team.JPG",
    alt: "A guided mountain bike ride across Morocco's high desert landscape",
  },
  {
    src: "/images/road-cycling-tour-morocco.jpg",
    alt: "Road cyclists taking in a wide view across the Atlas Mountains",
  },
  {
    src: "/images/e-mtb-tour-morocco.jpg",
    alt: "Cyclists taking a break beside their bikes at a roadside shop in Morocco",
  },
  {
    src: "/images/gravel-adventure-bike-morocco.jpg",
    alt: "A gravel cyclist riding through Morocco at sunset",
  },
  {
    src: "/images/atlas-to-desert-biking-tour.jpg",
    alt: "Mountain bikers crossing a red-earth route from the Atlas towards the desert",
  },
];

const guides = [
  {
    tag: "DESTINATION GUIDE",
    title: "Discover the Atlas Mountains",
    text: "Explore the mountain region, its valleys, villages and riding possibilities.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    tag: "TRIP PLANNING",
    title: "Plan a cycling trip from Marrakech",
    text: "Understand the options for starting your cycling holiday in Marrakech.",
    image: "/images/day-ebike-tour-from-marrakech.jpg",
    href: "/cycling-trips/from-marrakech",
  },
  {
    tag: "LOCAL EXPERIENCES",
    title: "Explore Morocco beyond the trail",
    text: "Discover the villages, landscapes and local culture along the way.",
    image: "/images/berber-villages-cycling-expeditions.jpg",
    href: "/journal",
  },
];

const partnerTiles = [
  { name: "Tripadvisor", className: "tripadvisor", href: "https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" },
  { name: "pinkbike", className: "pinkbike", href: "https://www.pinkbike.com/" },
  { name: "lonely planet", className: "lonelyplanet", href: "https://www.lonelyplanet.com/" },
  { name: "KAYAK", className: "kayak", href: "https://www.kayak.fr/" },
  { name: "nomadic matt", className: "nomadicmatt", href: "https://www.nomadicmatt.com/travel-blogs/best-tour-companies-morocco/" },
  { name: "the Radavist", className: "radavist", href: "https://theradavist.com/riding-moroccos-singletrack" },
  { name: "ROCKSHOX", className: "rockshox", href: "https://www.sram.com/en/rockshox" },
  { name: "SCOTT", className: "scott", href: "https://www.scott-sports.com/" },
  { name: "SHIMANO", className: "shimano", href: "https://bike.shimano.com/" },
  { name: "SRAM", className: "sram", href: "https://www.sram.com/" },
];

type TourCardProps = {
  tour: (typeof tours)[number];
};

function getTourCardDescription(tour: TourCardProps["tour"]) {
  const source = tour.description;
  const words = source.trim().split(/\s+/).filter(Boolean);

  if (words.length <= 20) return source;
  return `${words.slice(0, 19).join(" ").replace(/[,:;–—-]+$/, "")}…`;
}

function TourCard({ tour }: TourCardProps) {
  return (
    <article className="cycling-home__tour-card english-tour-card">
      <Link href={tour.href} className="cycling-home__tour-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />

        <span className="cycling-home__tour-badge">
          {tour.category}
        </span>

        <span className="cycling-home__tour-local">
          Local Guides
        </span>
      </Link>

      <div className="cycling-home__tour-content">
        <h3>
          <Link href={tour.href}>{tour.title}</Link>
        </h3>

        <p>{getTourCardDescription(tour)}</p>

        <div className="cycling-home__tour-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>Guided Cycling Experience</span>
        </div>

        <div className="cycling-home__tour-bottom">
          <div className="cycling-home__tour-info">
            <span className="cycling-home__tour-info-label">
              TOUR LEVEL
            </span>
            <strong>{tour.level}</strong>
            <span className="cycling-home__tour-info-duration">
              {tour.duration}
            </span>
          </div>

          <div className="cycling-home__tour-actions">
            <Link
              className="cycling-home__tour-contact"
              href="/contact"
              aria-label={`Contact us about ${tour.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>

            <Link className="cycling-home__tour-view" href={tour.href}>
              <span>View Tour</span>
              <span className="cycling-home__tour-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="cycling-home">
      {/* HERO */}
      <HomeHeroCarousel />

      <nav className="cycling-home__ride-nav" aria-label="Browse by cycling style">
        <div className="page-width cycling-home__ride-nav-inner">
          <a href="#mountain-bike-tours">Mountain Bike <span aria-hidden="true">↓</span></a>
          <a href="#emtb-adventures">E-MTB <span aria-hidden="true">↓</span></a>
          <a href="#gravel-adventures">Gravel <span aria-hidden="true">↓</span></a>
          <Link href="/cycling-trips/road">Road Cycling <span aria-hidden="true">↗</span></Link>
        </div>
      </nav>

      {/* INTRODUCTION — WHY RIDE WITH US */}
      <section className="cycling-home__intro" id="intro">
        <div className="page-width cycling-home__intro-layout">
          <div className="cycling-home__intro-main">
            <div className="cycling-home__intro-image">
              <img
                src="/images/group-cycling-atlas-mountains.jpg"
                alt="Mountain bikers taking in the High Atlas mountain scenery in Morocco"
                loading="lazy"
              />
            </div>
            <div className="cycling-home__intro-story">
              <p>
                With local knowledge of Morocco’s mountain trails, gravel
                roads and changing landscapes, Mountain Bike Morocco helps
                riders discover the country in a way that suits their own
                experience and ambitions. From the High Atlas to the desert
                and coast, we focus on thoughtful route planning, good
                preparation and memorable days on two wheels.
              </p>
              <h3>Find the ride that feels right for you</h3>
              <div className="cycling-home__intro-trust" aria-label="Our cycling experiences">
                <span>MTB &amp; E-MTB</span>
                <span>GRAVEL &amp; ROAD</span>
                <span>PRIVATE CYCLING TOURS</span>
              </div>
            </div>
          </div>

          <div className="cycling-home__intro-features">
            <article className="cycling-home__intro-feature">
              <span className="cycling-home__intro-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none">
                  <path d="M9 4h14v5a7 7 0 0 1-14 0V4Z" />
                  <path d="M9 7H4v3a6 6 0 0 0 6 6M23 7h5v3a6 6 0 0 1-6 6M16 16v6M11 28h10M13 22h6v6h-6z" />
                </svg>
              </span>
              <div>
                <h3>Local Atlas Experience</h3>
                <p>
                  Explore with a team familiar with the region’s mountain
                  villages, valleys, trail networks and the practical details
                  that shape a great day of riding.
                </p>
              </div>
            </article>

            <article className="cycling-home__intro-feature">
              <span className="cycling-home__intro-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none">
                  <path d="M5 27V5M6 6h19l-4 6 4 6H6" />
                  <path d="M11 10h5M11 14h8" />
                </svg>
              </span>
              <div>
                <h3>Knowledgeable Local Guides</h3>
                <p>
                  Get route guidance shaped around the terrain, weather,
                  riding conditions and cultural places encountered along
                  the way.
                </p>
              </div>
            </article>

            <article className="cycling-home__intro-feature">
              <span className="cycling-home__intro-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none">
                  <circle cx="8" cy="23" r="5" />
                  <circle cx="24" cy="23" r="5" />
                  <path d="m8 23 6-11 5 11H8l5-8h8l3 8M12 8h4M18 8h3" />
                </svg>
              </span>
              <div>
                <h3>Bike &amp; Mechanical Preparation</h3>
                <p>
                  Discuss bike choice, fit and equipment before departure.
                  Support and mechanical arrangements are planned according
                  to the tour you select.
                </p>
              </div>
            </article>

            <article className="cycling-home__intro-feature">
              <span className="cycling-home__intro-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none">
                  <path d="M16 3 27 7v8c0 7-4.7 11.7-11 14-6.3-2.3-11-7-11-14V7l11-4Z" />
                  <path d="m11 16 3.5 3.5L21 13" />
                </svg>
              </span>
              <div>
                <h3>Safety &amp; Thoughtful Support</h3>
                <p>
                  Clear preparation, realistic route choices and agreed
                  support arrangements help you understand what to expect
                  before setting out.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* BROWSE CYCLING TOURS BY STYLE */}
      <section
        className="cycling-home__section cycling-home__section--sand"
        id="cycling-styles"
      >
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                BROWSE CYCLING TOURS
              </p>
              <h2>Choose the way you want to ride</h2>
            </div>
            <p>
              Start with the cycling style that suits you. Explore the options
              and compare the type of terrain, pace and experience you want
              from your time in Morocco.
            </p>
          </div>
          <div className="cycling-home__style-grid">
            {rideStyles.map((style) => (
              <article className="cycling-home__style-card" key={style.number}>
                <Link href={style.href} className="cycling-home__style-image">
                  <img src={style.image} alt={style.title} loading="lazy" />
                  <span>{style.tag}</span>
                </Link>
                <div className="cycling-home__style-content">
                    <h3>
                    <Link href={style.href}>{style.title}</Link>
                  </h3>
                  <p>{style.description}</p>
                  <Link className="cycling-home__text-link" href={style.href}>
                    Explore tours <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BROWSE BY DESTINATION */}
      <section className="cycling-home__section">
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                BROWSE TOURS BY PLACE
              </p>
              <h2>Where would you like to ride?</h2>
            </div>
            <p>
              Each region offers a different kind of ride. Discover the
              mountain trails, village routes and open landscapes, then ask
              us which itinerary best fits your plans.
            </p>
          </div>
          <div className="cycling-home__destination-grid">
            {destinations.map((destination) => (
              <article
                className="cycling-home__destination-card"
                key={destination.title}
              >
                <Link
                  href={destination.href}
                  className="cycling-home__destination-image"
                >
                  <img
                    src={destination.image}
                    alt={destination.title}
                    loading="lazy"
                  />
                  <span>{destination.tag}</span>
                </Link>
                <div>
                  <h3>
                    <Link href={destination.href}>{destination.title}</Link>
                  </h3>
                  <p>{destination.description}</p>
                  <Link
                    className="cycling-home__text-link"
                    href={destination.href}
                  >
                    Explore destination <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="cycling-home__center-action">
            <Link
              className="cycling-home__button cycling-home__button--dark"
              href="/destinations"
            >
              Browse All Destinations
            </Link>
          </div>
        </div>
      </section>

      {/* POPULAR TOURS */}
      <section
        className="cycling-home__section cycling-home__section--sand"
        id="popular-tours"
      >
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                FIND YOUR NEXT ADVENTURE
              </p>
              <h2>Popular cycling tours in Morocco</h2>
            </div>
            <p>
              Explore a selection of MTB, E-MTB and gravel journeys. Tour
              duration and riding level are starting points; confirm the
              itinerary and details for your preferred dates with our team.
            </p>
          </div>

          <div className="cycling-home__tour-grid">
            {tours.slice(0, 6).map((tour) => (
              <TourCard key={tour.title} tour={tour} />
            ))}
          </div>

          <div className="cycling-home__center-action">
            <Link
              className="cycling-home__button cycling-home__button--dark"
              href="/cycling-trips"
            >
              View All Cycling Tours
            </Link>
          </div>
        </div>
      </section>

      {/* MOUNTAIN BIKE & ENDURO TOURS */}
      <section className="cycling-home__section" id="mountain-bike-tours">
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                MTB &amp; ENDURO ADVENTURES
              </p>
              <h2>Discover Morocco's mountain bike tours</h2>
            </div>
            <p>
              Explore the High Atlas and Anti-Atlas on guided mountain bike
              adventures. Ride mountain trails, technical singletrack and
              remote routes through spectacular Moroccan landscapes.
            </p>
          </div>

          <div className="cycling-home__tour-grid">
            {tours
              .filter((tour) => tour.category === "MTB ADVENTURE")
              .map((tour) => (
                <TourCard key={tour.title} tour={tour} />
              ))}
          </div>

          <div className="cycling-home__center-action">
            <Link
              className="cycling-home__button cycling-home__button--dark"
              href="/cycling-trips/mtb"
            >
              Explore All MTB Tours
            </Link>
          </div>
        </div>
      </section>

      {/* E-MTB ADVENTURES */}
      <section
        className="cycling-home__section cycling-home__section--sand"
        id="emtb-adventures"
      >
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                ELECTRIC MOUNTAIN BIKING
              </p>
              <h2>Explore further with E-MTB adventures</h2>
            </div>
            <p>
              Discover Morocco's mountain landscapes with electric mountain
              bike assistance. Enjoy rewarding climbs, scenic trails and
              longer riding days with itineraries adapted to your group.
            </p>
          </div>

          <div className="cycling-home__tour-grid">
            {tours
              .filter((tour) => tour.category === "E-MTB EXPERIENCE")
              .map((tour) => (
                <TourCard key={tour.title} tour={tour} />
              ))}
          </div>

          <div className="cycling-home__center-action">
            <Link
              className="cycling-home__button cycling-home__button--dark"
              href="/cycling-trips/e-mtb"
            >
              Explore All E-MTB Tours
            </Link>
          </div>
        </div>
      </section>

      {/* GRAVEL CYCLING TOURS */}
      <section className="cycling-home__section" id="gravel-adventures">
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                GRAVEL CYCLING IN MOROCCO
              </p>
              <h2>Discover Morocco's gravel adventures</h2>
            </div>
            <p>
              Ride quiet mountain roads, remote tracks and spectacular
              landscapes. Discover multi-day gravel journeys through the
              Atlas Mountains and southern Morocco.
            </p>
          </div>

          <div className="cycling-home__tour-grid">
            {tours
              .filter((tour) => tour.category === "GRAVEL CYCLING")
              .map((tour) => (
                <TourCard key={tour.title} tour={tour} />
              ))}
          </div>

          <div className="cycling-home__center-action">
            <Link
              className="cycling-home__button cycling-home__button--dark"
              href="/cycling-trips/gravel"
            >
              Explore All Gravel Tours
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT / WHY RIDE WITH US */}
      <section className="cycling-home__about">
        <div className="page-width">
          <div className="cycling-home__about-heading">
            <div>
              <p className="cycling-home__eyebrow">
                ABOUT MOUNTAIN BIKE MOROCCO
              </p>
              <h2>Local knowledge. Thoughtful planning. More meaningful rides.</h2>
            </div>
            <p>
              A memorable cycling holiday needs more than a beautiful route.
              It takes honest advice, realistic preparation and an understanding
              of the places and people along the way.
            </p>
          </div>
          <div className="cycling-home__reason-grid">
            {reasons.map((reason) => (
              <article className="cycling-home__reason-card" key={reason.number}>
                <span>{reason.number}</span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </article>
            ))}
          </div>
          <div className="cycling-home__about-bottom">
            <p>
              Tell us about your riding experience, preferred terrain and
              travel plans. We can help you explore the options and discuss
              the practical details of your trip.
            </p>
            <Link
              className="cycling-home__button cycling-home__button--gold"
              href="/about"
            >
              About Our Team
            </Link>
          </div>
        </div>
      </section>

      {/* RIDER TRUST AND LOCAL CYCLING NETWORK */}
      <section className="cycling-home__partners" aria-labelledby="cycling-home-partners-title">
        <div className="page-width cycling-home__partners-layout">
          <div className="cycling-home__partners-intro">
            <span className="cycling-home__partners-kicker">Cycling &amp; travel</span>
            <h2 id="cycling-home-partners-title">The names and resources behind every great ride.</h2>
            <p>
              Explore rider reviews, cycling publications, travel resources and
              bike brands that help inspire and prepare you for a cycling trip
              in Morocco.
            </p>
          </div>
          <div className="cycling-home__partners-grid" aria-label="Cycling and travel websites, communities, and bike brands">
            {partnerTiles.map((tile) => {
              return (
                <a className={`cycling-home__partner-tile cycling-home__partner-tile--${tile.className}`} href={tile.href} target="_blank" rel="noreferrer" key={tile.name} aria-label={`Visit ${tile.name}`}>
                  <strong>{tile.name}</strong>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* CYCLING GALLERY */}
      <section className="cycling-home__section">
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                MOROCCO ON TWO WHEELS
              </p>
              <h2>Scenes from the ride</h2>
            </div>
            <p>
              Mountain trails, remote roads and the landscapes that make
              every cycling journey different. Explore more images and trip
              stories in our journal.
            </p>
          </div>
          <div className="cycling-home__gallery">
            {galleryImages.map((photo, index) => (
              <Link
                href="/journal"
                className={`cycling-home__gallery-item cycling-home__gallery-item--${index + 1}`}
                key={photo.src}
                aria-label={`Explore cycling stories: ${photo.alt}`}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </Link>
            ))}
          </div>
          <div className="cycling-home__center-action">
            <Link
              className="cycling-home__button cycling-home__button--dark"
              href="/journal"
            >
              Explore the Journal
            </Link>
          </div>
        </div>
      </section>

      {/* TRAVEL GUIDES */}
      <section className="cycling-home__section cycling-home__section--sand">
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                PLAN YOUR CYCLING HOLIDAY
              </p>
              <h2>Explore Morocco before you ride</h2>
            </div>
            <p>
              Get to know the regions, trip options and local experiences
              that can help you plan a cycling holiday with confidence.
            </p>
          </div>
          <div className="cycling-home__guide-grid">
            {guides.map((guide) => (
              <article className="cycling-home__guide-card" key={guide.title}>
                <Link href={guide.href} className="cycling-home__guide-image">
                  <img src={guide.image} alt={guide.title} loading="lazy" />
                </Link>
                <div>
                  <span>{guide.tag}</span>
                  <h3>
                    <Link href={guide.href}>{guide.title}</Link>
                  </h3>
                  <p>{guide.text}</p>
                  <Link className="cycling-home__text-link" href={guide.href}>
                    Read more <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRIPADVISOR RIDER REVIEWS */}
      <section className="cycling-home__reviews" aria-labelledby="cycling-home-reviews-title">
        <div className="page-width">
          <div className="cycling-home__reviews-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                RIDER EXPERIENCES · TRIPADVISOR
              </p>
              <h2 id="cycling-home-reviews-title">Good rides are remembered.</h2>
            </div>
            <p>
              A selection of feedback from riders who explored Morocco with
              Mountain Bike Morocco. Read their full reviews on Tripadvisor.
            </p>
          </div>

          <div className="cycling-home__review-grid">
            {riderReviews.map((review) => (
              <article className="cycling-home__review-card" key={review.name}>
                <div className="cycling-home__review-mark" aria-hidden="true">“</div>
                <p className="cycling-home__review-source">Tripadvisor member review</p>
                <h3>{review.title}</h3>
                <p className="cycling-home__review-summary">{review.summary}</p>
                <div className="cycling-home__review-author">
                  <span className="cycling-home__review-avatar" aria-hidden="true">
                    {review.name.charAt(0).toUpperCase()}
                  </span>
                  <span><strong>{review.name}</strong><small>{review.date}</small></span>
                </div>
              </article>
            ))}
          </div>

          <div className="cycling-home__reviews-action">
            <a
              className="cycling-home__button cycling-home__button--dark"
              href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read all reviews on Tripadvisor <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cycling-home__faq">
        <div className="page-width cycling-home__faq-grid">
          <div>
            <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
              NEED TO KNOW
            </p>
            <h2>Frequently asked questions</h2>
            <p>
              Find answers to common questions about cycling in Morocco. If
              you have a specific route or trip in mind, get in touch and
              we can discuss the details.
            </p>
            <Link className="cycling-home__text-link" href="/contact">
              Ask us a question <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="cycling-home__faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0}>
                <summary>
                  <span className="cycling-home__faq-question">{faq.question}</span>
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cycling-home__cta">
        <img
          src="/images/group-cycling-atlas-mountains.jpg"
          alt="Cyclists riding together through Morocco's Atlas Mountains"
          loading="lazy"
        />
        <div className="cycling-home__cta-shade" />
        <div className="page-width cycling-home__cta-content">
          <p className="cycling-home__eyebrow">
            YOUR NEXT ADVENTURE STARTS HERE
          </p>
          <h2>Ready to discover Morocco by bike?</h2>
          <p>
            Tell us what kind of ride you have in mind. Share your preferred
            dates, experience and group size, and start planning your
            Moroccan cycling adventure.
          </p>
          <div className="cycling-home__hero-actions">
            <Link
              className="cycling-home__button cycling-home__button--gold"
              href="/contact"
            >
              Plan Your Cycling Trip
            </Link>
            <Link
              className="cycling-home__button cycling-home__button--light"
              href="/cycling-trips"
            >
              View All Tours
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="page-width footer-grid">
          <div className="footer-brand">
            <Link className="brand" href="/">
              <img
                className="brand__logo"
                src="/images/logo-mountain-bike-morocco-footer.png"
                alt="Mountain Bike Morocco"
              />
              <span>
                MOUNTAIN BIKE <em>MOROCCO</em>
              </span>
            </Link>
            <p>
              Guided mountain biking, E-MTB, gravel and road cycling
              experiences across Morocco. Discover the landscapes, routes and
              local culture at your own pace.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/cycling-trips">All Cycling Tours</Link>
            <Link href="/cycling-trips/mtb">Mountain Bike</Link>
            <Link href="/cycling-trips/e-mtb">E-MTB Tours</Link>
            <Link href="/cycling-trips/gravel">Gravel Cycling</Link>
            <Link href="/cycling-trips/road">Road Cycling</Link>
            <Link href="/cycling-trips/luxury">Luxury Cycling</Link>
            <Link href="/cycling-trips/private-groups">Private Groups</Link>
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
            <h3>Let's plan</h3>
            <Link href="/about">About Us</Link>
            <Link href="/journal">Journal</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/contact">Plan Your Trip</Link>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2026 Mountain Bike Morocco</span>
          <span>Morocco cycling adventures, thoughtfully planned.</span>
        </div>
      </footer>

      <style>{`
        .cycling-home {
          --home-ink: #202a23;
          --home-muted: #525d54;
          --home-display: var(--serif, Georgia, serif);
          --home-body: var(--sans, Arial, sans-serif);
          font-family: var(--home-body);
          --home-paper: #fbfaf6;
          --home-sand: #f2eee5;
          --home-green: #263d30;
          --home-green-light: #355441;
          --home-line: #e8e3d9;
          color: var(--home-ink);
          background: var(--home-paper);
        }

        .cycling-home__hero {
          position: relative;
          display: flex;
          min-height: clamp(580px, 79svh, 820px);
          align-items: end;
          overflow: hidden;
          background: #26362d;
          color: #fff;
        }

        .cycling-home__hero-images,
        .cycling-home__hero-shade {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .cycling-home__hero-images {
          overflow: hidden;
          background: #26362d;
        }

        .cycling-home__hero-image {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 48%;
          opacity: 0;
          transform: scale(1.025);
          transition: opacity .9s ease, transform 6.5s linear;
        }

        .cycling-home__hero-image.is-active {
          opacity: 1;
          transform: scale(1);
        }

        .cycling-home__hero-shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .86), rgba(12, 25, 19, .48) 47%, transparent 85%),
            linear-gradient(0deg, rgba(12, 25, 19, .64), transparent 66%);
        }

        .cycling-home__hero-content {
          position: relative;
          z-index: 1;
          width: 100%;
          transform: translateX(clamp(18px, 4.5vw, 64px));
          padding-top: 124px;
          padding-bottom: clamp(60px, 9vh, 112px);
        }

        .cycling-home__eyebrow {
          margin: 0 0 15px;
          color: #e6bd79;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .2em;
          line-height: 1.5;
        }

        .cycling-home__hero h1 {
          max-width: 800px;
          margin: 0 0 20px;
          color: #fff;
          font-family: var(--home-display);
          font-size: clamp(52px, 8.6vw, 124px);
          font-weight: 600;
          letter-spacing: -.049em;
          line-height: .99;
        }

        .cycling-home__hero h1 > span {
          display: block;
        }

        .cycling-home__hero-content > p:not(.cycling-home__eyebrow) {
          max-width: 49ch;
          margin: 0;
          color: #fff;
          font-size: clamp(16px, 1.6vw, 19px);
          line-height: 1.75;
        }

        .cycling-home__hero-content > .cycling-home__hero-description {
          min-height: 3.5em;
          text-shadow: 0 1px 16px rgba(0,0,0,.2);
        }

        .cycling-home__hero-description strong {
          color: #f0c46d;
          font-weight: 750;
        }

        .cycling-home__hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        .cycling-home__hero-controls {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 36px;
        }

        .cycling-home__hero-arrow,
        .cycling-home__hero-dot {
          display: inline-flex;
          min-height: 38px;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,.55);
          border-radius: 999px;
          background: rgba(10,24,19,.28);
          color: #fff;
          cursor: pointer;
          transition: background .2s ease, border-color .2s ease, color .2s ease;
        }

        .cycling-home__hero-arrow {
          width: 38px;
          flex: 0 0 38px;
          font-size: 18px;
        }

        .cycling-home__hero-dot {
          padding: 0 14px;
          font-size: 11px;
          font-weight: 700;
        }

        .cycling-home__hero-arrow:hover,
        .cycling-home__hero-dot:hover,
        .cycling-home__hero-dot.is-active {
          border-color: #e6bd79;
          background: #e6bd79;
          color: #1e302b;
        }

        .cycling-home__button {
          display: inline-flex;
          min-height: 48px;
          align-items: center;
          justify-content: center;
          padding: 13px 23px;
          border: 1px solid transparent;
          border-radius: 7px;
          font-size: .9375rem;
          font-weight: 700;
          text-align: center;
          text-decoration: none;
          transition: transform .2s ease, background .2s ease, color .2s ease;
        }

        .cycling-home__button:hover {
          transform: translateY(-2px);
        }

        .cycling-home__button--gold {
          background: #e6bd79;
          color: #202a23;
        }

        .cycling-home__button--gold:hover {
          background: #f2cf95;
        }

        .cycling-home__button--light {
          border-color: rgba(255,255,255,.75);
          background: rgba(12, 25, 19, .42);
          color: #fff;
        }

        .cycling-home__button--light:hover {
          background: #fff;
          color: var(--home-ink);
        }

        .cycling-home__button--dark {
          background: var(--home-green);
          color: #fff;
        }

        .cycling-home__button--dark:hover {
          background: var(--home-green-light);
        }


        .cycling-home__intro {
          padding: 76px 0 82px;
          background: #f7f7f5;
        }

        .cycling-home__intro-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(0, .9fr);
          gap: clamp(32px, 4vw, 58px);
          align-items: stretch;
        }

        .cycling-home__intro-main {
          min-width: 0;
        }

        .cycling-home__intro-image {
          height: clamp(300px, 31vw, 430px);
          overflow: hidden;
          border-radius: 18px;
          background: #d8d4ca;
        }

        .cycling-home__intro-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 48%;
        }

        .cycling-home__intro-story {
          padding: 27px 2px 0;
        }

        .cycling-home__intro-story > p {
          max-width: 760px;
          margin: 0 0 25px;
          color: var(--home-ink);
          font-size: clamp(15px, 1.35vw, 18px);
          line-height: 1.8;
        }

        .cycling-home__intro-story h3 {
          margin: 0 0 17px;
          color: var(--home-ink);
          font-size: 21px;
          font-weight: 650;
          letter-spacing: -.025em;
        }

        .cycling-home__intro-trust {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .cycling-home__intro-trust span {
          display: inline-flex;
          min-height: 40px;
          align-items: center;
          padding: 9px 14px;
          border: 1px solid #deded9;
          border-radius: 5px;
          background: #fff;
          color: #315b60;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .08em;
        }

        .cycling-home__intro-features {
          display: grid;
          grid-template-columns: 1fr;
          align-content: stretch;
          border-left: 1px solid #e1e2de;
        }

        .cycling-home__intro-feature {
          display: grid;
          grid-template-columns: 48px minmax(0, 1fr);
          gap: 22px;
          align-content: center;
          padding: 25px 0 25px 34px;
          border-bottom: 1px solid #dedfdb;
        }

        .cycling-home__intro-feature:last-child {
          border-bottom: 0;
        }

        .cycling-home__intro-icon {
          display: flex;
          width: 42px;
          height: 42px;
          align-items: flex-start;
          justify-content: center;
          color: #155363;
        }

        .cycling-home__intro-icon svg {
          width: 34px;
          height: 34px;
          stroke: currentColor;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .cycling-home__intro-feature h3 {
          margin: 0 0 12px;
          color: #155363;
          font-size: clamp(17px, 1.55vw, 21px);
          font-weight: 700;
          line-height: 1.35;
        }

        .cycling-home__intro-feature p {
          max-width: 440px;
          margin: 0;
          color: #5d605e;
          font-size: 15px;
          line-height: 1.7;
        }

        .cycling-home__eyebrow--dark {
          color: #a66f1d;
        }

        .cycling-home__section-heading h2,
        .cycling-home__about-heading h2,
        .cycling-home__faq h2 {
          margin: 0;
          color: var(--home-ink);
          font-family: var(--home-display);
          font-size: clamp(34px, 4.5vw, 64px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .cycling-home__section {
          padding: clamp(76px, 8vw, 124px) 0;
        }

        .cycling-home__section--sand {
          background: var(--home-sand);
        }

        .cycling-home__section-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 35px;
          margin-bottom: clamp(30px, 4vw, 52px);
          padding-bottom: 25px;
          border-bottom: 1px solid var(--home-line);
        }

        .cycling-home__section-heading > p {
          max-width: 44ch;
          margin: 0 0 3px;
          color: var(--home-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        /* SHARED IMAGE CARD DESIGN */

        .cycling-home__style-grid,
        .cycling-home__destination-grid,
        .cycling-home__guide-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .cycling-home__style-card,
        .cycling-home__destination-card,
        .cycling-home__guide-card {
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

        .cycling-home__style-card:hover,
        .cycling-home__destination-card:hover,
        .cycling-home__guide-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .cycling-home__style-image,
        .cycling-home__destination-image,
        .cycling-home__guide-image {
          position: relative;
          display: block;
          height: 235px;
          flex-shrink: 0;
          overflow: hidden;
          background: #d8d4ca;
        }

        .cycling-home__style-image::after,
        .cycling-home__destination-image::after,
        .cycling-home__guide-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .32));
          content: "";
          pointer-events: none;
        }

        .cycling-home__style-image img,
        .cycling-home__destination-image img,
        .cycling-home__guide-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .cycling-home__style-card:hover img,
        .cycling-home__destination-card:hover img,
        .cycling-home__guide-card:hover img {
          transform: scale(1.055);
        }

        .cycling-home__style-image > span,
        .cycling-home__destination-image > span {
          position: absolute;
          z-index: 1;
          bottom: 15px;
          left: 15px;
          max-width: calc(100% - 30px);
          padding: 8px 12px;
          border: 1px solid rgba(255,255,255,.25);
          border-radius: 4px;
          background: rgba(35, 57, 43, .92);
          color: #fff;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .cycling-home__style-content,
        .cycling-home__destination-card > div,
        .cycling-home__guide-card > div {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 23px 24px 25px;
        }


        .cycling-home__style-content h3,
        .cycling-home__destination-card h3,
        .cycling-home__guide-card h3 {
          margin: 0 0 12px;
          color: var(--home-ink);
          font-size: 21px;
          font-weight: 700;
          letter-spacing: -.025em;
          line-height: 1.25;
        }

        .cycling-home__style-content h3 a,
        .cycling-home__destination-card h3 a,
        .cycling-home__guide-card h3 a {
          color: inherit;
          text-decoration: none;
        }

        .cycling-home__style-content p,
        .cycling-home__destination-card p,
        .cycling-home__guide-card p {
          flex: 1;
          margin: 0 0 20px;
          color: var(--home-muted);
          font-size: 14px;
          line-height: 1.75;
        }

        .cycling-home__text-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-top: auto;
          color: #9a681f;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .07em;
          text-decoration: none;
          text-transform: uppercase;
          transition: color .2s ease, gap .2s ease;
        }

        .cycling-home__text-link:hover {
          gap: 13px;
          color: var(--home-green);
        }

        .cycling-home__guide-card > div > span {
          display: block;
          margin-bottom: 11px;
          color: #a56c17;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .14em;
        }

        .cycling-home__center-action {
          display: flex;
          justify-content: center;
          margin-top: 35px;
        }

        /* TOUR CARDS */

        .cycling-home__tour-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .cycling-home__tour-card {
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

        .cycling-home__tour-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .cycling-home__tour-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .cycling-home__tour-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .cycling-home__tour-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .cycling-home__tour-card:hover .cycling-home__tour-image img {
          transform: scale(1.055);
        }

        .cycling-home__tour-badge {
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

        .cycling-home__tour-local {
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

        .cycling-home__tour-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .cycling-home__tour-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 20px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .cycling-home__tour-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .cycling-home__tour-content h3 a:hover {
          color: #a66f1d;
        }

        .cycling-home__tour-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 1rem;
          font-weight: 400;
          line-height: 1.7;
        }

        .cycling-home__tour-included {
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

        .cycling-home__tour-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .cycling-home__tour-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .cycling-home__tour-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .cycling-home__tour-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .cycling-home__tour-info strong {
          color: #294432;
          font-size: 17px;
          font-weight: 750;
          line-height: 1.25;
        }

        .cycling-home__tour-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .cycling-home__tour-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .cycling-home__tour-contact {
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

        .cycling-home__tour-contact:hover {
          background: #e1eee2;
        }

        .cycling-home__tour-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .cycling-home__tour-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--home-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .cycling-home__tour-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .cycling-home__tour-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        /* ABOUT / REASON CARDS */

        .cycling-home__about {
          padding: 82px 0 78px;
          background: #263d30;
          color: #fff;
        }

        .cycling-home__about-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 40px;
        }

        .cycling-home__about-heading h2 {
          max-width: 680px;
          color: #fff;
        }

        .cycling-home__about-heading > p {
          max-width: 450px;
          margin: 0 0 4px;
          color: rgba(255,255,255,.78);
          font-size: 15px;
          line-height: 1.85;
        }

        .cycling-home__reason-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .cycling-home__reason-card {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .cycling-home__reason-card:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .cycling-home__reason-card > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .cycling-home__reason-card h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 19px;
          font-weight: 700;
          line-height: 1.3;
        }

        .cycling-home__reason-card p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .cycling-home__about-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          margin-top: 31px;
          padding-top: 25px;
          border-top: 1px solid rgba(255,255,255,.2);
        }

        .cycling-home__about-bottom p {
          max-width: 720px;
          margin: 0;
          color: rgba(255,255,255,.84);
          font-size: 14px;
          line-height: 1.7;
        }

        /* RIDER TRUST / LOCAL CYCLING NETWORK */

        .cycling-home__partners {
          padding: 58px 0;
          background: #f3f3f0;
        }

        .cycling-home__partners-layout {
          display: grid;
          grid-template-columns: minmax(330px, .92fr) minmax(0, 1.48fr);
          gap: 24px;
          align-items: stretch;
        }

        .cycling-home__partners-intro {
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-height: 540px;
          padding: clamp(32px, 4vw, 54px);
          border-radius: 22px;
          background: #10474b;
          color: #fff;
        }

        .cycling-home__partners-kicker {
          display: inline-flex;
          align-self: flex-start;
          margin-bottom: 34px;
          padding: 10px 18px;
          border-radius: 999px;
          background: #e99b32;
          color: #273b38;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: .02em;
        }

        .cycling-home__partners-intro h2 {
          max-width: 540px;
          margin: 0 0 22px;
          color: #fff;
          font-family: var(--home-serif);
          font-size: clamp(38px, 4.1vw, 62px);
          font-weight: 500;
          line-height: 1.08;
          letter-spacing: -.035em;
        }

        .cycling-home__partners-intro p {
          max-width: 510px;
          margin: 0;
          color: rgba(255,255,255,.84);
          font-size: clamp(16px, 1.35vw, 21px);
          line-height: 1.65;
        }

        .cycling-home__partners-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          grid-template-rows: repeat(2, minmax(170px, 1fr));
          overflow: hidden;
          border-top: 1px solid #d9dbd7;
          border-left: 1px solid #d9dbd7;
          background: #fff;
        }

        .cycling-home__partner-tile {
          display: flex;
          min-width: 0;
          align-items: center;
          justify-content: center;
          padding: 18px 10px;
          border-right: 1px solid #d9dbd7;
          border-bottom: 1px solid #d9dbd7;
          background: #fff;
          color: #24464a;
          text-align: center;
          text-decoration: none;
          transition: background .2s ease, color .2s ease;
        }

        .cycling-home__partner-tile:hover {
          background: #f7f5ef;
          color: #b75b27;
        }

        .cycling-home__partner-tile strong {
          color: currentColor;
          font-size: clamp(17px, 1.55vw, 25px);
          font-weight: 800;
          letter-spacing: .025em;
          line-height: 1.1;
          text-align: center;
        }

        .cycling-home__partner-tile--tripadvisor strong { color: #2f6b43; letter-spacing: -.04em; }
        .cycling-home__partner-tile--pinkbike strong { color: #222; font-size: clamp(18px, 1.8vw, 29px); font-style: italic; letter-spacing: -.07em; }
        .cycling-home__partner-tile--lonelyplanet strong { color: #25529b; font-family: Georgia, serif; font-weight: 700; letter-spacing: -.075em; }
        .cycling-home__partner-tile--kayak strong { color: #1769aa; font-size: clamp(21px, 2vw, 31px); font-weight: 900; letter-spacing: -.075em; }
        .cycling-home__partner-tile--nomadicmatt strong { color: #30352e; font-family: Georgia, serif; letter-spacing: -.06em; }
        .cycling-home__partner-tile--radavist strong { color: #222; font-family: Georgia, serif; font-weight: 700; letter-spacing: -.06em; }
        .cycling-home__partner-tile--rockshox strong { color: #e55c2e; font-style: italic; letter-spacing: -.055em; }
        .cycling-home__partner-tile--scott strong { color: #1d292c; font-size: clamp(21px, 2vw, 31px); font-weight: 900; letter-spacing: .13em; }
        .cycling-home__partner-tile--shimano strong { color: #075ca9; font-size: clamp(18px, 1.8vw, 29px); font-style: italic; letter-spacing: -.05em; }
        .cycling-home__partner-tile--sram strong { color: #cb2727; font-size: clamp(22px, 2vw, 31px); font-weight: 900; letter-spacing: .12em; }

        .cycling-home__partner-tile:hover strong {
          filter: brightness(.86);
        }

        /* GALLERY */

        .cycling-home__gallery {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          grid-auto-rows: 180px;
          gap: 12px;
        }

        .cycling-home__gallery-item {
          display: block;
          overflow: hidden;
          border: 1px solid rgba(36, 53, 43, .08);
          border-radius: 12px;
          background: #ddd8cc;
          box-shadow: 0 8px 24px rgba(33, 39, 31, .08);
        }

        .cycling-home__gallery-item img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .45s ease;
        }

        .cycling-home__gallery-item:hover img {
          transform: scale(1.05);
        }

        .cycling-home__gallery-item--1,
        .cycling-home__gallery-item--4 {
          grid-row: span 2;
        }

        /* RIDER REVIEWS */

        .cycling-home__reviews {
          padding: clamp(64px, 7vw, 96px) 0;
          background: #fff;
        }

        .cycling-home__reviews-heading {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(260px, .72fr);
          gap: 32px;
          align-items: end;
          margin-bottom: 34px;
        }

        .cycling-home__reviews-heading h2 {
          max-width: 680px;
          margin: 10px 0 0;
          color: #20392e;
          font-family: var(--home-display);
          font-size: clamp(34px, 4.2vw, 54px);
          font-weight: 500;
          line-height: 1.08;
          letter-spacing: -.035em;
        }

        .cycling-home__reviews-heading > p {
          max-width: 480px;
          margin: 0 0 3px;
          color: var(--home-muted);
          font-size: 15px;
          line-height: 1.8;
        }

        .cycling-home__review-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .cycling-home__review-card {
          position: relative;
          display: flex;
          min-height: 270px;
          flex-direction: column;
          padding: 25px 24px 22px;
          overflow: hidden;
          border: 1px solid #e6e1d7;
          border-radius: 14px;
          background: #fbfaf6;
          box-shadow: 0 8px 24px rgba(32, 42, 35, .055);
          transition: transform .2s ease, box-shadow .2s ease;
        }

        .cycling-home__review-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 32px rgba(32, 42, 35, .09);
        }

        .cycling-home__review-mark {
          position: absolute;
          top: 13px;
          right: 20px;
          color: #e9dfcb;
          font-family: Georgia, serif;
          font-size: 74px;
          line-height: 1;
        }

        .cycling-home__review-source {
          position: relative;
          margin: 0 0 15px;
          color: #54735e;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .13em;
          text-transform: uppercase;
        }

        .cycling-home__review-card h3 {
          position: relative;
          max-width: 88%;
          margin: 0 0 12px;
          color: #20392e;
          font-family: var(--home-display);
          font-size: 22px;
          font-weight: 600;
          line-height: 1.25;
        }

        .cycling-home__review-summary {
          margin: 0 0 22px;
          color: #586159;
          font-size: 14px;
          line-height: 1.75;
        }

        .cycling-home__review-author {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-top: auto;
          padding-top: 15px;
          border-top: 1px solid #e8e3d9;
          color: #283b31;
        }

        .cycling-home__review-avatar {
          display: grid;
          width: 38px;
          height: 38px;
          flex: 0 0 38px;
          place-items: center;
          border-radius: 50%;
          background: #e9eddf;
          color: #254838;
          font-family: var(--home-display);
          font-size: 18px;
        }

        .cycling-home__review-author strong,
        .cycling-home__review-author small {
          display: block;
        }

        .cycling-home__review-author strong {
          font-size: 13px;
          font-weight: 750;
        }

        .cycling-home__review-author small {
          margin-top: 3px;
          color: #77776e;
          font-size: 11px;
        }

        .cycling-home__reviews-action {
          display: flex;
          justify-content: center;
          margin-top: 30px;
        }

        .cycling-home__reviews-action .cycling-home__button {
          display: inline-flex;
          align-items: center;
          gap: 12px;
        }

        /* FAQ */

        .cycling-home__faq {
          padding: clamp(70px, 8vw, 112px) 0;
          background: #f4f1e9;
        }

        .cycling-home__faq-grid {
          display: grid;
          grid-template-columns: minmax(0, .75fr) minmax(0, 1.25fr);
          gap: clamp(36px, 7vw, 96px);
          align-items: start;
        }

        .cycling-home__faq-grid > div:first-child > p:not(.cycling-home__eyebrow) {
          max-width: 420px;
          margin: 20px 0 0;
          color: var(--home-muted);
          font-size: 16px;
          line-height: 1.75;
        }

        .cycling-home__faq-grid .cycling-home__text-link {
          display: inline-flex;
          margin-top: 24px;
        }

        .cycling-home__faq-list details {
          margin-bottom: 12px;
          overflow: hidden;
          border: 1px solid #e5e0d6;
          border-radius: 12px;
          background: #fff;
          box-shadow: 0 5px 18px rgba(31, 40, 34, .045);
          transition: border-color .2s ease, box-shadow .2s ease, transform .2s ease;
        }

        .cycling-home__faq-list summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          min-height: 72px;
          padding: 18px 22px;
          color: #26382f;
          cursor: pointer;
          font-size: 16px;
          font-weight: 700;
          line-height: 1.45;
          list-style: none;
        }

        .cycling-home__faq-list summary::-webkit-details-marker {
          display: none;
        }

        .cycling-home__faq-list summary .cycling-home__faq-question {
          flex: 1;
        }

        .cycling-home__faq-list summary > span:last-child {
          display: grid;
          width: 32px;
          height: 32px;
          flex: 0 0 32px;
          place-items: center;
          border: 1px solid #e9dfcc;
          border-radius: 50%;
          background: #f8f4eb;
          color: #b45a2b;
          font-size: 21px;
          font-weight: 500;
          line-height: 1;
          transition: transform .2s ease, background .2s ease, color .2s ease;
        }

        .cycling-home__faq-list details:hover {
          border-color: #d5c5a8;
          box-shadow: 0 10px 26px rgba(31, 40, 34, .08);
          transform: translateY(-1px);
        }

        .cycling-home__faq-list details p {
          margin: 0 22px;
          padding: 0 48px 22px 0;
          border-top: 1px solid #eee9e0;
          padding-top: 16px;
          color: var(--home-muted);
          font-size: 15px;
          line-height: 1.75;
        }

        /* FINAL CTA */

        .cycling-home__cta {
          position: relative;
          display: flex;
          min-height: 440px;
          align-items: center;
          overflow: hidden;
          background: #24352b;
          color: #fff;
        }

        .cycling-home__cta > img,
        .cycling-home__cta-shade {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .cycling-home__cta > img {
          object-fit: cover;
        }

        .cycling-home__cta-shade {
          background: linear-gradient(90deg, rgba(12, 25, 19, .89), rgba(12, 25, 19, .62) 66%, rgba(12, 25, 19, .38));
        }

        .cycling-home__cta-content {
          position: relative;
          z-index: 1;
          padding-top: 75px;
          padding-bottom: 75px;
        }

        .cycling-home__cta h2 {
          max-width: 700px;
          margin: 0 0 16px;
          color: #fff;
          font-family: var(--home-display);
          font-size: clamp(38px, 6vw, 76px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.04;
        }

        .cycling-home__cta-content > p:not(.cycling-home__eyebrow) {
          max-width: 650px;
          margin: 0;
          color: rgba(255,255,255,.85);
          font-size: 15px;
          line-height: 1.8;
        }

        .cycling-home__ride-nav {
          background: #19392d;
          color: #fff;
        }

        .cycling-home__ride-nav-inner {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }

        .cycling-home__ride-nav a {
          display: flex;
          min-height: 68px;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 14px clamp(10px, 2vw, 28px);
          border-inline-start: 1px solid rgba(255, 255, 255, .18);
          color: inherit;
          font-size: 1rem;
          font-weight: 700;
          text-decoration: none;
        }

        .cycling-home__ride-nav a:last-child {
          border-inline-end: 1px solid rgba(255, 255, 255, .18);
        }

        .cycling-home__ride-nav a:hover {
          background: #2a4a3d;
        }

        .cycling-home__ride-nav a span {
          color: #e6bd79;
        }

        .cycling-home__section[id] {
          scroll-margin-top: 96px;
        }

        .cycling-home :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .cycling-home__tour-image:focus-visible {
          outline-offset: -4px;
          color: white;
        }

        .cycling-home__tour-bottom {
          flex-wrap: wrap;
        }

        .cycling-home__faq-list details[open] summary > span:last-child {
          transform: rotate(45deg);
        }

        .cycling-home__faq-list details[open] {
          border-color: #d8c8aa;
          box-shadow: 0 10px 28px rgba(31, 40, 34, .075);
        }

        .cycling-home__faq-list details[open] summary > span:last-child {
          background: #1b3b30;
          color: #fff;
        }

        @media (max-width: 620px) {
          .cycling-home__reviews {
            padding: 58px 0;
          }

          .cycling-home__review-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 12px;
          }

          .cycling-home__review-card {
            min-height: 0;
            padding: 22px 20px 19px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cycling-home :is(a, article, img) {
            transition: none;
            transform: none;
          }
        }

        /* RESPONSIVE */

        @media (max-width: 1000px) {
          .cycling-home__reviews-heading {
            grid-template-columns: minmax(0, 1fr);
            gap: 15px;
          }

          .cycling-home__review-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cycling-home__partners-layout {
            grid-template-columns: minmax(0, 1fr);
          }

          .cycling-home__partners-intro {
            min-height: 0;
          }

          .cycling-home__partners-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            grid-template-rows: auto;
          }

          .cycling-home__partner-tile {
            min-height: 128px;
          }

          .cycling-home__intro-layout {
            grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr);
            gap: 25px;
          }

          .cycling-home__intro-feature {
            grid-template-columns: 38px minmax(0, 1fr);
            gap: 15px;
            padding-left: 22px;
          }

          .cycling-home__intro-feature p {
            font-size: 14px;
          }

          .cycling-home__style-grid,
          .cycling-home__destination-grid,
          .cycling-home__tour-grid,
          .cycling-home__guide-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cycling-home__reason-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cycling-home__section-heading,
          .cycling-home__about-heading {
            align-items: start;
            flex-direction: column;
          }

          .cycling-home__section-heading > p,
          .cycling-home__about-heading > p {
            max-width: 680px;
          }

          .cycling-home__tour-image,
          .cycling-home__style-image,
          .cycling-home__destination-image {
            height: 225px;
          }
        }

        @media (max-width: 680px) {
          .cycling-home__partners {
            padding: 30px 0;
          }

          .cycling-home__partners-intro {
            padding: 28px 24px;
            border-radius: 16px;
          }

          .cycling-home__partners-kicker {
            margin-bottom: 24px;
          }

          .cycling-home__partners-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cycling-home__partner-tile {
            min-height: 104px;
          }

          .cycling-home__hero {
            min-height: min(690px, max(500px, 79svh));
          }

          .cycling-home__hero-image {
            object-position: 56% center;
          }

          .cycling-home__hero-shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .92), rgba(12, 25, 19, .73) 45%, rgba(12, 25, 19, .12) 92%);
          }

          .cycling-home__ride-nav-inner {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cycling-home__ride-nav a {
            min-height: 54px;
            border: 0;
            border-bottom: 1px solid rgba(255, 255, 255, .18);
          }

          .cycling-home__ride-nav a:nth-child(even) {
            border-inline-start: 1px solid rgba(255, 255, 255, .18);
          }

          .cycling-home__ride-nav a:last-child {
            border-inline-end: 0;
          }

          .cycling-home__hero-content {
            transform: none;
            padding-top: 126px;
            padding-bottom: 45px;
          }

          .cycling-home__hero-content > .cycling-home__hero-description {
            min-height: 0;
          }

          .cycling-home__hero-controls {
            flex-wrap: wrap;
            gap: 6px;
            margin-top: 24px;
          }

          .cycling-home__hero-arrow {
            width: 34px;
            min-height: 34px;
            flex-basis: 34px;
          }

          .cycling-home__hero-dot {
            min-height: 34px;
            padding: 0 9px;
            font-size: 10px;
          }

          .cycling-home__hero h1 {
            font-size: clamp(42px, 11vw, 68px);
          }


          .cycling-home__intro {
            padding: 55px 0 60px;
          }

          .cycling-home__intro-layout,
          .cycling-home__faq-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .cycling-home__intro-image {
            height: 270px;
            border-radius: 12px;
          }

          .cycling-home__intro-story {
            padding-top: 21px;
          }

          .cycling-home__intro-features {
            border-left: 0;
          }

          .cycling-home__intro-feature {
            grid-template-columns: 40px minmax(0, 1fr);
            gap: 15px;
            padding: 22px 0;
            border-top: 1px solid #dedfdb;
            border-bottom: 0;
          }

          .cycling-home__intro-icon {
            width: 36px;
            height: 36px;
          }

          .cycling-home__intro-icon svg {
            width: 30px;
            height: 30px;
          }

          .cycling-home__intro-feature p {
            font-size: 14px;
          }

          .cycling-home__section {
            padding: 58px 0 64px;
          }

          .cycling-home__section-heading {
            gap: 15px;
            margin-bottom: 25px;
          }

          .cycling-home__style-grid,
          .cycling-home__destination-grid,
          .cycling-home__tour-grid,
          .cycling-home__guide-grid,
          .cycling-home__reason-grid {
            grid-template-columns: 1fr;
          }

          .cycling-home__style-image,
          .cycling-home__destination-image,
          .cycling-home__guide-image {
            height: 225px;
          }

          .cycling-home__style-content,
          .cycling-home__destination-card > div,
          .cycling-home__guide-card > div {
            padding: 21px 20px 23px;
          }

          .cycling-home__tour-image {
            height: 245px;
            min-height: 245px;
          }

          .cycling-home__tour-content {
            padding: 19px 18px 0;
          }

          .cycling-home__tour-content h3 {
            font-size: 20px;
          }


          .cycling-home__tour-bottom {
            min-height: 100px;
            gap: 8px;
          }

          .cycling-home__tour-actions {
            gap: 7px;
          }

          .cycling-home__tour-view {
            min-width: 105px;
            padding: 10px 12px;
          }

          .cycling-home__reason-card {
            min-height: 0;
          }

          .cycling-home__about {
            padding: 60px 0;
          }

          .cycling-home__about-bottom {
            align-items: start;
            flex-direction: column;
          }

          .cycling-home__gallery {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-auto-rows: 145px;
            gap: 8px;
          }

          .cycling-home__gallery-item--1,
          .cycling-home__gallery-item--4 {
            grid-row: span 1;
          }

          .cycling-home__faq {
            padding: 60px 0;
          }

          .cycling-home__faq-list summary {
            min-height: 66px;
            gap: 14px;
            padding: 16px;
            font-size: 15px;
          }

          .cycling-home__faq-list details p {
            margin: 0 16px;
            padding: 14px 0 18px;
            font-size: 14px;
          }

          .cycling-home__cta {
            min-height: 430px;
          }

          .cycling-home__cta-content {
            padding-top: 65px;
            padding-bottom: 65px;
          }
        }
      `}</style>
    </main>
  );
}
