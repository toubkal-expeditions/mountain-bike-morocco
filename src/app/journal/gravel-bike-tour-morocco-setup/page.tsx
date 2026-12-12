import type { Metadata } from "next";
import EditorialGuidePage, { type EditorialGuideArticle } from "@/components/journal/EditorialGuidePage";

export const metadata: Metadata = {
  title: "Gravel Bike Tours in Morocco: Routes, Surfaces and Setup",
  description: "Compare gravel bike tours in Morocco by region, road surface, daily distance, climbing, bike setup and available support.",
  alternates: { canonical: "/journal/gravel-bike-tour-morocco-setup" },
  openGraph: {
    type: "article",
    title: "Gravel Bike Tours in Morocco: Routes, Surfaces and Setup",
    description: "Compare gravel bike tours in Morocco by region, road surface, daily distance, climbing, bike setup and available support.",
    images: ["/images/gravel-cycling-morocco.jpg"],
  },
};

const article = {
  "slug": "gravel-bike-tour-morocco-setup",
  "title": "Gravel Bike Tours in Morocco: Routes, Surfaces and Setup",
  "category": "GRAVEL CYCLING GUIDE",
  "deck": "Compare gravel bike tour routes in Morocco and prepare for mixed surfaces, mountain climbing, remote stages and changing conditions.",
  "lead": "A gravel tour in Morocco can mix quiet paved roads, hard-packed tracks, rougher rural paths and mountain climbs. The exact balance varies by region and itinerary, so route surface and support matter as much as the headline distance.",
  "readTime": "7 min read",
  "image": "/images/gravel-cycling-morocco.jpg",
  "imageAlt": "A gravel bike ride through a rural Moroccan landscape",
  "caption": "Check the actual road and track mix before choosing tyres and daily stages.",
  "tags": "GRAVEL · ROUTE SURFACES · BIKE SETUP",
  "sections": [
    {
      "id": "route-regions",
      "heading": "Choose the landscape and route style",
      "paragraphs": [
        "A gravel itinerary may focus on Atlas foothills, southern valleys, desert-edge landscapes or coastal roads. These labels describe broad regions, not a guaranteed surface or difficulty. Ask which places the route connects, where the riding begins each day and whether transfers are part of the plan.",
        "Look for a clear stage description that names the likely surfaces and terrain. A route with mostly paved roads and occasional hard-packed tracks calls for a different setup from a journey with sustained rough gravel, steep gradients or limited resupply."
      ]
    },
    {
      "id": "surface-and-distance",
      "heading": "Understand the surface before agreeing to distance",
      "paragraphs": [
        "Kilometres do not tell you whether a gravel stage will feel fast or demanding. Loose stones, washboard, sand, steep ramps, wind, altitude and road traffic can change the effort and time required. Ask for daily distance and ascent alongside the surface mix and expected riding hours.",
        "Where a route uses remote tracks, find out how the organiser checks access and current conditions. A planned alternative can be useful if weather or surface damage changes what is rideable. Confirm how route changes affect transfers, accommodation and the day’s finish."
      ]
    },
    {
      "id": "bike-setup",
      "heading": "Set up your gravel bike for the itinerary",
      "paragraphs": [
        "Tyre choice should reflect the roughest planned section while still suiting the paved distance. Width, tread, casing and pressure all influence comfort, grip and puncture protection. Gearing should allow you to climb at a steady cadence with luggage, and brakes, wheels and tubeless setup should be checked before departure.",
        "No single tyre or gear setup works for every Morocco gravel route. Ask for the GPX or a detailed stage plan, then discuss your bike with a mechanic familiar with its intended surfaces. Carry the repair items that fit your setup, and confirm what tools and spares the support team provides."
      ]
    },
    {
      "id": "water-food-support",
      "heading": "Plan water, food and mechanical support",
      "paragraphs": [
        "Resupply opportunities can differ between stages. Ask where food and water stops are planned, how much carrying capacity is expected and whether the support vehicle can meet the group. For longer or remote rides, a clear plan should explain how riders stay in touch and what happens after a puncture or mechanical issue.",
        "Check whether the tour includes luggage transfer, a guide, vehicle support, meals and bike rental. Inclusions vary; do not assume a support vehicle follows every stage unless the proposal says so. If riding with your own bike, confirm the transfer vehicle can carry the bike and luggage safely."
      ]
    },
    {
      "id": "riding-and-respect",
      "heading": "Ride smoothly and considerately",
      "paragraphs": [
        "On loose ground, smooth braking, steady power and looking ahead can help maintain control. Give yourself room to adjust speed for corners, descents, traffic and changing surfaces. If you are unsure about a section, stop somewhere safe and ask the guide for advice.",
        "Rural routes may pass through working land and villages. Slow down near people and animals, avoid blocking narrow paths, stay on appropriate tracks and carry out waste. Local guidance can help you respect access and keep the route comfortable for residents and other trail users."
      ]
    },
    {
      "id": "compare-tours",
      "heading": "Compare gravel tours before you book",
      "paragraphs": [
        "Request the day-by-day route, estimated distance and climbing, approximate surface mix, accommodation, meals, transfers and support details. Share your bike type, tyre width, experience on loose ground and preferred daily effort. This helps the organiser assess whether the planned route and equipment are a good fit.",
        "Explore our Morocco gravel bike tours and read our broader gravel cycling guide before comparing itineraries."
      ],
      "bullets": [
        "Confirm paved, hard-packed, loose and rough surface sections.",
        "Check daily ascent, distance, estimated ride time and water stops.",
        "Match tyres, gearing and repair kit to the route.",
        "Clarify bike hire, luggage, guide, vehicle and mechanical support."
      ]
    }
  ],
  "faqs": [
    {
      "question": "What kind of bike is best for a Morocco gravel tour?",
      "answer": "The best setup depends on the route’s road and track surfaces, climbing, luggage and distance. Ask for the itinerary or GPX and confirm tyre, gearing and bike requirements with the organiser."
    },
    {
      "question": "Are Morocco gravel routes all off-road?",
      "answer": "No. The paved and unpaved mix differs by tour. Request a stage-by-stage surface description before deciding which bike and tyres to use."
    },
    {
      "question": "How much water should I carry?",
      "answer": "Capacity depends on the stage, temperature, stops and support. Ask where resupply is available and what the support vehicle carries for your exact itinerary."
    },
    {
      "question": "Can I bring my own gravel bike?",
      "answer": "Often this can be arranged, but confirm airline handling, bike-case storage, transfer capacity and luggage logistics before booking."
    }
  ],
  "note": "Road surfaces, route access and resupply can change. Confirm the current itinerary, bike setup, water plan and support arrangements before travel.",
  "related": [
    {
      "category": "GRAVEL GUIDE",
      "title": "Gravel Cycling in Morocco: Routes and Planning",
      "text": "Learn how route surfaces, distance, supplies and local support shape a gravel trip.",
      "image": "/images/gravel-cycling-morocco.jpg",
      "href": "/journal/gravel-cycling-morocco"
    },
    {
      "category": "REGIONAL RIDES",
      "title": "Complete Gravel Bike Morocco Guide",
      "text": "Explore practical planning considerations for a gravel journey.",
      "image": "/images/gravel-bike-atlas-mountains.JPG",
      "href": "/journal/complete-gravel-bike-morocco"
    },
    {
      "category": "TOURS",
      "title": "Morocco Gravel Bike Tours",
      "text": "Compare gravel cycling itineraries across Morocco.",
      "image": "/images/gravel-adventure-bike-morocco.jpg",
      "href": "/cycling-trips/gravel"
    }
  ],
  "ctaEyebrow": "MOROCCO GRAVEL TRIP PLANNING",
  "ctaTitle": "Choose a gravel route built around your ride.",
  "ctaText": "Tell us your preferred terrain, bike setup and travel dates to discuss a suitable gravel itinerary.",
  "ctaHref": "/cycling-trips/gravel",
  "ctaLabel": "Explore Gravel Tours"
} satisfies EditorialGuideArticle;

export default function JournalArticlePage() {
  return <EditorialGuidePage article={article} />;
}
