import type { Metadata } from "next";
import EditorialGuidePage, { type EditorialGuideArticle } from "@/components/journal/EditorialGuidePage";

export const metadata: Metadata = {
  title: "Mountain Bike Tours in Morocco: How to Choose Your Route",
  description: "Plan a Morocco mountain bike tour around trail difficulty, daily distance, climbing, support and the terrain your group wants to ride.",
  alternates: { canonical: "/journal/mtb-tour-morocco-route-selection" },
  openGraph: {
    type: "article",
    title: "Mountain Bike Tours in Morocco: How to Choose Your Route",
    description: "Plan a Morocco mountain bike tour around trail difficulty, daily distance, climbing, support and the terrain your group wants to ride.",
    images: ["/images/singletrack-mtb-atlas-mountains.jpg"],
  },
};

const article = {
  "slug": "mtb-tour-morocco-route-selection",
  "title": "Mountain Bike Tours in Morocco: How to Choose Your Route",
  "category": "MOUNTAIN BIKE ROUTE GUIDE",
  "deck": "Compare Morocco MTB routes by terrain, riding level, daily effort and support so you can choose an Atlas or southern Morocco itinerary that suits your group.",
  "lead": "Mountain biking in Morocco can mean rocky mule tracks, village paths, loose descents and quieter connecting roads. The right tour is the one whose real terrain and daily demands match your skills, fitness and expectations—not simply the one with the most dramatic name.",
  "readTime": "7 min read",
  "image": "/images/singletrack-mtb-atlas-mountains.jpg",
  "imageAlt": "Mountain bikers on a rugged trail in Morocco’s High Atlas",
  "caption": "Choose a route around its terrain, riding effort and the experience you want.",
  "tags": "MTB · ATLAS MOUNTAINS · ROUTE CHOICE",
  "sections": [
    {
      "id": "where-to-ride",
      "heading": "Start with the riding landscape",
      "paragraphs": [
        "The Atlas Mountains are a natural focus for MTB travellers who want elevation, village tracks and varied mountain scenery. Routes may link valleys, high passes and technical singletrack, but the surface and exposure differ from one itinerary to another. Southern routes can include drier terrain and long links between communities; the experience depends on the specific route and season.",
        "Use a tour title as a starting point, then ask which areas you will actually ride. A route described as an Atlas tour may combine singletrack with road transfers or wider tracks. Get a stage-by-stage outline before comparing trip lengths or difficulty labels."
      ]
    },
    {
      "id": "match-rider",
      "heading": "Match the route to your riding skills",
      "paragraphs": [
        "Think about the terrain you ride confidently at home: loose rock, tight turns, steep gradients, off-camber paths or long descents. Being comfortable on a familiar trail is more useful than describing yourself only as a beginner or advanced rider. Tell the organiser how often you ride, what bike you use and which features you prefer to avoid.",
        "For mixed ability groups, ask how the guide handles different paces and whether the route can be adapted. Shorter options, regrouping points or a support vehicle can help, but they do not make technical trails suitable for someone without the necessary bike control.",
        "Walking a difficult feature is a sensible choice. The goal is a rewarding ride, not riding every metre regardless of conditions."
      ]
    },
    {
      "id": "daily-stages",
      "heading": "Compare the full stage, not just kilometres",
      "paragraphs": [
        "Distance alone does not show how demanding an MTB day will be. Climbing, descending, surface, technical features, altitude, heat, stops and consecutive days all affect the effort. Ask for distance and ascent for each day, approximate time in the saddle, transfer time and the highest point on the route.",
        "Check whether the itinerary has rest or shorter days and how luggage moves between overnight stops. A realistic schedule includes time for meals, mechanical adjustments, weather changes and enjoying the landscape rather than aiming only to maximise mileage.",
        "If elevation figures are estimates, ask the operator to identify them as approximate and share the route file or a profile when available."
      ]
    },
    {
      "id": "bike-and-support",
      "heading": "Check the bike and support plan",
      "paragraphs": [
        "Ask whether the tour uses your own bike or a rental, what size and model is available, and which pedals, helmet, tools and spares are included. The bike should suit the actual trail surfaces and be fitted before the first demanding stage. Riders travelling with their own bike should confirm luggage capacity and transfer arrangements for the bike case.",
        "For multi-day or remote riding, clarify what support is provided: guide-to-rider ratio, vehicle access, luggage transfer, mechanical help, water and food stops, and what happens if someone needs to stop. Do not assume every tour includes the same services; request the arrangements for your dates in writing."
      ]
    },
    {
      "id": "conditions-and-respect",
      "heading": "Plan for conditions and ride respectfully",
      "paragraphs": [
        "Mountain weather can change with elevation and season. Confirm current conditions close to departure, ask whether the route can change if a trail is unsuitable, and pack layers, sun protection and enough water capacity for the agreed stages. A route plan should leave the guide room to make sensible decisions on the day.",
        "Some tracks are shared with residents, walkers, animals and working vehicles. Slow down near people and homes, give way, ask before photographing people, stay on appropriate routes and carry out your rubbish. Local guidance helps riders understand access and move through villages considerately."
      ]
    },
    {
      "id": "before-booking",
      "heading": "Questions to ask before booking",
      "paragraphs": [
        "A useful enquiry gives the organiser enough information to recommend an appropriate route. Include your travel dates, group size, MTB experience, preferred terrain and any equipment needs. Ask for the full itinerary, daily distances and climbing, accommodation, meals, transfer plan, support details and a clear list of inclusions and exclusions.",
        "Browse our Morocco mountain bike tours and read the High Atlas MTB guide for further route-planning context."
      ],
      "bullets": [
        "Share recent riding experience and preferred technical level.",
        "Request daily distance, ascent, terrain and riding-time estimates.",
        "Confirm bike, guide, transfer, luggage and mechanical support.",
        "Ask how weather or route access changes are handled."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is Morocco suitable for an MTB holiday?",
      "answer": "It can suit a wide range of riders when the itinerary is selected for their experience. Routes differ in surface, climbing, technical features and support, so confirm the details of your proposed trip."
    },
    {
      "question": "How difficult are Atlas mountain bike trails?",
      "answer": "Difficulty varies by route and conditions. Ask for the technical features, daily distance, ascent, descent, altitude and likely riding time instead of relying on one label."
    },
    {
      "question": "Should I bring my own mountain bike?",
      "answer": "Either option may be possible depending on the tour. Compare the rental bike and fit details with the airline, packing and transfer logistics of bringing your own bike."
    },
    {
      "question": "Can a private MTB tour be customised?",
      "answer": "Some itineraries can be planned around a group’s dates, experience, preferred terrain and pace. Confirm which changes are possible and what services are included before booking."
    }
  ],
  "note": "This article is general planning guidance, not a live trail report. Confirm route access, weather, bike availability and support arrangements for your exact dates.",
  "related": [
    {
      "category": "TRIP PLANNING",
      "title": "A Rider’s Guide to Mountain Biking in the High Atlas",
      "text": "Learn about trail types, altitude, equipment and responsible riding.",
      "image": "/images/singletrack-mtb-atlas-mountains.jpg",
      "href": "/journal/high-atlas-mtb-guide"
    },
    {
      "category": "TRAIL GUIDES",
      "title": "The Best MTB Trails in the Atlas Mountains",
      "text": "Explore trail styles and terrain considerations across the High Atlas.",
      "image": "/images/atlas-mountains-singletrack.jpg",
      "href": "/journal/best-mtb-trails-atlas-mountains"
    },
    {
      "category": "TOURS",
      "title": "Mountain Bike Tours in Morocco",
      "text": "Compare guided MTB itineraries by region and trip length.",
      "image": "/images/atlas-mountains-cycling-tour-morocco.jpg",
      "href": "/cycling-trips/mtb"
    }
  ],
  "ctaEyebrow": "MOROCCO MTB TRIP PLANNING",
  "ctaTitle": "Find an MTB route that fits your group.",
  "ctaText": "Tell us your riding experience, travel dates and preferred terrain to discuss suitable mountain bike itineraries.",
  "ctaHref": "/cycling-trips/mtb",
  "ctaLabel": "Explore MTB Tours"
} satisfies EditorialGuideArticle;

export default function JournalArticlePage() {
  return <EditorialGuidePage article={article} />;
}
