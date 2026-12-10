import type { Metadata } from "next";
import EventDetailPage from "@/components/events/EventDetailPage";

export const metadata: Metadata = {
  title: "School Sahara Cycling Expedition",
  description:
    "Discover Morocco through a school cycling expedition in the Sahara region.",
  alternates: {
    canonical: "/events/school-cycling-sahara-expedition",
  },
};

const images = {
  hero: "/images/Desert-Agafay-Morocco.jpg",
  overview: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  terrain: "/images/e-mtb-tour-morocco.jpg",
  culture: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  galleryOne: "/images/Desert-Agafay-Morocco.jpg",
  galleryTwo: "/images/e-mtb-tour-morocco.jpg",
  galleryThree: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  galleryFour: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  galleryFive: "/images/e-mtb-tour-morocco.jpg",
  dayOne: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  dayTwo: "/images/Desert-Agafay-Morocco.jpg",
  dayThree: "/images/e-mtb-tour-morocco.jpg",
  difficulty: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  final: "/images/Desert-Agafay-Morocco.jpg",
};

const facts = [
  ["Duration", "9 days / 8 nights"],
  ["Destination", "Sahara region, Morocco – exact area to be confirmed"],
  ["Starting point", "To be confirmed"],
  ["Main activity", "School group cycling expedition"],
  ["Group format", "Private school group"],
  ["Difficulty", "Adapted to students' age and ability"],
  ["Supervision", "Staffing plan to be confirmed"],
  ["Accommodation", "To be confirmed in the proposal"],
  ["Dates", "Arranged with the school"],
];

const highlights = [
  { number: "01", title: "Discover Morocco by Bike", text: "Introduce students to an active way of exploring Morocco, with a cycling programme planned around the group's age, experience and learning objectives." },
  { number: "02", title: "Experience Desert Landscapes", text: "Discover southern Morocco's landscapes, with the precise Sahara area and cycling routes selected during school-trip planning." },
  { number: "03", title: "Build Confidence Together", text: "Encourage teamwork, communication and confidence through shared outdoor activities and achievable cycling challenges." },
  { number: "04", title: "Learn Beyond the Classroom", text: "Create opportunities to learn about local environments, geography and culture through a carefully planned educational journey." },
];

const beyondTrail = [
  { title: "Moroccan communities", text: "Where the itinerary allows, students can learn about daily life and local traditions through respectful, age-appropriate encounters arranged with local hosts." },
  { title: "Desert environments", text: "Explore the geography and ecology of Morocco's arid landscapes, with activities adapted to the location and season." },
  { title: "Teamwork and independence", text: "Shared activities can help students practise communication, cooperation and responsibility in an outdoor setting." },
  { title: "Learning through travel", text: "The school can discuss educational themes and learning outcomes with the organiser when shaping the final programme." },
];

