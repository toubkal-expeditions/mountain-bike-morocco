import type { Metadata } from "next";
import EventDetailPage from "@/components/events/EventDetailPage";

export const metadata: Metadata = {
  title: "Atlas Mountains MTB Gathering",
  description:
    "Join the Atlas Mountains MTB Gathering in Morocco's High Atlas for shared mountain-bike rides, natural trails, mountain scenery and time with fellow riders.",
  alternates: {
    canonical: "/events/atlas-mountains-mtb-gathering",
  },
};

const images = {
  hero: "/images/singletrack-biking-morocco.jpg",
  overview: "/images/group-cycling-atlas-mountains.jpg",
  terrain: "/images/singletrack-mtb-atlas-mountains.jpg",
  culture: "/images/berber-villages-cycling-expeditions.jpg",

  galleryOne: "/images/mountain-biking-atlas-mountains-morocco.jpg",
  galleryTwo: "/images/imlil-cycling-adventure-tour.jpeg",
  galleryThree: "/images/singletrack-cycling-morocco.jpg",
  galleryFour: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  galleryFive: "/images/atlas-berber-valley-bike.JPG",

  dayOne: "/images/cycling-group-events-morocco.jpg",
  dayTwo: "/images/mountain-biking-atlas-mountains.jpg",
  dayThree: "/images/atlas-mountains-cycling-expedition.jpg",

  difficulty: "/images/mtb-tour-atlas-mountains.jpg",
  final: "/images/mtb-tour-atlas-mountains-2.jpg",
};

const facts = [
  ["Duration", "3 days"],
  ["Destination", "High Atlas Mountains, Morocco"],
  ["Meeting point", "To be confirmed"],
  ["Main activity", "Mountain biking"],
  ["Riding style", "Group MTB gathering"],
  ["Difficulty", "To be confirmed with the ride programme"],
  ["Experience", "Rider experience details requested"],
  ["Event format", "Group event; arrangements to be confirmed"],
  ["Dates", "Contact us for event dates"],
];

const highlights = [
  {
    number: "01",
    title: "Ride the High Atlas",
    text: "Spend time on mountain-bike routes in the High Atlas, with the final trail selection shaped by the event programme and the group's riding level.",
  },
  {
    number: "02",
    title: "Meet Fellow Riders",
    text: "Share the experience with other mountain-bike enthusiasts, exchange trail stories and enjoy the atmosphere of a dedicated MTB gathering.",
  },
  {
    number: "03",
    title: "Discover Mountain Trails",
    text: "Explore the varied character of the Atlas landscape, from rocky mountain tracks to natural trail sections selected for the gathering.",
  },
  {
    number: "04",
    title: "Experience Local Landscapes",
    text: "Enjoy the mountain scenery and traditional settlements of the High Atlas, with time to appreciate the region beyond the riding.",
  },
];

const beyondTrail = [
  {
    title: "Amazigh mountain communities",
    text: "The High Atlas is shaped by long-established Amazigh communities, mountain villages and distinctive local architecture.",
  },
  {
    title: "Atlas landscapes",
    text: "Discover rugged slopes, cultivated terraces, broad valley views and the changing scenery of the mountain region.",
  },
  {
    title: "Shared cycling culture",
    text: "A gathering is an opportunity to connect with other riders, share experience and enjoy a common passion for mountain biking.",
  },
  {
    title: "Time beyond the bike",
    text: "The event can include opportunities to experience local food and mountain hospitality where these arrangements are confirmed.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival and Rider Welcome",
    location: "Meeting location to be confirmed",
    distance: "No fixed distance",
    riding: "Welcome, bike checks and event briefing",
    image: images.dayOne,
    text: "Arrive at the confirmed meeting point and get to know the other participants. The opening session is an opportunity to review the event schedule, discuss riding experience, check bicycles and equipment, and go through the practical arrangements for the gathering. Any welcome meal, transfer or accommodation arrangement will be detailed in the event confirmation.",
    details: [
      "Participant welcome and introductions",
      "Review of the confirmed event programme",
      "Bicycle and equipment checks",
      "Group briefing and safety information",
    ],
  },
  {
    day: "02",
    title: "Atlas Mountains Group Ride",
    location: "High Atlas riding area to be confirmed",
    distance: "Route-dependent",
    riding: "Guided or coordinated group MTB ride, subject to confirmation",
    image: images.dayTwo,
    text: "The main riding day focuses on discovering mountain-bike terrain in the High Atlas. The route, distance, elevation gain, technical character and ride format will be confirmed once the event location and participant levels are established. The programme should be appropriate to the group's agreed ability and the prevailing trail and weather conditions.",
    details: [
      "Group ride on the confirmed Atlas route",
      "Ride briefing and agreed regrouping points",
      "Breaks planned around the final route",
      "Time to enjoy the mountain scenery and shared experience",
    ],
  },
  {
    day: "03",
    title: "Final Ride and Event Closing",
    location: "High Atlas area – departure arrangements to be confirmed",
    distance: "Route-dependent",
    riding: "Optional or scheduled final ride, subject to programme",
    image: images.dayThree,
    text: "Conclude the gathering with the final activity listed in the confirmed programme. Depending on the event format, this may be another group ride or a shorter closing activity. Allow time for equipment checks, farewells and onward travel. The precise schedule and any transfers will be shared with registered participants.",
    details: [
      "Final event activity as confirmed",
      "Group photographs and participant farewell",
      "Equipment and personal belongings check",
      "Departure according to individual arrangements",
    ],
  },
];

