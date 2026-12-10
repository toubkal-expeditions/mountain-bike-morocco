import type { Metadata } from "next";
import EventDetailPage from "@/components/events/EventDetailPage";

export const metadata: Metadata = {
  title: "Women Bike Tours – 8 Days",
  description:
    "Discover Morocco on an eight-day women-focused cycling tour.",
  alternates: {
    canonical: "/events/women-cycling-tour",
  },
};

const images = {
  hero: "/images/women-cycling-tour-8-day.jpg",

  overview: "/images/atlas-cycling-adventure.jpg",
  terrain: "/images/mountain-biking-atlas-mountains-morocco.jpg",
  culture: "/images/berber-villages-cycling-expeditions.jpg",

  galleryOne: "/images/group-cycling-atlas-mountains.jpg",
  galleryTwo: "/images/atlas-mountains-cycling-tour.jpg",
  galleryThree: "/images/atlas-berber-valley-bike.JPG",
  galleryFour: "/images/group-morocco-cycling.jpg",
  galleryFive: "/images/cycling-group-events-morocco.jpg",

  dayOne: "/images/imlil-cycling-adventure-tour.jpeg",
  dayTwo: "/images/atlas-valley-cycling-morocco.jpg",
  dayThree: "/images/toubkal-cycling-expedition.jpg",
  dayFour: "/images/berber-villages-cycling-expeditions.jpg",
  dayFive: "/images/atlas-cycling-adventure.jpg",
  daySix: "/images/toubkal-adventure-cycling.jpg",
  daySeven: "/images/singletrack-cycling-morocco.jpg",
  dayEight: "/images/women-cycling-tour-8-day.jpg",

  difficulty: "/images/mountain-biking-atlas-mountains-morocco.jpg",
  final: "/images/women-cycling-tour-8-day.jpg",
};
const facts = [
  ["Duration", "8 days"],
  ["Destination", "Morocco"],
  ["Meeting point", "To be confirmed"],
  ["Main activity", "Cycling"],
  ["Tour style", "Women-focused cycling experience"],
  ["Difficulty", "To be confirmed"],
  ["Experience", "Details requested when enquiring"],
  ["Group format", "To be confirmed"],
  ["Dates", "Contact us for available dates"],
];

const highlights = [
  {
    number: "01",
    title: "Discover Morocco by Bike",
    text: "Experience Morocco from the saddle, travelling through changing landscapes and discovering the character of the country at a rewarding cycling pace.",
  },
  {
    number: "02",
    title: "A Women-Focused Experience",
    text: "Enjoy a cycling experience designed around women travellers, shared interests and the opportunity to connect with fellow participants.",
  },
  {
    number: "03",
    title: "Mountain and Valley Scenery",
    text: "Discover the beauty of Morocco's mountain regions, with routes and riding experiences selected according to the confirmed programme.",
  },
  {
    number: "04",
    title: "Culture Beyond the Ride",
    text: "Experience traditional villages, local landscapes and Moroccan hospitality, with cultural activities depending on the final itinerary.",
  },
];

