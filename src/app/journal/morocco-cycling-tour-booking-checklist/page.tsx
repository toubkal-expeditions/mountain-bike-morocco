import type { Metadata } from "next";
import EditorialGuidePage, { type EditorialGuideArticle } from "@/components/journal/EditorialGuidePage";

export const metadata: Metadata = {
  title: "Morocco Cycling Tour Checklist: What to Confirm Before Booking",
  description: "Use this checklist to compare Morocco cycling tours and confirm itinerary, daily effort, support, equipment, price and inclusions before booking.",
  alternates: { canonical: "/journal/morocco-cycling-tour-booking-checklist" },
  openGraph: {
    type: "article",
    title: "Morocco Cycling Tour Checklist: What to Confirm Before Booking",
    description: "Use this checklist to compare Morocco cycling tours and confirm itinerary, daily effort, support, equipment, price and inclusions before booking.",
    images: ["/images/group-cycling-atlas-mountains.jpg"],
  },
};

const article = {
  "slug": "morocco-cycling-tour-booking-checklist",
  "title": "Morocco Cycling Tour Checklist: What to Confirm Before Booking",
  "category": "CYCLING TOUR PLANNING",
  "deck": "Use this practical checklist to compare Morocco cycling tours, understand the itinerary and confirm what is included before you book.",
  "lead": "A good cycling holiday starts with clear expectations. Before confirming a Morocco tour, make sure you understand the route, daily effort, accommodation, transfers, support, equipment and payment terms for your specific dates.",
  "readTime": "6 min read",
  "image": "/images/group-cycling-atlas-mountains.jpg",
  "imageAlt": "A group preparing for a guided cycling tour in Morocco",
  "caption": "Get the details of the proposed itinerary and inclusions in writing.",
  "tags": "BOOKING CHECKLIST · ROUTES · INCLUSIONS",
  "sections": [
    {
      "id": "trip-fit",
      "heading": "Check whether the trip fits your group",
      "paragraphs": [
        "Share the group’s cycling experience, fitness, preferred bike type, travel dates and comfort preferences. For a mixed-ability group, discuss pace, rest stops and alternative options. Honest details help an organiser recommend a route that is realistic for the riders who will actually join.",
        "Confirm the group size, whether the tour is private or shared, and who the guide will be working with. Ask how the plan handles a rider who needs a shorter day or wants to walk a technical section."
      ]
    },
    {
      "id": "itinerary-details",
      "heading": "Review the itinerary stage by stage",
      "paragraphs": [
        "Request a day-by-day plan with distance, ascent, estimated riding time, surface, highest point and transfer time. Ask where each ride begins and finishes, what the longest climbs or descents involve and whether any section may require walking or additional technical skill.",
        "Check how much time is allocated for meals, breaks and local visits. For multi-day trips, find out whether there is a rest day and what happens if weather, route access or group pace requires a change. Treat sample itineraries as drafts unless the operator confirms the final plan."
      ]
    },
    {
      "id": "included-services",
      "heading": "Clarify equipment and included services",
      "paragraphs": [
        "Ask whether the price includes a bike, helmet, guide, support vehicle, luggage transfer, accommodation, meals, airport transfers and any local fees. Request a list of exclusions too, such as flights, insurance, personal equipment, drinks or optional activities.",
        "If renting a bike, confirm model, frame size, fit, pedals, helmet, charger for an e-bike and the process for reporting a mechanical problem. If bringing your own bicycle, discuss the case, airport transfer and luggage space before travel."
      ]
    },
    {
      "id": "safety-and-support",
      "heading": "Understand the support and contingency plan",
      "paragraphs": [
        "Ask how the group communicates on the ride, what mechanical support is available and whether the vehicle can reach the stages. Clarify what happens if a rider is injured, becomes unwell or cannot continue, and who makes decisions if conditions make a route unsuitable.",
        "Read the cancellation, deposit, balance and refund terms carefully. Make sure the proposal explains how changes are handled and who to contact before and during the trip. Consider appropriate travel and cycling insurance for your activities."
      ]
    },
    {
      "id": "booking-summary",
      "heading": "Use a simple booking checklist",
      "paragraphs": [
        "Before paying a deposit, keep a copy of the final itinerary, written inclusions, price and payment schedule, accommodation plan, transfer details and any agreed bike or dietary requirements. Check that names, dates, group size and contact information are correct.",
        "Browse the Morocco cycling tours, compare the cycling difficulty guide and read our advice on what to pack."
      ],
      "bullets": [
        "Dates, group size and bike style agreed.",
        "Daily itinerary and route difficulty reviewed.",
        "Price, inclusions and exclusions listed in writing.",
        "Bike, transfers, accommodation and support confirmed.",
        "Payment, cancellation and insurance details understood."
      ]
    }
  ],
  "faqs": [
    {
      "question": "What should a cycling tour quote include?",
      "answer": "It should make the price, itinerary, inclusions, exclusions, accommodation, transfers, equipment and support arrangements clear. Ask the organiser to confirm any details that remain uncertain."
    },
    {
      "question": "Should I book before receiving a day-by-day itinerary?",
      "answer": "Request enough route and logistics detail to understand what you are booking. A sample route may be provisional, so confirm which parts are fixed and how changes are handled."
    },
    {
      "question": "Does every tour include a support vehicle?",
      "answer": "No. Support differs by itinerary. Confirm whether a vehicle follows the ride, carries luggage, provides mechanical help or is available only for transfers."
    },
    {
      "question": "Do I need cycling insurance?",
      "answer": "Review your insurance policy for cycling activities, medical care, evacuation and travel disruption. Coverage varies, so check the policy terms directly with your insurer."
    }
  ],
  "note": "This checklist is general information, not a contract or legal advice. Review the operator’s current booking terms, itinerary and written inclusions before paying.",
  "related": [
    {
      "category": "TRIP PLANNING",
      "title": "Morocco Cycling Tour Cost: What Affects the Price?",
      "text": "Compare trip length, group size, accommodation, bike and support inclusions.",
      "image": "/images/cycling-holiday-morocco.jpg",
      "href": "/journal/morocco-cycling-tour-cost"
    },
    {
      "category": "RIDER PREPARATION",
      "title": "What to Pack for Cycling in Morocco",
      "text": "Build a practical equipment list around your route, season and bike type.",
      "image": "/images/atlas-mountains-cycling-tour-morocco.jpg",
      "href": "/journal/what-to-pack-cycling-morocco"
    },
    {
      "category": "TOURS",
      "title": "Browse Cycling Tours in Morocco",
      "text": "Compare MTB, E-MTB, gravel and road cycling itineraries.",
      "image": "/images/group-cycling-atlas-mountains.jpg",
      "href": "/cycling-trips"
    }
  ],
  "ctaEyebrow": "PLAN WITH CLEAR DETAILS",
  "ctaTitle": "Ready to compare Morocco cycling tours?",
  "ctaText": "Share your dates, group size and preferred cycling style to discuss a trip proposal and the practical details.",
  "ctaHref": "/contact",
  "ctaLabel": "Ask About a Cycling Trip"
} satisfies EditorialGuideArticle;

export default function JournalArticlePage() {
  return <EditorialGuidePage article={article} />;
}