const itinerary = [
  { day: "01", title: "Arrival in Morocco and Welcome Briefing", location: "Arrival city and accommodation to be confirmed", distance: "No cycling distance scheduled", riding: "Arrival, orientation and equipment checks", image: images.dayOne, text: "Arrive in Morocco and meet the expedition team. After the transfer and check-in arrangements, students and teachers receive an introduction to the nine-day journey, group procedures and the educational themes of the expedition. Bicycle and safety equipment checks are completed before the riding programme begins.", details: ["Arrival and transfer to the confirmed accommodation", "Welcome meeting for students, teachers and guides", "Bicycle, helmet and personal equipment checks", "Introduction to the itinerary and safety procedures"] },
  { day: "02", title: "Travel Towards the Sahara Region", location: "Route and overnight stop to be confirmed", distance: "As per the confirmed transfer plan", riding: "Landscape discovery and introductory activities", image: images.dayTwo, text: "Travel towards the selected Sahara-region base, discovering the changing landscapes of Morocco along the way. The school programme can include suitable stops and educational activities. The final travel route, timings and overnight arrangements will be set out in the confirmed itinerary.", details: ["Journey towards the agreed Sahara-region destination", "Supervised stops and landscape observation", "Introduction to local geography and the desert environment", "Overnight stay at the confirmed accommodation"] },
  { day: "03", title: "First Sahara Cycling Day", location: "Sahara-region riding area to be confirmed", distance: "Route adapted to student ability", riding: "Supported introductory cycling stage", image: images.dayThree, text: "Begin the cycling programme on a route selected for the students’ ages, confidence and experience. Guides introduce the riding area, group spacing and regrouping procedures. The pace and distance are adapted to the group, with regular breaks and hydration stops.", details: ["Daily briefing and route-condition check", "Supported ride on an appropriate introductory route", "Planned rest, regrouping and hydration stops", "Reflection on the terrain and riding experience"] },
  { day: "04", title: "Desert Landscapes and Team Challenges", location: "Agreed riding area and surrounding landscape", distance: "Distance confirmed in the final route plan", riding: "Guided cycling and teamwork activities", image: images.dayTwo, text: "Continue exploring the region by bike, building confidence and cooperation through shared outdoor challenges. The route will be selected to suit the group and local conditions. Educational moments can focus on the landscape, climate and responsible travel in arid environments.", details: ["Guided cycling on a suitable route", "Team-based challenges and group riding skills", "Learning about arid landscapes and local environments", "Review of the day's experience with guides and teachers"] },
  { day: "05", title: "Local Culture and Community Discovery", location: "Community visit location to be agreed", distance: "Cycling or transfer activity as confirmed", riding: "Cultural learning and optional suitable ride", image: images.culture, text: "Set aside time to understand the human and cultural context of the region. Subject to local arrangements and the school’s objectives, the day may include a respectful community encounter, local heritage discovery or a shorter ride connecting nearby areas.", details: ["Age-appropriate introduction to local culture and heritage", "Community or local-host activity where arranged", "Optional short cycling activity if suitable", "Discussion of responsible and respectful travel"] },
  { day: "06", title: "Sahara Expedition Ride", location: "Main expedition route to be confirmed", distance: "Distance and elevation set to the group's level", riding: "Main guided cycling stage", image: images.dayThree, text: "Take on the main cycling stage of the expedition, planned around the group’s ability and the conditions of the chosen area. Guides and school staff follow the agreed supervision and support plan, with suitable regrouping points, breaks and contingency arrangements.", details: ["Pre-ride briefing and equipment inspection", "Main guided ride on the agreed route", "Support, regrouping and hydration arrangements", "End-of-day equipment check and group debrief"] },
  { day: "07", title: "Further Exploration and Learning", location: "Sahara-region activity area to be confirmed", distance: "Adapted cycling or non-riding activities", riding: "Exploration, skills and educational activities", image: images.overview, text: "Use another day in the region to deepen the experience. Depending on the final location and student profile, the programme may include a further supported ride, cycling skills practice, environmental observation or other supervised learning activities.", details: ["Cycling skills or supported exploration as appropriate", "Learning activity linked to the school's objectives", "Time for observation, questions and group discussion", "Preparation for the return journey"] },
  { day: "08", title: "Return Journey and Expedition Reflection", location: "Return route and overnight stop to be confirmed", distance: "As per the confirmed transfer plan", riding: "Travel day and closing reflection", image: images.dayOne, text: "Begin the return journey according to the confirmed transport plan. The school can use this stage for a guided reflection on the expedition, the landscapes visited, teamwork and learning outcomes. The overnight location and travel schedule will be confirmed in advance.", details: ["Departure from the Sahara-region base", "Return travel with planned supervised stops", "Group reflection and review of learning outcomes", "Overnight stay according to the final itinerary"] },
  { day: "09", title: "Departure from Morocco", location: "Departure airport to be confirmed", distance: "No cycling distance scheduled", riding: "Final check-out and departure", image: images.final, text: "After breakfast and check-out, transfer to the departure point for the journey home. The team completes final group and equipment checks and supports the school’s departure arrangements in line with the confirmed travel schedule.", details: ["Breakfast and accommodation check-out", "Final student, luggage and equipment checks", "Transfer to the confirmed departure point", "End of the nine-day school expedition"] },
];

const inclusions = [
  "Expedition planning and school-group coordination, as specified in the final proposal",
  "Cycling activities and route support listed in the confirmed programme",
  "Qualified guides, instructors and support staff at the agreed staffing ratio",
  "Bicycles, helmets and protective equipment only where expressly included",
  "Accommodation and meals only where listed in the school proposal",
  "Transfers, support vehicle and educational activities only where confirmed",
];

