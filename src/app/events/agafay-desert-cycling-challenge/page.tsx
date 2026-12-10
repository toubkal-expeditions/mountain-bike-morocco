import type { Metadata } from "next";
import EventDetailPage from "@/components/events/EventDetailPage";

export const metadata: Metadata = {
  title: "Agafay Desert Cycling Challenge",
  description:
    "Take part in a multi-day cycling challenge in Morocco's Agafay Desert near Marrakech.",
  alternates: {
    canonical: "/events/agafay-desert-cycling-challenge",
  },
};

const images = {
  hero: "/images/events-race-cycling-desert-agafay.JPG",
  overview: "/images/Agafay-desert-morocco.jpg",
  terrain: "/images/Desert-Agafay-Morocco.jpg",
  culture: "/images/Desert-Agafay-Morocco 2.jpg",

  galleryOne: "/images/Agafay-desert-morocco.jpg",
  galleryTwo: "/images/Desert-Agafay-Morocco.jpg",
  galleryThree: "/images/Desert-Agafay-Morocco 2.jpg",
  galleryFour: "/images/events-race-cycling-desert-agafay.JPG",
  galleryFive: "/images/Agafay-desert-morocco.jpg",

  dayOne: "/images/Desert-Agafay-Morocco.jpg",
  dayTwo: "/images/events-race-cycling-desert-agafay.JPG",
  dayThree: "/images/Desert-Agafay-Morocco 2.jpg",

  difficulty: "/images/events-race-cycling-desert-agafay.JPG",
  final: "/images/Desert-Agafay-Morocco.jpg",
};

const facts = [
  ["Duration", "Multi-day event"],
  ["Destination", "Agafay Desert, near Marrakech"],
  ["Meeting point", "To be confirmed"],
  ["Main activity", "Desert cycling challenge"],
  ["Riding style", "Multi-stage cycling event; format to be confirmed"],
  ["Difficulty", "To be confirmed with the event programme"],
  ["Experience", "Rider requirements to be confirmed"],
  ["Event format", "Multi-day event; stages to be confirmed"],
  ["Dates", "Contact us for event dates"],
];

const highlights = [
  {
    number: "01",
    title: "Take on the Agafay Desert",
    text: "Experience a multi-day cycling challenge in the distinctive rocky desert landscape near Marrakech. The final routes and stage format will be shared in the official event programme.",
  },
  {
    number: "02",
    title: "Ride Across Open Landscapes",
    text: "Discover the wide horizons, stony tracks and rugged terrain that give the Agafay region its distinctive character.",
  },
  {
    number: "03",
    title: "A Multi-Day Cycling Challenge",
    text: "Be part of a cycling event structured across multiple days. The number of stages, daily distances and route profiles will be confirmed by the organisers.",
  },
  {
    number: "04",
    title: "Share the Event Experience",
    text: "Meet fellow cyclists, share the challenge and enjoy the atmosphere of a dedicated desert cycling event in Morocco.",
  },
];

const beyondTrail = [
  {
    title: "The Agafay landscape",
    text: "Agafay is known for its stony, arid terrain, rolling hills and broad desert horizons. Its landscape offers a distinctive setting close to Marrakech.",
  },
  {
    title: "Desert surroundings",
    text: "The region combines rocky tracks, dry valleys and open terrain. The exact riding areas will depend on the confirmed event routes.",
  },
  {
    title: "Marrakech nearby",
    text: "The Agafay region lies close to Marrakech, making the city an important reference point for travel planning and event logistics.",
  },
  {
    title: "A shared cycling experience",
    text: "A multi-day event brings participants together around a common challenge, with time to ride, recover and connect with other cyclists.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival, Registration and Event Briefing",
    location: "Agafay area – meeting point to be confirmed",
    distance: "No fixed distance",
    riding: "Participant welcome and event preparation",
    image: images.dayOne,
    text: "Arrive at the confirmed event meeting point and complete the participant check-in process. The opening programme will provide an opportunity to meet the organisers and other cyclists, review the event format and receive important practical information. Bike checks, equipment guidance and the schedule for the challenge will be explained before the riding stages begin.",
    details: [
      "Participant arrival and registration",
      "Welcome and event information",
      "Bicycle and equipment checks",
      "Briefing on the confirmed programme and safety guidance",
    ],
  },
  {
    day: "02",
    title: "Agafay Desert Cycling Challenge Stages",
    location: "Agafay Desert – route to be confirmed",
    distance: "Stage distances to be confirmed",
    riding: "Desert cycling stages according to the official programme",
    image: images.dayTwo,
    text: "The main challenge takes place across the Agafay region, with cycling activities organised according to the confirmed event format. Routes may use the area's rocky tracks and open desert terrain. The number of stages, daily distances, elevation gain, technical character, start times and support arrangements must be confirmed in the official programme. Participants should follow the organisers' instructions throughout the event.",
    details: [
      "Cycling stages on the confirmed Agafay routes",
      "Stage briefing and route information",
      "Regrouping and rest arrangements according to the programme",
      "Time to recover before the next scheduled activity",
    ],
  },
  {
    day: "03",
    title: "Final Stage and Event Closing",
    location: "Agafay area – departure arrangements to be confirmed",
    distance: "Final route to be confirmed",
    riding: "Final challenge activity and event closing",
    image: images.dayThree,
    text: "The closing phase will follow the final stage and activities listed in the confirmed programme. Participants can complete the event, take part in the closing arrangements and prepare for onward travel. The actual event duration may extend beyond this illustrative outline; the number of days and final schedule will be confirmed by the organisers.",
    details: [
      "Final stage or activity according to the official programme",
      "Event closing and participant gathering",
      "Personal equipment and belongings check",
      "Departure according to confirmed arrangements",
    ],
  },
];

