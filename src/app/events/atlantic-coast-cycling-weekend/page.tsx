import type { Metadata } from "next";
import EventDetailPage from "@/components/events/EventDetailPage";

export const metadata: Metadata = {
  title: "Atlantic Coast Cycling Expedition – 3 Days",
  description:
    "Discover Morocco's Atlantic coast on a three-day cycling expedition, with coastal landscapes, local culture and riding routes planned around the confirmed…",
  alternates: {
    canonical: "/events/atlantic-coast-cycling-weekend",
  },
};

const images = {
  hero: "/images/gravel-cycling-morocco.jpg",
  overview: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  terrain: "/images/gravel-cycling-morocco.jpg",
  culture: "/images/Desert-Agafay-Morocco.jpg",
  galleryOne: "/images/gravel-cycling-morocco.jpg",
  galleryTwo: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  galleryThree: "/images/e-mtb-tour-morocco.jpg",
  galleryFour: "/images/gravel-cycling-morocco.jpg",
  galleryFive: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  dayOne: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  dayTwo: "/images/gravel-cycling-morocco.jpg",
  dayThree: "/images/e-mtb-tour-morocco.jpg",
  difficulty: "/images/gravel-cycling-morocco.jpg",
  final: "/images/gravel-cycling-morocco.jpg",
};

const facts = [
  ["Duration", "3 days"],
  ["Destination", "Morocco's Atlantic Coast – area to be confirmed"],
  ["Meeting point", "To be confirmed"],
  ["Main activity", "Coastal cycling expedition"],
  ["Riding style", "Road, gravel or mixed-surface routes as confirmed"],
  ["Difficulty", "To be confirmed with the route programme"],
  ["Experience", "Cycling experience details requested"],
  ["Event format", "Three-day group expedition"],
  ["Dates", "Contact us for event dates"],
];

const highlights = [
  { number: "01", title: "Ride Morocco's Atlantic Coast", text: "Discover the character of Morocco's Atlantic coastline on a three-day cycling journey, with the final riding area and route selected for the event." },
  { number: "02", title: "Coastal Scenery and Open Roads", text: "Enjoy ocean views, coastal landscapes and the changing scenery of the Atlantic region along routes confirmed in the event programme." },
  { number: "03", title: "Discover Coastal Communities", text: "Experience the atmosphere of Morocco's coastal towns and villages, with opportunities to discover local culture where the itinerary allows." },
  { number: "04", title: "Share the Journey", text: "Ride alongside fellow cyclists, enjoy the rhythm of a group expedition and make time for the landscapes beyond the bike." },
];

const beyondTrail = [
  { title: "Atlantic coastal landscapes", text: "Explore the meeting of land and ocean, with rugged shorelines, open views and coastal scenery along the confirmed route." },
  { title: "Local coastal life", text: "Discover the character of coastal communities and local traditions through respectful visits and stops included in the final itinerary." },
  { title: "Moroccan food and hospitality", text: "Where the programme allows, enjoy local cuisine and the welcoming atmosphere of Morocco's Atlantic region." },
  { title: "A journey beyond cycling", text: "The three-day format leaves room to appreciate the coastline, local places and shared experiences as well as the riding itself." },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival and Atlantic Coast Welcome",
    location: "Coastal meeting point to be confirmed",
    distance: "No fixed distance",
    riding: "Arrival, orientation and optional introductory ride subject to programme",
    image: images.dayOne,
    text: "Meet the expedition team at the confirmed starting point and settle into the three-day coastal cycling experience. The opening briefing covers the route plan, riding expectations, equipment and group procedures. Depending on arrival times and the final programme, a short introductory ride or local exploration may be arranged. Accommodation, meals and transfers will be specified in the event confirmation.",
    details: ["Arrival and participant welcome", "Introduction to the Atlantic Coast expedition", "Bicycle and equipment checks", "Review of the route plan and group safety procedures"],
  },
  {
    day: "02",
    title: "Atlantic Coast Cycling Day",
    location: "Atlantic coastal riding area to be confirmed",
    distance: "Route-dependent",
    riding: "Main group cycling stage on the confirmed coastal route",
    image: images.dayTwo,
    text: "Enjoy the main riding stage of the expedition, following a route selected to suit the event's cycling style and participant ability. Depending on the final location, the ride may use coastal roads, gravel tracks or a combination of suitable surfaces. Exact distance, elevation, surface conditions and support arrangements will be confirmed before the event. Planned stops allow the group to rest and appreciate the coastal scenery.",
    details: ["Ride briefing and check of the day's conditions", "Group cycling on the confirmed Atlantic Coast route", "Regrouping points and planned refreshment breaks", "Time to enjoy coastal viewpoints and local surroundings"],
  },
  {
    day: "03",
    title: "Final Coastal Ride and Departure",
    location: "Atlantic Coast area – departure point to be confirmed",
    distance: "Route-dependent",
    riding: "Final cycling activity and event closing",
    image: images.dayThree,
    text: "Conclude the expedition with the final ride or cycling activity set out in the confirmed programme. The route and timing will take account of the group's ability and onward travel arrangements. After the ride, allow time for refreshments, equipment checks and farewells before departure. Any transfer or luggage support will be confirmed in the event details.",
    details: ["Final coastal cycling activity as confirmed", "Group photographs and participant farewell", "Equipment and personal belongings check", "Departure according to confirmed travel arrangements"],
  },
];

