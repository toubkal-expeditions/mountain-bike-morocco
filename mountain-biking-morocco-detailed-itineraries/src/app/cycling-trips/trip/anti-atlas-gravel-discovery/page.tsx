import type { Metadata } from "next";
import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Anti-Atlas Gravel Discovery – 4 Days",
  description:
    "Discover the Anti-Atlas on a four-day gravel cycling adventure from Tafraoute through the Ameln Valley, Aït Mansour Gorge and the Painted Rocks of southern Morocco.",
  alternates: {
    canonical: "/cycling-trips/trip/anti-atlas-gravel-discovery-4-day",
  },
};

const images = {
  hero: "/images/gravel-atlas-to-sahara-desert-mtb-tour.jpg",
  overview: "/images/gravel-cycling-morocco-expeditions.jpg",
  mountains: "/images/gravel-cycling-atlas-mountains.jpg",
  trails: "/images/gravel-adventure-cycling-morocco.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  valley: "/images/gravel-adventure-morocco.jpg",
  cycling: "/images/gravel-desert-cycling-expedition.jpg",
  final: "/images/gravel-desert-cycling-morocco.JPG",
};

const facts = [
  ["Duration", "4 days"],
  ["Destination", "Anti-Atlas, southern Morocco"],
  ["Starting point", "Tafraoute"],
  ["Main areas", "Ameln Valley, Aït Mansour and Painted Rocks"],
  ["Cycling style", "Gravel cycling"],
  ["Estimated distance", "170–200 km"],
  ["Estimated elevation", "2,600–3,650 m"],
  ["Difficulty", "Intermediate"],
  ["Tour format", "Private multi-day gravel adventure"],
  ["Best season", "Autumn, winter and spring, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Discover the Anti-Atlas Mountains",
    text: "Explore the distinctive landscapes around Tafraoute, with rugged granite mountains, rocky formations and spectacular views across the Anti-Atlas.",
  },
  {
    number: "02",
    title: "Ride the Aït Mansour Gorge",
    text: "Cycle through remote mountain terrain towards the beautiful Aït Mansour Gorge, where palm groves, traditional villages and dramatic rocky landscapes create a remarkable contrast.",
  },
  {
    number: "03",
    title: "Explore the Ameln Valley",
    text: "Ride through the Ameln Valley and its traditional Berber villages, discovering cultivated terraces, quiet rural roads and the impressive granite mountains surrounding Tafraoute.",
  },
  {
    number: "04",
    title: "Discover the Painted Rocks",
    text: "Finish your gravel adventure with a ride towards the famous Painted Rocks, one of the most unusual granite landscapes in the Tafraoute region.",
  },
];

const beyondTrail = [
  {
    title: "The character of the Anti-Atlas",
    text: "Discover a distinctive mountain region shaped by rugged granite formations, rocky ridges, open valleys and the changing colours of southern Morocco.",
  },
  {
    title: "Traditional mountain villages",
    text: "Explore the Ameln Valley and its rural communities, where traditional architecture and cultivated terraces reflect the history and character of the region.",
  },
  {
    title: "The Aït Mansour oasis",
    text: "Experience the contrast between the dry mountain landscape and the palm-filled gorge, with its traditional settlements and green cultivated areas.",
  },
  {
    title: "Remote gravel landscapes",
    text: "Leave the busiest routes behind and explore selected gravel pistes, mountain roads and quieter countryside tracks around Tafraoute.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Tafraoute and Ameln Valley Warm-up",
    location: "Tafraoute – Ameln Valley – Tafraoute",
    distance: "30–35 km",
    elevation: "400–600 m",
    riding: "Gravel warm-up ride",
    image: images.overview,
    text: "Arrive in Tafraoute and settle into the mountain surroundings of the Anti-Atlas. After meeting the local team and checking your gravel bicycle and equipment, enjoy an introductory ride through the beautiful Ameln Valley. Follow selected gravel tracks and quiet roads past traditional Berber villages, cultivated terraces and impressive granite formations. This first stage offers a relaxed introduction to the region and its riding conditions before returning to Tafraoute for the evening. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Arrive in Tafraoute and meet the local team",
      "Review the four-day cycling programme",
      "Check your gravel bicycle and personal equipment",
      "Ride through the Ameln Valley and surrounding villages",
      "Enjoy views of the granite mountains and rural landscapes",
      "Return to Tafraoute for overnight accommodation",
    ],
  },
  {
    day: "02",
    title: "Tafraoute to Aït Mansour Gorge",
    location: "Tafraoute – Anti-Atlas Mountain Tracks – Aït Mansour",
    distance: "55–65 km",
    elevation: "900–1,200 m",
    riding: "Mountain gravel and rural tracks",
    image: images.mountains,
    text: "Today's stage takes you deeper into the Anti-Atlas on a longer gravel cycling adventure. Leave Tafraoute and follow selected mountain tracks and rural roads through rugged landscapes and traditional settlements. The route gradually leads towards the spectacular Aït Mansour Gorge, where the dry rocky mountains give way to palm groves, small gardens and traditional villages. Enjoy the changing scenery throughout the ride before reaching the Aït Mansour area for your overnight stay. Settle into the rhythm of the route and use the first climb to find a steady pace. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast and preparation for the longer cycling stage",
      "Leave Tafraoute and enter the surrounding mountain landscapes",
      "Ride selected gravel pistes and rural mountain roads",
      "Discover remote settlements and changing scenery",
      "Approach the palm-filled Aït Mansour Gorge",
      "Arrive in the Aït Mansour area for overnight accommodation",
    ],
  },
  {
    day: "03",
    title: "Aït Mansour Gorge to Tafraoute via the Anti-Atlas",
    location: "Aït Mansour – Palm Oasis – Mountain Pistes – Tafraoute",
    distance: "45–55 km",
    elevation: "800–1,100 m",
    riding: "Gravel climbs and mountain descents",
    image: images.village,
    text: "After breakfast, begin the ride through the palm-lined landscapes of Aït Mansour before climbing away from the oasis towards the open mountain scenery of the Anti-Atlas. Follow selected gravel routes through rocky hillsides, remote countryside and traditional settlements. The landscape changes throughout the stage, creating a rewarding day of climbing, scenic riding and mountain descents. Continue towards Tafraoute and return to the town for the evening. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast and preparation for the return ride",
      "Ride through the palm groves of Aït Mansour",
      "Climb away from the oasis towards the mountain landscape",
      "Follow selected gravel pistes and rural tracks",
      "Enjoy panoramic views across the Anti-Atlas",
      "Descend towards Tafraoute and return to your accommodation",
    ],
  },
  {
    day: "04",
    title: "Tafraoute and Painted Rocks Gravel Loop",
    location: "Tafraoute – Painted Rocks – Ameln Valley – Tafraoute",
    distance: "40–45 km",
    elevation: "500–750 m",
    riding: "Gravel loop and scenic mountain roads",
    image: images.trails,
    text: "Complete your four-day gravel adventure with a final ride through the remarkable landscapes surrounding Tafraoute. Follow selected gravel tracks and quiet roads towards the famous Painted Rocks, where enormous granite boulders create one of the region's most unusual natural landscapes. Continue through the surrounding countryside and the Ameln Valley before returning to Tafraoute. Celebrate the end of your Anti-Atlas gravel adventure before your onward journey or departure. Build toward the final scenic section, then regroup before the planned finish or transfer. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast and final equipment check",
      "Begin the final gravel cycling stage from Tafraoute",
      "Ride towards the famous Painted Rocks",
      "Explore the surrounding granite formations and countryside",
      "Continue through selected Ameln Valley routes",
      "Return to Tafraoute and finish the four-day adventure",
    ],
  },
];

const inclusions = [
  "Trip planning and route coordination",
  "Local cycling support as agreed in your itinerary",
  "Accommodation specified in your confirmed itinerary",
  "Meals explicitly listed in your confirmed itinerary",
  "Bicycle rental if specifically included",
  "Luggage or equipment transfers if agreed",
  "Transfers specified in your final proposal",
  "Support vehicle if explicitly included in your proposal",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Gravel bicycle unless included in your proposal",
  "Personal cycling equipment and clothing",
  "Meals and drinks not specified in the itinerary",
  "Personal expenses and tips",
  "Additional accommodation before or after the tour",
  "Additional activities and services not included in your proposal",
];

const preparation = [
  {
    title: "Choose a Suitable Gravel Bike",
    text: "Bring a gravel bicycle suitable for the selected mountain roads and surfaces. Tyre width, gearing, brakes and overall setup should match the gravel pistes, climbs and descents around Tafraoute and Aït Mansour.",
  },
  {
    title: "Prepare for Mountain Terrain",
    text: "The Anti-Atlas includes rocky landscapes, gravel tracks and changing road conditions. Your bicycle setup should be checked against the selected route, including longer climbs and rougher sections.",
  },
  {
    title: "Build Your Cycling Endurance",
    text: "This four-day experience includes approximately 170–200 km of riding, with consecutive days in the saddle. Previous cycling experience and preparation for mountain gravel stages are recommended.",
  },
  {
    title: "Pack for Four Days of Cycling",
    text: "Bring a suitable helmet, gloves, cycling glasses, comfortable clothing, footwear, sun protection, hydration equipment and personal repair supplies. Pack appropriate clothing for changing mountain temperatures.",
  },
];

const faqs = [
  {
    q: "How long is the Anti-Atlas Gravel Discovery tour?",
    a: "The tour is planned as a four-day gravel cycling experience, with approximately 170–200 km of total riding across the four stages. Daily distances are estimated and depend on the final route selection.",
  },
  {
    q: "Where does the tour start?",
    a: "The proposed starting and finishing point is Tafraoute, in the Anti-Atlas region of southern Morocco. The final meeting and transfer arrangements will be confirmed in your trip proposal.",
  },
  {
    q: "Which places will we discover during the tour?",
    a: "The proposed itinerary explores Tafraoute, the Ameln Valley, Aït Mansour Gorge and the famous Painted Rocks. These locations showcase the region's granite mountains, traditional villages and palm-filled landscapes.",
  },
  {
    q: "How far do we cycle each day?",
    a: "The estimated daily distances are 30–35 km on Day 1, 55–65 km on Day 2, 45–55 km on Day 3 and 40–45 km on Day 4. The final distances depend on the selected tracks and confirmed route.",
  },
  {
    q: "How much elevation gain is included?",
    a: "The estimated climbing is approximately 400–600 m on Day 1, 900–1,200 m on Day 2, 800–1,100 m on Day 3 and 500–750 m on Day 4. These are planning estimates rather than verified GPX figures.",
  },
  {
    q: "What type of terrain can we expect?",
    a: "The programme is designed around gravel cycling and may include mountain pistes, rocky gravel sections, quiet rural roads and paved connections. Exact road surfaces depend on the confirmed route.",
  },
  {
    q: "How difficult is the Anti-Atlas Gravel Discovery?",
    a: "The proposed programme is best suited to intermediate gravel cyclists with previous multi-day riding experience. The longer mountain stages include significant climbing. Difficulty should be checked against the final GPX route and your riding experience.",
  },
  {
    q: "Are the daily distances and elevation fixed?",
    a: "The distances and elevation gains shown on this page are estimates for planning purposes. The exact figures must be checked against the final GPX tracks and may change according to route conditions.",
  },
  {
    q: "Do we need our own gravel bicycles?",
    a: "You can discuss bringing your own bicycle or arranging a rental. Bicycle availability, specifications, rental costs and equipment arrangements must be confirmed in your trip proposal.",
  },
  {
    q: "Is accommodation included?",
    a: "Accommodation arrangements will be specified in your final proposal. The proposed itinerary includes overnight stays in Tafraoute and the Aït Mansour area. Check your confirmed itinerary for the accommodation standard and included services.",
  },
  {
    q: "Is a support vehicle available?",
    a: "Support vehicle arrangements can be discussed when planning your tour. Any included vehicle support, luggage transfers or assistance will be specified in your final proposal.",
  },
  {
    q: "What is the best time for gravel cycling in the Anti-Atlas?",
    a: "Autumn, winter and spring can offer suitable conditions for cycling in southern Morocco, depending on the route and weather. Your travel dates should be considered when selecting the programme.",
  },
  {
    q: "Can the route be customised?",
    a: "This private experience can be discussed around your riding level, preferred terrain, travel dates and available services. The final route and arrangements should be agreed before booking.",
  },
  {
    q: "What should I bring for the tour?",
    a: "Bring a helmet, cycling clothing, gloves, suitable footwear, hydration equipment, sun protection and personal bicycle tools. You should also pack clothing for changing temperatures and the four-day programme.",
  },
];

const relatedTours = [
  {
    category: "GRAVEL CYCLING",
    title: "Atlas Mountains Gravel Ride",
    text: "Discover mountain roads, rural valleys and traditional villages on a multi-day gravel cycling adventure.",
    image: "/images/gravel-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-mountains-gravel-ride-4-day",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Atlas to Desert Gravel Adventure",
    text: "Explore changing landscapes on a longer gravel journey connecting the Atlas region with southern Morocco.",
    image: "/images/gravel-atlas-to-sahara-desert-mtb-tour.jpg",
    href: "/cycling-trips/trip/atlas-to-desert-gravel-adventure-ride-5-day",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Gravel Cycling from Marrakech",
    text: "Enjoy a private one-day gravel ride through selected countryside routes around Marrakech.",
    image: "/images/gravel-desert-cycling-morocco.JPG",
    href: "/cycling-trips/trip/gravel-cycling-from-marrakech-1-day",
  },
];

