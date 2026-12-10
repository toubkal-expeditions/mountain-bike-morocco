import type { Metadata } from "next";
import EventDetailPage from "@/components/events/EventDetailPage";

export const metadata: Metadata = {
  title: "Desert Cycling: Gravel & MTB",
  description:
    "Discover southern Morocco on a multi-terrain cycling expedition combining gravel riding and mountain biking across remote desert landscapes, mountain…",
  alternates: {
    canonical: "/events/morocco-desert-cycling-expedition",
  },
  openGraph: {
    title: "Morocco Desert Cycling Expedition | Gravel & MTB",
    description:
      "A unique cycling adventure combining gravel roads and mountain bike trails through the landscapes of southern Morocco.",
    url: "/events/morocco-desert-cycling-expedition",
    type: "website",
  },
};

const images = {
  hero: "/images/gravel-desert-cycling-expedition.jpg",
  overview: "/images/south-morocco-cycling-expedition.jpg",
  gravel: "/images/gravel-desert-cycling-morocco.JPG",
  mtb: "/images/saghro-morocco-bike-tour.jpg",
  culture: "/images/Desert-Agafay-Morocco.jpg",
  galleryOne: "/images/south-morocco-cycling-expedition.jpg",
  galleryTwo: "/images/gravel-desert-cycling-expedition.jpg",
  galleryThree: "/images/saghro-morocco-bike-tour.jpg",
  galleryFour: "/images/gravel-desert-cycling-morocco.JPG",
  final: "/images/sahara-desert-ebike-expeditions.jpg",
};

const facts = [
  { label: "Experience", value: "Gravel & MTB" },
  { label: "Environment", value: "Desert & Mountains" },
  { label: "Format", value: "Guided Expedition" },
  { label: "Riding", value: "Mixed Terrain" },
  { label: "Group", value: "Small Groups" },
  { label: "Departure", value: "By Arrangement" },
];

const highlights = [
  {
    number: "01",
    title: "Two styles of riding",
    text: "Combine flowing gravel roads with mountain bike trails for a varied cycling experience through southern Morocco.",
  },
  {
    number: "02",
    title: "Remote landscapes",
    text: "Ride through wide-open desert scenery, rugged mountain terrain and quiet routes away from busy roads.",
  },
  {
    number: "03",
    title: "Changing terrain",
    text: "Experience a mixture of gravel tracks, rocky paths, mountain trails and open desert riding.",
  },
  {
    number: "04",
    title: "Traditional villages",
    text: "Discover rural communities and traditional settlements that reveal another side of Morocco.",
  },
  {
    number: "05",
    title: "Guided expedition",
    text: "Explore with local support and route planning adapted to the terrain and conditions.",
  },
  {
    number: "06",
    title: "A different Morocco",
    text: "Experience the country's southern landscapes through an active journey that connects nature, culture and cycling.",
  },
];

const beyondTrail = [
  {
    title: "Local encounters",
    text: "Discover the welcoming atmosphere of southern Morocco and experience the traditions of communities along the route.",
  },
  {
    title: "Desert landscapes",
    text: "Travel through dramatic open scenery, rocky valleys and remote landscapes shaped by the changing environment.",
  },
  {
    title: "Mountain scenery",
    text: "Enjoy views across rugged mountain ranges and explore quieter routes through the countryside.",
  },
  {
    title: "Moroccan hospitality",
    text: "Enjoy local food, traditional accommodation and the warm hospitality that makes travelling through Morocco memorable.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival and expedition briefing",
    location: "Southern Morocco",
    text: "Arrive in the expedition area and meet the local team. Check your bicycle and equipment, review the planned routes and prepare for the days ahead. The team will introduce the riding terrain, support arrangements and daily programme.",
  },
  {
    day: "02",
    title: "Gravel riding through open landscapes",
    location: "Desert and rural tracks",
    text: "Begin the cycling expedition on gravel roads and remote tracks crossing the open landscapes of southern Morocco. Enjoy changing scenery, quiet routes and the freedom of riding through wide valleys and desert surroundings.",
  },
  {
    day: "03",
    title: "Mountain bike trails and desert terrain",
    location: "Mountain and desert trails",
    text: "Continue the adventure on a combination of mountain bike trails and rugged terrain. Experience a different side of the region before concluding the expedition with the local team.",
  },
];

