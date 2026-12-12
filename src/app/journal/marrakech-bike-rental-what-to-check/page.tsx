import type { Metadata } from "next";
import EditorialGuidePage, { type EditorialGuideArticle } from "@/components/journal/EditorialGuidePage";

export const metadata: Metadata = {
  title: "Bike Rental in Marrakech: What Cyclists Should Check",
  description: "Before renting a bike in Marrakech, check frame fit, mechanical condition, included equipment, rental terms and how the bike gets to your route.",
  alternates: { canonical: "/journal/marrakech-bike-rental-what-to-check" },
  openGraph: {
    type: "article",
    title: "Bike Rental in Marrakech: What Cyclists Should Check",
    description: "Before renting a bike in Marrakech, check frame fit, mechanical condition, included equipment, rental terms and how the bike gets to your route.",
    images: ["/images/day-ebike-tour-from-marrakech.jpg"],
  },
};

const article = {
  "slug": "marrakech-bike-rental-what-to-check",
  "title": "Bike Rental in Marrakech: What Cyclists Should Check",
  "category": "BIKE HIRE & EQUIPMENT",
  "deck": "Hiring a bike in Marrakech? Use this guide to check fit, condition, equipment, route suitability, rental terms and transport before you ride.",
  "lead": "A suitable rental bike should fit the rider and the route. Before confirming a bike in Marrakech, clarify the model, size, condition, included equipment and what support is available if something goes wrong during the ride.",
  "readTime": "6 min read",
  "image": "/images/day-ebike-tour-from-marrakech.jpg",
  "imageAlt": "Bicycles ready for a guided ride outside Marrakech",
  "caption": "Check fit and mechanical condition before starting a longer ride.",
  "tags": "MARRAKECH · BIKE HIRE · PRE-RIDE CHECKS",
  "sections": [
    {
      "id": "choose-bike",
      "heading": "Choose the right type of bike",
      "paragraphs": [
        "Start with the route rather than the rental label. Rough tracks and singletrack typically call for a mountain bike suited to that terrain; mixed roads may suit a gravel bike; paved mountain routes may require a road bike. An electric mountain bike also needs a route and battery plan suited to its motor and weight.",
        "Ask for the make and model, frame size, suspension or motor setup, tyre type and intended use. If you are booking a tour, share the planned route with the rental provider and confirm that the bike is appropriate for the surfaces and daily distance."
      ]
    },
    {
      "id": "fit",
      "heading": "Check frame fit and contact points",
      "paragraphs": [
        "A bike that is too large or too small can make handling, braking and comfort harder. Provide your height and, if requested, inseam measurement before arrival, then check saddle height, reach and control position in person. Make sure you can start, stop and steer comfortably before leaving the rental location.",
        "Bring your preferred pedals, shoes, saddle or grips if these are important to you, and confirm compatibility in advance. For an E-MTB, learn the display, assistance modes, battery level and charging system before riding away."
      ]
    },
    {
      "id": "condition",
      "heading": "Inspect the bike before departure",
      "paragraphs": [
        "Check the brakes, gears, tyres, wheels, chain, suspension and frame for visible damage or unusual movement. Test shifting and braking in a safe area. Ask how to report a problem, where the rental provider can be reached and whether a repair kit or replacement bike is available.",
        "Take clear photos of the bike and any existing damage before starting. Confirm the rental period, return time, deposit, damage policy, included accessories and what to do after a puncture or mechanical issue. Terms differ by provider, so read them before signing."
      ]
    },
    {
      "id": "equipment",
      "heading": "Confirm helmets, tools and accessories",
      "paragraphs": [
        "Ask whether the rental includes a correctly fitting helmet, lock, lights, pump, spare tube, tyre levers, multi-tool and water bottle cages. Included items vary. For remote or full-day routes, discuss what you should carry yourself and whether a guide or vehicle provides additional tools and supplies.",
        "For electric bikes, confirm battery capacity, charger, expected charging access, battery handling and the procedure if a warning appears. Do not rely on a quoted maximum range without considering the terrain and route plan."
      ]
    },
    {
      "id": "transport",
      "heading": "Plan how the bike reaches the ride",
      "paragraphs": [
        "A rental shop in Marrakech may not be located at the trailhead. Clarify whether the bike is delivered, collected or transported by a tour vehicle, and whether the transport can accommodate the bike, luggage and all riders. Include transfer time when planning the start of a day ride.",
        "If you are joining a guided tour, confirm whether bike hire is part of the package or arranged separately. Ask when you can test the bike and whether changes can be made if the fit or condition is unsuitable."
      ]
    },
    {
      "id": "before-you-go",
      "heading": "A simple pre-ride checklist",
      "paragraphs": [
        "Before leaving, set saddle height, test brakes and gears, check tyre pressure and confirm you have the right equipment for the planned route. Make sure the rental period, contact number, return arrangement and support plan are clear.",
        "See our cycling tours from Marrakech, compare E-MTB options and review the guide to travelling with your own bike."
      ],
      "bullets": [
        "Confirm bike type, model, frame size and route suitability.",
        "Check brakes, gears, tyres, wheels and suspension.",
        "Ask what helmet, pedals, tools and spares are included.",
        "Understand rental, deposit, damage and return terms.",
        "Confirm delivery, transfer, repair and replacement arrangements."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should I reserve a bike rental in Marrakech in advance?",
      "answer": "For a specific bike type or size, it is sensible to confirm availability before your ride date. Ask the provider about reservation, payment and cancellation terms."
    },
    {
      "question": "What should I check when collecting a rental bike?",
      "answer": "Check the fit, brakes, gears, tyres, wheels and any motor controls. Confirm what equipment is included and how to contact the provider if a problem occurs."
    },
    {
      "question": "Does bike rental include a helmet and repair tools?",
      "answer": "It depends on the provider and package. Confirm the helmet, pedals, tools, spare parts, charger and any support arrangements before booking."
    },
    {
      "question": "Can a rental bike be transported to an Atlas trail?",
      "answer": "Some providers or tour packages may arrange delivery or transport. Confirm the pickup point, transfer time, bike capacity and return arrangements directly."
    }
  ],
  "note": "Rental bike models, sizing, equipment and support can vary. Confirm the provider’s current terms and inspect the bicycle before each ride.",
  "related": [
    {
      "category": "DAY RIDES",
      "title": "Cycling Tours from Marrakech",
      "text": "Compare day rides and longer cycling options starting in or near Marrakech.",
      "image": "/images/day-ebike-tour-from-marrakech.jpg",
      "href": "/cycling-trips/from-marrakech"
    },
    {
      "category": "BIKE TRAVEL",
      "title": "Taking Your Bike to Morocco",
      "text": "Compare rental logistics with airline rules and travelling with your own bicycle.",
      "image": "/images/atlas-mountains-cycling-tour-morocco.jpg",
      "href": "/journal/bring-your-bike-to-morocco"
    },
    {
      "category": "E-BIKE GUIDE",
      "title": "E-Bike Tours in Morocco",
      "text": "Learn about bike choice, charging and route planning for an e-bike trip.",
      "image": "/images/eBike-tour-atlas-mountains-morocco.jpg",
      "href": "/journal/emtb-tours-morocco"
    }
  ],
  "ctaEyebrow": "BIKE HIRE IN MARRAKECH",
  "ctaTitle": "Get the bike and route details right.",
  "ctaText": "Tell us the route and dates you have in mind, and ask about available bike options and transfer arrangements.",
  "ctaHref": "/contact",
  "ctaLabel": "Ask About Bike Options"
} satisfies EditorialGuideArticle;

export default function JournalArticlePage() {
  return <EditorialGuidePage article={article} />;
}