export default function AntiAtlasGravelDiscovery4DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">
      <style>{`
        .atlas-tour {
          --paper: #f4f2eb;
          --paper-deep: #eae6db;
          --ink: #20241f;
          --muted: #62665d;
          --gold: #c6a05b;
          --gold-light: #dfc17f;
          --green: #21372b;
          --line: #dedbd1;
          background: var(--paper);
          color: var(--ink);
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.8;
          overflow: hidden;
        }
        .atlas-tour * { box-sizing: border-box; }
        .atlas-tour img { display: block; width: 100%; height: 100%; object-fit: cover; }
        .atlas-tour a { color: inherit; }
        .atlas-tour .at-container { width: min(1240px, calc(100% - 64px)); margin-inline: auto; }
        .atlas-tour .at-eyebrow { display: block; color: #946c30; font-size: 11px; font-weight: 700; letter-spacing: 2px; line-height: 1.6; text-transform: uppercase; }
        .atlas-tour .at-heading { margin: 12px 0 20px; font-family: Georgia, 'Times New Roman', serif; font-size: clamp(32px, 3.5vw, 48px); font-weight: 400; letter-spacing: -1.25px; line-height: 1.14; }
        .atlas-tour .at-section { padding: 86px 0; }
        .atlas-tour .at-section-head { display: grid; grid-template-columns: 1.15fr .85fr; align-items: end; gap: 44px; margin-bottom: 36px; }
        .atlas-tour .at-section-head .at-heading { margin-bottom: 0; }
        .atlas-tour .at-section-head > p { max-width: 480px; margin: 0 0 4px auto; color: var(--muted); font-size: 15px; line-height: 1.85; }
        .atlas-tour .at-copy { color: #5f6359; font-size: 16px; line-height: 1.95; }
        .atlas-tour .at-button { display: inline-flex; min-height: 49px; align-items: center; justify-content: center; gap: 15px; padding: 13px 22px; border: 1px solid var(--gold); background: var(--gold); color: #1f211b; font-size: 12px; font-weight: 700; letter-spacing: 1px; text-decoration: none; text-transform: uppercase; transition: background .2s ease, color .2s ease; }
        .atlas-tour .at-button:hover { background: #a98343; border-color: #a98343; color: #fff; }
        .atlas-tour .at-button-dark { background: transparent; color: var(--ink); }
        .atlas-tour .at-button-dark:hover { background: var(--ink); color: white; }
        .atlas-tour .at-text-link { display: inline-block; margin-top: 20px; border-bottom: 1px solid var(--gold); padding-bottom: 5px; font-size: 12px; font-weight: 700; letter-spacing: 1px; text-decoration: none; text-transform: uppercase; }
        .atlas-tour .at-hero { position: relative; display: flex; min-height: 680px; align-items: flex-end; background: #202a22; color: #fff; isolation: isolate; }
        .atlas-tour .at-hero-image, .atlas-tour .at-hero-shade { position: absolute; inset: 0; }
        .atlas-tour .at-hero-image { z-index: -2; }
        .atlas-tour .at-hero-image img { object-position: center 48%; }
        .atlas-tour .at-hero-shade { z-index: -1; background: linear-gradient(90deg, rgba(9,14,10,.88) 0%, rgba(9,14,10,.64) 43%, rgba(9,14,10,.22) 100%), linear-gradient(0deg, rgba(9,14,10,.78) 0%, rgba(9,14,10,.08) 72%); }
        .atlas-tour .at-hero-content { position: relative; z-index: 1; width: min(1240px, calc(100% - 64px)); margin: 0 auto; padding: 110px 0 65px; color: #fff !important; }
        .atlas-tour .at-hero .at-eyebrow { color: #f0ce88 !important; font-size: 12px; }
        .atlas-tour .at-hero h1 { max-width: 850px; margin: 19px 0 22px; color: #fff !important; font-family: Georgia, 'Times New Roman', serif; font-size: clamp(48px, 6.5vw, 84px); font-weight: 400; letter-spacing: -2.7px; line-height: 1.02; text-shadow: 0 2px 20px rgba(0,0,0,.3); }
        .atlas-tour .at-hero-description { max-width: 570px; margin: 0; color: #fff !important; font-size: 17px; line-height: 1.85; text-shadow: 0 1px 8px rgba(0,0,0,.4); }
        .atlas-tour .at-hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 22px; margin-top: 30px; }
        .atlas-tour .at-hero .at-button { background: #d1ac67; border-color: #d1ac67; color: #191d17 !important; }
        .atlas-tour .at-hero .at-button:hover { background: #f0d59b; border-color: #f0d59b; color: #191d17 !important; }
        .atlas-tour .at-hero-back { color: #fff !important; font-size: 13px; font-weight: 600; letter-spacing: .4px; text-decoration: none; text-shadow: 0 1px 8px rgba(0,0,0,.5); }
        .atlas-tour .at-hero-back:hover { color: #f0ce88 !important; }
        .atlas-tour .at-hero-bottom { display: flex; flex-wrap: wrap; gap: 34px; margin-top: 53px; padding-top: 22px; border-top: 1px solid rgba(255,255,255,.36); }
        .atlas-tour .at-hero-bottom div { min-width: 105px; }
        .atlas-tour .at-hero-bottom strong { display: block; color: #fff !important; font-size: 13px; letter-spacing: 1.3px; }
        .atlas-tour .at-hero-bottom span { color: #eeeae1 !important; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; }
        .atlas-tour .at-fact-strip { position: relative; z-index: 2; background: #fffefa; border-bottom: 1px solid var(--line); }
        .atlas-tour .at-fact-strip-inner { display: grid; grid-template-columns: repeat(4, 1fr); }
        .atlas-tour .at-fact { min-height: 104px; padding: 23px 25px; border-right: 1px solid var(--line); }
        .atlas-tour .at-fact:last-child { border-right: 0; }
        .atlas-tour .at-fact span { display: block; margin-bottom: 5px; color: #8b7652; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; }
        .atlas-tour .at-fact strong { display: block; color: var(--ink); font-family: Georgia, 'Times New Roman', serif; font-size: 17px; font-weight: 400; line-height: 1.4; }
        .atlas-tour .at-subnav { background: var(--green); color: #fff; }
        .atlas-tour .at-subnav-inner { display: flex; flex-wrap: wrap; justify-content: center; gap: 9px 30px; padding: 16px 0; }
        .atlas-tour .at-subnav a { color: #eee9dc; font-size: 10px; font-weight: 700; letter-spacing: 1.3px; text-decoration: none; text-transform: uppercase; transition: color .2s ease; }
        .atlas-tour .at-subnav a:hover { color: var(--gold-light); }
        .atlas-tour .at-overview-grid { display: grid; grid-template-columns: 1.05fr .95fr; align-items: center; gap: 75px; }
        .atlas-tour .at-overview-image { position: relative; min-height: 570px; }
        .atlas-tour .at-overview-image img { position: absolute; inset: 0; }
        .atlas-tour .at-overview-image::after { position: absolute; right: -18px; bottom: -18px; z-index: -1; width: 48%; height: 48%; border: 1px solid var(--gold); content: ""; }
        .atlas-tour .at-overview-content { padding: 25px 0; }
        .atlas-tour .at-overview-content .at-copy { margin: 0 0 17px; }
        .atlas-tour .at-booking-card { padding: 32px; background: #fffefa; border: 1px solid var(--line); box-shadow: 0 15px 45px rgba(32,36,31,.06); }
        .atlas-tour .at-booking-card h3 { margin: 8px 0 12px; font-family: Georgia, 'Times New Roman', serif; font-size: 27px; font-weight: 400; line-height: 1.25; }
        .atlas-tour .at-booking-card p { color: var(--muted); font-size: 14px; line-height: 1.8; }
        .atlas-tour .at-booking-list { margin: 22px 0; padding: 0; list-style: none; }
        .atlas-tour .at-booking-list li { display: flex; justify-content: space-between; gap: 15px; padding: 11px 0; border-bottom: 1px solid var(--line); font-size: 13px; }
        .atlas-tour .at-booking-list span { color: var(--muted); }
        .atlas-tour .at-booking-list strong { text-align: right; }
        .atlas-tour .at-booking-card .at-button { width: 100%; }
        .atlas-tour .at-highlight-section { background: #eae6db; }
        .atlas-tour .at-highlight-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: #d8d2c5; border: 1px solid #d8d2c5; }
        .atlas-tour .at-highlight { min-height: 245px; padding: 31px 25px; background: var(--paper); }
        .atlas-tour .at-highlight-number { display: block; margin-bottom: 28px; color: #b28a4c; font-family: Georgia, 'Times New Roman', serif; font-size: 25px; }
        .atlas-tour .at-highlight h3 { margin: 0 0 12px; font-family: Georgia, 'Times New Roman', serif; font-size: 22px; font-weight: 400; line-height: 1.25; }
        .atlas-tour .at-highlight p { margin: 0; color: var(--muted); font-size: 13px; line-height: 1.8; }
        .atlas-tour .at-terrain-grid { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 70px; }
        .atlas-tour .at-terrain-image { height: 490px; overflow: hidden; }
        .atlas-tour .at-terrain-image img { transition: transform .6s ease; }
        .atlas-tour .at-terrain-image:hover img { transform: scale(1.035); }
        .atlas-tour .at-terrain-points { margin: 28px 0 0; padding: 0; list-style: none; }
        .atlas-tour .at-terrain-points li { display: grid; grid-template-columns: 32px 1fr; gap: 13px; padding: 15px 0; border-top: 1px solid var(--line); color: var(--muted); font-size: 14px; }
        .atlas-tour .at-terrain-points span { color: #a27b40; font-weight: 700; }
        .atlas-tour .at-facts-section { background: #fffefa; }
        .atlas-tour .at-facts-layout { display: grid; grid-template-columns: .8fr 1.2fr; gap: 75px; }
        .atlas-tour .at-facts-table { border-top: 1px solid var(--line); }
        .atlas-tour .at-facts-row { display: grid; grid-template-columns: .7fr 1.3fr; gap: 25px; padding: 16px 0; border-bottom: 1px solid var(--line); font-size: 14px; }
        .atlas-tour .at-facts-row span { color: var(--muted); }
        .atlas-tour .at-facts-row strong { font-weight: 600; }
        .atlas-tour .at-culture { display: grid; grid-template-columns: 1fr 1fr; min-height: 520px; background: var(--green); color: #fff; }
        .atlas-tour .at-culture-image { min-height: 520px; }
        .atlas-tour .at-culture-content { align-self: center; padding: 70px clamp(35px, 7vw, 100px); }
        .atlas-tour .at-culture .at-eyebrow { color: var(--gold-light); }
        .atlas-tour .at-culture .at-heading { color: #fff; }
        .atlas-tour .at-culture .at-copy { color: #e1e2d8; }
        .atlas-tour .at-culture-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; margin-top: 30px; }
        .atlas-tour .at-culture-item { padding-top: 16px; border-top: 1px solid rgba(255,255,255,.25); }
        .atlas-tour .at-culture-item h3 { margin: 0 0 7px; color: #f1d49a; font-family: Georgia, 'Times New Roman', serif; font-size: 19px; font-weight: 400; }
        .atlas-tour .at-culture-item p { margin: 0; color: #d7dbd1; font-size: 12px; line-height: 1.8; }
        .atlas-tour .at-gallery-grid { display: grid; grid-template-columns: 1.25fr .75fr .75fr; grid-template-rows: 245px 245px; gap: 14px; }
        .atlas-tour .at-gallery-item { overflow: hidden; }
        .atlas-tour .at-gallery-item:first-child { grid-row: span 2; }
        .atlas-tour .at-gallery-item img { transition: transform .6s ease; }
        .atlas-tour .at-gallery-item:hover img { transform: scale(1.04); }
        .atlas-tour .at-itinerary-section { background: #eae6db; }
        .atlas-tour .at-itinerary-intro { max-width: 700px; margin: 0 0 42px; color: var(--muted); font-size: 15px; line-height: 1.9; }
        .atlas-tour .at-itinerary-list { display: grid; gap: 22px; }
        .atlas-tour .at-day { display: grid; grid-template-columns: 1fr 1fr; min-height: 370px; background: #fffefa; border: 1px solid #e0dcd1; }
        .atlas-tour .at-day:nth-child(even) .at-day-image { order: 2; }
        .atlas-tour .at-day-image { min-height: 370px; }
        .atlas-tour .at-day-content { align-self: center; padding: 40px clamp(25px, 5vw, 65px); }
        .atlas-tour .at-day-number { color: #a27b40; font-family: Georgia, 'Times New Roman', serif; font-size: 38px; line-height: 1; }
        .atlas-tour .at-day-content h3 { margin: 12px 0; font-family: Georgia, 'Times New Roman', serif; font-size: clamp(24px, 2.6vw, 32px); font-weight: 400; line-height: 1.2; }
        .atlas-tour .at-day-location { margin-bottom: 16px; color: #927344; font-size: 11px; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase; }
        .atlas-tour .at-day-content > p { color: var(--muted); font-size: 14px; line-height: 1.85; }
        .atlas-tour .at-itinerary-section .at-day {
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 6px 24px rgba(38, 34, 24, .06);
        }
        .atlas-tour .at-itinerary-section .at-day-content > p {
          font-size: 15px;
        }
        .atlas-tour .at-day-stats {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1px;
          margin: 20px 0 12px;
          overflow: hidden;
          border: 1px solid #527064;
          border-radius: 10px;
          background: #527064;
        }
        .atlas-tour .at-day-stats > div {
          min-width: 0;
          padding: 12px clamp(10px, 2vw, 20px);
          background: #19392d;
        }
        .atlas-tour .at-day-stats dt {
          color: #e6bd79;
          font-size: 12px;
          font-weight: 700;
          line-height: 1.45;
        }
        .atlas-tour .at-day-stats dd {
          margin: 3px 0 0;
          color: #fff;
          font-size: clamp(16px, 2.1vw, 22px);
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          line-height: 1.3;
        }
        .atlas-tour .at-day-terrain {
          margin: 0 0 18px;
          color: var(--muted);
          font-size: 13px;
          line-height: 1.5;
        }
        .atlas-tour .at-day-agenda {
          margin: 20px 0 0;
          font-size: 14px;
          font-weight: 700;
        }
        .atlas-tour .at-itinerary-section .at-day-content ul {
          margin-top: 8px;
          font-size: 14px;
          line-height: 1.55;
        }
        @media (max-width: 380px) {
          .atlas-tour .at-day-stats {
            grid-template-columns: 1fr;
          }
        }
        .atlas-tour .at-day-content ul { display: grid; gap: 7px; margin: 15px 0 0; padding-left: 18px; color: #62665d; font-size: 12px; }
        .atlas-tour .at-inclusions-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
        .atlas-tour .at-inclusion-card { padding: 38px; background: #fffefa; border: 1px solid var(--line); }
        .atlas-tour .at-inclusion-card h3 { margin: 0 0 22px; font-family: Georgia, 'Times New Roman', serif; font-size: 29px; font-weight: 400; }
        .atlas-tour .at-inclusion-card ul { display: grid; gap: 13px; margin: 0; padding: 0; list-style: none; }
        .atlas-tour .at-inclusion-card li { display: grid; grid-template-columns: 22px 1fr; gap: 10px; color: var(--muted); font-size: 14px; line-height: 1.7; }
        .atlas-tour .at-inclusion-card li span { color: #a27b40; font-weight: 700; }
        .atlas-tour .at-prep-section { background: #eae6db; }
        .atlas-tour .at-prep-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
        .atlas-tour .at-prep-card { padding: 28px 24px; background: var(--paper); border-top: 2px solid var(--gold); }
        .atlas-tour .at-prep-card h3 { margin: 0 0 13px; font-family: Georgia, 'Times New Roman', serif; font-size: 21px; font-weight: 400; }
        .atlas-tour .at-prep-card p { margin: 0; color: var(--muted); font-size: 13px; line-height: 1.85; }
        .atlas-tour .at-difficulty-grid { display: grid; grid-template-columns: .8fr 1.2fr; gap: 75px; align-items: center; }
        .atlas-tour .at-difficulty-image { height: 430px; }
        .atlas-tour .at-difficulty-note { margin-top: 25px; padding: 22px 25px; background: #eae6db; border-left: 3px solid var(--gold); color: var(--muted); font-size: 13px; line-height: 1.85; }
        .atlas-tour .at-faq-section { background: #fffefa; }
        .atlas-tour .at-faq-layout { display: grid; grid-template-columns: .7fr 1.3fr; gap: 75px; }
        .atlas-tour .at-faq-list { border-top: 1px solid var(--line); }
        .atlas-tour .at-faq-list details { padding: 19px 0; border-bottom: 1px solid var(--line); }
        .atlas-tour .at-faq-list summary { position: relative; padding-right: 35px; color: var(--ink); cursor: pointer; font-family: Georgia, 'Times New Roman', serif; font-size: 19px; line-height: 1.45; list-style: none; }
        .atlas-tour .at-faq-list summary::-webkit-details-marker { display: none; }
        .atlas-tour .at-faq-list summary::after { position: absolute; top: 0; right: 3px; color: #a27b40; content: "+"; font-family: Arial, sans-serif; font-size: 23px; }
        .atlas-tour .at-faq-list details[open] summary::after { content: "−"; }
        .atlas-tour .at-faq-list details p { max-width: 690px; margin: 13px 0 0; color: var(--muted); font-size: 14px; line-height: 1.85; }
        .atlas-tour .at-final-cta { position: relative; display: flex; min-height: 500px; align-items: center; background: #1e2a22; color: #fff; isolation: isolate; }
        .atlas-tour .at-final-image, .atlas-tour .at-final-shade { position: absolute; inset: 0; }
        .atlas-tour .at-final-image { z-index: -2; }
        .atlas-tour .at-final-shade { z-index: -1; background: linear-gradient(90deg, rgba(10,17,12,.88), rgba(10,17,12,.35)); }
        .atlas-tour .at-final-content { width: min(1240px, calc(100% - 64px)); margin: 0 auto; padding: 90px 0; }
        .atlas-tour .at-final-content .at-eyebrow { color: #f0ce88; }
        .atlas-tour .at-final-content h2 { max-width: 750px; margin: 15px 0 20px; color: #fff; font-family: Georgia, 'Times New Roman', serif; font-size: clamp(38px, 5.5vw, 68px); font-weight: 400; letter-spacing: -1.8px; line-height: 1.1; }
        .atlas-tour .at-final-content p { max-width: 580px; margin-bottom: 28px; color: #f0eee6; font-size: 16px; line-height: 1.85; }
        .atlas-tour .at-related-section { padding: 86px 0; }
        .atlas-tour .at-related-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px; }
        .atlas-tour .at-related-card { background: #fffefa; border: 1px solid var(--line); }
        .atlas-tour .at-related-image { height: 255px; overflow: hidden; }
        .atlas-tour .at-related-image img { transition: transform .5s ease; }
        .atlas-tour .at-related-card:hover .at-related-image img { transform: scale(1.04); }
        .atlas-tour .at-related-content { padding: 25px; }
        .atlas-tour .at-related-content .at-eyebrow { font-size: 9px; letter-spacing: 1.4px; }
        .atlas-tour .at-related-content h3 { margin: 10px 0; font-family: Georgia, 'Times New Roman', serif; font-size: 24px; font-weight: 400; line-height: 1.25; }
        .atlas-tour .at-related-content p { color: var(--muted); font-size: 13px; line-height: 1.8; }
        .atlas-tour .at-related-content a { display: inline-block; margin-top: 8px; padding-bottom: 4px; border-bottom: 1px solid var(--gold); font-size: 11px; font-weight: 700; letter-spacing: 1px; text-decoration: none; text-transform: uppercase; }
        .atlas-tour .at-footer { background: #171d18; color: #eeeae1; }
        .atlas-tour .at-footer-main { display: grid; grid-template-columns: 1.3fr .8fr .9fr 1fr; gap: 45px; padding: 65px 0 50px; }
        .atlas-tour .at-footer-brand img { width: 190px; height: auto; object-fit: contain; object-position: left center; }
        .atlas-tour .at-footer-brand p { max-width: 300px; margin-top: 20px; color: #b9beb5; font-size: 13px; line-height: 1.9; }
        .atlas-tour .at-footer h3 { margin: 0 0 19px; color: #e4c78c; font-size: 11px; font-weight: 700; letter-spacing: 1.6px; text-transform: uppercase; }
        .atlas-tour .at-footer-links { display: grid; gap: 11px; }
        .atlas-tour .at-footer-links a { color: #c4c8c0; font-size: 13px; text-decoration: none; transition: color .2s ease; }
        .atlas-tour .at-footer-links a:hover { color: #e4c78c; }
        .atlas-tour .at-footer-bottom { display: flex; justify-content: space-between; gap: 20px; padding: 20px 0; border-top: 1px solid rgba(255,255,255,.15); color: #9fa69c; font-size: 11px; }
        @media (max-width: 1000px) {
          .atlas-tour .at-overview-grid, .atlas-tour .at-terrain-grid, .atlas-tour .at-facts-layout, .atlas-tour .at-difficulty-grid, .atlas-tour .at-faq-layout { gap: 40px; }
          .atlas-tour .at-highlight-grid { grid-template-columns: repeat(2, 1fr); }
          .atlas-tour .at-prep-grid { grid-template-columns: repeat(2, 1fr); }
          .atlas-tour .at-footer-main { grid-template-columns: 1.2fr 1fr; }
        }
        @media (max-width: 700px) {
          .atlas-tour .at-container { width: min(100% - 40px, 1240px); }
          .atlas-tour .at-section { padding: 65px 0; }
          .atlas-tour .at-hero { min-height: 650px; }
          .atlas-tour .at-hero-content { width: calc(100% - 40px); padding: 90px 0 42px; }
          .atlas-tour .at-hero h1 { font-size: clamp(43px, 12vw, 62px); letter-spacing: -1.8px; }
          .atlas-tour .at-hero-description { font-size: 15px; }
          .atlas-tour .at-hero-bottom { gap: 18px 25px; margin-top: 38px; }
          .atlas-tour .at-fact-strip-inner { grid-template-columns: repeat(2, 1fr); }
          .atlas-tour .at-fact { min-height: 90px; padding: 17px 15px; }
          .atlas-tour .at-fact:nth-child(2) { border-right: 0; }
          .atlas-tour .at-fact:nth-child(-n+2) { border-bottom: 1px solid var(--line); }
          .atlas-tour .at-subnav-inner { justify-content: flex-start; gap: 12px 20px; }
          .atlas-tour .at-subnav a { font-size: 9px; }
          .atlas-tour .at-section-head { grid-template-columns: 1fr; gap: 14px; }
          .atlas-tour .at-section-head > p { margin: 0; }
          .atlas-tour .at-overview-grid, .atlas-tour .at-terrain-grid, .atlas-tour .at-facts-layout, .atlas-tour .at-difficulty-grid, .atlas-tour .at-faq-layout { grid-template-columns: 1fr; gap: 35px; }
          .atlas-tour .at-overview-image { min-height: 390px; margin-right: 12px; }
          .atlas-tour .at-booking-card { padding: 25px; }
          .atlas-tour .at-highlight-grid { grid-template-columns: 1fr 1fr; }
          .atlas-tour .at-highlight { min-height: 230px; padding: 23px 17px; }
          .atlas-tour .at-highlight h3 { font-size: 19px; }
          .atlas-tour .at-highlight p { font-size: 12px; }
          .atlas-tour .at-terrain-image { height: 350px; }
          .atlas-tour .at-culture { grid-template-columns: 1fr; }
          .atlas-tour .at-culture-image { min-height: 330px; }
          .atlas-tour .at-culture-content { padding: 55px 25px; }
          .atlas-tour .at-culture-grid { gap: 20px 15px; }
          .atlas-tour .at-gallery-grid { grid-template-columns: 1fr 1fr; grid-template-rows: 250px 170px 170px; }
          .atlas-tour .at-gallery-item:first-child { grid-column: span 2; grid-row: auto; }
          .atlas-tour .at-day { grid-template-columns: 1fr; }
          .atlas-tour .at-day:nth-child(even) .at-day-image { order: 0; }
          .atlas-tour .at-day-image { min-height: 260px; }
          .atlas-tour .at-day-content { padding: 28px 23px; }
          .atlas-tour .at-inclusions-grid { grid-template-columns: 1fr; }
          .atlas-tour .at-inclusion-card { padding: 28px 23px; }
          .atlas-tour .at-prep-grid { grid-template-columns: 1fr; }
          .atlas-tour .at-difficulty-image { height: 330px; }
          .atlas-tour .at-final-content { width: calc(100% - 40px); padding: 75px 0; }
          .atlas-tour .at-related-grid { grid-template-columns: 1fr; }
          .atlas-tour .at-related-image { height: 240px; }
          .atlas-tour .at-footer-main { grid-template-columns: 1fr 1fr; gap: 35px 22px; padding: 50px 0 35px; }
          .atlas-tour .at-footer-bottom { flex-direction: column; gap: 8px; }
        }
        @media (max-width: 420px) {
          .atlas-tour .at-highlight-grid { grid-template-columns: 1fr; }
          .atlas-tour .at-highlight { min-height: auto; }
          .atlas-tour .at-facts-row { grid-template-columns: 1fr; gap: 3px; }
          .atlas-tour .at-footer-main { grid-template-columns: 1fr; }
        }
        .atlas-tour .at-tour-summary { align-items: start; grid-template-columns: minmax(0, 1fr) minmax(280px, .48fr); gap: clamp(24px, 5vw, 72px); }
        .atlas-tour .at-booking-card { border-radius: 14px; }
        .atlas-tour .at-gallery-grid { gap: 6px; overflow: hidden; border-radius: 14px; }
        .atlas-tour .at-itinerary-section { background: #f3efe6; }
        .atlas-tour .at-programme { display: grid; grid-template-columns: minmax(0, .32fr) minmax(0, 1fr); gap: clamp(28px, 5vw, 76px); align-items: start; }
        .atlas-tour .at-programme-nav { position: sticky; top: 100px; padding: 22px; background: #fffefa; border: 1px solid var(--line); border-radius: 14px; }
        .atlas-tour .at-programme-nav h3 { margin: 0 0 10px; font-family: Georgia, serif; font-size: 22px; }
        .atlas-tour .at-programme-nav ol { list-style: none; margin: 0 0 20px; padding: 0; }
        .atlas-tour .at-programme-nav li + li { border-top: 1px solid var(--line); }
        .atlas-tour .at-programme-nav li a { display: flex; gap: 10px; padding: 10px 0; color: #19392d; font-size: 14px; line-height: 1.4; }
        .atlas-tour .at-programme-nav li a:hover { text-decoration: underline; }
        .atlas-tour .at-programme-nav li span { color: #795620; font-weight: 700; }
        .atlas-tour .at-programme-nav .at-button { width: 100%; text-align: center; white-space: normal; }
        .atlas-tour .at-itinerary-list { position: relative; gap: 18px; padding-left: 24px; border-left: 1px solid #9aaca2; }
        .atlas-tour .at-itinerary-section .at-day { position: relative; display: block; min-height: 0; overflow: visible; scroll-margin-top: 112px; }
        .atlas-tour .at-itinerary-section .at-day::before { content: ""; position: absolute; top: 30px; left: -31px; width: 13px; height: 13px; border: 2px solid #f3efe6; border-radius: 50%; background: #246044; }
        .atlas-tour .at-day-content { padding: clamp(18px, 3.3vw, 36px); }
        .atlas-tour .at-day-number { color: #27533d; font-family: inherit; font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
        .atlas-tour .at-day-content h3 { margin: 7px 0 9px; }
        .atlas-tour .at-day-content .at-day-image { min-height: 0; aspect-ratio: 2.15 / 1; margin-top: 18px; overflow: hidden; border-radius: 8px; }
        .atlas-tour .at-day-content .at-day-image img { display: block; width: 100%; height: 100%; object-fit: cover; }
        .atlas-tour .at-day-stats { border-color: #d9e4da; background: #d9e4da; }
        .atlas-tour .at-day-stats > div { background: #eef4ed; }
        .atlas-tour .at-day-stats dt { color: #466050; }
        .atlas-tour .at-day-stats dd { color: #19392d; font-size: 15px; }
        @media (max-width: 860px) {
          .atlas-tour .at-tour-summary, .atlas-tour .at-programme { grid-template-columns: minmax(0, 1fr); gap: 24px; }
          .atlas-tour .at-programme-nav { position: static; }
        }
        @media (max-width: 480px) {
          .atlas-tour .at-itinerary-list { padding-left: 14px; }
          .atlas-tour .at-itinerary-section .at-day::before { left: -21px; }
          .atlas-tour .at-day-content .at-day-image { aspect-ratio: 1.55 / 1; }
        }
        .atlas-tour { background: #f7f5ef; overflow: clip; }
        .atlas-tour .at-container,
        .atlas-tour .at-hero-content { width: min(1136px, calc(100% - 48px)); }
        .atlas-tour .at-section { padding: clamp(44px, 6vw, 78px) 0; }
        .atlas-tour section[id] { scroll-margin-top: 84px; }
        .atlas-tour .at-heading {
          font-size: clamp(29px, 3.2vw, 43px);
          color: #19392d;
          text-wrap: balance;
        }
        .atlas-tour .at-section-head { gap: 24px; margin-bottom: 24px; }
        .atlas-tour .at-copy { line-height: 1.75; }
        .atlas-tour .at-button {
          border-color: #24553b;
          border-radius: 7px;
          background: #24553b;
          color: #fff;
          font-size: 13px;
          letter-spacing: .015em;
          text-transform: none;
        }
        .atlas-tour .at-button:hover { border-color: #173b29; background: #173b29; color: #fff; }
        .atlas-tour .at-hero { min-height: clamp(430px, 59svh, 600px); }
        .atlas-tour .at-hero-shade {
          background: linear-gradient(90deg, rgba(13, 25, 19, .88), rgba(13, 25, 19, .45) 65%, rgba(13, 25, 19, .18)),
            linear-gradient(0deg, rgba(13, 25, 19, .65), transparent 68%);
        }
        .atlas-tour .at-hero-content { padding: 84px 0 36px; }
        .atlas-tour .at-hero h1 { max-width: 19ch; margin: 12px 0; font-size: clamp(38px, 6.5vw, 76px); letter-spacing: -.04em; }
        .atlas-tour .at-hero-description { font-size: 16px; line-height: 1.55; }
        .atlas-tour .at-hero-actions { margin-top: 20px; gap: 14px 22px; }
        .atlas-tour .at-hero-bottom { margin-top: 26px; padding-top: 14px; gap: 12px 24px; }
        .atlas-tour .at-fact-strip { background: #eef1e9; }
        .atlas-tour .at-fact { min-height: 0; padding: 16px; }
        .atlas-tour .at-subnav { background: #19392d; }
        .atlas-tour .at-subnav-inner { justify-content: flex-start; padding: 13px 0; }
        .atlas-tour .at-subnav a { font-size: 12px; letter-spacing: 0; text-transform: none; }

        .atlas-tour .at-tour-summary { display: grid; }
        .atlas-tour .at-summary-copy { min-width: 0; }
        .atlas-tour .at-overview-content { padding: 0 0 28px; }
        .atlas-tour .at-summary-copy > div + div { padding-top: 24px; border-top: 1px solid var(--line); }
        .atlas-tour .at-booking-card { padding: 20px; background: #fff; }
        .atlas-tour .at-booking-photo { aspect-ratio: 1.8 / 1; margin: 9px 0 14px; overflow: hidden; border-radius: 8px; }
        .atlas-tour .at-booking-list li { padding: 8px 0; }
        .atlas-tour .at-itinerary-intro { margin-bottom: 24px; }

        .atlas-tour #included,
        .atlas-tour .at-facts-section,
        .atlas-tour .at-faq-section { background: #f7f5ef; }
        .atlas-tour .at-inclusions-grid { gap: 16px; }
        .atlas-tour :is(.at-inclusion-card, .at-highlight, .at-prep-card, .at-related-card) {
          background: #fff;
          border: 1px solid #e2e6dc;
          border-radius: 14px;
          overflow: hidden;
        }
        .atlas-tour .at-inclusion-card { padding: clamp(20px, 3vw, 30px); }
        .atlas-tour .at-inclusion-card h3 { color: #19392d; margin-bottom: 14px; }
        .atlas-tour .at-inclusion-card li span { color: #397151; }
        .atlas-tour .at-inclusion-card:nth-child(2) li span { color: #97453b; }
        .atlas-tour :is(.at-terrain-image, .at-difficulty-image) { overflow: hidden; border-radius: 14px; }
        .atlas-tour .at-facts-table { border: 1px solid #e2e6dc; border-radius: 14px; overflow: hidden; background: #fff; }
        .atlas-tour .at-facts-row { padding: 12px 18px; }
        .atlas-tour .at-facts-row:last-child { border-bottom: 0; }
        .atlas-tour .at-facts-row:nth-child(even) { background: #f0f4ed; }
        .atlas-tour .at-culture { background: #eef1e9; }
        .atlas-tour .at-culture .at-heading { color: #19392d; }
        .atlas-tour .at-culture :is(.at-copy, .at-culture-item p) { color: #405247; }
        .atlas-tour .at-culture-item h3 { color: #19392d; }

        .atlas-tour .at-faq-list { display: grid; gap: 8px; border: 0; }
        .atlas-tour .at-faq-list details { padding: 14px 16px; background: #fff; border: 1px solid #e2e6dc; border-radius: 9px; }
        .atlas-tour .at-faq-list details[open] { background: #f0f5ee; }
        .atlas-tour .at-final-cta { min-height: 360px; }
        .atlas-tour .at-final-content { padding-block: 52px; }
        .atlas-tour .at-related-section { padding: clamp(44px, 6vw, 72px) 0; background: #eef1e9; }
        .atlas-tour .at-related-image { height: 190px; }
        .atlas-tour .at-related-content { padding: 18px; }
        .atlas-tour .at-footer { background: #19392d; }
        .atlas-tour .at-footer-main { padding-top: 44px; padding-bottom: 32px; }
        .atlas-tour a:focus-visible, .atlas-tour summary:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
        @media (max-width: 760px) {
          .atlas-tour .at-container, .atlas-tour .at-hero-content { width: calc(100% - 32px); }
          .atlas-tour .at-hero-content { padding-top: 68px; }
          .atlas-tour .at-hero-shade { background: linear-gradient(0deg, rgba(13, 25, 19, .92), rgba(13, 25, 19, .57)); }
          .atlas-tour .at-section-head { grid-template-columns: minmax(0, 1fr); gap: 9px; }
          .atlas-tour .at-section-head > p { margin-left: 0; }
          .atlas-tour .at-fact { padding: 12px; }
          .atlas-tour .at-subnav-inner { gap: 9px 15px; }
        }
        .atlas-tour .at-enquiry-section {
          background-image: radial-gradient(ellipse at top, #2d543f 0%, transparent 70%);
        }
        .atlas-tour .at-enquiry-section .contact-enquiry-form {
          box-sizing: border-box;
          margin-inline: auto;
          padding: clamp(20px, 4vw, 40px);
          border: 1px solid #e4dccb;
          border-radius: 16px;
          background: #fffefa;
          color: #19392d;
          box-shadow: 0 18px 46px rgba(9, 27, 18, .22);
        }
        .atlas-tour .at-enquiry-section .contact-enquiry-form__heading {
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 1px solid #e9e2d5;
        }
        .atlas-tour .at-enquiry-section .contact-enquiry-form__heading h3 {
          margin: 8px 0 10px;
          color: #19392d;
          font: 400 clamp(26px, 4vw, 38px)/1.17 Georgia, serif;
        }
        .atlas-tour .at-enquiry-section .contact-enquiry-form :is(input, select, textarea) {
          width: 100%;
          border: 1px solid #d7ded3;
          border-radius: 8px;
          background: #fff;
          color: #23372c;
        }
        .atlas-tour .at-enquiry-section .contact-enquiry-form :is(input, select, textarea):focus-visible {
          outline: 2px solid #387757;
          outline-offset: 2px;
        }
        .atlas-tour .at-enquiry-section .contact-enquiry-form__submit {
          border: 1px solid #24553b;
          border-radius: 8px;
          background: #24553b;
          color: #fff;
        }
        .atlas-tour .at-enquiry-section .contact-enquiry-form__submit:not(:disabled):hover {
          background: #19392d;
        }
        .atlas-tour .at-related-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .atlas-tour .at-related-card { display: flex; flex-direction: column; border-color: #e9e4da; border-radius: 16px; box-shadow: 0 3px 12px rgba(34, 39, 31, .045); }
        .atlas-tour .at-related-image { position: relative; display: block; height: 235px; }
        .atlas-tour .at-related-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          max-width: calc(100% - 28px);
          padding: 8px 12px;
          border-radius: 4px;
          background: #fff;
          color: #29382d;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .06em;
          line-height: 1.3;
        }
        .atlas-tour .at-related-content { display: flex; flex: 1; flex-direction: column; padding: 21px 21px 0; }
        .atlas-tour .at-related-content h3 { margin: 0 0 10px; font: 700 17px/1.3 Arial, sans-serif; }
        .atlas-tour .at-related-content h3 a { display: inline; margin: 0; padding: 0; border: 0; font: inherit; letter-spacing: normal; text-transform: none; }
        .atlas-tour .at-related-content h3 a:hover { text-decoration: underline; }
        .atlas-tour .at-related-content p { margin: 0 0 17px; font-size: 14px; line-height: 1.7; }
        .atlas-tour .at-related-actions { display: flex; justify-content: flex-end; margin-top: auto; padding: 14px 0; border-top: 1px solid #eeeae2; }
        .atlas-tour .at-related-actions .at-button { display: inline-flex; justify-content: space-between; min-width: 112px; margin: 0; padding: 10px 14px; border: 1px solid #24553b; border-radius: 6px; font-size: 13px; letter-spacing: normal; text-transform: none; }
        @media (max-width: 960px) {
          .atlas-tour .at-related-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 680px) {
          .atlas-tour .at-related-grid { grid-template-columns: minmax(0, 1fr); }
          .atlas-tour .at-enquiry-section .contact-enquiry-form { padding: 20px 16px; }
        }
        .atlas-tour.at-editorial-tour {
          --ink: #1e3027;
          --muted: #4b5a51;
          --line: #ded9cb;
          background: #fbf8f1;
        }
        .at-editorial-tour .at-hero {
          display: grid;
          grid-template-columns: minmax(0, .88fr) minmax(0, 1.12fr);
          align-items: stretch;
          min-height: 0;
          background: #19392d;
        }
        .at-editorial-tour .at-hero-content {
          width: auto;
          margin: 0;
          padding: clamp(32px, 6vw, 84px) clamp(24px, 5vw, 70px);
          align-self: center;
        }
        .at-editorial-tour .at-hero-back {
          display: inline-block;
          margin-bottom: clamp(22px, 4vw, 44px);
          text-shadow: none;
        }
        .at-editorial-tour .at-hero h1 {
          max-width: 16ch;
          margin: 14px 0 18px;
          font-size: clamp(38px, 5.1vw, 76px);
          line-height: 1.04;
          text-shadow: none;
        }
        .at-editorial-tour .at-hero-description {
          max-width: 43ch;
          text-shadow: none;
          line-height: 1.65;
        }
        .at-editorial-tour .at-hero-image {
          position: relative;
          z-index: auto;
          min-height: 420px;
        }
        .at-editorial-tour .at-hero-image img { position: absolute; inset: 0; }
        .at-editorial-tour .at-hero-actions { margin-top: 26px; }
        .at-editorial-tour .at-hero-itinerary { font-size: 14px; font-weight: 700; text-underline-offset: 5px; }
        .at-editorial-tour .at-subnav { background: #fbf8f1; border-bottom: 1px solid var(--line); }
        .at-editorial-tour .at-subnav a { color: #274a38; font-size: 14px; padding: 4px 0; }
        .at-editorial-tour .at-subnav a:hover { color: #795620; text-decoration: underline; }
        .at-editorial-tour .at-summary-section { background: #fbf8f1; }
        .at-editorial-tour .at-booking-card {
          padding: clamp(18px, 3vw, 32px);
          border: 1px solid #d9ded1;
          background: #f0f3eb;
          box-shadow: none;
        }
        .at-editorial-tour .at-booking-card h3 { color: #19392d; }
        .at-editorial-tour .at-itinerary-section { background: #eaece2; }
        .at-editorial-tour .at-programme-nav { border-color: #ced7c9; }
        .at-editorial-tour .at-itinerary-section .at-day { background: #fffdf8; box-shadow: none; }
        .at-editorial-tour .at-itinerary-section .at-day::before { border-color: #eaece2; }
        .at-editorial-tour .at-day-stats { margin-block: 18px 12px; }
        .at-editorial-tour .at-day-stats > div { background: #e9f0e6; }
        .at-editorial-tour .at-day-content .at-day-image { aspect-ratio: 2.45 / 1; }
        .at-editorial-tour #included { background: #fbf8f1; }
        .at-editorial-tour .at-inclusion-card { border-top: 3px solid #47775b; }
        .at-editorial-tour .at-inclusion-card:nth-child(2) { border-top-color: #a87949; }
        .at-editorial-tour .at-faq-section { background: #f0eee5; }
        .at-editorial-tour .at-enquiry-layout {
          display: grid;
          grid-template-columns: minmax(0, .52fr) minmax(0, 1fr);
          align-items: start;
          gap: clamp(24px, 5vw, 66px);
        }
        .at-editorial-tour .at-enquiry-intro { padding-top: 12px; color: #fff; }
        .at-editorial-tour .at-enquiry-intro h2 { color: #fff; }
        .at-editorial-tour .at-enquiry-intro p { color: #f2efe4; line-height: 1.65; }
        .at-editorial-tour .at-enquiry-intro img { height: 210px; margin-top: 24px; border-radius: 12px; }
        .at-editorial-tour .at-enquiry-layout .contact-enquiry-form { width: 100%; min-width: 0; }
        .at-editorial-tour .at-related-section { background: #fbf8f1; }
        @media (max-width: 860px) {
          .at-editorial-tour .at-hero { grid-template-columns: minmax(0, 1fr); }
          .at-editorial-tour .at-hero-image { min-height: clamp(230px, 53vw, 400px); }
          .at-editorial-tour .at-enquiry-layout { grid-template-columns: minmax(0, 1fr); }
          .at-editorial-tour .at-enquiry-intro img { display: none; }
        }
        @media (max-width: 480px) {
          .at-editorial-tour .at-hero-content { padding-inline: 18px; }
          .at-editorial-tour .at-hero h1 { font-size: clamp(34px, 10vw, 48px); }
          .at-editorial-tour .at-day-content .at-day-image { aspect-ratio: 1.55 / 1; }
        }
        .at-editorial-tour .at-hero {
          display: flex;
          align-items: end;
          min-height: clamp(460px, 66svh, 710px);
          position: relative;
        }
        .at-editorial-tour .at-hero-image {
          position: absolute;
          inset: 0;
          z-index: -2;
          min-height: 0;
        }
        .at-editorial-tour .at-hero-shade {
          background: linear-gradient(90deg, rgba(12, 24, 17, .86), rgba(12, 24, 17, .53) 56%, rgba(12, 24, 17, .17)),
            linear-gradient(0deg, rgba(12, 24, 17, .64), transparent 74%);
        }
        .at-editorial-tour .at-hero-content {
          width: min(1136px, calc(100% - 48px));
          margin-inline: auto;
          align-self: end;
          padding: 88px 0 50px;
        }
        .at-editorial-tour .at-hero h1 { max-width: 18ch; text-wrap: balance; }
        .at-editorial-tour .at-hero-description { max-width: 56ch; }
        .at-editorial-tour .at-subnav-inner {
          align-items: center;
          flex-wrap: nowrap;
          overflow-x: auto;
          justify-content: flex-start;
          scrollbar-width: thin;
        }
        .at-editorial-tour .at-subnav a { white-space: nowrap; }
        .at-editorial-tour .at-subnav .at-subnav-enquiry {
          margin-inline-start: auto;
          padding: 6px 13px;
          border-radius: 6px;
          background: #19392d;
          color: #fff;
        }
        .at-editorial-tour .at-itinerary-section { background: #f1eee5; }
        .at-editorial-tour .at-itinerary-section .at-day::before { border-color: #f1eee5; }
        .at-editorial-tour .at-stage > summary {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr) auto;
          align-items: center;
          gap: clamp(9px, 2vw, 18px);
          padding: clamp(13px, 2.2vw, 22px);
          border-radius: 16px;
          color: #19392d;
          cursor: pointer;
          list-style: none;
        }
        .at-editorial-tour .at-stage > summary::-webkit-details-marker { display: none; }
        .at-editorial-tour .at-stage[open] > summary { background: #e9f0e6; border-radius: 16px 16px 0 0; }
        .at-editorial-tour .at-stage-index {
          padding: 5px 8px;
          border-radius: 5px;
          background: #19392d;
          color: #fff;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
        }
        .at-editorial-tour .at-stage-title {
          display: block;
          font: 400 clamp(18px, 2.5vw, 26px)/1.25 Georgia, serif;
        }
        .at-editorial-tour .at-stage-location {
          display: block;
          margin-top: 4px;
          color: #4b5a51;
          font-size: 13px;
          line-height: 1.45;
        }
        .at-editorial-tour .at-stage-toggle::before { content: "+"; font-size: 23px; }
        .at-editorial-tour .at-stage[open] .at-stage-toggle::before { content: "−"; }
        .at-editorial-tour .at-stage .at-day-content { padding-top: 0; }
        @media (max-width: 600px) {
          .at-editorial-tour .at-hero { min-height: 485px; }
          .at-editorial-tour .at-hero-content { width: calc(100% - 32px); padding-block: 65px 34px; }
          .at-editorial-tour .at-hero-shade { background: linear-gradient(0deg, rgba(12, 24, 17, .96), rgba(12, 24, 17, .52)); }
        }
        .at-editorial-tour .at-booking-card .at-booking-note {
          margin: 12px 0 0;
          color: #45584b;
          font-size: 13px;
          line-height: 1.55;
        }
        .at-editorial-tour .at-hero-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(260px, 330px);
          align-items: end;
          gap: clamp(24px, 6vw, 86px);
          padding-block: clamp(54px, 8vw, 104px) 38px;
        }
        .at-editorial-tour .at-hero-layout .at-hero-content {
          width: auto;
          margin: 0;
          padding: 0;
        }
        .at-editorial-tour .at-hero-layout .at-hero-back { margin-bottom: 22px; }
        .at-editorial-tour .at-hero-layout h1 { font-size: clamp(40px, 5.5vw, 72px); }
        .at-editorial-tour .at-availability {
          position: relative;
          padding: 24px;
          border-top: 4px solid #d1ac67;
          border-radius: 14px;
          background: #fffaf1;
          color: #19392d;
          box-shadow: 0 12px 30px rgba(8, 24, 14, .25);
        }
        .at-editorial-tour .at-availability h2 {
          margin: 0 0 15px;
          font: 400 27px/1.15 Georgia, serif;
        }
        .at-editorial-tour .at-availability dl { display: grid; gap: 0; margin: 0 0 18px; }
        .at-editorial-tour .at-availability dl > div { padding: 9px 0; border-bottom: 1px solid #ded9cb; }
        .at-editorial-tour .at-availability dt { font-size: 13px; font-weight: 700; }
        .at-editorial-tour .at-availability dd { margin: 1px 0 0; font-size: 14px; color: #4b5a51; }
        .at-editorial-tour .at-hero .at-availability .at-button {
          width: 100%;
          justify-content: space-between;
          border-color: #24553b;
          background: #24553b;
          color: #fff !important;
        }
        .at-editorial-tour .at-hero .at-availability .at-button:hover {
          border-color: #19392d;
          background: #19392d;
        }
        .at-editorial-tour .at-availability p { margin: 11px 0 0; color: #45584b; font-size: 13px; line-height: 1.5; }
        .at-editorial-tour .at-booking-card {
          padding: 0;
          overflow: hidden;
          background: #fffefa;
          box-shadow: 0 12px 30px rgba(31, 52, 38, .09);
        }
        .at-editorial-tour .at-booking-card .at-booking-photo {
          aspect-ratio: 1.85 / 1;
          margin: 0;
          border-radius: 0;
        }
        .at-editorial-tour .at-booking-body { padding: clamp(18px, 2.6vw, 29px); }
        .at-editorial-tour .at-booking-card .at-booking-list { margin: 18px 0; border-top: 1px solid var(--line); }
        .at-editorial-tour .at-booking-card .at-booking-list li { display: grid; grid-template-columns: minmax(82px, .44fr) minmax(0, 1fr); gap: 10px; padding: 10px 0; }
        .at-editorial-tour .at-booking-card .at-booking-list strong { text-align: left; }
        .at-editorial-tour .at-enquiry-section .contact-enquiry-form {
          border-top: 4px solid #d1ac67;
          box-shadow: 0 24px 54px rgba(9, 27, 18, .26);
        }
        .at-editorial-tour .at-enquiry-section .contact-enquiry-form__submit { min-height: 48px; }
        @media (max-width: 860px) {
          .at-editorial-tour .at-hero-layout { grid-template-columns: minmax(0, 1fr); gap: 24px; }
          .at-editorial-tour .at-availability { max-width: 480px; }
          .at-editorial-tour .at-availability dl { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
        }
        @media (max-width: 480px) {
          .at-editorial-tour .at-hero-layout { padding-block: 36px 20px; }
          .at-editorial-tour .at-hero-layout h1 { font-size: clamp(34px, 10vw, 46px); }
          .at-editorial-tour .at-availability { padding: 16px; }
          .at-editorial-tour .at-availability h2 { font-size: 23px; }
        }
        /* Agafay tour presentation */
        .at-editorial-tour {
          background: #f9f5ec;
        }

        .at-editorial-tour .at-hero {
          width: min(1440px, calc(100% - 48px));
          min-height: clamp(540px, 74svh, 780px);
          margin: 24px auto 0;
          overflow: hidden;
          border-radius: 22px;
        }

        .at-editorial-tour .at-hero-shade {
          background:
            linear-gradient(90deg, rgba(9, 21, 15, .82), rgba(9, 21, 15, .47) 51%, transparent 82%),
            linear-gradient(0deg, rgba(9, 21, 15, .82), transparent 69%);
        }

        .at-editorial-tour .at-hero-layout {
          padding-block: clamp(54px, 8vw, 106px) clamp(34px, 5vw, 64px);
        }

        .at-editorial-tour .at-hero-layout h1 {
          max-width: 15ch;
          font-size: clamp(42px, 6vw, 86px);
          line-height: .99;
          letter-spacing: -.045em;
        }

        .at-editorial-tour .at-hero .at-eyebrow {
          letter-spacing: .14em;
        }

        .at-editorial-tour .at-hero-itinerary {
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          padding: 0 15px;
          border: 1px solid rgba(255, 255, 255, .56);
          border-radius: 7px;
          text-decoration: none;
        }

        .at-editorial-tour .at-hero-itinerary:hover {
          background: rgba(255, 255, 255, .15);
        }

        .at-editorial-tour .at-subnav {
          background: #f9f5ec;
          border-bottom-color: #e3d8c5;
        }

        .at-editorial-tour .at-subnav-inner {
          gap: 12px clamp(16px, 3vw, 42px);
          padding-block: 17px;
        }

        .at-editorial-tour .at-summary-section {
          background: #f9f5ec;
        }

        .at-editorial-tour .at-summary-copy {
          padding: 23px 0 0;
          border-top: 2px solid #ad8248;
        }

        .at-editorial-tour .at-summary-copy .at-heading,
        .at-editorial-tour .at-itinerary-section .at-heading,
        .at-editorial-tour .at-related-section .at-heading {
          font-size: clamp(34px, 4.5vw, 59px);
          line-height: 1.05;
          letter-spacing: -.04em;
        }

        .at-editorial-tour .at-itinerary-section {
          background: #eee7d9;
        }

        .at-editorial-tour .at-itinerary-list {
          gap: 21px;
          border-color: #b7a98d;
        }

        .at-editorial-tour .at-itinerary-section .at-day {
          border-color: #ded3be;
          background: #fffdf8;
        }

        .at-editorial-tour .at-itinerary-section .at-day::before {
          border-color: #eee7d9;
          background: #38624b;
        }

        .at-editorial-tour .at-stage[open] > summary {
          background: #f7f2e7;
          border-bottom: 1px solid #e7ddca;
        }

        .at-editorial-tour .at-stage-title {
          font-size: clamp(19px, 2.4vw, 29px);
        }

        .at-editorial-tour .at-day-stats {
          border-color: #d9dfd2;
          background: #d9dfd2;
        }

        .at-editorial-tour .at-day-stats > div {
          background: #eef2e9;
        }

        .at-editorial-tour .at-day-content .at-day-image {
          margin-block: 22px 16px;
          aspect-ratio: 2.15 / 1;
          border-radius: 12px;
        }

        .at-editorial-tour .at-inclusion-card {
          background: #fffdf8;
          border-inline-color: #ded3be;
          border-bottom-color: #ded3be;
        }

        .at-editorial-tour .at-culture {
          width: min(1136px, calc(100% - 48px));
          margin-inline: auto;
          overflow: hidden;
          border-radius: 18px;
          background: #e8eee5;
        }

        .at-editorial-tour .at-faq-section {
          margin-top: clamp(44px, 6vw, 78px);
          background: #f3eee3;
        }

        .at-editorial-tour .at-final-cta {
          width: min(1440px, calc(100% - 48px));
          margin: clamp(36px, 5vw, 66px) auto;
          overflow: hidden;
          border-radius: 18px;
        }

        .at-editorial-tour .at-related-section {
          background: #f9f5ec;
        }

        @media (max-width: 760px) {
          .at-editorial-tour .at-hero,
          .at-editorial-tour .at-culture,
          .at-editorial-tour .at-final-cta {
            width: calc(100% - 24px);
            border-radius: 14px;
          }

          .at-editorial-tour .at-hero {
            margin-top: 12px;
          }

          .at-editorial-tour .at-hero-layout {
            padding-block: 38px 22px;
          }

          .at-editorial-tour .at-hero-layout h1 {
            font-size: clamp(34px, 8.6vw, 57px);
          }

          .at-editorial-tour .at-hero-shade {
            background: linear-gradient(0deg, rgba(9, 21, 15, .94), rgba(9, 21, 15, .53));
          }

          .at-editorial-tour .at-day-content .at-day-image {
            aspect-ratio: 1.58 / 1;
          }
        }
        /* Expedition-inspired tour presentation */
        .at-editorial-tour .at-hero {
          width: 100%;
          min-height: clamp(490px, 68svh, 680px);
          margin: 0;
          border-radius: 0;
        }
        .at-editorial-tour .at-hero-layout {
          width: min(1100px, calc(100% - 48px));
          grid-template-columns: minmax(0, 1fr) minmax(260px, 310px);
          padding-block: 62px 44px;
        }
        .at-editorial-tour .at-hero-layout h1 {
          max-width: 18ch;
          font-size: clamp(38px, 5.7vw, 76px);
          line-height: 1.02;
        }
        .at-editorial-tour .at-availability {
          border-top-color: #ac8049;
          background: #fffdf8;
        }
        .at-editorial-tour .at-subnav {
          background: #fff;
          border-bottom-color: #e1dfd5;
        }
        .at-editorial-tour .at-subnav-inner {
          width: min(1100px, calc(100% - 48px));
          padding-block: 10px;
        }
        .at-editorial-tour :is(.at-summary-section, .at-itinerary-section, #included, .at-faq-section, .at-related-section) {
          background: #f3f2ee;
        }
        .at-editorial-tour :is(.at-summary-section, .at-itinerary-section, #included, .at-faq-section, .at-related-section) > .at-container {
          width: min(1100px, calc(100% - 48px));
        }
        .at-editorial-tour .at-summary-copy {
          padding: clamp(20px, 3vw, 38px);
          border: 1px solid #e1dfd5;
          border-top: 3px solid #b18a55;
          border-radius: 10px;
          background: #fff;
        }
        .at-editorial-tour :is(.at-summary-copy, .at-itinerary-section, .at-related-section) .at-heading {
          font-size: clamp(28px, 3.4vw, 48px);
        }
        .at-editorial-tour .at-booking-card {
          border-radius: 10px;
          box-shadow: 0 5px 16px rgba(25, 57, 45, .07);
        }
        .at-editorial-tour .at-programme { gap: clamp(20px, 3.5vw, 44px); }
        .at-editorial-tour .at-programme-nav { background: #fff; border-radius: 10px; }
        .at-editorial-tour .at-itinerary-list { gap: 10px; padding-left: 0; border-left: 0; }
        .at-editorial-tour .at-itinerary-section .at-day {
          background: #fff;
          border-color: #e1dfd5;
          border-radius: 10px;
        }
        .at-editorial-tour .at-itinerary-section .at-day::before { content: none; }
        .at-editorial-tour .at-stage > summary { border-radius: 10px; }
        .at-editorial-tour .at-stage[open] > summary {
          background: #e9efe7;
          border-radius: 10px 10px 0 0;
          border-bottom-color: #dce5d9;
        }
        .at-editorial-tour .at-stage-title { font-size: clamp(18px, 2.1vw, 25px); }
        .at-editorial-tour .at-stage-location { font-size: 13px; }
        .at-editorial-tour .at-day-stats { border-radius: 6px; }
        .at-editorial-tour .at-day-content .at-day-image { border-radius: 8px; }
        .at-editorial-tour .at-inclusion-card { border-radius: 10px; background: #fff; }
        .at-editorial-tour .at-faq-list details { border-radius: 8px; }
        @media (max-width: 860px) {
          .at-editorial-tour .at-hero-layout { grid-template-columns: minmax(0, 1fr); padding-block: 48px 24px; }
        }
        @media (max-width: 560px) {
          .at-editorial-tour .at-hero-layout,
          .at-editorial-tour .at-subnav-inner,
          .at-editorial-tour :is(.at-summary-section, .at-itinerary-section, #included, .at-faq-section, .at-related-section) > .at-container {
            width: calc(100% - 28px);
          }
          .at-editorial-tour .at-hero-layout h1 { font-size: clamp(34px, 9.2vw, 49px); }
          .at-editorial-tour .at-summary-copy { padding: 18px; }
        }
        /* Tour overview and full-width itinerary */
        .at-editorial-tour .at-hero-layout {
          display: block;
          padding-block: clamp(58px, 9vw, 120px) 44px;
        }

        .at-editorial-tour .at-hero-layout .at-hero-content { max-width: 740px; }
        .at-editorial-tour .at-hero-layout h1 { max-width: 15ch; }
        .at-editorial-tour .at-hero-shade {
          background:
            linear-gradient(90deg, rgba(7, 17, 13, .86), rgba(7, 17, 13, .44) 60%, rgba(7, 17, 13, .13)),
            linear-gradient(0deg, rgba(7, 17, 13, .65), transparent 78%);
        }
        .at-editorial-tour .at-overview-top { grid-column: 1 / -1; }
        .at-editorial-tour .at-overview-top > .at-heading { margin-block: 0 16px; }
        .at-editorial-tour .at-trip-options {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }
        .at-editorial-tour .at-trip-options > div {
          padding: 16px 20px;
          border: 1px solid #e1dfd5;
          border-left: 3px solid #9d7847;
          border-radius: 8px;
          background: #fff;
        }
        .at-editorial-tour .at-trip-options h3 { margin: 0 0 4px; font-size: 16px; color: #19392d; }
        .at-editorial-tour .at-trip-options p { margin: 0; color: #4b5a51; font-size: 14px; line-height: 1.55; }
        .at-editorial-tour .at-summary-section .at-tour-summary { row-gap: 24px; }
        .at-editorial-tour .at-itinerary-section .at-programme { display: block; }
        .at-editorial-tour .at-programme-nav {
          position: static;
          padding: 0;
          margin-bottom: 16px;
          border: 0;
          background: transparent;
        }
        .at-editorial-tour .at-programme-nav ol {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 0;
        }
        .at-editorial-tour .at-programme-nav li + li { border: 0; }
        .at-editorial-tour .at-programme-nav li a {
          padding: 8px 14px;
          background: #fff;
          border: 1px solid #d3ddd1;
          border-radius: 6px;
          font-weight: 700;
        }
        .at-editorial-tour .at-stage-route-note {
          grid-column: 2;
          color: #4b5a51;
          font-size: 13px;
          line-height: 1.45;
        }
        .at-editorial-tour .at-stage .at-day-content { padding-block: 7px 26px; }
        .at-editorial-tour .at-day-stats { max-width: 640px; }
        .at-editorial-tour .at-day-content .at-day-image {
          max-height: 375px;
          aspect-ratio: 2.6 / 1;
        }
        @media (max-width: 600px) {
          .at-editorial-tour .at-hero-layout { padding-block: 58px 30px; }
          .at-editorial-tour .at-trip-options { grid-template-columns: minmax(0, 1fr); }
          .at-editorial-tour .at-day-content .at-day-image { aspect-ratio: 1.65 / 1; }
        }
        .at-editorial-tour .at-arch-hero {
          display: block;
          min-height: 0;
          background: #102e27;
        }
        .at-editorial-tour .at-arch-layout {
          display: grid;
          width: min(1340px, calc(100% - 48px));
          grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr);
          align-items: center;
          gap: clamp(24px, 4vw, 60px);
          padding-block: clamp(45px, 7vw, 98px);
        }
        .at-editorial-tour .at-arch-copy .at-hero-back { margin-bottom: 23px; }
        .at-editorial-tour .at-arch-copy h1 {
          max-width: 17ch;
          margin: 12px 0 16px;
          font-size: clamp(38px, 5vw, 72px);
          line-height: 1.02;
        }
        .at-editorial-tour .at-arch-lead {
          margin: 0 0 11px;
          color: #f2cb81;
          font-size: clamp(17px, 2vw, 22px);
          font-weight: 700;
          line-height: 1.4;
        }
        .at-editorial-tour .at-arch-copy .at-hero-description { max-width: 49ch; }
        .at-editorial-tour .at-arch-photo {
          aspect-ratio: 1.65 / 1;
          margin: 0;
          overflow: hidden;
          border: 2px solid #d1ac67;
          border-radius: 50% 50% 4px 4px / 34% 34% 4px 4px;
          background: #213e32;
        }
        .at-editorial-tour .at-arch-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 52%;
        }
        .at-editorial-tour .at-itinerary-section .at-itinerary-list {
          gap: 0;
          padding-left: 20px;
          border-left: 1px solid #86a392;
        }
        .at-editorial-tour .at-itinerary-section .at-day {
          border: 0;
          border-bottom: 1px solid #d9dfd5;
          border-radius: 0;
          background: transparent;
        }
        .at-editorial-tour .at-itinerary-section .at-day::before {
          content: "";
          top: 23px;
          left: -25px;
          width: 9px;
          height: 9px;
          border: 0;
          background: #2f6950;
        }
        .at-editorial-tour .at-stage > summary,
        .at-editorial-tour .at-stage[open] > summary {
          padding-inline: 12px;
          border-radius: 0;
        }
        .at-editorial-tour .at-stage[open] > summary { background: #eaf0e9; }
        .at-editorial-tour .at-stage .at-day-content { padding-inline: 12px; }
        .at-editorial-tour .at-stage-index {
          background: transparent;
          color: #24553b;
          padding-inline: 0;
        }
        @media (max-width: 760px) {
          .at-editorial-tour .at-arch-layout {
            width: calc(100% - 32px);
            grid-template-columns: minmax(0, 1fr);
            gap: 24px;
            padding-block: 36px 30px;
          }
          .at-editorial-tour .at-arch-copy h1 { font-size: clamp(34px, 9vw, 55px); }
          .at-editorial-tour .at-arch-photo {
            width: 100%;
            aspect-ratio: 1.5 / 1;
            justify-self: center;
          }
        }
        /* Tour content */
        .at-editorial-tour .at-tour-body {
          padding-block: clamp(30px, 5vw, 62px);
        }
        .at-editorial-tour .at-tour-detail {
          display: grid;
          gap: 28px;
          min-width: 0;
        }
        .at-editorial-tour .at-tour-detail > section {
          width: 100%;
          margin: 0;
          padding: clamp(19px, 3vw, 32px);
          border: 1px solid #e1dfd5;
          border-radius: 14px;
          background: #fffdf8;
        }
        .at-editorial-tour .at-tour-detail > section > .at-container { width: 100%; }
        .at-editorial-tour .at-tour-detail .at-section-head,
        .at-editorial-tour .at-tour-detail .at-tour-summary,
        .at-editorial-tour .at-tour-detail .at-faq-layout {
          grid-template-columns: minmax(0, 1fr);
          gap: 16px;
        }
        .at-editorial-tour .at-tour-detail .at-section-head > p { max-width: 65ch; margin-left: 0; }
        .at-editorial-tour .at-tour-detail .at-heading {
          margin-block: 8px 14px;
          font-size: clamp(27px, 3.2vw, 41px);
          line-height: 1.1;
        }
        .at-editorial-tour .at-tour-detail .at-summary-copy {
          padding: 16px 0 0;
          border: 0;
          border-top: 1px solid #ddd5c6;
          border-radius: 0;
          background: transparent;
        }
        .at-editorial-tour .at-tour-detail .at-booking-card {
          display: grid;
          grid-template-columns: minmax(0, .68fr) minmax(0, 1fr);
          background: #eef3ec;
          box-shadow: none;
        }
        .at-editorial-tour .at-tour-detail .at-booking-photo {
          height: 100%;
          aspect-ratio: auto;
        }
        .at-editorial-tour .at-tour-detail .at-itinerary-section { background: #f4f6ef; }
        .at-editorial-tour .at-tour-detail .at-stage[open] > summary { background: #e7eee3; }
        .at-editorial-tour .at-tour-detail .at-inclusion-card { padding: clamp(16px, 2.2vw, 24px); }
        .at-editorial-tour .at-tour-detail .at-inclusion-card h3 { font-size: 23px; }
        .at-editorial-tour .at-tour-detail > .at-culture {
          grid-template-columns: minmax(0, 1fr);
          padding: 0;
          background: #e8eee5;
        }
        .at-editorial-tour .at-tour-detail .at-culture-image { min-height: 0; height: clamp(200px, 30vw, 345px); }
        .at-editorial-tour .at-tour-detail .at-culture-content { padding: clamp(20px, 3vw, 34px); }
        .at-editorial-tour .at-tour-detail > .at-final-cta {
          min-height: clamp(300px, 40vw, 420px);
          padding: 0;
          border: 0;
          background: #19392d;
        }
        .at-editorial-tour .at-tour-detail .at-final-content { width: calc(100% - 40px); }
        .at-editorial-tour .at-tour-detail .at-final-content h2 { font-size: clamp(26px, 3.6vw, 44px); }

        .at-editorial-tour .at-related-section { border-top: 1px solid #e1dfd5; }
        @media (max-width: 650px) {
          .at-editorial-tour .at-tour-detail .at-booking-card,
          .at-editorial-tour .at-tour-detail .at-inclusions-grid { grid-template-columns: minmax(0, 1fr); }
          .at-editorial-tour .at-tour-detail .at-booking-photo { height: 205px; }
          .at-editorial-tour .at-tour-detail .at-stage .at-day-content { padding-inline: 8px; }
        }
        .at-editorial-tour button[popovertarget] { cursor: pointer; }
        .at-editorial-tour .at-subnav .at-subnav-enquiry,
        .at-editorial-tour button.at-text-link,
        .at-editorial-tour .at-footer-links button {
          font-family: inherit;
          text-align: left;
        }
        .at-editorial-tour .at-subnav .at-subnav-enquiry { border: 0; white-space: nowrap; }
        .at-editorial-tour button.at-text-link,
        .at-editorial-tour .at-footer-links button {
          padding-inline: 0;
          border: 0;
          background: transparent;
          color: inherit;
        }
        .at-editorial-tour button.at-text-link { border-bottom: 1px solid var(--gold); }
        .at-editorial-tour .at-footer-links button { color: #c4c8c0; font-size: 13px; }
        .at-editorial-tour button[popovertarget]:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
        .at-editorial-tour .at-floating-enquiry {
          position: fixed;
          z-index: 50;
          left: max(16px, env(safe-area-inset-left));
          bottom: max(16px, env(safe-area-inset-bottom));
          box-shadow: 0 5px 20px rgba(9, 27, 18, .26);
        }
        .at-editorial-tour .at-floating-enquiry.at-button {
          background: #f59a45;
          border-color: #f59a45;
          color: #261a12;
        }
        .at-editorial-tour .at-floating-enquiry.at-button:hover {
          background: #ffad62;
          border-color: #ffad62;
          color: #261a12;
        }
        .at-editorial-tour .at-enquiry-popover {
          position: fixed;
          inset: auto auto max(16px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left));
          width: min(420px, calc(100% - 32px));
          max-height: min(680px, calc(100dvh - 32px));
          margin: 0;
          padding: 0 12px 12px;
          overflow-y: auto;
          border: 0;
          border-radius: 14px;
          background: #19392d;
          box-shadow: 0 12px 46px rgba(9, 27, 18, .32);
          scroll-padding-block-start: 54px;
        }
        .at-editorial-tour .at-enquiry-toolbar {
          display: flex;
          justify-content: flex-end;
          position: sticky;
          top: 0;
          z-index: 1;
          padding: 8px 0;
          background: #19392d;
        }
        .at-editorial-tour .at-enquiry-toolbar button {
          min-height: 36px;
          padding: 4px 10px;
          border: 1px solid #769586;
          border-radius: 5px;
          background: transparent;
          color: #fff;
        }
        .at-editorial-tour .at-enquiry-popover .contact-enquiry-form { width: 100%; min-width: 0; padding: 18px 14px; }
        .at-editorial-tour .at-enquiry-popover .contact-enquiry-form__heading h3 { font-size: 25px; }
        .at-editorial-tour .at-enquiry-popover .contact-enquiry-form__grid { grid-template-columns: minmax(0, 1fr); }
        .at-editorial-tour .at-footer { padding-bottom: 72px; }
        .at-editorial-tour .at-landscape-hero {
          display: flex;
          align-items: flex-end;
          width: 100%;
          min-height: clamp(465px, 71svh, 790px);
          margin: 0;
          border-radius: 0;
          background: #102e27;
        }
        .at-editorial-tour .at-landscape-photo {
          position: absolute;
          inset: 0;
          z-index: -2;
          margin: 0;
        }
        .at-editorial-tour .at-landscape-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 52%;
        }
        .at-editorial-tour .at-landscape-hero .at-hero-shade {
          background:
            linear-gradient(90deg, rgba(8, 20, 15, .85) 0%, rgba(8, 20, 15, .55) 45%, rgba(8, 20, 15, .06) 90%),
            linear-gradient(0deg, rgba(8, 20, 15, .63), transparent 65%);
        }
        .at-editorial-tour .at-landscape-layout {
          width: min(1340px, calc(100% - 64px));
          padding-block: clamp(60px, 8vw, 116px) clamp(36px, 6vw, 78px);
        }
        .at-editorial-tour .at-landscape-copy { max-width: 740px; }
        .at-editorial-tour .at-landscape-copy .at-hero-back { margin-bottom: 24px; }
        .at-editorial-tour .at-landscape-copy h1 {
          max-width: 18ch;
          font-size: clamp(40px, 6.2vw, 88px);
          line-height: 1.04;
        }
        .at-editorial-tour .at-landscape-lead {
          margin: 0 0 12px;
          color: #f2cb81;
          font-weight: 700;
          font-size: clamp(17px, 2vw, 22px);
          line-height: 1.4;
        }
        .at-editorial-tour .at-landscape-copy .at-hero-description { max-width: 48ch; }
        @media (max-width: 680px) {
          .at-editorial-tour .at-landscape-hero { min-height: clamp(460px, 78svh, 660px); }
          .at-editorial-tour .at-landscape-layout { width: calc(100% - 32px); padding-block: 48px 34px; }
          .at-editorial-tour .at-landscape-copy h1 { font-size: clamp(35px, 9.2vw, 54px); }
          .at-editorial-tour .at-landscape-hero .at-hero-shade {
            background: linear-gradient(0deg, rgba(8, 20, 15, .94), rgba(8, 20, 15, .65) 60%, rgba(8, 20, 15, .26));
          }
        }
      `}</style>

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Gravel cycling through the Anti-Atlas mountains in southern Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">PRIVATE GUIDED GRAVEL CYCLING · TAFRAOUTE</span>
            <h1>Anti-Atlas Gravel Discovery</h1>
            <p className="at-landscape-lead">Four days through Tafraoute, Aït Mansour and the Painted Rocks.</p>
            <p className="at-hero-description">
              Ride the mountain roads and remote gravel routes of southern Morocco,
              with a four-day programme through the Ameln Valley, Aït Mansour Gorge
              and the granite landscapes around Tafraoute.
            </p>
            <div className="at-hero-actions">
              <button className="at-button" type="button" popoverTarget="enquiry">Check availability <span aria-hidden="true">→</span></button>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="4 Days">
          <strong>4</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Anti-Atlas Gravel Discovery</h2>
          <div className="at-trip-proof"><span>Anti-Atlas, southern Morocco</span>
              <span>Gravel cycling</span>
              <span>Private multi-day gravel adventure</span></div>
        </div>
        <div className="at-trip-actions">
          <span className="at-trip-save" aria-hidden="true">♡</span>
          <a className="at-trip-action" href="#itinerary">Customise Trip</a>
          <a className="at-trip-action at-trip-action-primary" href="#overview-form">Reserve Now <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <div className="at-container at-tour-body">
        <div className="at-tour-detail">

          <section className="at-section at-summary-section at-overview-v2" id="overview">
        <div className="at-container at-overview-v2-grid">
          <div className="at-overview-v2-main">
            <section className="at-tour-information-card" aria-labelledby="tour-information-heading">
              <h2 id="tour-information-heading">Tour Information</h2>
              <div className="at-tour-information-grid"><div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">⌖</span>
                <div><span>Destination</span><strong>Anti-Atlas, southern Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>4 days</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Intermediate</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Gravel cycling</strong></div>
              </div></div>
            </section>
            <section className="at-tour-highlights-card" aria-labelledby="tour-highlights-heading">
              <h2 id="tour-highlights-heading">Tour Highlights</h2>
              <ul>{highlights.map((item, index) => (
                <li key={index}>
                  <span className="at-tour-highlight-check" aria-hidden="true">✓</span>
                  <span>{item.title ? <><strong>{item.title}</strong>{item.text ? <> — {item.text}</> : null}</> : item.text || item}</span>
                </li>
              ))}</ul>
            </section>
            <div className="at-overview-copy-card"><h2>About This Tour</h2><p className="at-copy">
                    The Anti-Atlas Gravel Discovery is a four-day cycling experience
                    based around Tafraoute, one of southern Morocco’s most distinctive
                    mountain destinations. Ride through rugged granite landscapes,
                    remote valleys and traditional rural communities.
                  </p>