const inclusions = [
  "Event coordination and participant communication, as specified in the final event information",
  "Route briefing and cycling information for activities confirmed in the programme",
  "Guiding, ride leaders or local support only where explicitly confirmed",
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
  { title: "Choose a suitable bicycle", text: "Bring a mechanically sound bicycle suited to the riding style and surfaces described in the final event programme. Check brakes, tyres and drivetrain before travelling. Ask about rental availability well in advance if needed." },
  { title: "Bring essential cycling protection", text: "A properly fitted helmet is essential. Bring gloves, suitable footwear, riding glasses and any protective equipment appropriate to your bicycle and the confirmed route." },
  { title: "Prepare for coastal conditions", text: "Coastal weather can change during the day. Pack light layers, a windproof jacket, sun protection and suitable clothing for the confirmed season and riding conditions." },
  { title: "Carry personal essentials", text: "Bring hydration, personal medication, snacks or ride nutrition you normally use, and basic spares compatible with your bicycle. Follow any additional guidance from the organisers." },
];

const faqs = [
  { q: "When will the Atlantic Coast Cycling Expedition take place?", a: "Event dates have not been specified on this page. Contact Mountain Bike Morocco for the current schedule and registration information." },
  { q: "Where will the expedition start and finish?", a: "The event is planned for Morocco's Atlantic Coast. The precise coastal area, meeting point and finish location will be confirmed in the event information." },
  { q: "How long is the expedition?", a: "The Atlantic Coast Cycling Expedition is a three-day event. The detailed arrival, riding and departure schedule will be shared once the programme is confirmed." },
  { q: "What type of cycling will we do?", a: "The riding style may involve road, gravel or suitable mixed-surface routes depending on the selected coastal area. The exact bicycle requirements and route surfaces will be confirmed before registration." },
  { q: "How difficult are the routes?", a: "The distance, elevation and technical or physical demands depend on the final route. Share your cycling experience when enquiring so the organisers can confirm whether the event is suitable." },
  { q: "Is a bicycle or rental bike included?", a: "A bicycle is not stated as included. Bring your own suitable bike or ask about rental options and availability before making travel arrangements." },
  { q: "Are accommodation, meals and transfers included?", a: "These services are not guaranteed by this page. Any accommodation, meals, transfers, guiding or support services included in the event will be listed in the event confirmation." },
  { q: "How can I register or ask about availability?", a: "Use the enquiry form on this page and mention the Atlantic Coast Cycling Expedition. The team can provide the latest dates, participation details and confirmed arrangements." },
];

const relatedEvents = [
  { category: "DESERT CYCLING EVENT", title: "Agafay Desert Cycling Challenge", text: "Discover a different riding landscape on a cycling event in the rocky Agafay desert.", image: "/images/Desert-Agafay-Morocco.jpg", href: "/events/agafay-desert-cycling-challenge" },
  { category: "GRAVEL CYCLING EVENT", title: "Morocco Gravel Bike Caravan", text: "Explore Morocco's changing landscapes on a group gravel cycling experience.", image: "/images/gravel-cycling-morocco.jpg", href: "/events/morocco-gravel-bike-caravan" },
  { category: "MTB EVENT", title: "Atlas Mountains MTB Gathering", text: "Join fellow riders for a mountain-bike gathering in Morocco’s High Atlas.", image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg", href: "/events/atlas-mountains-mtb-gathering" },
];

export default function AtlanticCoastCyclingWeekendPage() {
  return (
    <EventDetailPage
      title="Atlantic Coast Cycling Expedition"
      description={String(metadata.description ?? "")}
      heroImage={images.hero} overviewImage={images.overview} finalImage={images.final}
      facts={facts} highlights={highlights} features={beyondTrail} itinerary={itinerary} inclusions={inclusions} exclusions={exclusions} preparation={preparation} faqs={faqs} relatedEvents={relatedEvents}
    />
  );
}
