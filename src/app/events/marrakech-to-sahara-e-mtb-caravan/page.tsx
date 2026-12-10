import type { Metadata } from "next";
import EventDetailPage from "@/components/events/EventDetailPage";

export const metadata: Metadata = {
  title: "Marrakech to Sahara E-MTB Caravan",
  description:
    "Discover Morocco on a proposed nine-day electric mountain-bike caravan from Marrakech towards the Sahara.",
  alternates: {
    canonical: "/events/marrakech-to-sahara-e-mtb-caravan",
  },
};

const images = {
  hero: "/images/e-mtb-tour-morocco.jpg",
  overview: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  terrain: "/images/Desert-Agafay-Morocco.jpg",
  culture: "/images/gravel-desert-cycling-expedition.jpg",
  galleryOne: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  galleryTwo: "/images/singletrack-mtb-atlas-mountains.jpg",
  galleryThree: "/images/e-mtb-tour-morocco.jpg",
  galleryFour: "/images/gravel-desert-cycling-expedition.jpg",
  galleryFive: "/images/Desert-Agafay-Morocco.jpg",
  dayOne: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  dayTwo: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  dayThree: "/images/singletrack-mtb-atlas-mountains.jpg",
  dayFour: "/images/gravel-desert-cycling-expedition.jpg",
  dayFive: "/images/Desert-Agafay-Morocco.jpg",
  daySix: "/images/gravel-desert-cycling-expedition.jpg",
  daySeven: "/images/e-mtb-tour-morocco.jpg",
  dayEight: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  dayNine: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  difficulty: "/images/e-mtb-tour-morocco.jpg",
  final: "/images/gravel-desert-cycling-expedition.jpg",
};

const facts = [
  ["Duration", "Provisional 9-day programme"],
  ["Destination", "Marrakech to Sahara region"],
  ["Starting point", "Marrakech, subject to confirmation"],
  ["Main activity", "Electric mountain biking"],
  ["Riding style", "Multi-stage E-MTB caravan"],
  ["Difficulty", "To be confirmed"],
  ["Experience", "Mountain-bike experience recommended"],
  ["Event format", "Supported group cycling event"],
  ["Dates", "Contact us for event dates"],
];

const highlights = [
  {
    number: "01",
    title: "From Marrakech Towards the Sahara",
    text: "Experience a proposed multi-stage journey from Marrakech towards Morocco's desert regions, discovering the changing landscapes between the city, mountains, valleys and desert.",
  },
  {
    number: "02",
    title: "Explore by Electric Mountain Bike",
    text: "Enjoy the assistance of an electric mountain bike on selected routes, helping you explore varied terrain while managing the demands of longer riding days.",
  },
  {
    number: "03",
    title: "Cross the Atlas Landscapes",
    text: "Discover mountain scenery, remote valleys and traditional communities along a route designed around the character of the High Atlas and southern Morocco.",
  },
  {
    number: "04",
    title: "Experience the Desert",
    text: "Discover the distinctive atmosphere of Morocco's desert landscapes, with riding areas and activities selected according to the final route and conditions.",
  },
];

