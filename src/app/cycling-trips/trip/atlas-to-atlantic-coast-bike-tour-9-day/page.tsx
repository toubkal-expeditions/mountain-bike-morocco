import type { Metadata } from "next";
import { isValidElement, type ReactNode } from "react";
import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";


function renderTourHighlight(item: unknown): ReactNode {
  if (isValidElement(item)) return item;
  if (typeof item === "string" || typeof item === "number") return item;
  if (item && typeof item === "object") {
    const highlight = item as { title?: unknown; text?: unknown };
    if (typeof highlight.title === "string") {
      return (
        <>
          <strong>{highlight.title}</strong>
          {typeof highlight.text === "string" ? <> — {highlight.text}</> : null}
        </>
      );
    }
    if (typeof highlight.text === "string") return highlight.text;
  }
  return null;
}

export const metadata: Metadata = {
  title: "Atlas to Atlantic Coast Bike Tour Morocco – 9 Days | Mountain Bike Morocco",
  description:
    "Ride from Morocco’s Atlas Mountains to the Atlantic coast on a private nine-day cycling adventure. Discover mountain landscapes, traditional villages, changing terrain and coastal scenery.",
  alternates: { canonical: "/cycling-trips/trip/atlas-to-atlantic-coast-bike-tour-9-day" },
}

const images = {
  hero: "/images/atlantic-coast-cycling-tour-morocco.jpg",
  overview: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  atlas: "/images/mountain-bike-morocco-hero.jpg",
  valley: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  village: "/images/group-cycling-tour-morocco.jpg",
  cycling: "/images/gravel-cycling-morocco.jpg",
  trail: "/images/singletrack-mtb-atlas-mountains.jpg",
  coast: "/images/atlantic-coast-cycling-tour-morocco.jpg",
  final: "/images/atlantic-coast-cycling-tour-morocco.jpg",
}

const facts = [
  ["Tour format", "Private nine-day supported cycling journey"],
  ["Destination", "Atlas Mountains to Atlantic Coast"],
  ["Starting point", "Marrakech – agreed meeting point"],
  ["Main areas", "Imlil, Azzaden, Amizmiz, Imessouane and Essaouira"],
  ["Cycling style", "Mountain trails, roads and coastal routes"],
  ["Difficulty", "Moderate to challenging, adapted to the route"],
  ["Experience", "Cycling experience recommended"],
  ["Duration", "9 days / 8 nights"],
  ["Travel dates", "On request"],
];

const highlights = [
  { number: "01", title: "From the Atlas to the Ocean", text: "Cross Morocco from high mountain trails and remote valleys to the Atlantic coast, with landscapes changing every day." },
  { number: "02", title: "Singletrack and Village Paths", text: "Ride technical singletrack, mule paths and mountain descents through the Imlil, Azzaden and Amizmiz regions." },
  { number: "03", title: "Argan Country and Coastal Roads", text: "Leave the High Atlas for lower, drier mountains covered in argan trees before reaching the fishing village of Imessouane." },
  { number: "04", title: "A Complete Moroccan Journey", text: "Combine riding, local meals, family hospitality, medinas, hammams, beaches and the changing character of Morocco." },
];

const beyondTrail = [
  { title: "High Atlas villages", text: "Ride through Tacheddirt, Tamguist, Amssakrou and Azzaden villages linked by mountain paths and mule tracks." },
  { title: "Argan landscapes", text: "Continue west through lower, drier mountains covered in argan trees, gorges and open plateaus." },
  { title: "Atlantic swimming", text: "Reach Imessouane and the ocean, then follow the coast towards Sidi Kaouki and Essaouira." },
  { title: "Local hospitality", text: "Share tea with local families, stay in gîtes and riads, and discover Morocco beyond the riding itself." },
];