const inclusions = [
  "Guided cycling programme",
  "Local cycling support team",
  "Route planning and daily ride briefings",
  "Support vehicle during the expedition where required",
  "Assistance with expedition logistics",
];

const exclusions = [
  "International flights",
  "Travel insurance",
  "Personal cycling equipment",
  "Bicycle rental unless arranged separately",
  "Meals and drinks not specified in the confirmed programme",
  "Personal expenses",
  "Tips and gratuities",
];

const preparation = [
  {
    title: "Bike and equipment",
    text: "Bring a well-maintained gravel or mountain bike suited to mixed terrain. Check your tyres, brakes, drivetrain and essential tools before travelling.",
  },
  {
    title: "Cycling clothing",
    text: "Pack comfortable cycling clothing, gloves, suitable shoes, sunglasses and layers for changing temperatures.",
  },
  {
    title: "Fitness and experience",
    text: "A good level of cycling fitness and previous experience on gravel roads or mountain bike trails will help you enjoy the expedition.",
  },
  {
    title: "Sun and hydration",
    text: "Bring sun protection, a reusable water bottle or hydration pack and personal essentials for riding in exposed environments.",
  },
];

const faqs = [
  {
    question: "What type of cycling does this expedition include?",
    answer:
      "The expedition combines gravel cycling and mountain biking. The programme includes open gravel roads, rural tracks, mountain trails and varied desert terrain.",
  },
  {
    question: "Is this expedition suitable for beginners?",
    answer:
      "This is a mixed-terrain cycling adventure. Previous cycling experience and a reasonable level of fitness are recommended. Contact our team to discuss your experience before booking.",
  },
  {
    question: "What type of bicycle should I bring?",
    answer:
      "A gravel bike or mountain bike may be suitable depending on the confirmed route and terrain. We recommend discussing your bicycle choice with our team before departure.",
  },
  {
    question: "Can I rent a bicycle in Morocco?",
    answer:
      "Bicycle rental may be arranged separately, subject to availability and the requirements of the route. Contact us with your preferred bicycle type.",
  },
  {
    question: "Is the expedition guided?",
    answer:
      "Yes. The expedition is planned as a guided cycling experience with local support and route briefings.",
  },
  {
    question: "When is the best time to ride in southern Morocco?",
    answer:
      "Spring and autumn are generally favourable seasons for cycling in many parts of southern Morocco. Exact departure dates depend on the route and local conditions.",
  },
  {
    question: "Can the expedition be arranged for a private group?",
    answer:
      "Yes. Private departures can be discussed for friends, cycling clubs and groups. The programme can be reviewed according to the group's experience and requirements.",
  },
  {
    question: "How do I enquire about availability?",
    answer:
      "Complete the enquiry form on this page with your preferred dates, group size and cycling experience. Our team will contact you to discuss the arrangements.",
  },
];

const relatedEvents = [
  {
    title: "Atlas Mountains MTB Gathering",
    description:
      "A mountain biking gathering exploring the trails and landscapes of the High Atlas.",
    image: "/images/saghro-morocco-bike-tour.jpg",
    href: "/events/atlas-mountains-mtb-gathering",
  },
  {
    title: "Agafay Desert Cycling Challenge",
    description:
      "Discover the rocky desert landscapes and distinctive riding terrain of Agafay.",
    image: "/images/Desert-Agafay-Morocco.jpg",
    href: "/events/agafay-desert-cycling-challenge",
  },
  {
    title: "Marrakech to Sahara E-MTB Caravan",
    description:
      "A multi-terrain electric mountain bike adventure towards the Sahara.",
    image: "/images/sahara-desert-ebike-expeditions.jpg",
    href: "/events/marrakech-to-sahara-e-mtb-caravan",
  },
];

export default function MoroccoDesertCyclingExpeditionPage() {
  return (
    <EventDetailPage
      title="Morocco Desert Cycling Expedition"
      description={String(metadata.description ?? "")}
      heroImage={images.hero} overviewImage={images.overview} finalImage={images.final}
      facts={facts} highlights={highlights} features={beyondTrail} itinerary={itinerary} inclusions={inclusions} exclusions={exclusions} preparation={preparation} faqs={faqs} relatedEvents={relatedEvents}
    />
  );
}