const beyondTrail = [
  {
    title: "Atlas communities",
    text: "Discover traditional mountain villages, distinctive architecture and the rural communities of Morocco's High Atlas region.",
  },
  {
    title: "Southern landscapes",
    text: "Experience changing scenery as the journey moves towards the south, with mountain valleys, open plateaus and desert environments.",
  },
  {
    title: "Moroccan hospitality",
    text: "Enjoy opportunities to discover local food, regional traditions and Moroccan hospitality where these experiences form part of the confirmed programme.",
  },
  {
    title: "A journey of discovery",
    text: "Combine electric mountain biking with the experience of travelling through some of Morocco's most distinctive landscapes.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Marrakech",
    location: "Marrakech",
    distance: "No scheduled riding",
    riding: "Arrival, welcome and bicycle preparation",
    image: images.dayOne,
    text: "Arrive in Marrakech and prepare for the beginning of the E-MTB caravan. Depending on the confirmed arrangements, the day may include a welcome meeting, introductions, bicycle checks and an equipment briefing. The organisers will explain the proposed journey, riding expectations, battery arrangements and practical information for the days ahead.",
    details: [
      "Arrival and participant welcome",
      "Introduction to the proposed expedition",
      "E-MTB and equipment inspection",
      "Briefing on riding and battery management",
    ],
  },
  {
    day: "02",
    title: "Marrakech and the Atlas Foothills",
    location: "Marrakech region and Atlas foothills",
    distance: "To be confirmed",
    riding: "Introductory E-MTB ride",
    image: images.dayTwo,
    text: "Begin the riding programme with an introductory stage in the landscapes around Marrakech and the Atlas foothills. This stage is intended to familiarise participants with their bicycles, assistance settings, group riding procedures and the demands of the proposed journey. The actual route and distance will depend on the final event plan.",
    details: [
      "Introduction to the riding environment",
      "E-bike assistance and battery-use briefing",
      "Group riding and regrouping procedures",
      "Review of equipment and rider comfort",
    ],
  },
  {
    day: "03",
    title: "Into the High Atlas",
    location: "High Atlas region",
    distance: "Route-dependent",
    riding: "Mountain E-MTB stage",
    image: images.dayThree,
    text: "Continue towards the High Atlas, where the landscape changes to mountain roads, valleys and rural tracks. The selected route may combine different surfaces and gradients, offering an opportunity to experience the region by electric mountain bike. Exact elevation, distance and technical requirements will be communicated before registration.",
    details: [
      "Ride through selected Atlas landscapes",
      "Mountain scenery and rural communities",
      "Planned battery-use and charging breaks",
      "Route conditions subject to confirmation",
    ],
  },
  {
    day: "04",
    title: "Across the Mountain Landscapes",
    location: "Atlas Mountains and southern approaches",
    distance: "To be confirmed",
    riding: "Multi-surface E-MTB riding",
    image: images.dayFour,
    text: "Explore a further section of the mountain journey, with the possibility of connecting valleys, rural tracks and scenic mountain approaches. The route will be selected according to the group's riding level, bicycle requirements and the practical arrangements for moving towards southern Morocco.",
    details: [
      "Selected mountain and valley routes",
      "Group riding at an agreed pace",
      "Mechanical and battery arrangements to be confirmed",
      "Preparation for the southern stages",
    ],
  },
  {
    day: "05",
    title: "Journey Towards Southern Morocco",
    location: "Southern Atlas and regional valleys",
    distance: "To be confirmed",
    riding: "Cycling stage and possible transfer",
    image: images.dayFive,
    text: "Continue the proposed journey towards the landscapes of southern Morocco. Depending on the final route, this day may combine an E-MTB stage with a scheduled vehicle transfer. The organisers will confirm the riding sections, transport arrangements and overnight location in the official programme.",
    details: [
      "Explore selected southern landscapes",
      "Riding and transfer arrangements to be confirmed",
      "Review of equipment and battery reserves",
      "Preparation for the desert-region stages",
    ],
  },
  {
    day: "06",
    title: "Discover the Desert Landscapes",
    location: "Desert region to be confirmed",
    distance: "Route-dependent",
    riding: "Desert-region E-MTB experience",
    image: images.daySix,
    text: "Discover the distinctive landscapes of Morocco's southern desert regions. Depending on the confirmed location and terrain, the programme may include riding on suitable tracks and open routes. Desert conditions require careful planning, especially for hydration, navigation, battery range and mechanical support.",
    details: [
      "Explore selected desert-region routes",
      "Ride according to local terrain conditions",
      "Hydration and equipment checks",
      "Battery capacity and charging arrangements",
    ],
  },
  {
    day: "07",
    title: "A Deeper Desert Cycling Experience",
    location: "Sahara region, exact area to be confirmed",
    distance: "To be confirmed",
    riding: "Main desert-region riding stage",
    image: images.daySeven,
    text: "Enjoy another day dedicated to discovering the southern landscapes by electric mountain bike. The selected route may offer a different perspective on the desert environment, with terrain and riding distances adapted to the confirmed programme. The exact location, surface conditions and support arrangements must be established before the event.",
    details: [
      "Further exploration of selected desert terrain",
      "Group riding and planned regrouping",
      "Mechanical and emergency procedures",
      "Time to appreciate the surrounding scenery",
    ],
  },
  {
    day: "08",
    title: "Return Journey and Final Ride",
    location: "Southern Morocco towards the return point",
    distance: "To be confirmed",
    riding: "Final cycling activity and/or transfer",
    image: images.dayEight,
    text: "Begin the return section of the caravan, with the final riding activity or transfer determined by the official itinerary. This day provides an opportunity to complete the cycling programme, review the journey and prepare for the return to Marrakech or the confirmed departure location.",
    details: [
      "Final scheduled riding activity",
      "Return transport arrangements to be confirmed",
      "Equipment and bicycle checks",
      "Preparation for departure",
    ],
  },
  {
    day: "09",
    title: "Departure from Marrakech",
    location: "Marrakech or confirmed departure point",
    distance: "No scheduled riding",
    riding: "Event conclusion and onward travel",
    image: images.dayNine,
    text: "Conclude the proposed nine-day experience with departure arrangements according to the confirmed programme. Allow time for final equipment checks, photographs and farewells. The organisers will provide information about transfers, accommodation check-out and onward travel where these services are included.",
    details: [
      "Breakfast and final event arrangements, if included",
      "Final equipment and luggage checks",
      "Participant farewell",
      "Individual onward travel",
    ],
  },
];