const inclusions = [
  "Event coordination and participant communication, as specified in the final event information",
  "Registration and participant check-in only where confirmed",
  "Stage briefings and route information for activities listed in the programme",
  "Ride leaders, guides or event support only where explicitly confirmed",
  "Accommodation only if listed in the event confirmation",
  "Meals and refreshments only where listed in the event confirmation",
  "Transfers, luggage support and mechanical assistance only where explicitly confirmed",
];

const exclusions = [
  "Travel to and from Morocco",
  "Travel insurance, medical cover and personal accident cover",
  "Personal bicycle, helmet, clothing and riding equipment unless specifically arranged",
  "Accommodation, meals and drinks not listed in the event confirmation",
  "Transfers and transport not specifically included",
  "Personal expenses, tips and optional activities",
  "Any service not expressly listed in the final event details",
];

const preparation = [
  {
    title: "Bring a Suitable Bike",
    text: "Prepare a mechanically sound bicycle appropriate for the terrain and surfaces described in the final event programme. Check your brakes, tyres, drivetrain and wheels before travelling. Ask the organisers about bicycle requirements and rental availability before making arrangements.",
  },
  {
    title: "Prepare for Desert Conditions",
    text: "Bring a properly fitted helmet, gloves, riding glasses and suitable footwear. Sun protection is important in exposed terrain. Follow the organisers' equipment guidance and bring any additional protection recommended for the confirmed routes.",
  },
  {
    title: "Plan Your Hydration",
    text: "Desert riding can involve exposed sections and limited shade. Bring suitable hydration equipment and personal nutrition for riding. The event's water, refreshment and support arrangements must be confirmed before participation.",
  },
  {
    title: "Prepare for Multiple Days",
    text: "A multi-day cycling event requires preparation beyond a single ride. Bring appropriate clothing, basic compatible spares, personal medication and recovery essentials. Share your riding experience and fitness level with the organisers before registering.",
  },
];

const faqs = [
  {
    q: "When will the Agafay Desert Cycling Challenge take place?",
    a: "The event dates have not been specified on this page. Contact Mountain Bike Morocco for the current schedule, registration information and confirmed event arrangements.",
  },
  {
    q: "Where is the Agafay Desert Cycling Challenge held?",
    a: "The event takes place in the Agafay Desert region near Marrakech, Morocco. The precise meeting point, riding areas and participant logistics will be confirmed in the official event information.",
  },
  {
    q: "How many days does the event last?",
    a: "The Agafay Desert Cycling Challenge is a multi-day event. The exact number of days and the arrival and departure schedule have not yet been specified here. Contact the team for the confirmed programme.",
  },
  {
    q: "How many cycling stages are included?",
    a: "The final number of stages has not been confirmed on this page. Stage details and the daily programme will be provided by the organisers before registration.",
  },
  {
    q: "What distances and elevation gains should I expect?",
    a: "Exact distances, elevation gain, route profiles and technical grades are not specified here. These details depend on the final routes and will be communicated in the official event programme.",
  },
  {
    q: "What level of cycling experience is required?",
    a: "The required experience depends on the final route selection and event format. Please share your cycling background and fitness level when enquiring so the organisers can confirm the expected participant level.",
  },
  {
    q: "Can I rent a bicycle for the event?",
    a: "Bicycle rental is not confirmed as part of the event. Contact the organisers before travelling to ask about suitable bicycle requirements, rental availability and any related arrangements.",
  },
  {
    q: "Are accommodation, meals and transfers included?",
    a: "These services are not guaranteed by this page. Any accommodation, meals, refreshments, transfers, guiding or mechanical support included in the event will be listed in the official event confirmation.",
  },
  {
    q: "How can I register or ask about availability?",
    a: "Use the enquiry form on this page and mention the Agafay Desert Cycling Challenge. The Mountain Bike Morocco team can provide the latest dates, participation information and confirmed arrangements.",
  },
];

const relatedEvents = [
  {
    category: "MTB GATHERING",
    title: "Atlas Mountains MTB Gathering",
    text: "Meet fellow mountain bikers and discover the High Atlas through a shared cycling gathering.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/events/atlas-mountains-mtb-gathering",
  },
  {
    category: "GRAVEL CYCLING EVENT",
    title: "Morocco Gravel Bike Caravan",
    text: "Explore Morocco's changing landscapes on a group gravel cycling experience.",
    image: "/images/gravel-cycling-morocco.jpg",
    href: "/events/morocco-gravel-bike-caravan",
  },
  {
    category: "E-MTB ADVENTURE",
    title: "Marrakech to Sahara E-MTB Caravan",
    text: "A multi-stage electric mountain-bike event linking mountain and desert scenery.",
    image: "/images/e-mtb-tour-morocco.jpg",
    href: "/events/marrakech-to-sahara-e-mtb-caravan",
  },
];

export default function AgafayDesertCyclingChallengePage() {
  return (
    <EventDetailPage
      title="Agafay Desert Cycling Challenge"
      description={String(metadata.description ?? "")}
      heroImage={images.hero} overviewImage={images.overview} finalImage={images.final}
      facts={facts} highlights={highlights} features={beyondTrail} itinerary={itinerary} inclusions={inclusions} exclusions={exclusions} preparation={preparation} faqs={faqs} relatedEvents={relatedEvents}
    />
  );
}