<p className="at-copy">
                    Follow routes through the Ameln Valley, explore the palm-filled
                    Aït Mansour Gorge and visit the remarkable Painted Rocks. Each
                    stage reveals a different landscape and character of the Anti-Atlas.
                  </p>
<p className="at-copy">
                    The proposed itinerary covers approximately 170–200 km, with an
                    estimated total elevation gain of 2,600–3,650 m. These are planning
                    estimates and should be checked against the final GPX routes.
                  </p>
<p className="at-copy">
                    Begin and finish in Tafraoute, surrounded by the granite mountains
                    of the Anti-Atlas. The programme combines a warm-up ride, two
                    mountain stages and a final scenic loop towards the Painted Rocks.
                  </p>
<p className="at-copy">
                    Share your cycling experience, preferred pace and equipment needs.
                    Your confirmed plan should set out the daily routes, accommodation,
                    meals, transfers and support services agreed for your group.
                  </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Anti-Atlas Gravel Discovery"} destination={"Anti-Atlas, southern Morocco"} cyclingType={"Gravel Cycling"} />
          </aside>
        </div>
      </section>

      <section className="at-section at-highlight-section" id="highlights">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">THE EXPERIENCE</span>
              <h2 className="at-heading">Highlights of the Anti-Atlas Gravel Discovery</h2>
            </div>
            <p>
              Discover Tafraoute and the rugged mountains
              of southern Morocco, ride gravel roads through
              the Ameln Valley and Aït Mansour Gorge, and
              explore the remarkable Painted Rocks.
            </p>
          </div>
          <div className="at-highlight-grid">
            {highlights.map((item) => (
              <article className="at-highlight" key={item.number}>
                <span className="at-highlight-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="at-section" id="route">
        <div className="at-container at-terrain-grid">
          <div className="at-terrain-image">
            <img src={images.trails} alt="Gravel roads and mountain terrain in the Anti-Atlas" />
          </div>
          <div>
            <span className="at-eyebrow">THE ROUTE & TERRAIN</span>
            <h2 className="at-heading">Gravel Roads, Granite Mountains and Palm-Filled Valleys</h2>
            <p className="at-copy">
              The route explores the landscapes around
              Tafraoute, where rocky granite mountains,
              open valleys and traditional villages create
              a distinctive setting for gravel cycling.
              The programme includes selected mountain
              pistes, rural roads and suitable paved connections.
            </p>
            <p className="at-copy">
              The longer stages explore the countryside
              towards Aït Mansour Gorge, with gravel climbs
              and descents through changing mountain scenery.
              The final loop returns to the surroundings
              of Tafraoute and the Painted Rocks.
            </p>
            <ul className="at-terrain-points">
              <li><span>01</span>Gravel roads and rural mountain tracks</li>
              <li><span>02</span>Ameln Valley and traditional Berber villages</li>
              <li><span>03</span>Aït Mansour Gorge and palm-filled oasis scenery</li>
              <li><span>04</span>Painted Rocks and granite mountain landscapes</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="at-section at-facts-section">
        <div className="at-container at-facts-layout">
          <div>
            <span className="at-eyebrow">PLAN YOUR JOURNEY</span>
            <h2 className="at-heading">Tour Information</h2>
            <p className="at-copy">
              Review the main details of this four-day
              gravel cycling experience. The distances
              and elevation figures are estimates for
              planning purposes and should be verified
              against the final GPX tracks before departure.
            </p>
          </div>
          <div className="at-facts-table">
            {facts.map(([label, value]) => (
              <div className="at-facts-row" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="at-culture">
        <div className="at-culture-image">
          <img src={images.village} alt="Traditional village in the Anti-Atlas region of Morocco" />
        </div>
        <div className="at-culture-content">
          <span className="at-eyebrow">BEYOND THE RIDE</span>
          <h2 className="at-heading">Discover the Culture and Landscapes of the Anti-Atlas</h2>
          <p className="at-copy">
            This experience is about more than the
            kilometres covered. Beyond the cycling
            routes, discover the traditional villages
            of the Ameln Valley, the palm-filled landscapes
            of Aït Mansour and the remarkable granite
            formations around Tafraoute.
          </p>
          <div className="at-culture-grid">
            {beyondTrail.map((item) => (
              <div className="at-culture-item" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="at-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">GRAVEL CYCLING MOMENTS</span>
              <h2 className="at-heading">Explore the Landscapes Along the Journey</h2>
            </div>
            <p>
              Discover the granite mountains, rural
              villages, palm-filled valleys and rugged
              landscapes that make the Tafraoute region
              a distinctive destination for gravel cycling.
            </p>
          </div>
          <div className="at-gallery-grid">
            <div className="at-gallery-item"><img src={images.mountains} alt="Anti-Atlas mountain landscape" /></div>
            <div className="at-gallery-item"><img src={images.trails} alt="Gravel terrain in southern Morocco" /></div>
            <div className="at-gallery-item"><img src={images.village} alt="Traditional village in the Anti-Atlas" /></div>
            <div className="at-gallery-item"><img src={images.valley} alt="Valley landscape in southern Morocco" /></div>
            <div className="at-gallery-item"><img src={images.cycling} alt="Gravel cycling adventure in Morocco" /></div>
          </div>
        </div>
      </section>

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">FOUR DAYS IN MOROCCO</span>
              <h2 className="at-heading">Anti-Atlas Gravel Discovery Itinerary</h2>
            </div>
            <p>
              Four gravel stages based around Tafraoute,
              exploring the Ameln Valley, Aït Mansour Gorge
              and Painted Rocks through the landscapes
              of the Anti-Atlas.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The proposed itinerary covers approximately
            170–200 km of gravel cycling, with an estimated
            total elevation gain of 2,600–3,650 m.
            Daily distances and climbing are approximate
            planning figures, not verified GPX measurements.
            The final tracks, road surfaces and riding
            conditions should be checked before departure.
          </p>
          <div className="at-itinerary-table-head"><span>Day</span><span>Stage &amp; Highlights</span></div>
          <div className="at-programme">
            <nav className="at-programme-nav" aria-label="Itinerary stages">
              <ol>
                {itinerary.map((day) => (
                  <li key={day.day}><a href={`#itinerary-day-${day.day}`}>Day {day.day}</a></li>
                ))}
              </ol>
            </nav>
            <div className="at-itinerary-list">
              {itinerary.map((day) => (
                <article className="at-day" id={`itinerary-day-${day.day}`} key={day.day}>
                  <details className="at-stage" open>
                    <summary>
                      <span className="at-stage-index">Day {day.day}</span>
                      <span className="at-stage-heading">
                        <span className="at-stage-title">{day.title}</span>
                        <span className="at-stage-location">{day.location}</span>
                      </span>
                      <span className="at-stage-toggle" aria-hidden="true" />
                      <span className="at-stage-route-note">{day.riding}</span>
                    </summary>
                    <div className="at-day-content">
                      <dl className="at-day-stats">
                        <div><dt>Ride distance</dt><dd>{day.distance}</dd></div>
                        <div><dt>Elevation gain</dt><dd>{day.elevation}</dd></div>
                      </dl>
                      <p>{day.text}</p>
                      <div className="at-day-image"><img src={day.image} alt={day.title} loading="lazy" /></div>
                      <h4 className="at-day-agenda">What to expect</h4>
                      <ul>{day.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                    </div>
                  </details>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="at-section at-elevation-profile" id="elevation-profile" aria-labelledby="elevation-profile-heading">
        <div className="at-elevation-heading-wrap">
          <h2 id="elevation-profile-heading">Elevation Profile</h2>
          <p className="at-elevation-lead">Indicative day-by-day elevation chart generated from tour metrics. Hover over a point to see the day's ascent and distance.</p>
        </div>
        <div className="at-container"><div className="at-elevation-panel">
          {(() => {
            const numberFrom = (value) => {
              const text = String(value || "");
              const matches = [...text.matchAll(/[\d,.]+/g)].map((item) => Number(item[0].replace(/,/g, "")));
              if (!matches.length) return null;
              return matches.length > 1 && /\d\s*[-–—]\s*\d/.test(text) ? (matches[0] + matches[1]) / 2 : matches[0];
            };
            const stages = itinerary.map((day) => {
              const routeDay = day as { day: string | number; title: string; distance?: string; elevation?: string; elevationGain?: string; ascent?: string };
              return {
                day: String(routeDay.day),
                title: routeDay.title,
                distance: numberFrom(routeDay.distance),
                ascent: numberFrom(routeDay.elevation || routeDay.elevationGain || routeDay.ascent),
              };
            });
            const climbStages = stages.filter((stage) => stage.ascent !== null);
            const distanceStages = stages.filter((stage) => stage.distance !== null);
            const totalDistance = distanceStages.reduce((sum, stage) => sum + stage.distance, 0);
            const totalAscent = climbStages.reduce((sum, stage) => sum + stage.ascent, 0);
            const highestClimb = climbStages.length ? Math.max(...climbStages.map((stage) => stage.ascent)) : null;
            const lowestClimb = climbStages.length ? Math.min(...climbStages.map((stage) => stage.ascent)) : null;
            let coveredDistance = 0;
            const points = stages.map((stage, index) => {
              coveredDistance += stage.distance || 0;
              const x = totalDistance ? 80 + (coveredDistance / totalDistance) * 900 : 80 + (index / Math.max(stages.length - 1, 1)) * 900;
              const y = stage.ascent === null ? 240 : 245 - (stage.ascent / (highestClimb || 1)) * 190;
              return { ...stage, x: Math.min(980, x), y, index };
            });
            const plottedPoints = points.filter((point) => point.ascent !== null);
            const profileCoordinates = plottedPoints.map((point) => String(point.x) + "," + String(point.y)).join(" ");
            const areaCoordinates = "80,260 " + profileCoordinates + " 980,260";
            const chart = climbStages.length > 1 ? (
              <svg className="at-elevation-chart" viewBox="0 0 1000 300" role="img" aria-label="Indicative daily elevation gain over the tour distance">
                {[50, 120, 190, 260].map((y) => <line key={"h" + y} x1="80" y1={y} x2="980" y2={y} />)}
                {[260, 440, 620, 800].map((x) => <line key={"v" + x} className="at-elevation-vertical-grid" x1={x} y1="30" x2={x} y2="260" />)}
                <polygon className="at-elevation-area" points={areaCoordinates} />
                <polyline points={profileCoordinates} />
                {plottedPoints.map((point) => <circle key={point.day} cx={point.x} cy={point.y} r="5"><title>{"Day " + point.day + ": " + point.ascent + " m ascent" + (point.distance ? ", " + point.distance + " km" : "")}</title></circle>)}
                <text x="0" y="55">{highestClimb ? Math.round(highestClimb) + " m" : ""}</text>
                <text x="0" y="125">{highestClimb ? Math.round(highestClimb * .66) + " m" : ""}</text>
                <text x="0" y="195">{highestClimb ? Math.round(highestClimb * .33) + " m" : ""}</text>
                <text x="0" y="265">0 m</text>
                {[0, 1, 2, 3, 4, 5].map((tick) => <text key={tick} x={80 + tick * 180} y="292" textAnchor="middle">{totalDistance ? Math.round(totalDistance * tick / 5) + " km" : "Day " + Math.round(stages.length * tick / 5)}</text>)}
              </svg>
            ) : <p className="at-elevation-note">The itinerary does not yet include enough day-by-day elevation figures to draw a meaningful profile. Confirm route measurements with the final GPX track.</p>;
            return <>
              <div className="at-elevation-metrics">
                <div className="at-elevation-metric"><span>Total distance</span><strong>{totalDistance ? "≈ " + Math.round(totalDistance) + " km" : "To be confirmed"}</strong></div>
                <div className="at-elevation-metric"><span>Total ascent</span><strong>{climbStages.length ? "≈ " + Math.round(totalAscent) + " m" : "To be confirmed"}</strong></div>
                <div className="at-elevation-metric"><span>Highest daily gain</span><strong>{highestClimb !== null ? "≈ " + Math.round(highestClimb) + " m" : "To be confirmed"}</strong></div>
                <div className="at-elevation-metric"><span>Lowest daily gain</span><strong>{lowestClimb !== null ? "≈ " + Math.round(lowestClimb) + " m" : "To be confirmed"}</strong></div>
              </div>
              {chart}
              <p className="at-elevation-note">The line represents approximate daily climbing, not surveyed altitude. Figures are indicative where the itinerary uses estimates or ranges; check the final route file for exact measurements.</p>
            </>;
          })()}
        </div></div>
      </section>

      <section className="at-section" id="included">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">YOUR TRIP ARRANGEMENTS</span>
              <h2 className="at-heading">What Is Included in Your Gravel Tour?</h2>
            </div>
            <p>
              Final inclusions are confirmed in your
              booking proposal. Review the services
              listed below and check your personalised
              itinerary before confirming your trip.
            </p>
          </div>
          <div className="at-inclusions-grid">
            <div className="at-inclusion-card">
              <h3>Included</h3>
              <ul>
                {inclusions.map((item) => (
                  <li key={item}><span>+</span>{item}</li>
                ))}
              </ul>
            </div>
            <div className="at-inclusion-card">
              <h3>Not Included</h3>
              <ul>
                {exclusions.map((item) => (
                  <li key={item}><span>−</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="at-section at-prep-section" id="preparation">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">BEFORE YOU RIDE</span>
              <h2 className="at-heading">Preparing for Your Anti-Atlas Gravel Adventure</h2>
            </div>
            <p>
              Prepare your bicycle, fitness and
              equipment for four days of cycling
              through the varied roads and mountain
              landscapes around Tafraoute.
            </p>
          </div>
          <div className="at-prep-grid">
            {preparation.map((item) => (
              <article className="at-prep-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="at-section">
        <div className="at-container at-difficulty-grid">
          <div className="at-difficulty-image">
            <img src={images.cycling} alt="Gravel cycling through the mountain landscapes of Morocco" loading="lazy" />
          </div>
          <div>
            <span className="at-eyebrow">RIDE AT YOUR LEVEL</span>
            <h2 className="at-heading">Difficulty and Cycling Experience</h2>
            <p className="at-copy">
              This proposed four-day gravel adventure
              is best suited to intermediate cyclists
              with previous experience on gravel roads
              and mountain terrain. The programme
              includes approximately 170–200 km of
              riding and an estimated 2,600–3,650 m
              of total climbing.
            </p>
            <p className="at-copy">
              The second and third stages are the
              most demanding, with longer distances
              and significant elevation gain. Tell us
              about your cycling experience, the
              distances you normally ride and your
              preferred terrain so the final route can
              be matched to your ability.
            </p>
            <div className="at-difficulty-note">
              <strong>Important:</strong> Daily distances
              and elevation figures are estimates for
              itinerary planning. Final difficulty,
              actual mileage, climbing and road surfaces
              must be checked against the confirmed
              GPX tracks before booking.
            </div>
          </div>
        </div>
      </section>

      <section className="at-section at-packing-section" id="packing-list" aria-labelledby="packing-list-heading">
        <div className="at-container">
          <div className="at-packing-card">
            <h2 id="packing-list-heading"><span aria-hidden="true">♧ </span>Packing List</h2>
            <ul className="at-packing-list">
              <li>Cycling kit suited to the trip length and expected weather</li>
              <li>Helmet, padded gloves and comfortable cycling shoes</li>
              <li>Lightweight waterproof layer and warm layer for cool evenings</li>
              <li>Sunglasses, sunscreen and any personal medication</li>
              <li>Reusable water bottles or a hydration pack</li>
              <li>Small day bag and personal essentials</li>
            </ul>
            <p className="at-packing-note">Ask us about bike rental, e-bike charging and specialist equipment for your chosen route.</p>
          </div>
        </div>
      </section>

      <section className="at-section at-faq-section" id="faqs">
        <div className="at-container at-faq-layout">
          <div>
            <span className="at-eyebrow">GOOD TO KNOW</span>
            <h2 className="at-heading">Frequently Asked Questions</h2>
            <p className="at-copy">
              Find answers to common questions about
              the Anti-Atlas Gravel Discovery. Contact
              our team if you need more details before
              planning your journey.
            </p>
            <a className="at-text-link" href="/contact">Ask Us a Question →</a>
          </div>
          <div className="at-faq-list">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="at-section at-rider-reviews" id="rider-testimonials" aria-labelledby="rider-testimonials-heading">
        <div className="at-rider-reviews-inner">
          <div className="at-rider-reviews-heading"><h2 id="rider-testimonials-heading">What our riders say</h2><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span></div>
          <div className="at-rider-review-grid"><article className="at-rider-review-card">
              <div className="at-rider-review-source"><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span><a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor ↗</a></div>
              <span className="at-rider-review-quote" aria-hidden="true">“</span>
              <h3>Fun and beautiful!</h3>
              <blockquote>A three-day cycling trip with guide Abdul, with beautiful views, villages and local food. The reviewer highlighted the organisation from Marrakech pickup through to the end of the trip.</blockquote>
              <p className="at-rider-review-author"><strong>Trail674128</strong><span>· Apr 2026</span></p>
            </article>
            <article className="at-rider-review-card">
              <div className="at-rider-review-source"><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span><a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor ↗</a></div>
              <span className="at-rider-review-quote" aria-hidden="true">“</span>
              <h3>An authentic Atlas experience</h3>
              <blockquote>A week-long guided mountain bike tour through the Atlas Mountains was described as a fantastic, authentic experience, with excellent organisation from arrival through to departure.</blockquote>
              <p className="at-rider-review-author"><strong>catherine c</strong><span>· Apr 2026</span></p>
            </article>
            <article className="at-rider-review-card">
              <div className="at-rider-review-source"><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span><a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor ↗</a></div>
              <span className="at-rider-review-quote" aria-hidden="true">“</span>
              <h3>A great ride in the mountains</h3>
              <blockquote>The reviewer enjoyed a ride with Abdul and mentioned the mountain scenery and a stop along the route.</blockquote>
              <p className="at-rider-review-author"><strong>Stuart H</strong><span>· Dec 2025</span></p>
            </article></div>
          <p className="at-rider-reviews-note">These are concise summaries of rider reviews on TripAdvisor. Read the original reviews and latest ratings on <a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor</a>.</p>
        </div>
      </section>

      <section className="at-final-cta">
        <div className="at-final-image">
          <img src={images.final} alt="Gravel cycling landscape in southern Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR GRAVEL ADVENTURE STARTS HERE</span>
          <h2>Ready to Discover the Anti-Atlas by Gravel Bike?</h2>
          <p>
            Tell us your preferred dates, group size,
            cycling experience and bicycle requirements.
            We can discuss this four-day gravel adventure
            around Tafraoute, the Ameln Valley and
            Aït Mansour Gorge, and help plan an
            experience suited to your riding style.
          </p>
          <button className="at-button" type="button" popoverTarget="enquiry">Plan Your Gravel Adventure <span>→</span></button>
        </div>
      </section>

        </div>
      </div>

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Gravel Cycling Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to experience Morocco,
              from mountain gravel rides in the Atlas
              to remote journeys through southern
              landscapes and the Anti-Atlas region.
            </p>
          </div>
          <div className="at-related-grid">
            {relatedTours.map((tour) => (
              <article className="at-related-card" key={tour.title}>
                <a className="at-related-image" href={tour.href} aria-label={tour.title}>
                  <img src={tour.image} alt={tour.title} loading="lazy" />
                  <span className="at-related-badge">{tour.category}</span>
                </a>
                <div className="at-related-content">
                  <span className="at-eyebrow">{tour.category}</span>
                  <h3><a href={tour.href}>{tour.title}</a></h3>
                  <p>{tour.text}</p>
                  <div className="at-related-actions">
                    <a className="at-button" href={tour.href}>View Tour <span aria-hidden="true">→</span></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20anti%20atlas%20gravel%20discovery%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">Close <span aria-hidden="true">×</span></button>
        </div>
        <ContactEnquiryForm
          tourName="Anti-Atlas Gravel Discovery – 4 Days"
          destination="Anti-Atlas, southern Morocco"
          cyclingType="Gravel Cycling"
        />
      </div>

      <section className="at-section at-available-departures" id="available-departures" aria-labelledby="available-departures-heading">
        <div className="at-container at-available-departures-heading">
          <h2 id="available-departures-heading">Available Departures</h2>
          <a href="#overview-form">Ask about other dates <span aria-hidden="true">↗</span></a>
        </div>
        <div className="at-container at-available-departures-inner">
          <span className="at-available-departures-icon" aria-hidden="true">▦</span>
          <h3>Private Departures Available Year-Round</h3>
          <p>This tour can be arranged as a private departure on dates that suit your group. Share your preferred travel window and we’ll confirm availability and the best schedule for your ride.</p>
          <a className="at-available-departures-link" href="#overview-form">Request Custom Dates <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="at-section at-private-bike-offer" id="private-bike-tours" aria-labelledby="private-bike-offer-heading">
        <div className="at-private-bike-offer-inner">
          <h2 id="private-bike-offer-heading">Now Offering 100% Private Bike Tours</h2>
          <p className="at-private-bike-offer-lead">Ride Morocco on a trip planned around your own group, dates and cycling style. Contact us to discuss a private mountain bike, e-bike, gravel or road cycling experience.</p>
          <div className="at-private-bike-benefits"><article className="at-private-bike-benefit">
              <span className="at-private-bike-benefit-icon" aria-hidden="true">⌁</span>
              <strong>Personalised itineraries</strong><p>Discuss the terrain, distance and pace that suit your group.</p>
            </article>
            <article className="at-private-bike-benefit">
              <span className="at-private-bike-benefit-icon" aria-hidden="true">♙</span>
              <strong>Dedicated guide and support</strong><p>Ask about local guide and on-route support for your itinerary.</p>
            </article>
            <article className="at-private-bike-benefit">
              <span className="at-private-bike-benefit-icon" aria-hidden="true">▦</span>
              <strong>Flexible schedule</strong><p>Choose preferred dates and talk through the daily programme.</p>
            </article>
            <article className="at-private-bike-benefit">
              <span className="at-private-bike-benefit-icon" aria-hidden="true">♡</span>
              <strong>Privacy and comfort</strong><p>Ride with your own family, friends or cycling group.</p>
            </article>
            <article className="at-private-bike-benefit">
              <span className="at-private-bike-benefit-icon" aria-hidden="true">⚙</span>
              <strong>Bike and equipment planning</strong><p>Confirm bicycle type, sizing and equipment before travel.</p>
            </article></div>
          <a className="at-private-bike-offer-link" href="#overview-form">Plan a private bike tour <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <footer className="at-footer">
        <div className="at-container at-footer-main">
          <div className="at-footer-brand">
            <img src="/images/logo-mountain-bike-morocco-footer.png" alt="Mountain Bike Morocco" />
            <p>
              Discover Morocco by bike. Explore the Atlas Mountains,
              remote valleys and unforgettable landscapes with
              Mountain Bike Morocco.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="at-footer-links">
              <a href="/cycling-trips">All Cycling Tours</a>
              <a href="/cycling-trips/mtb">Mountain Bike Tours</a>
              <a href="/cycling-trips/e-mtb">E-MTB Tours</a>
              <a href="/cycling-trips/gravel">Gravel Cycling</a>
            </div>
          </div>
          <div>
            <h3>Destinations</h3>
            <div className="at-footer-links">
              <a href="/destinations">All Destinations</a>
              <a href="/destinations/atlas-mountains">Atlas Mountains</a>
              <a href="/destinations/imlil">Imlil</a>
              <a href="/destinations/marrakech">Marrakech</a>
            </div>
          </div>
          <div>
            <h3>Get in Touch</h3>
            <div className="at-footer-links">
              <a href="/about">About Us</a>
              <a href="/contact">Contact</a>
              <a href="/contact">Plan Your Trip</a>
              <a href="/cycling-trips">Explore Cycling Tours</a>
            </div>
          </div>
        </div>
        <div className="at-container at-footer-bottom">
          <span>© {2026} Mountain Bike Morocco. All rights reserved.</span>
          <span>Ride the Atlas. Feel the Freedom.</span>
        </div>
      </footer>
    </main>
  );
}



