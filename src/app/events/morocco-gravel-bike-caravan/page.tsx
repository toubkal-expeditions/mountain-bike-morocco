import type { Metadata } from "next";
import EventDetailPage from "@/components/events/EventDetailPage";

export const metadata: Metadata = {
  title: "Morocco Gravel Bike Caravan",
  description:
    "Discover Morocco on a gravel cycling caravan through mountain landscapes, remote valleys and traditional villages.",
  alternates: {
    canonical: "/events/morocco-gravel-bike-caravan",
  },
};

const images = {
  hero: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=2000&q=90",
  overview:
    "https://images.unsplash.com/photo-1471506480208-91b3a4cc78be?auto=format&fit=crop&w=1400&q=85",
  terrain:
    "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1400&q=85",
  culture:
    "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1400&q=85",
  galleryOne:
    "https://images.unsplash.com/photo-1541625602330-2277dfd7a68?auto=format&fit=crop&w=1400&q=85",
  galleryTwo:
    "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=85",
  galleryThree:
    "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=85",
  galleryFour:
    "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1200&q=85",
  galleryFive:
    "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1200&q=85",
  dayOne:
    "https://images.unsplash.com/photo-1471506480208-91b3a4cc78be?auto=format&fit=crop&w=1400&q=85",
  dayTwo:
    "https://images.unsplash.com/photo-1541625602330-2277dfd7a68?auto=format&fit=crop&w=1400&q=85",
  dayThree:
    "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1400&q=85",
  difficulty:
    "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1400&q=85",
  final:
    "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=2000&q=85",
};

const facts = [
  ["Duration", "Provisional 3-day programme"],
  ["Destination", "Morocco – exact route to be confirmed"],
  ["Meeting point", "To be confirmed"],
  ["Main activity", "Gravel cycling"],
  ["Riding style", "Multi-day group gravel caravan"],
  ["Difficulty", "To be confirmed"],
  ["Experience", "Gravel and endurance cycling experience recommended"],
  ["Event format", "Group cycling event"],
  ["Dates", "Contact us for event dates"],
];

const highlights = [
  {
    number: "01",
    title: "Discover Morocco by Gravel",
    text: "Explore the changing landscapes of Morocco on a gravel cycling experience, with route selection based on the confirmed event itinerary.",
  },
  {
    number: "02",
    title: "Ride Beyond the Main Roads",
    text: "Experience the freedom of gravel riding across rural tracks, quiet roads and remote landscapes selected for the caravan.",
  },
  {
    number: "03",
    title: "A Journey Shared",
    text: "Travel and ride with a group of cycling enthusiasts, sharing the challenges, scenery and memorable moments of a multi-day event.",
  },
  {
    number: "04",
    title: "Discover Local Morocco",
    text: "Experience traditional villages, mountain scenery and regional culture along the route, with visits subject to the final programme.",
  },
];

const beyondTrail = [
  {
    title: "Traditional villages",
    text: "Discover rural settlements and the distinctive architecture of Morocco's mountain and countryside communities.",
  },
  {
    title: "Changing landscapes",
    text: "Experience a varied setting of open countryside, mountain views, cultivated valleys and remote tracks.",
  },
  {
    title: "Local hospitality",
    text: "Enjoy opportunities to experience Moroccan food and hospitality where these arrangements form part of the confirmed event.",
  },
  {
    title: "The spirit of gravel",
    text: "Gravel cycling brings together exploration, endurance and the freedom to discover places beyond conventional cycling routes.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival and Caravan Welcome",
    location: "Meeting location to be confirmed",
    distance: "No fixed distance",
    riding: "Welcome, bicycle checks and event briefing",
    image: images.dayOne,
    text: "Arrive at the confirmed meeting point and meet the other participants. The opening day is dedicated to introductions, bicycle checks and a review of the planned caravan. The organisers will explain the route, expected riding conditions, group arrangements and practical information. Any accommodation, meals or transfers will be detailed in the official event confirmation.",
    details: [
      "Participant welcome and introductions",
      "Review of the confirmed gravel route",
      "Bicycle and equipment checks",
      "Group briefing and safety information",
    ],
  },
  {
    day: "02",
    title: "The Morocco Gravel Ride",
    location: "Gravel riding area to be confirmed",
    distance: "Route-dependent",
    riding: "Main group gravel cycling stage",
    image: images.dayTwo,
    text: "The main riding stage introduces the group to the landscapes and riding character of the selected Moroccan route. Depending on the confirmed itinerary, the day may include quiet paved roads, gravel tracks and rural connections. The final distance, elevation gain, surface conditions and support arrangements will be communicated before the event.",
    details: [
      "Group departure on the confirmed route",
      "Gravel and road surfaces as selected",
      "Agreed regrouping and refreshment points",
      "Time to appreciate the surrounding landscapes",
    ],
  },
  {
    day: "03",
    title: "Final Stage and Caravan Closing",
    location: "Final destination to be confirmed",
    distance: "Route-dependent",
    riding: "Final ride and event conclusion",
    image: images.dayThree,
    text: "Complete the final activity of the caravan with a concluding ride or scheduled group activity, depending on the official programme. Allow time for equipment checks, photographs, farewells and onward travel. The final route, schedule and departure arrangements will be provided to registered participants.",
    details: [
      "Final cycling stage as confirmed",
      "Group photographs and participant farewell",
      "Equipment and personal belongings check",
      "Departure according to individual arrangements",
    ],
  },
];

