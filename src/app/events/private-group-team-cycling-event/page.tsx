import type { Metadata } from "next";
import EventDetailPage from "@/components/events/EventDetailPage";

export const metadata: Metadata = {
  title: "Private Cycling Events & Team Trips in Morocco",
  description:
    "Plan a private group or team cycling event in Morocco with road, gravel, mountain-bike or e-bike options.",
  alternates: { canonical: "/events/private-group-team-cycling-event" },
};

const highlights = [
  {
    number: "01",
    title: "Your group, your ride",
    text: "Bring colleagues, friends, a club or a private team together for a cycling experience shaped around your group size, interests and preferred pace.",
  },
  {
    number: "02",
    title: "Choose your cycling style",
    text: "Discuss road cycling, gravel routes, mountain biking or e-bike experiences and select the format that best suits your participants.",
  },
  {
    number: "03",
    title: "Explore Morocco together",
    text: "Build your event around mountain landscapes, rural valleys, desert-edge scenery or coastal routes, subject to the agreed plan.",
  },
  {
    number: "04",
    title: "Flexible event planning",
    text: "Coordinate dates, route length, daily riding and practical arrangements around your team's objectives and available time.",
  },
];

const cyclingStyles = [
  { title: "Mountain biking", text: "Explore mountain trails and natural tracks, with the route and technical level discussed around your group's experience.", image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg", alt: "Mountain biking on an Atlas trail" },
  { title: "E-bike riding", text: "Plan a group ride with electric assistance, choosing a suitable route and riding pace for the participants.", image: "/images/e-mtb-tour-morocco.jpg", alt: "E-bike tour in Morocco" },
  { title: "Gravel cycling", text: "Ride rural tracks and open landscapes on a gravel-focused event planned for your available time.", image: "/images/gravel-cycling-morocco.jpg", alt: "Gravel cycling through Morocco" },
  { title: "Road cycling", text: "Discuss paved routes, mountain roads and daily distances that fit your team's interests and ability.", image: "/images/atlas-mountains-cycling-tour-morocco.jpg", alt: "Road cycling in the Atlas Mountains" },
];

const programme = [
  {
    day: "01",
    title: "Welcome and ride planning",
    detail: "Meet your group and review the event plan, participants' experience, equipment and practical requirements. An introductory ride can be included if agreed.",
    meta: "Route and distance agreed for your group",
    image: "/images/group-cycling-tour-morocco.jpg",
  },
  {
    day: "02",
    title: "The main team cycling experience",
    detail: "Enjoy a private ride in the selected discipline and region. The route, pace, technical level, rest stops and support are confirmed in your event proposal.",
    meta: "Road · gravel · MTB · E-MTB options",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  },
  {
    day: "03",
    title: "Final ride and group farewell",
    detail: "Finish with another ride or a relaxed group activity, depending on your schedule. This is an example structure, not a fixed three-day package.",
    meta: "Optional stage, based on your schedule",
    image: "/images/gravel-cycling-morocco.jpg",
  },
];

const arrangements = [
  "Private event planning and coordination, as specified in the proposal",
  "Route planning for the selected cycling discipline and group ability",
  "Guides, ride leaders or instructors only where confirmed in writing",
  "Bicycle hire, accommodation, meals and transfers only where listed in the proposal",
  "Support vehicle, refreshments and team activities only where confirmed",
];

const preparation = [
  { title: "Tell us about your group", text: "Share the number of participants, their cycling experience, preferred discipline and any accessibility considerations." },
  { title: "Choose a riding format", text: "Let us know whether your team is interested in road, gravel, mountain biking or e-bikes." },
  { title: "Discuss equipment", text: "Tell us whether participants will bring their own bikes or need rental options. Equipment requirements can then be confirmed." },
  { title: "Confirm the arrangements", text: "Dates, meeting point, accommodation, meals, transport and support are set out in the written event proposal." },
];

const faqs = [
  { question: "Who can book a private group or team cycling event?", answer: "Companies, cycling clubs, groups of friends and private parties can enquire. The event plan is discussed around the group's size, interests and cycling experience." },
  { question: "Can we choose the cycling discipline?", answer: "Yes. You can discuss road cycling, gravel, mountain biking or e-bike experiences. Suitable routes depend on the chosen region, season and participant profile." },
  { question: "How long does the event last?", answer: "The duration is flexible and arranged with your group. The three programme stages shown here are an example structure, not a fixed package length." },
  { question: "Can the routes suit different ability levels?", answer: "The route, pace and activity format can be discussed around the group's experience. Where abilities vary, suitable options and support arrangements should be reviewed before confirmation." },
  { question: "Are bikes, guides and support vehicles included?", answer: "These services are not automatically included. Bike hire, guides, ride leaders, mechanical assistance and support vehicles are listed in the written proposal when arranged." },
  { question: "How do we request an event proposal?", answer: "Use the enquiry form and share your preferred dates, group size, cycling discipline, experience levels and event goals. The team can then discuss options with you." },
];

const relatedEvents = [
  { category: "SCHOOL GROUPS", title: "School Sahara Cycling Expedition", text: "A group cycling journey with an educational programme in Morocco.", image: "/images/Desert-Agafay-Morocco.jpg", href: "/events/school-cycling-sahara-expedition" },
  { category: "DESERT CYCLING", title: "Agafay Desert Cycling Challenge", text: "Bring your group to the rocky desert landscapes near Marrakech for a cycling challenge.", image: "/images/Desert-Agafay-Morocco.jpg", href: "/events/agafay-desert-cycling-challenge" },
  { category: "MOUNTAIN BIKING", title: "Atlas Mountains MTB Gathering", text: "Meet fellow riders and discover the trails and mountain scenery of the High Atlas.", image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg", href: "/events/atlas-mountains-mtb-gathering" },
];

export default function PrivateGroupTeamCyclingEventPage() {
  return (
    <EventDetailPage
      title="Private Group or Team Cycling Event"
      description={String(metadata.description ?? "")}
      heroImage="/images/group-cycling-tour-morocco.jpg" overviewImage="/images/atlas-mountains-cycling-tour-morocco.jpg" finalImage="/images/group-cycling-tour-morocco.jpg"
      highlights={highlights} features={cyclingStyles} itinerary={programme} inclusions={arrangements} preparation={preparation} faqs={faqs} relatedEvents={relatedEvents}
    />
  );
}