const inclusions = [
  "Event coordination and participant communication, as specified in the final event information",
  "Ride briefing and route information for activities confirmed in the programme",
  "Guiding, ride leaders or local support only where explicitly confirmed",
  "Accommodation only if listed in the event confirmation",
  "Meals and refreshments only where listed in the event confirmation",
  "Transfers, luggage support and mechanical assistance only where explicitly confirmed",
];

const exclusions = [
  "Travel to and from Morocco",
  "Travel insurance, medical cover and personal accident cover",
  "Personal mountain bike, helmet, clothing and riding equipment unless specifically arranged",
  "Accommodation, meals and drinks not listed in the event confirmation",
  "Transfers and transport not specifically included",
  "Personal expenses, tips and optional activities",
  "Any service not expressly listed in the final event details",
];

const preparation = [
  {
    title: "Bring a suitable mountain bike",
    text: "Arrive with a mechanically sound mountain bike suited to the terrain described in the final event programme. Check brakes, tyres, drivetrain and suspension before travelling. Rental availability must be confirmed in advance.",
  },
  {
    title: "Use appropriate protection",
    text: "A properly fitted helmet is essential. Bring gloves, riding glasses, suitable footwear and protective equipment appropriate to your riding style and the confirmed route. Follow any additional equipment guidance issued by the organisers.",
  },
  {
    title: "Be ready for mountain riding",
    text: "The physical and technical demands depend on the final route. Tell the organisers about your experience, fitness and confidence on technical terrain so that the event information can be shared clearly before you register.",
  },
  {
    title: "Pack personal essentials",
    text: "Bring weather-appropriate layers, sun protection, hydration, personal medication and any nutrition you normally use while riding. Carry basic spares and tools compatible with your bicycle.",
  },
];

const faqs = [
  {
    q: "When will the Atlas Mountains MTB Gathering take place?",
    a: "Event dates have not been specified on this page. Contact Mountain Bike Morocco for the current schedule and registration information.",
  },
  {
    q: "Where will the gathering be held?",
    a: "The event is planned for the High Atlas Mountains. The precise meeting point, riding area and any accommodation location will be confirmed in the event information.",
  },
  {
    q: "How long is the event?",
    a: "The gathering is presented as a three-day event. The detailed arrival, riding and departure schedule will be shared once the programme is confirmed.",
  },
  {
    q: "What level of mountain-biking experience do I need?",
    a: "The suitable level depends on the selected trails and the format of the group rides. Please share your riding experience when enquiring. The organisers should confirm the expected ability level before registration.",
  },
  {
    q: "Are route distances and elevation details available?",
    a: "Exact routes, distances, elevation gain and technical grades are not specified here. They should be confirmed in the final ride programme rather than assumed in advance.",
  },
  {
    q: "Is a mountain bike or rental bike included?",
    a: "A bicycle is not stated as included. Bring your own suitable bike or ask about rental options and availability before making travel arrangements.",
  },
  {
    q: "Are accommodation, meals and transfers included?",
    a: "These services are not guaranteed by this page. Any accommodation, meals, transfers, guiding or support services included in the event will be listed in the event confirmation.",
  },
  {
    q: "How can I register or ask about availability?",
    a: "Use the enquiry form on this page and mention the Atlas Mountains MTB Gathering. The team can provide the latest dates, participation details and confirmed arrangements.",
  },
];

const relatedEvents = [
  {
    category: "DESERT CYCLING EVENT",
    title: "Agafay Desert Cycling Challenge",
    text: "Discover a different riding landscape on a cycling event in the rocky Agafay desert.",
    image: "/images/Desert-Agafay-Morocco.jpg",
    href: "/events/agafay-desert-cycling-challenge",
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

export default function AtlasMountainsMtbGatheringPage() {
  return (
    <EventDetailPage
      title="Atlas Mountains MTB Gathering"
      description={String(metadata.description ?? "")}
      heroImage={images.hero} overviewImage={images.overview} finalImage={images.final}
      facts={facts} highlights={highlights} features={beyondTrail} itinerary={itinerary} inclusions={inclusions} exclusions={exclusions} preparation={preparation} faqs={faqs} relatedEvents={relatedEvents}
    />
  );
}