const exclusions = [
  "International flights and travel to and from Morocco unless stated otherwise",
  "Travel, medical and personal accident insurance",
  "Personal spending and services not listed in the final proposal",
  "Equipment or bicycle hire not expressly included",
  "Accommodation, meals and transfers not specified as included",
  "Additional activities requested outside the agreed school programme",
  "Any service not expressly confirmed in the final written itinerary",
];

const preparation = [
  { title: "Student cycling ability", text: "Share the students' ages, cycling experience and confidence levels before the programme is designed. Routes and daily activity levels should be suitable for the group and agreed with the school." },
  { title: "Safety and supervision", text: "Agree supervision responsibilities, staff-to-student ratios, emergency contacts, medical information procedures and safeguarding arrangements between the school and organiser before travel." },
  { title: "Clothing and protection", text: "Students should have suitable cycling clothing, closed footwear, sun protection and weather-appropriate layers. Helmet and equipment provision must be confirmed in the final proposal." },
  { title: "Hydration and personal essentials", text: "Prepare reusable water bottles, personal medication, dietary information and essential travel documents. The organiser will advise on additional items for the confirmed season and location." },
];

const faqs = [
  { q: "How long is the School Sahara Cycling Expedition?", a: "The School Sahara Cycling Expedition is a 9-day programme (8 nights). Exact dates, route, accommodation and daily arrangements are confirmed with the school before booking." },
  { q: "Where in the Sahara will the expedition take place?", a: "The exact destination and riding area need to be agreed in the school proposal. The final location will determine the route, accommodation, transfers and activities." },
  { q: "Is the expedition suitable for students with different cycling abilities?", a: "The programme can be planned around students' ages and experience. Please provide the school's group profile so the organiser can discuss suitable routes and activity levels." },
  { q: "What supervision and safety arrangements are provided?", a: "Staffing, guide qualifications, supervision ratios, safeguarding responsibilities and emergency procedures must be agreed with the school and recorded in the final plan before booking." },
  { q: "Are bicycles and helmets included?", a: "Equipment provision is not assumed. The school should confirm whether students will bring their own bicycles or require rental bikes, helmets and other protective equipment." },
  { q: "Are accommodation, meals and transport included?", a: "These arrangements depend on the school's chosen programme. The written proposal will specify which accommodation, meals, transfers and support services are included." },
  { q: "Can the expedition include educational activities?", a: "Educational themes and suitable activities can be discussed during planning. The school should share its learning objectives so they can be considered alongside the cycling programme." },
  { q: "How can a school request a proposal?", a: "Use the enquiry form and include the school's preferred dates, student age range, group size and cycling experience. The team can then discuss a suitable programme and provide confirmed details." },
];

const relatedEvents = [
  { category: "DESERT CYCLING EVENT", title: "Agafay Desert Cycling Challenge", text: "Discover the rocky desert landscapes near Marrakech on a dedicated cycling event.", image: "/images/Desert-Agafay-Morocco.jpg", href: "/events/agafay-desert-cycling-challenge" },
  { category: "MTB EVENT", title: "Atlas Mountains MTB Gathering", text: "Discover another group cycling event in Morocco’s High Atlas.", image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg", href: "/events/atlas-mountains-mtb-gathering" },
  { category: "E-MTB ADVENTURE", title: "Marrakech to Sahara E-MTB Caravan", text: "Explore Morocco's changing landscapes on a multi-stage electric cycling journey.", image: "/images/e-mtb-tour-morocco.jpg", href: "/events/marrakech-to-sahara-e-mtb-caravan" },
];

export default function SchoolCyclingSaharaExpeditionPage() {
  return (
    <EventDetailPage
      title="School Sahara Cycling Expedition"
      description={String(metadata.description ?? "")}
      heroImage={images.hero} overviewImage={images.overview} finalImage={images.final}
      facts={facts} highlights={highlights} features={beyondTrail} itinerary={itinerary} inclusions={inclusions} exclusions={exclusions} preparation={preparation} faqs={faqs} relatedEvents={relatedEvents}
    />
  );
}
