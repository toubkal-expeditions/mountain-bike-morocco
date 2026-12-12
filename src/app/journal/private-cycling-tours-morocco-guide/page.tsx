import type { Metadata } from "next";
import EditorialGuidePage, { type EditorialGuideArticle } from "@/components/journal/EditorialGuidePage";

export const metadata: Metadata = {
  title: "Private Cycling Tours in Morocco: How to Plan Your Trip",
  description: "Plan a private cycling tour in Morocco around your group’s dates, riding experience, preferred terrain, accommodation and support needs.",
  alternates: { canonical: "/journal/private-cycling-tours-morocco-guide" },
  openGraph: {
    type: "article",
    title: "Private Cycling Tours in Morocco: How to Plan Your Trip",
    description: "Plan a private cycling tour in Morocco around your group’s dates, riding experience, preferred terrain, accommodation and support needs.",
    images: ["/images/group-cycling-tour-morocco.jpg"],
  },
};

const article = {
  "slug": "private-cycling-tours-morocco-guide",
  "title": "Private Cycling Tours in Morocco: How to Plan Your Trip",
  "category": "PRIVATE CYCLING HOLIDAYS",
  "deck": "Learn how private cycling tours in Morocco can be planned around your dates, group size, bike style, preferred terrain and level of support.",
  "lead": "A private cycling tour is built for one group’s schedule and preferences. The strongest plans begin with an honest discussion about riding ability, desired terrain, travel dates and the services the group expects.",
  "readTime": "6 min read",
  "image": "/images/group-cycling-tour-morocco.jpg",
  "imageAlt": "A small group cycling together on a Morocco tour",
  "caption": "Set the trip priorities first, then build a route and service plan around them.",
  "tags": "PRIVATE TOURS · CUSTOM ROUTES · GROUP PLANNING",
  "sections": [
    {
      "id": "private-means",
      "heading": "What does a private cycling trip mean?",
      "paragraphs": [
        "A private trip generally means the itinerary is arranged for your group rather than scheduled around unrelated travellers. The exact services still vary: some tours include a guide and vehicle, while others may offer different support levels. Ask what ‘private’ means in the proposal and who will be travelling with your group.",
        "Private does not automatically mean every route, date, accommodation or bike is available. Confirm the services, group size, operating dates and any minimum requirements for your preferred trip."
      ]
    },
    {
      "id": "choose-trip",
      "heading": "Choose a bike style and trip focus",
      "paragraphs": [
        "Decide whether your group prefers mountain biking, E-MTB, gravel or road cycling. Each style brings different equipment, surfaces, daily effort and support needs. You can also choose a trip that combines riding with walking, cultural visits or time in a particular region, if the operator can arrange it.",
        "Name the landscapes and experiences that matter most: high mountain terrain, village routes, quieter roads, desert-edge scenery or coastal riding. Prioritising a few interests helps create a coherent itinerary instead of adding too many destinations into limited time."
      ]
    },
    {
      "id": "dates-group",
      "heading": "Set dates, group size and realistic stages",
      "paragraphs": [
        "Your available days shape how far the trip can travel and how much time remains for riding. Share your arrival and departure times, group size, age range where relevant and any rest-day preferences. Consider transfer time between regions when deciding how many ride days are practical.",
        "Daily distance and climbing should reflect the whole group. Ask for alternative stage lengths, regrouping plans and options for a rider who wants an easier day. A custom itinerary should be clear about the estimated effort for each day and what can be changed once the trip begins."
      ]
    },
    {
      "id": "services",
      "heading": "Agree on accommodation, equipment and support",
      "paragraphs": [
        "Discuss accommodation style, meals, private transfers, luggage handling, rental bikes, guiding and support vehicles. Confirm whether the group needs special frame sizes, pedals, e-bike batteries, dietary arrangements or assistance carrying bike cases. Ask what is included in the quoted price and what costs extra.",
        "Request details about guide languages, mechanical support, route changes, communication and emergency arrangements. When a service is important to your group, include it in the written proposal so expectations are clear."
      ]
    },
    {
      "id": "proposal",
      "heading": "Review the proposal before confirming",
      "paragraphs": [
        "A useful proposal includes the daily route, distance and climbing estimates, accommodation, transport, inclusions, exclusions, payment schedule and cancellation terms. Ask questions about anything unclear, including whether the route is confirmed or illustrative and how the plan changes if weather or access conditions make a stage unsuitable.",
        "Explore our private cycling trips, compare all cycling tours and use the booking checklist to prepare your enquiry."
      ],
      "bullets": [
        "Tell the organiser the group’s dates and total number of riders.",
        "Describe each rider’s experience and preferred daily effort.",
        "Choose bike style, terrain and comfort priorities.",
        "Confirm guide, vehicle, accommodation and equipment details.",
        "Review the written itinerary, price and booking terms."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can a private cycling tour use our own dates?",
      "answer": "Private trips are often planned around a group’s requested dates, subject to guide, bike, accommodation and route availability. Confirm availability before making travel arrangements."
    },
    {
      "question": "Can one itinerary include MTB and gravel riding?",
      "answer": "Some custom trips may combine cycling styles, but bike logistics, equipment and route changes need to be planned. Ask whether the combination works for your destinations and schedule."
    },
    {
      "question": "Can the route change for different ability levels?",
      "answer": "Some stages may have shorter options or alternative activities. Discuss the group’s range of experience in advance and ask how the guide manages different paces."
    },
    {
      "question": "How do I request a private tour proposal?",
      "answer": "Share dates, group size, bike preference, riding experience, preferred regions, accommodation expectations and any support needs. These details help the operator prepare a useful proposal."
    }
  ],
  "note": "Private tour services and availability vary by date and itinerary. Confirm all route, support, accommodation, equipment and payment details in the written proposal.",
  "related": [
    {
      "category": "PRIVATE RIDES",
      "title": "Private Group Cycling Tours",
      "text": "Explore options for arranging a Morocco cycling trip for your own group.",
      "image": "/images/group-cycling-tour-morocco.jpg",
      "href": "/cycling-trips/private-groups"
    },
    {
      "category": "BOOKING GUIDE",
      "title": "Morocco Cycling Tour Checklist",
      "text": "Use a practical checklist to review route, services, price and booking terms.",
      "image": "/images/cycling-holiday-morocco.jpg",
      "href": "/journal/morocco-cycling-tour-booking-checklist"
    },
    {
      "category": "TRIP PLANNING",
      "title": "Planning Multi-Day Cycling Tours",
      "text": "Learn how to balance stages, transfers, rest and support.",
      "image": "/images/group-adventure-cycling-morocco.jpg",
      "href": "/journal/planning-multi-day-cycling-tours"
    }
  ],
  "ctaEyebrow": "YOUR GROUP, YOUR RIDE",
  "ctaTitle": "Plan a private cycling trip around your group.",
  "ctaText": "Tell us your dates, group size, bike style and preferred regions to discuss a private trip proposal.",
  "ctaHref": "/cycling-trips/private-groups",
  "ctaLabel": "Explore Private Trips"
} satisfies EditorialGuideArticle;

export default function JournalArticlePage() {
  return <EditorialGuidePage article={article} />;
}