const beyondTrail = [
  {
    title: "Amazigh mountain communities",
    text: "Discover the cultural character of Morocco's mountain regions, where Amazigh traditions, village life and distinctive architecture remain part of everyday life.",
  },
  {
    title: "Moroccan landscapes",
    text: "Experience the changing scenery of Morocco, from mountain slopes and green valleys to traditional settlements and open countryside.",
  },
  {
    title: "Shared experiences",
    text: "Meet fellow women cyclists, share the enjoyment of travelling by bike and create memories through a common passion for exploring.",
  },
  {
    title: "Local hospitality",
    text: "Enjoy opportunities to discover Moroccan food and hospitality where these experiences are included in the confirmed programme.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Morocco",
    location: "Arrival location to be confirmed",
    distance: "No fixed distance",
    riding: "Arrival and welcome",
    image: images.dayOne,
    text: "Arrive in Morocco and meet the team according to the confirmed travel arrangements. This first day provides time to settle in, meet the other participants and review the cycling programme. The exact arrival point, accommodation and transfer arrangements will be confirmed before departure.",
    details: [
      "Arrival and welcome according to the confirmed arrangements",
      "Meet the team and fellow participants",
      "Review the planned cycling programme",
      "Bike and equipment checks where applicable",
    ],
  },
  {
    day: "02",
    title: "First Cycling Experience",
    location: "Cycling area to be confirmed",
    distance: "Route-dependent",
    riding: "Introductory cycling day",
    image: images.dayTwo,
    text: "Begin the cycling experience with a route selected for the group's ability and the confirmed itinerary. Enjoy the surrounding landscapes, become familiar with the riding conditions and settle into the rhythm of travelling through Morocco by bike. The route, distance and elevation will be confirmed in advance.",
    details: [
      "Introduction to the cycling routes",
      "Group riding briefing",
      "Discover the selected local landscape",
      "Pace and route adapted to the confirmed group level",
    ],
  },
  {
    day: "03",
    title: "Explore Morocco by Bike",
    location: "Route to be confirmed",
    distance: "Route-dependent",
    riding: "Guided cycling experience, subject to confirmation",
    image: images.dayThree,
    text: "Continue the journey through selected Moroccan landscapes. The day's route will depend on the confirmed destination and the group's cycling experience. Enjoy time outdoors, discover the character of the region and experience the pleasure of exploring at a steady and comfortable pace.",
    details: [
      "Cycling on the selected route",
      "Discover mountain or countryside scenery",
      "Planned stops according to the final programme",
      "Group pace adapted to participants",
    ],
  },
  {
    day: "04",
    title: "Discover the Mountain Landscapes",
    location: "Mountain region to be confirmed",
    distance: "Route-dependent",
    riding: "Mountain and countryside cycling",
    image: images.dayFour,
    text: "Experience another day of cycling in Morocco's varied landscape. Depending on the selected route, the day may include mountain scenery, rural tracks and traditional village surroundings. The technical character, elevation and riding distance will be established in the final itinerary.",
    details: [
      "Explore the selected mountain area",
      "Enjoy changing landscapes and viewpoints",
      "Discover rural surroundings along the route",
      "Rest stops according to the riding schedule",
    ],
  },
  {
    day: "05",
    title: "A Day of Shared Cycling",
    location: "Cycling area to be confirmed",
    distance: "Route-dependent",
    riding: "Group cycling day",
    image: images.dayFive,
    text: "Continue the experience with a day dedicated to cycling and sharing the journey with the group. Routes will be selected according to the agreed programme, local conditions and participants' abilities. There will be opportunities to enjoy the scenery and experience more of Morocco by bike.",
    details: [
      "Group cycling on the confirmed route",
      "Enjoy the landscape and local surroundings",
      "Breaks planned around the final route",
      "Time to share the experience with fellow cyclists",
    ],
  },
  {
    day: "06",
    title: "Discover Local Culture and Scenery",
    location: "Location to be confirmed",
    distance: "Route-dependent",
    riding: "Cycling and local discovery",
    image: images.daySix,
    text: "Enjoy another day combining the pleasure of cycling with the opportunity to discover more of the region. Any village visits, cultural activities or local experiences will depend on the selected route and the arrangements confirmed for the tour.",
    details: [
      "Cycling according to the confirmed programme",
      "Discover local landscapes and settlements",
      "Cultural activities where included",
      "Enjoy time with the group",
    ],
  },
  {
    day: "07",
    title: "Final Full Day of Cycling",
    location: "Final cycling area to be confirmed",
    distance: "Route-dependent",
    riding: "Final planned cycling stage",
    image: images.daySeven,
    text: "Enjoy the final full cycling day of the tour. The selected route will provide another opportunity to experience Morocco's landscapes and reflect on the journey. The distance, route profile and riding conditions will be confirmed in the official itinerary.",
    details: [
      "Final planned cycling route",
      "Enjoy the last full day on the bike",
      "Group photographs and shared moments",
      "Prepare for the departure arrangements",
    ],
  },
  {
    day: "08",
    title: "Departure from Morocco",
    location: "Departure location to be confirmed",
    distance: "No fixed distance",
    riding: "Departure",
    image: images.dayEight,
    text: "After breakfast or the final arrangements specified in the confirmed programme, prepare for departure. Transfer arrangements, departure times and any additional activities will depend on the services agreed for the tour.",
    details: [
      "Final breakfast or activity where included",
      "Check personal belongings and equipment",
      "Departure transfer where confirmed",
      "End of the eight-day cycling experience",
    ],
  },
];

const inclusions = [
  "Tour planning and itinerary coordination, as specified in the final proposal",
  "Cycling guide or ride leader where confirmed",
  "Bicycle rental only if listed in the confirmed package",
  "Accommodation according to the confirmed itinerary",
  "Meals and refreshments explicitly listed in the programme",
  "Transfers and luggage support only where included",
  "Any additional activities specifically stated in the final proposal",
];