const inclusions = [
  "Event coordination and participant communication, as specified in the final event information",
  "Route briefing and cycling information for confirmed stages",
  "Ride leaders, guiding or local support only where explicitly confirmed",
  "Accommodation only if listed in the event confirmation",
  "Meals and refreshments only where listed in the event confirmation",
  "Luggage transfers and mechanical assistance only where explicitly confirmed",
];

const exclusions = [
  "Travel to and from Morocco",
  "Travel insurance and personal accident cover",
  "Personal gravel bike, helmet, clothing and cycling equipment unless arranged",
  "Accommodation and meals not listed in the event confirmation",
  "Transfers and transport not specifically included",
  "Personal expenses, tips and optional activities",
  "Any service not expressly listed in the final event details",
];

const preparation = [
  {
    title: "Choose a suitable gravel bike",
    text: "Bring a mechanically sound gravel bicycle suitable for the surfaces described in the final route information. Check your brakes, tyres, drivetrain and wheels before travelling. Ask the organisers about rental availability if required.",
  },
  {
    title: "Prepare your equipment",
    text: "A properly fitted helmet is essential. Bring cycling clothing, gloves, glasses, suitable footwear, repair tools, spare tubes or tubeless repair equipment and any personal accessories you normally use.",
  },
  {
    title: "Build your endurance",
    text: "The physical demands will depend on the confirmed route, daily distance and elevation. Prepare with regular endurance rides and tell the organisers about your experience and fitness level.",
  },
  {
    title: "Pack for changing conditions",
    text: "Bring weather-appropriate layers, sun protection, hydration and personal medication. Conditions can vary between regions and elevations, so check the final event guidance before departure.",
  },
];

const faqs = [
  {
    q: "When does the Morocco Gravel Bike Caravan take place?",
    a: "The event dates have not been specified on this page. Contact Mountain Bike Morocco for the latest schedule, availability and registration information.",
  },
  {
    q: "Where does the gravel caravan start?",
    a: "The precise meeting point and route have not yet been specified here. The organisers will confirm the starting location and final itinerary in the event information.",
  },
  {
    q: "How long is the event?",
    a: "This page uses a provisional three-day programme as an outline. The actual event duration and daily schedule must be confirmed by the organisers.",
  },
  {
    q: "What type of bicycle should I bring?",
    a: "A gravel bicycle suitable for the confirmed route is recommended. The appropriate tyre width, gearing and equipment will depend on the surfaces and terrain selected.",
  },
  {
    q: "How difficult is the gravel caravan?",
    a: "The difficulty depends on the final route, daily distances, elevation gain and surface conditions. Share your cycling experience with the organisers so they can advise you about the expected riding level.",
  },
  {
    q: "Are distances and elevation details available?",
    a: "Exact distances, elevation profiles and route surfaces are not specified on this page. They should be confirmed in the official event programme.",
  },
  {
    q: "Are accommodation, meals and luggage transfers included?",
    a: "These services are not guaranteed by this page. Any accommodation, meals, luggage support, mechanical assistance or transfers included will be listed in the event confirmation.",
  },
  {
    q: "Can I rent a gravel bike in Morocco?",
    a: "Ask the team about gravel-bike rental availability, sizes and equipment before making travel arrangements. Rental availability should be confirmed in advance.",
  },
  {
    q: "How can I register my interest?",
    a: "Use the enquiry form on this page and mention the Morocco Gravel Bike Caravan. The team can provide the latest dates, participation details and confirmed arrangements.",
  },
];

const relatedEvents = [
  {
    category: "MOUNTAIN BIKE EVENT",
    title: "Atlas Mountains MTB Gathering",
    text: "Meet fellow riders and discover the mountain landscapes and trails of Morocco's High Atlas.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/events/atlas-mountains-mtb-gathering",
  },
  {
    category: "DESERT CYCLING EVENT",
    title: "Agafay Desert Cycling Challenge",
    text: "Experience a different side of Morocco on a cycling event through the rocky Agafay landscape.",
    image: "/images/Desert-Agafay-Morocco.jpg",
    href: "/events/agafay-desert-cycling-challenge",
  },
  {
    category: "E-MTB ADVENTURE",
    title: "Marrakech to Sahara E-MTB Caravan",
    text: "Discover a multi-stage electric mountain-bike experience linking mountain and desert scenery.",
    image: "/images/e-mtb-tour-morocco.jpg",
    href: "/events/marrakech-to-sahara-e-mtb-caravan",
  },
];

export default function MoroccoGravelBikeCaravanPage() {
  return (
    <EventDetailPage
      title="Morocco Gravel Bike Caravan"
      description={String(metadata.description ?? "")}
      heroImage={images.hero} overviewImage={images.overview} finalImage={images.final}
      facts={facts} highlights={highlights} features={beyondTrail} itinerary={itinerary} inclusions={inclusions} exclusions={exclusions} preparation={preparation} faqs={faqs} relatedEvents={relatedEvents}
    />
  );
}
