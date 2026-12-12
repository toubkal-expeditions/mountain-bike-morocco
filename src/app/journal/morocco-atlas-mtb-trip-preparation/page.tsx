import type { Metadata } from "next";
import EditorialGuidePage, { type EditorialGuideArticle } from "@/components/journal/EditorialGuidePage";

export const metadata: Metadata = {
  title: "Preparing for an Atlas Mountain Bike Trip in Morocco",
  description: "Prepare for mountain biking in Morocco’s Atlas Mountains with route-specific fitness, bike setup, clothing, hydration and riding advice.",
  alternates: { canonical: "/journal/morocco-atlas-mtb-trip-preparation" },
  openGraph: {
    type: "article",
    title: "Preparing for an Atlas Mountain Bike Trip in Morocco",
    description: "Prepare for mountain biking in Morocco’s Atlas Mountains with route-specific fitness, bike setup, clothing, hydration and riding advice.",
    images: ["/images/atlas-valley-cycling-morocco.jpg"],
  },
};

const article = {
  "slug": "morocco-atlas-mtb-trip-preparation",
  "title": "Preparing for an Atlas Mountain Bike Trip in Morocco",
  "category": "RIDER PREPARATION",
  "deck": "Prepare for an Atlas MTB trip with route-specific fitness, bike setup, clothing, hydration and practical planning for consecutive mountain days.",
  "lead": "Preparation works best when it reflects the ride you have booked. The Atlas itinerary’s distance, climbing, surface, technical features and number of consecutive stages should guide your training and equipment choices.",
  "readTime": "6 min read",
  "image": "/images/atlas-valley-cycling-morocco.jpg",
  "imageAlt": "A cyclist riding an Atlas Mountains route in Morocco",
  "caption": "Build preparation around the actual daily stages and terrain.",
  "tags": "ATLAS MTB · FITNESS · EQUIPMENT",
  "sections": [
    {
      "id": "know-route",
      "heading": "Start with the route plan",
      "paragraphs": [
        "Ask for a stage-by-stage outline that includes distance, ascent, descent, surface, expected riding hours, altitude and technical features. A short route with a rough climb can feel very different from a longer day on smoother ground. Include transfer times and rest days when thinking about overall effort.",
        "Use the route information to identify what you want to practise: longer climbs, riding on loose surfaces, descending control or consecutive days. If the route remains provisional, ask which details are confirmed and what could change before departure."
      ]
    },
    {
      "id": "build-fitness",
      "heading": "Build fitness steadily",
      "paragraphs": [
        "Regular riding is a practical foundation. Increase duration gradually, include comfortable climbing efforts and practise riding on back-to-back days if the tour has multiple stages. Leave time for recovery and avoid making large training changes immediately before travel.",
        "Fitness is only one part of MTB preparation. Bike handling, balance, controlled braking and confidence on the expected surface all matter. Practise within your ability in safe conditions, and ask the guide whether any route sections are likely to require walking."
      ]
    },
    {
      "id": "bike-check",
      "heading": "Prepare and check your bike",
      "paragraphs": [
        "Have the bike serviced before departure. Pay attention to brakes, tyres, wheels, drivetrain, suspension and any parts that have been worn or damaged. Choose tyres, gearing and protective equipment that fit the route and your bike rather than copying another rider’s setup.",
        "If using a rental bike, request the model, size, suspension and component details, then confirm how you can check fit before the first demanding stage. If travelling with your bike, arrange airline handling, case storage and transfers well in advance."
      ]
    },
    {
      "id": "clothing-water",
      "heading": "Pack for altitude and changing conditions",
      "paragraphs": [
        "Mountain weather can vary between the start and higher points of a route. Bring layers that work for cool mornings, sun, wind and possible rain, along with a helmet, gloves, eye protection, comfortable shoes and sun protection. Ask the organiser for a route-specific packing list.",
        "Hydration and food plans depend on stage length, temperature, resupply and support. Confirm how much water to carry, where stops are planned and what food is provided. Bring personal snacks or medication you may need, and keep essentials accessible during the ride."
      ]
    },
    {
      "id": "on-the-trail",
      "heading": "Ride within your ability during the trip",
      "paragraphs": [
        "Start stages at a controlled pace and make use of planned breaks. Fatigue can affect judgement and bike handling, especially late in the day or on repeated descents. Tell the guide if you feel unwell, overly tired or uncomfortable with a section, and use a safe alternative when offered.",
        "Respect local residents, walkers and livestock on shared routes. Slow down near people, follow the guide’s route instructions, avoid leaving litter and ask before taking photographs. Considerate riding helps preserve good relations along the route."
      ]
    },
    {
      "id": "final-check",
      "heading": "Final preparation checklist",
      "paragraphs": [
        "Confirm travel documents, insurance, accommodation, meeting time, bike setup and the contact plan. Check the latest weather and itinerary with the operator shortly before travel. Keep a copy of essential trip details and allow time for bike assembly or fitting before riding.",
        "Continue planning with our Atlas cycling training guide, Morocco cycling packing list and MTB tour options."
      ],
      "bullets": [
        "Review daily distance, climbing, surface and technical level.",
        "Train consistently and include recovery before departure.",
        "Service your bike or confirm the rental fit and setup.",
        "Pack layers, hydration, sun protection and repair essentials.",
        "Check the forecast, meeting details and support plan."
      ]
    }
  ],
  "faqs": [
    {
      "question": "How should I train for an Atlas MTB holiday?",
      "answer": "Use the booked itinerary as a guide. Build consistent riding, climbing and back-to-back day comfort gradually, and practise handling on terrain similar to the route where it is safe to do so."
    },
    {
      "question": "What equipment should I bring?",
      "answer": "Bring a correctly fitted helmet, gloves, suitable shoes, eye protection, sun protection, hydration capacity and layers. Confirm route-specific tools, spares and rental inclusions with the organiser."
    },
    {
      "question": "Will altitude affect my ride?",
      "answer": "Elevation can affect how a ride feels, but individual responses differ. Review route elevations, pace conservatively and discuss medical concerns with a qualified health professional before travelling."
    },
    {
      "question": "Should I bring my own MTB?",
      "answer": "Compare your bike’s suitability and fit with the airline, packing and transfer logistics. Ask about rental model, size, condition and included equipment before deciding."
    }
  ],
  "note": "This preparation guide is general information, not medical advice or a live route report. Confirm trail access, weather and itinerary details, and consult a qualified clinician about personal health concerns.",
  "related": [
    {
      "category": "MTB ROUTE GUIDE",
      "title": "How to Choose a Morocco MTB Route",
      "text": "Compare trail terrain, stage demands and support before booking.",
      "image": "/images/singletrack-mtb-atlas-mountains.jpg",
      "href": "/journal/mtb-tour-morocco-route-selection"
    },
    {
      "category": "FITNESS",
      "title": "Training for Cycling in Morocco’s Atlas Mountains",
      "text": "Build a route-aware preparation plan for climbs and consecutive riding days.",
      "image": "/images/atlas-valley-cycling-morocco.jpg",
      "href": "/journal/training-for-atlas-cycling"
    },
    {
      "category": "EQUIPMENT",
      "title": "What to Pack for Cycling in Morocco",
      "text": "Plan clothing and equipment around your bike style and season.",
      "image": "/images/atlas-mountains-cycling-tour-morocco.jpg",
      "href": "/journal/what-to-pack-cycling-morocco"
    }
  ],
  "ctaEyebrow": "RIDE PREPARED",
  "ctaTitle": "Make your Atlas ride a better fit.",
  "ctaText": "Share your experience and the kind of terrain you enjoy to discuss an MTB itinerary and preparation details.",
  "ctaHref": "/cycling-trips/mtb",
  "ctaLabel": "Explore MTB Tours"
} satisfies EditorialGuideArticle;

export default function JournalArticlePage() {
  return <EditorialGuidePage article={article} />;
}