const itinerary = [
  { day: "1", title: "Arrive in Marrakech", location: "Airport · Marrakech Medina", distance: "0 km", elevation: "0 m", riding: "Airport transfer and bike fit", image: images.overview, text: "Transfer from the airport to the Marrakech medina and check in to the riad. Complete the bike fit and route briefing, then spend the afternoon exploring the souks and Jemaa el-Fnaa, just a short walk away. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.", details: ["Airport transfer to the medina", "Check in to the riad", "Bike fit and route briefing", "Free afternoon in the souks and Jemaa el-Fnaa", "Dinner · Riad in the Marrakech medina"] },
  { day: "2", title: "Into the Atlas: Imlil to Imi Oughlad", location: "Marrakech · Imlil · Tacheddirt · Imi Oughlad", distance: "≈ 36 km", elevation: "≈ 950 m gain · high point Imlil Pass 2,300 m", riding: "5–6 hours · high pass and technical singletrack", image: images.atlas, text: "Transfer to the Imlil valley and climb to a 2,300-metre pass, the highest point of the trip. From there, ride singletrack through Tacheddirt, Tamguist and Amssakrou, villages linked by mule paths with Toubkal behind you. Stop for lunch in a riverbed before a technical descent to Imi Oughlad. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Transfer from Marrakech to the Imlil valley", "Climb to the Imlil pass at 2,300 metres", "Ride singletrack through Tacheddirt, Tamguist and Amssakrou", "Lunch in a mountain riverbed", "Breakfast, lunch and dinner · Gîte in Imi Oughlad"] },
  { day: "3", title: "Imi Oughlad to the Azzaden Valley", location: "Imi Oughlad · Azzaden Valley", distance: "≈ 32 km", elevation: "≈ 850 m gain", riding: "5 hours · pass crossing, descents and technical singletrack", image: images.trail, text: "Start with a tough climb to a second pass, with the support vehicle available for an uplift if the group prefers to save energy. The pass opens into a sequence of technical singletrack descents and short climbs, with a stop at a village shop for cold drinks before reaching the gîte at 1,800 metres. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Climb from Imi Oughlad towards the second pass", "Optional uplift with the support vehicle", "Ride technical descents and short climbs", "Stop at a village shop for refreshments", "Breakfast, lunch and dinner · Gîte in the Azzaden Valley"] },
  { day: "4", title: "Azzaden to Amizmiz", location: "Azzaden Valley · Ouirgane · Amizmiz", distance: "≈ 38 km", elevation: "≈ 700 m gain", riding: "5–6 hours · village singletrack and gorge descent", image: images.valley, text: "Ride singletrack through a chain of villages, linking a series of 300–400-metre climbs with fast sections between them. Stop in a riverbed, cross the dam and finish with a memorable gorge descent into Amizmiz. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Leave the Azzaden Valley after breakfast", "Ride singletrack through mountain villages", "Complete repeated 300–400-metre climbs", "Break in a riverbed and cross the dam", "Breakfast, lunch and dinner · Gîte near Amizmiz"] },
  { day: "5", title: "West to Imouzzer Ida Outanane", location: "Amizmiz · Imouzzer Ida Outanane", distance: "≈ 40 km", elevation: "≈ 750 m gain", riding: "5–6 hours · traverse, riverbed and technical ascent", image: images.village, text: "Ride west through lower and drier mountain country. Morning climbs and a traverse lead to a long singletrack descent, a riverbed crossing and a technical ascent into new terrain covered in argan trees. Imouzzer sits above a gorge with waterfalls below. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Climb out of Amizmiz after breakfast", "Traverse the changing mountain landscape", "Ride a long singletrack descent", "Cross the riverbed and climb into argan country", "Breakfast, lunch and dinner · Guesthouse in Imouzzer Ida Outanane"] },
  { day: "6", title: "Down to the Ocean at Imessouane", location: "Imouzzer · Targant Valley · Imessouane", distance: "≈ 55 km", elevation: "≈ 450 m gain", riding: "5 hours · waterfalls, plateaus and coastal approach", image: images.cycling, text: "Follow a quiet road past the waterfalls before dropping into the Targant Valley. Cross high plateaus where goat herds move through argan trees, then ride west until the horizon changes from mountains to ocean. Arrive in Imessouane, a fishing village and surf point, with time for a swim. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Leave Imouzzer after breakfast", "Ride past the waterfalls and into the Targant Valley", "Cross high plateaus and argan country", "Reach the Atlantic Ocean at Imessouane", "Breakfast, lunch and dinner · Guesthouse in Imessouane"] },
  { day: "7", title: "The Coast to Essaouira", location: "Imessouane · Sidi Kaouki · Essaouira", distance: "≈ 45 km", elevation: "≈ 300 m gain", riding: "4–5 hours · coastal roads and inland lanes", image: images.final, text: "Ride the coast in the morning before turning inland through low hills, villages and terraced almond fields. Return to the shore at Sidi Kaouki for a swim and picnic on the beach, then take a short transfer into Essaouira for an evening in the medina. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Morning coastal ride from Imessouane", "Ride inland through villages and almond terraces", "Return to the coast at Sidi Kaouki", "Swim and picnic on the beach", "Breakfast, lunch and dinner · Riad in the Essaouira medina"] },
  { day: "8", title: "Essaouira and Back to Marrakech", location: "Essaouira · Marrakech", distance: "0 km", elevation: "0 m", riding: "Free morning and return transfer", image: images.coast, text: "Enjoy a free morning in Essaouira to explore the medina, ramparts, fishing port and beach. In the afternoon, drive back to Marrakech, with time for the Bahia Palace and a final evening at Jemaa el-Fnaa. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.", details: ["Free morning in Essaouira", "Explore the medina, ramparts and fishing port", "Optional beach time", "Afternoon transfer back to Marrakech", "Breakfast and dinner · Riad in the Marrakech medina"] },
  { day: "9", title: "Departure", location: "Marrakech · Airport", distance: "0 km", elevation: "0 m", riding: "Airport transfer", image: images.final, text: "Enjoy breakfast before an airport transfer arranged to suit your flight. The Atlas to Atlantic Coast journey ends in Marrakech. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.", details: ["Breakfast at the riad", "Final packing and departure arrangements", "Airport transfer to suit your flight", "End of the cycling journey"] },
];