const exclusions = [
  "International flights to and from Morocco",
  "Travel insurance and personal accident cover",
  "Personal cycling equipment and protective clothing",
  "Bicycle rental unless specifically included",
  "Meals and drinks not listed in the confirmed itinerary",
  "Additional nights and transfers not included in the package",
  "Personal expenses and tips",
  "Any service not expressly listed in the final booking confirmation",
];

const preparation = [
  {
    title: "Cycling Experience",
    text: "Tell us about your cycling background, fitness and preferred riding style when enquiring. This helps the team discuss the most appropriate route and programme for the group.",
  },
  {
    title: "Bike and Equipment",
    text: "Confirm whether a bicycle is included or whether you should bring your own. A suitable helmet, gloves, comfortable cycling clothing and appropriate footwear are recommended.",
  },
  {
    title: "Fitness and Preparation",
    text: "Prepare for regular cycling and outdoor activity. The required fitness and technical level will depend on the final route, daily distances and terrain.",
  },
  {
    title: "Travel Essentials",
    text: "Bring weather-appropriate clothing, sun protection, hydration, personal medication and any nutrition you normally use while cycling. Check your travel documents and insurance before departure.",
  },
];

const faqs = [
  {
    q: "How long is the Women Cycling Tour?",
    a: "The tour is planned as an eight-day cycling experience in Morocco. The detailed daily schedule and final route will be confirmed in the official itinerary.",
  },
  {
    q: "Where does the Women Cycling Tour take place?",
    a: "The tour takes place in Morocco. The precise cycling regions, meeting point and overnight locations will be confirmed with the final programme.",
  },
  {
    q: "Is this a women-only cycling tour?",
    a: "The event is presented as a women-focused cycling experience. Please contact Mountain Bike Morocco to confirm participant eligibility, group arrangements and the format of the departure.",
  },
  {
    q: "What cycling experience do I need?",
    a: "The appropriate level depends on the selected routes and terrain. Please share your cycling experience and fitness level when enquiring so the team can provide accurate information about the programme.",
  },
  {
    q: "How many kilometres will we cycle each day?",
    a: "Daily distances, elevation gain and riding times have not been specified here. These details will be confirmed once the route and group arrangements are finalised.",
  },
  {
    q: "What type of bicycle is required?",
    a: "The suitable bicycle depends on the final route and terrain. Ask the team whether a bicycle is included, whether rental is available and what type of bike is recommended.",
  },
  {
    q: "Are accommodation and meals included?",
    a: "Accommodation and meals depend on the confirmed package. The final proposal will specify which nights, meals and other services are included.",
  },
  {
    q: "When can I join the tour?",
    a: "Contact Mountain Bike Morocco for available dates, group departures and registration information. Dates should be confirmed before booking flights.",
  },
  {
    q: "Can I enquire if I am travelling alone?",
    a: "Yes. You can contact the team with your preferred dates and travel details. They can explain the available group arrangements and whether a suitable departure is planned.",
  },
];

const relatedEvents = [
  {
    category: "MOUNTAIN BIKE EVENT",
    title: "Atlas Mountains MTB Gathering",
    text: "Meet fellow mountain bikers and discover the landscapes and trails of Morocco's High Atlas.",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/events/atlas-mountains-mtb-gathering",
  },
  {
    category: "DESERT CYCLING EVENT",
    title: "Agafay Desert Cycling Challenge",
    text: "Experience a cycling challenge in the rocky desert landscape near Marrakech.",
    image: "/images/Desert-Agafay-Morocco.jpg",
    href: "/events/agafay-desert-cycling-challenge",
  },
  {
    category: "E-MTB ADVENTURE",
    title: "Marrakech to Sahara E-MTB Caravan",
    text: "Discover a multi-stage electric mountain-bike adventure through mountain and desert scenery.",
    image: "/images/e-mtb-tour-morocco.jpg",
    href: "/events/marrakech-to-sahara-e-mtb-caravan",
  },
];

export default function WomenCyclingTourPage() {
  return (
    <EventDetailPage
      title="Women Cycling Tour Morocco"
      description={String(metadata.description ?? "")}
      heroImage={images.hero} overviewImage={images.overview} finalImage={images.final}
      facts={facts} highlights={highlights} features={beyondTrail} itinerary={itinerary} inclusions={inclusions} exclusions={exclusions} preparation={preparation} faqs={faqs} relatedEvents={relatedEvents}
    />
  );
}