const inclusions = [
  "Event coordination and participant communication, as specified in the final event information",
  "Route briefing and riding information for confirmed stages",
  "Ride leaders, guiding or local support only where explicitly confirmed",
  "E-MTB bicycle rental only if specifically included in the event confirmation",
  "Battery charging facilities and spare batteries only where explicitly confirmed",
  "Accommodation, meals and refreshments only where listed in the event confirmation",
  "Luggage transfers and vehicle support only where explicitly confirmed",
];

const exclusions = [
  "International flights and travel to and from Morocco",
  "Travel insurance and personal accident cover",
  "Personal E-MTB, helmet, clothing and cycling equipment unless arranged",
  "Accommodation and meals not listed in the event confirmation",
  "E-bike rental, spare batteries or charging equipment unless included",
  "Transfers and transport not specifically included",
  "Personal expenses, tips and optional activities",
  "Any service not expressly listed in the final event details",
];

const preparation = [
  {
    title: "Choose the Right E-MTB",
    text: "Use a reliable electric mountain bike suitable for the terrain described in the final route information. Check the motor, battery, brakes, drivetrain, suspension and tyres before travelling. Ask the organisers about rental availability and suitable bicycle specifications.",
  },
  {
    title: "Understand Battery Range",
    text: "Battery range depends on rider weight, terrain, elevation, assistance mode, temperature and riding style. Ask about charging opportunities, spare batteries, charging times and the expected daily battery requirements before committing to the event.",
  },
  {
    title: "Build Your Riding Fitness",
    text: "Electric assistance can make climbing more manageable, but multi-day mountain-bike riding still requires fitness, balance and control. Prepare with regular cycling and practice riding on varied terrain.",
  },
  {
    title: "Pack for Mountain and Desert Conditions",
    text: "Bring a helmet, gloves, suitable footwear, sun protection, hydration equipment, weather-appropriate layers and personal medication. Conditions can change considerably between mountain elevations and desert environments.",
  },
];

const faqs = [
  {
    q: "What is the Marrakech to Sahara E-MTB Caravan?",
    a: "It is a proposed multi-day electric mountain-bike event designed around a journey from Marrakech towards selected southern and Sahara-region landscapes. The final route, riding stages and event arrangements must be confirmed by the organisers.",
  },
  {
    q: "How long is the event?",
    a: "This page presents a provisional nine-day programme. The official duration, riding schedule and overnight locations will be confirmed in the final event information.",
  },
  {
    q: "Where does the E-MTB caravan start?",
    a: "Marrakech is the proposed starting point. The meeting location, arrival arrangements and final departure point will be confirmed by the organisers.",
  },
  {
    q: "Do I need my own electric mountain bike?",
    a: "You should ask the team about E-MTB rental availability before making travel arrangements. If bringing your own bicycle, check that it is suitable for the confirmed terrain and that its battery and charger meet the event requirements.",
  },
  {
    q: "How long does an E-MTB battery last?",
    a: "There is no single guaranteed range. Battery performance depends on battery capacity, rider weight, terrain, elevation, assistance mode, temperature and riding style. The organisers should provide daily riding estimates and explain the planned charging arrangements.",
  },
  {
    q: "Are spare batteries and charging facilities provided?",
    a: "Spare batteries, charging facilities and charging support are not guaranteed by this page. Their availability, compatibility and arrangements must be confirmed before registration.",
  },
  {
    q: "Is this event suitable for beginners?",
    a: "The expected riding level depends on the final routes, distances, elevation and technical terrain. Some previous mountain-bike experience is recommended. Contact the organisers with details of your experience so they can advise you.",
  },
  {
    q: "Will we ride in the Sahara desert?",
    a: "The event is planned around a journey towards the Sahara region, but the exact desert location and riding areas have not been confirmed here. The final programme will specify where the group will ride.",
  },
  {
    q: "Are accommodation, meals and transfers included?",
    a: "These services are only included when expressly listed in the official event confirmation. Ask the team for a detailed breakdown of accommodation, meals, luggage transport and vehicle support.",
  },
  {
    q: "How can I register my interest?",
    a: "Use the enquiry form on this page and mention the Marrakech to Sahara E-MTB Caravan. The Mountain Bike Morocco team can provide the latest dates, participation details and confirmed arrangements.",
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
    category: "GRAVEL CYCLING EVENT",
    title: "Morocco Gravel Bike Caravan",
    text: "Discover Morocco through a multi-day gravel cycling experience across varied landscapes.",
    image: "/images/gravel-desert-cycling-expedition.jpg",
    href: "/events/morocco-gravel-bike-caravan",
  },
];

export default function MarrakechToSaharaEMtbCaravanPage() {
  return (
    <EventDetailPage
      title="Marrakech to Sahara E-MTB Caravan"
      description={String(metadata.description ?? "")}
      heroImage={images.hero} overviewImage={images.overview} finalImage={images.final}
      facts={facts} highlights={highlights} features={beyondTrail} itinerary={itinerary} inclusions={inclusions} exclusions={exclusions} preparation={preparation} faqs={faqs} relatedEvents={relatedEvents}
    />
  );
}