const inclusions = ["Trip planning and route coordination", "Local cycling guide and trail support as specified in your proposal", "Eight nights of accommodation according to your confirmed package", "Meals explicitly listed in your confirmed itinerary", "Support vehicle and transfers specified in your proposal", "Luggage assistance where included", "Bike fit, route briefing and on-trip coordination", "Local activity arrangements described in the programme"];
const exclusions = ["International flights and airport services", "Travel insurance and emergency assistance cover", "Bicycle and personal cycling equipment unless agreed", "Meals and drinks not specified in the itinerary", "Personal expenses and tips", "Additional nights and transfers not included", "Services not specifically listed in your confirmed booking"];
const preparation = [
  { title: "Prepare for Mixed Terrain", text: "This journey combines mountain singletrack, village paths, paved roads and coastal routes. Bring a bicycle and setup suited to the confirmed programme." },
  { title: "Clothing and Protection", text: "Pack a helmet, gloves, cycling glasses, comfortable riding clothing, footwear, sun protection, warm layers and a light waterproof jacket." },
  { title: "Fitness and Riding Experience", text: "Prepare for several consecutive days with climbs, technical descents and long coastal stages. Share your experience so the guide can plan the right pace." },
  { title: "Travel Essentials", text: "Bring hydration capacity, personal medication, a small repair kit and swimwear for the Atlantic coast. Accommodation and meals follow the confirmed itinerary." },
];
const faqs = [
  { q: "How long is the Atlas to Atlantic Coast Bike Tour?", a: "The journey is planned over nine days and eight nights, starting in Marrakech, crossing the High Atlas and finishing with the Atlantic coast and Essaouira." },
  { q: "How much riding is planned each day?", a: "The riding stages are approximately 36 km, 32 km, 38 km, 40 km, 55 km and 45 km. Days 1, 8 and 9 are transfer, free-time or departure days. The planned riding total is approximately 246 km." },
  { q: "What type of bicycle is used?", a: "The route is designed around a suitable mountain, gravel or adventure bicycle, depending on the confirmed trail and road sections. Bicycle and rental arrangements are confirmed in your proposal." },
  { q: "Do I need previous mountain biking experience?", a: "Previous mountain biking or cycling experience is recommended. The route includes technical singletrack, climbs, riverbeds and longer coastal stages. The guide adapts the pace and support to the group." },
  { q: "Are the daily distances fixed?", a: "The figures shown are planned route targets. Final distances and elevation can change slightly with weather, trail access, road conditions, transfers and group pace." },
  { q: "Are accommodation, meals and transfers included?", a: "The programme includes the accommodation and meals listed in the itinerary when confirmed in your proposal. Transfers, luggage support and bicycle arrangements are also detailed before booking." },
  { q: "Can the nine-day itinerary be customised?", a: "Yes. Travel dates, riding level, route style, accommodation preferences, bicycle setup, support services and optional rest days can be discussed before booking." },
];
const relatedTours = [
  { category: "E-MTB ADVENTURE", title: "Atlas Mountains e-MTB Tours – Flexible Duration", text: "Build a private electric mountain bike journey around your dates, riding level and preferred route length.", image: "/images/atlas-mountains-ebike-tour.jpg", href: "/cycling-trips/trip/atlas-mountains-emtb-tours-flexible-duration" },
  { category: "ENDURO MTB ADVENTURE", title: "Atlas Mountains Enduro Tour – 3 Days", text: "Discover technical sections, natural singletrack and rewarding descents in the High Atlas.", image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg", href: "/cycling-trips/trip/atlas-mountains-enduro-tour-3-day" },
  { category: "ATLAS CYCLING EXPERIENCE", title: "Atlas Mountains Cycling Tour – 6 Days", text: "Ride through Imlil, Azzaden, Ouirgane and Amizmiz on a private multi-day mountain cycling journey.", image: "/images/atlas-mountains-cycling-tour-morocco.jpg", href: "/cycling-trips/trip/atlas-mountains-cycling-tour-6-day" },
];

export default function AtlasToAtlanticCoastBikeTour9DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Cyclists riding from Morocco’s Atlas Mountains to the Atlantic coast" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">PRIVATE GUIDED CYCLING · ATLAS TO ATLANTIC · MOROCCO</span>
            <h1>Atlas to Atlantic Coast Bike Tour</h1>
            <p className="at-landscape-lead">Nine days from Marrakech and the High Atlas to Imessouane, Essaouira and the Atlantic Ocean.</p>
            <p className="at-hero-description">
              Travel from Marrakech into the High Atlas and continue west through
              mountain villages, argan country and coastal roads on a private nine-day
              cycling journey with local support.
            </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="9 Days">
          <strong>9</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Atlas to Atlantic Coast Bike Tour</h2>
          <div className="at-trip-proof"><span>Atlas Mountains to Atlantic Coast</span>
              <span>Mountain trails, roads and coastal routes</span>
              <span>Private nine-day supported cycling journey</span></div>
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
                <div><span>Destination</span><strong>Atlas Mountains to Atlantic Coast</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>9 days / 8 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Moderate to challenging, adapted to the route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private nine-day supported cycling journey</strong></div>
              </div></div>
            </section>
            <section className="at-tour-highlights-card" aria-labelledby="tour-highlights-heading">
              <h2 id="tour-highlights-heading">Tour Highlights</h2>
              <ul>{highlights.map((item, index) => (
                <li key={index}>
                  <span className="at-tour-highlight-check" aria-hidden="true">✓</span>
                  <span>{renderTourHighlight(item)}</span>
                </li>
              ))}</ul>
            </section>
            <div className="at-overview-copy-card"><h2>About This Tour</h2><p className="at-copy">
                    This nine-day cycling journey connects Marrakech with Imlil, Azzaden,
                    Amizmiz, Imouzzer Ida Outanane, Imessouane and Essaouira.
                  </p>
<p className="at-copy">
                    Follow selected singletrack routes, mountain roads, riverbeds and coastal lanes.
                    Each stage reveals a different landscape, from Toubkal views and argan trees to beaches and
                    the Atlantic horizon.
                  </p>
<p className="at-copy">
                    The itinerary includes approximately 246 km of riding across six riding stages,
                    with transfers and free time built into the journey.
                  </p>
<p className="at-copy">
                    Begin in Marrakech, cross the High Atlas and continue west through argan country
                    to Imessouane and Essaouira before returning to the city.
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
            <ContactEnquiryForm tourName={"Atlas to Atlantic Coast Bike Tour"} destination={"Atlas Mountains to Atlantic Coast"} cyclingType={"Mixed Cycling Tour"} />
          </aside>
        </div>
      </section>











      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">NINE DAYS IN MOROCCO</span>
              <h2 className="at-heading">Atlas to Atlantic Coast Bike Tour Itinerary</h2>
            </div>
            <p>
              Nine days connecting Marrakech,
              the High Atlas, argan country,
              Imessouane and Essaouira.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary below gives the planned route, approximate riding distance and elevation
            gain for each day. The six riding stages total approximately 246 km, with transfers
            and free time in Marrakech and Essaouira built into the journey.
          </p>
          <div className="at-itinerary-table-head"><span>Day</span><span>Stage &amp; Highlights</span></div>
          <div className="at-programme">
            <nav className="at-programme-nav" aria-label="Itinerary stages">
              <ol>
                {itinerary.map((day) => (
                  <li key={day.day}>
                    <a href={`#itinerary-day-${day.day}`}>Day {day.day}</a>
                  </li>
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
                      <ul>{day.details.map((detail) => <li key={detail}>{renderTourHighlight(detail)}</li>)}</ul>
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
            const numberFrom = (value: string | number | null | undefined) => {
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
            const totalDistance = distanceStages.reduce((sum, stage) => sum + (stage.distance ?? 0), 0);
            const totalAscent = climbStages.reduce((sum, stage) => sum + (stage.ascent ?? 0), 0);
            const highestClimb = climbStages.length ? Math.max(...climbStages.map((stage) => stage.ascent ?? 0)) : null;
            const lowestClimb = climbStages.length ? Math.min(...climbStages.map((stage) => stage.ascent ?? 0)) : null;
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
              {renderTourHighlight(chart)}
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
              <h2 className="at-heading">What Is Included in Your Atlas to Atlantic Coast Tour?</h2>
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
                  <li key={item}><span>+</span>{renderTourHighlight(item)}</li>
                ))}
              </ul>
            </div>
            <div className="at-inclusion-card">
              <h3>Not Included</h3>
              <ul>
                {exclusions.map((item) => (
                  <li key={item}><span>−</span>{renderTourHighlight(item)}</li>
                ))}
              </ul>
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
              the Atlas to Atlantic Coast Bike Tour. Contact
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



        </div>
      </div>



<section className="at-final-cta">
        <div className="at-final-image">
          <img src={images.final} alt="Atlas High Atlas village cycling landscape in Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR ATLAS TO ATLANTIC ADVENTURE STARTS HERE</span>
          <h2>Ready to Ride from the Atlas to the Ocean?</h2>
          <p>
            Tell us your preferred dates, group size,
            cycling experience and bicycle requirements.
            We can organise this nine-day guided cycling
            adventure around your group, riding level and
            preferred equipment.
          </p>
          <a className="at-button" href="/contact">Plan Your Atlas to Atlantic Tour <span>→</span></a>
        </div>
      </section>

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <h2 className="at-heading">More Cycling Adventures in Morocco</h2>
            </div>
          </div>
          <div className="cycling-home__tour-grid cycling-home__tour-grid--related">
        {relatedTours.map((tour) => (
          <article className="cycling-home__tour-card" key={tour.title}>
            <a className="cycling-home__tour-image" href={tour.href} aria-label={tour.title}>
              <img src={tour.image} alt={tour.title} loading="lazy" />
              <span className="cycling-home__tour-badge">{tour.category}</span>
              <span className="cycling-home__tour-local">Local Guides</span>
            </a>
            <div className="cycling-home__tour-content">
              <h3><a href={tour.href}>{tour.title}</a></h3>
              <p>{tour.text}</p>
              <div className="cycling-home__tour-included">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3.2 3.2L15 6.8" /></svg>
                <span>Guided Cycling Experience</span>
              </div>
              <div className="cycling-home__tour-bottom">
                <div className="cycling-home__tour-info">
                  <span className="cycling-home__tour-info-label">TOUR TYPE</span>
                  <strong>{tour.category}</strong>
                  <span className="cycling-home__tour-info-duration">Ask us about dates and duration</span>
                </div>
                <div className="cycling-home__tour-actions">
                  <a className="cycling-home__tour-contact" href="/contact" aria-label={`Contact us about ${tour.title}`}>
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" /><path d="M9 9.2c.5 2 1.8 3.3 3.8 4" /></svg>
                  </a>
                  <a className="cycling-home__tour-view" href={tour.href}><span>View Tour</span><span className="cycling-home__tour-arrow" aria-hidden="true">→</span></a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
        </div>
      </section>

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20to%20atlantic%20coast%20bike%20tour%209%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">Close <span aria-hidden="true">×</span></button>
        </div>
        <ContactEnquiryForm
          tourName="Atlas to Atlantic Coast Bike Tour – 9 Days"
          destination="Atlas Mountains and Atlantic Coast, Morocco"
          cyclingType="Cycling"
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
              <a href="/cycling-trips/e-mtb">Cycling Tours</a>
              <a href="/cycling-trips/e-mtb">Guided Cycling</a>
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20to%20atlantic%20coast%20bike%20tour%209%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}
