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
  title:
    "Guided Atlas Mountains Cycling Tour – 6 Days",
  description:
    "Discover the High Atlas Mountains on a 6-day cycling tour in Morocco.",
  alternates: {
    canonical: "/cycling-trips/trip/atlas-mountains-cycling-tour-6-day",
  },
};

const images = {
  hero: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  overview: "/images/mountain-bike-morocco-hero.jpg",
  imlil: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  valley: "/images/singletrack-mtb-atlas-mountains.jpg",
  village: "/images/group-cycling-tour-morocco.jpg",
  ouirgane: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  cycling: "/images/singletrack-mtb-atlas-mountains.jpg",
  final: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
};

const facts = [
  ["Duration", "6 days / 5 nights"],
  ["Destination", "High Atlas Mountains, Morocco"],
  ["Starting point", "Marrakech"],
  ["Main areas", "Imlil, Azzaden Valley, Ouirgane and Amizmiz"],
  ["Cycling style", "Mountain roads and rural tracks"],
  ["Difficulty", "Intermediate, adapted to the selected route"],
  ["Experience", "Suitable for cyclists with appropriate fitness"],
  ["Tour format", "Private supported cycling tour"],
  ["Best season", "Spring and autumn"],
];

const highlights = [
  {
    number: "01",
    title: "Discover the High Atlas",
    text: "Ride into the spectacular mountain landscapes south of Marrakech, where traditional villages, dramatic peaks and winding mountain routes define the experience.",
  },
  {
    number: "02",
    title: "Explore the Imlil Valley",
    text: "Discover the remarkable scenery around Imlil, a traditional mountain village surrounded by terraced fields, stone houses and the towering peaks of the High Atlas.",
  },
  {
    number: "03",
    title: "Ride through Azzaden Valley",
    text: "Explore the spectacular Azzaden Valley, with its red-earth Berber villages, walnut groves, traditional mountain paths and impressive views of the High Atlas.",
  },
  {
    number: "04",
    title: "Discover Ouirgane and Amizmiz",
    text: "Ride through the contrasting landscapes around Ouirgane and Amizmiz, discovering olive groves, rural villages, mountain tracks and peaceful valleys.",
  },
];

const beyondTrail = [
  {
    title: "Amazigh village life",
    text: "Discover traditional mountain settlements and experience the architecture, hospitality and everyday culture of communities in the High Atlas.",
  },
  {
    title: "Mountain landscapes",
    text: "Travel through a changing landscape of terraced fields, rocky slopes, mountain passes and beautiful valley viewpoints.",
  },
  {
    title: "Local traditions",
    text: "Enjoy opportunities to discover local food, traditional hospitality and the cultural heritage of the mountain communities.",
  },
  {
    title: "Life in the valleys",
    text: "See how local communities live and work in the mountains, surrounded by orchards, irrigation channels and terraced agricultural land.",
  },
];

const itinerary = [
  { day: "1", title: "Marrakech arrival", location: "Marrakech", distance: "0 km", elevation: "0 m", riding: "Arrival and bike preparation", image: images.overview, text: "Arrive in Marrakech and meet the local cycling team. Settle into your accommodation, review the six-day programme and check the bicycle and equipment before the High Atlas stages begin. Depending on your arrival time, enjoy a first walk through the Medina and a welcome briefing with the guide. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.", details: ["Airport welcome and transfer", "Check in to the accommodation", "Meet the cycling team", "Review the route and daily logistics", "Check bicycle and personal equipment"] },
  { day: "2", title: "Marrakech to Imlil – Into the High Atlas", location: "Marrakech · Asni · Imlil", distance: "≈ 18 km", elevation: "≈ 400 m", riding: "Introductory Atlas cycling stage", image: images.imlil, text: "Leave Marrakech and travel towards Imlil in the High Atlas. After the landscape changes from the plains to mountain foothills and traditional villages, prepare the bicycles and complete an introductory ride around the Imlil Valley. The stage is designed to settle into the altitude and terrain before the longer route through Azzaden. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Breakfast and departure from Marrakech", "Travel into the High Atlas", "Discover Imlil and its traditional villages", "Complete the introductory valley ride", "Dinner and overnight in Imlil"] },
  { day: "3", title: "Imlil to Ouirgane via Azzaden Valley", location: "Imlil · Azzaden Valley · Ouirgane", distance: "≈ 42 km", elevation: "≈ 950 m", riding: "Mountain climbs, village tracks and descents", image: images.valley, text: "Ride from Imlil towards the spectacular Azzaden Valley, following mountain routes through traditional villages, terraced farmland and walnut groves. The stage includes a sustained climb and rewarding descents before continuing along rural tracks towards Ouirgane. Stop for a traditional lunch and scenic regrouping breaks along the route. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Depart from Imlil after breakfast", "Ride through Amazigh mountain villages", "Climb towards the Azzaden Valley", "Follow rural tracks and scenic descents", "Enjoy lunch and arrive in Ouirgane"] },
  { day: "4", title: "Ouirgane to Amizmiz Valley", location: "Ouirgane · Amizmiz Valley", distance: "≈ 40 km", elevation: "≈ 650 m", riding: "Rural tracks and rolling valley roads", image: images.ouirgane, text: "Continue from Ouirgane towards the Amizmiz Valley through the quieter landscapes of the Atlas foothills. Ride between olive groves, agricultural terraces and traditional villages on a mix of mountain roads and rural tracks. The day combines rolling riding with occasional climbs and broad valley viewpoints before reaching Amizmiz. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Breakfast and departure from Ouirgane", "Cycle through villages and olive groves", "Ride the rural tracks between valleys", "Stop at scenic viewpoints and regrouping points", "Arrive in the Amizmiz Valley"] },
  { day: "5", title: "Amizmiz Valley Loop and Return to Marrakech", location: "Amizmiz Valley · Marrakech", distance: "≈ 28 km", elevation: "≈ 550 m", riding: "Final loop ride and return transfer", image: images.cycling, text: "Enjoy a final loop through the Amizmiz Valley, combining traditional villages, agricultural terraces, mountain tracks and views across the Atlas foothills. After the ride and a final lunch, return to the accommodation to freshen up before the afternoon transfer to Marrakech. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Breakfast and preparation for the final ride", "Complete the Amizmiz Valley loop", "Discover villages and Atlas foothill landscapes", "Enjoy the final cycling stage and lunch", "Transfer from Amizmiz to Marrakech"] },
  { day: "6", title: "Departure", location: "Marrakech · Airport", distance: "0 km", elevation: "0 m", riding: "Departure arrangements", image: images.final, text: "Enjoy breakfast and your remaining time in Marrakech before the airport or onward transfer. The six-day Atlas Mountains Cycling Tour ends with the arrangements confirmed in your booking. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.", details: ["Breakfast at the accommodation", "Free time depending on the flight schedule", "Transfer to Marrakech Menara Airport if included", "End of the cycling adventure"] },
];

const inclusions = [
  "Trip planning and route coordination",
  "Local cycling support as agreed in your itinerary",
  "Accommodation specified in your final proposal",
  "Meals explicitly listed in your confirmed itinerary",
  "Support vehicle and transfers specified in your proposal",
  "Luggage assistance where included in your arrangements",
  "On-trip coordination and practical assistance",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Bicycle and personal cycling equipment unless agreed",
  "Meals and drinks not specified in the itinerary",
  "Personal expenses and tips",
  "Additional nights and transfers not included in your proposal",
  "Services not specifically listed in your confirmed booking",
];

const preparation = [
  {
    title: "Choose the right bicycle",
    text: "Bring a well-maintained bicycle suitable for the confirmed route. A mountain bike, gravel bike or touring bicycle may be appropriate depending on the road surfaces and tracks selected for your trip. Discuss rental options and equipment with the team before travelling.",
  },
  {
    title: "Clothing and protection",
    text: "Pack a suitable helmet, gloves, cycling clothing, sunglasses and comfortable riding shoes. Mountain temperatures can change throughout the day, so bring warm layers and a lightweight windproof or waterproof jacket.",
  },
  {
    title: "Fitness and riding experience",
    text: "Prepare for several consecutive days of cycling. Your fitness should match the daily distances, elevation gain and terrain of the final agreed route. Share your riding experience with the team so the programme can be planned appropriately.",
  },
  {
    title: "Personal essentials",
    text: "Bring sun protection, reusable water bottles or a hydration system, personal medication and any preferred cycling nutrition. A small personal repair kit is also useful.",
  },
];

const faqs = [
  {
    q: "How long is the Atlas Mountains Cycling Tour?",
    a: "The tour is planned over six days and five nights, starting and finishing in Marrakech and exploring the High Atlas Mountains through Imlil, Azzaden Valley, Ouirgane and Amizmiz.",
  },
  {
    q: "Where does the cycling tour start?",
    a: "The tour starts in Marrakech. From the city, you travel towards Imlil and the High Atlas Mountains, where the main cycling experience takes place.",
  },
  {
    q: "Which places will we discover?",
    a: "The programme connects Marrakech, Imlil, the spectacular Azzaden Valley, Ouirgane and Amizmiz Valley. The journey includes mountain roads, rural tracks, traditional villages and beautiful valley scenery.",
  },
  {
    q: "Is this tour suitable for beginners?",
    a: "Suitability depends on the final route, daily distances, elevation and terrain. Contact us with details of your cycling experience and fitness so we can discuss an appropriate programme.",
  },
  {
    q: "What type of bicycle should I bring?",
    a: "The most suitable bicycle depends on the confirmed route and surfaces. A mountain bike or gravel bike may be appropriate for different versions of the trip. Discuss your equipment and rental possibilities with the team before travelling.",
  },
  {
    q: "Is a support vehicle available?",
    a: "The tour can be planned with support arrangements. The availability of a support vehicle, luggage assistance and transfers will be specified in your final trip proposal.",
  },
  {
    q: "When is the best time to visit the Atlas Mountains?",
    a: "Spring and autumn are generally suitable periods for cycling in the High Atlas. Conditions can vary with altitude, so the best dates depend on your preferred route and riding experience.",
  },
  {
    q: "Can I customise the itinerary?",
    a: "Yes. This private cycling experience can be discussed around your dates, group size, preferred riding style and fitness level. Daily distances, routes and arrangements can be agreed before booking.",
  },
];

const relatedTours = [
  {
    category: "MOUNTAIN BIKE ADVENTURE",
    title: "Atlas Singletrack Mountain Bike Tour",
    text: "Discover mountain trails and spectacular singletrack in the High Atlas.",
    image: images.cycling,
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
  {
    category: "E-BIKE EXPERIENCE",
    title: "Atlas Mountains E-Bike Tour",
    text: "Explore the mountain valleys on a separate guided electric mountain-bike adventure.",
    image: images.imlil,
    href: "/cycling-trips/trip/atlas-mountains-e-bike-tour-4-day",
  },
  {
    category: "MOUNTAIN ADVENTURE",
    title: "Atlas Enduro MTB Tour",
    text: "Discover a more trail-focused mountain biking experience in Morocco.",
    image: images.valley,
    href: "/cycling-trips/trip/atlas-enduro-mtb-tour-5-day",
  },
];

export default function AtlasMountainsCyclingTour6DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour atlas-mountains-six-day">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Cyclists riding through Morocco’s High Atlas Mountains" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">PRIVATE GUIDED CYCLING · MARRAKECH & HIGH ATLAS</span>
            <h1>Atlas Mountains Cycling Tour</h1>
            <p className="at-landscape-lead">Six days of Imlil, Azzaden, Ouirgane and Amizmiz cycling.</p>
            <p className="at-hero-description">
              Travel from Marrakech into the Atlas Mountains and ride selected
              mountain roads, rural tracks and valley routes on a fully supported
              five-day guided cycling journey.
            </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="6 Days">
          <strong>6</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Atlas Mountains Cycling Tour</h2>
          <div className="at-trip-proof"><span>High Atlas Mountains, Morocco</span>
              <span>Mountain roads and rural tracks</span>
              <span>Private supported cycling tour</span></div>
        </div>
        <div className="at-trip-actions">
          <span className="at-trip-save" aria-hidden="true">♡</span>
          <a className="at-trip-action" href="#itinerary">Customise Trip</a>
          <a className="at-trip-action at-trip-action-primary" href="#overview-form">Reserve Now <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <nav className="atlas-section-nav" aria-label="Tour sections">
        <div className="at-container atlas-section-nav-inner">
          <a href="#overview">Overview</a>
          <a href="#itinerary">Day by day</a>
          <a href="#route">The route</a>
          <a href="#dates-prices">Dates &amp; prices</a>
          <a href="#included">Included</a>
          <a href="#faqs">FAQs</a>
        </div>
      </nav>

      <div className="at-container at-tour-body">
        <div className="at-tour-detail">

          <section className="at-section at-summary-section at-overview-v2" id="overview">
        <div className="at-container at-overview-v2-grid">
          <div className="at-overview-v2-main">
            <section className="at-tour-information-card" aria-labelledby="tour-information-heading">
              <h2 id="tour-information-heading">Tour Information</h2>
              <div className="at-tour-information-grid"><div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">⌖</span>
                <div><span>Destination</span><strong>High Atlas Mountains, Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>6 days / 5 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Intermediate, adapted to the selected route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Mountain roads and rural tracks</strong></div>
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
                    The Atlas Mountains Cycling Tour is a six-day guided cycling experience
                    connecting Marrakech with Imlil, Azzaden Valley, Ouirgane and Amizmiz
                    through mountain roads, rural tracks and traditional villages.
                  </p>
<p className="at-copy">
                    Follow selected cycling routes through the High Atlas and traditional villages.
                    Each stage reveals a different landscape, with route support and a pace
                    matched to your experience and the confirmed itinerary.
                  </p>
<p className="at-copy">
                    The itinerary includes approximately 128 km of riding and 2,550 m of
                    elevation gain across four riding stages.
                  </p>
<p className="at-copy">
                    Begin in Marrakech, travel into the Atlas and spend four riding stages through
                    Imlil, Azzaden, Ouirgane and Amizmiz before returning to Marrakech.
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
            <ContactEnquiryForm tourName={"Atlas Mountains Cycling Tour"} destination={"High Atlas Mountains, Morocco"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>











      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">SIX DAYS IN MOROCCO</span>
              <h2 className="at-heading">Atlas Mountains Cycling Tour Itinerary</h2>
            </div>
            <p>
              Six days connecting Marrakech with
              Imlil, Azzaden, Ouirgane, Amizmiz
              and the High Atlas villages.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary below gives the planned route, approximate riding distance and elevation
            gain for each day. Days 1 and 6 are dedicated to arrival and departure. The four
            riding stages total approximately 128 km with 2,550 m of elevation gain.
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

      <section className="atlas-expedition-route" id="route" aria-labelledby="route-heading">
        <div className="at-container">
          <div className="atlas-expedition-section-heading">
            <div>
              <span className="at-eyebrow">THE ROUTE</span>
              <h2 id="route-heading">From Marrakech into the High Atlas</h2>
            </div>
            <p>Four riding stages connect Imlil, Azzaden, Ouirgane and Amizmiz. Your guide confirms the final route and riding surfaces with the group before departure.</p>
          </div>
          <div className="atlas-route-board">
            <div className="atlas-route-map" role="img" aria-label="Illustrative route from Marrakech through Imlil, Azzaden Valley, Ouirgane and Amizmiz">
              <span className="atlas-route-place atlas-route-marrakech">Marrakech</span>
              <span className="atlas-route-place atlas-route-imlil">Imlil</span>
              <span className="atlas-route-place atlas-route-azzaden">Azzaden</span>
              <span className="atlas-route-place atlas-route-ouirgane">Ouirgane</span>
              <span className="atlas-route-place atlas-route-amizmiz">Amizmiz</span>
              <svg viewBox="0 0 760 420" aria-hidden="true" focusable="false">
                <path className="atlas-route-contour" d="M24 80 C120 45 173 105 236 80 S356 94 402 146 S480 229 559 197 S662 225 728 330" />
                <path className="atlas-route-line" d="M90 78 C180 118 190 194 294 173 S363 254 455 277 S581 247 654 323" />
                <circle cx="90" cy="78" r="9" /><circle cx="294" cy="173" r="9" /><circle cx="455" cy="277" r="9" /><circle cx="654" cy="323" r="9" />
              </svg>
              <span className="atlas-route-note">Illustrative route · final GPX shared before departure</span>
            </div>
            <div className="atlas-route-profile">
              <div className="atlas-route-profile-head"><span>RIDE PROFILE</span><strong>≈ 128 km · ≈ 2,550 m</strong></div>
              <svg viewBox="0 0 520 220" role="img" aria-label="Illustrative elevation profile">
                <defs><linearGradient id="atlasProfileFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#d49a37" stopOpacity=".42"/><stop offset="1" stopColor="#d49a37" stopOpacity=".04"/></linearGradient></defs>
                <path className="atlas-profile-area" d="M24 194 L24 170 C78 160 81 105 140 132 S198 50 250 105 S317 67 356 112 S407 79 474 34 L496 194 Z" />
                <path className="atlas-profile-line" d="M24 170 C78 160 81 105 140 132 S198 50 250 105 S317 67 356 112 S407 79 474 34" />
                {[24, 140, 250, 356, 474].map((x) => <line key={x} x1={x} y1="20" x2={x} y2="194" />)}
                <text x="24" y="212">Marrakech</text><text x="200" y="212">Imlil</text><text x="360" y="212">Ouirgane</text><text x="456" y="212">Amizmiz</text>
              </svg>
              <p>Daily climbing is planned around the group’s pace. Exact gradients and surfaces are confirmed in the final route file.</p>
            </div>
          </div>
          <div className="atlas-route-rider-image"><img src={images.cycling} alt="Cyclists riding a High Atlas mountain track" loading="lazy" /></div>
        </div>
      </section>

      <section className="atlas-dates-section" id="dates-prices" aria-labelledby="dates-prices-heading">
        <div className="at-container">
          <div className="atlas-expedition-section-heading">
            <div><span className="at-eyebrow">DATES &amp; PRICES</span><h2 id="dates-prices-heading">Plan your Atlas departure</h2></div>
            <p>This is a private guided tour, so you choose the dates that suit your group. We confirm availability, accommodation and the final price in a personalised proposal.</p>
          </div>
          <div className="atlas-dates-card">
            <div className="atlas-dates-row atlas-dates-header"><span>DEPARTURE</span><span>TRIP STYLE</span><span>STATUS</span><span>PRICE</span><span /></div>
            <div className="atlas-dates-row"><strong>Your preferred dates</strong><span>Private guided · 6 days</span><b className="atlas-status">On request</b><strong>Price on request</strong><a href="#overview-form">Ask for dates</a></div>
          </div>
          <div className="atlas-booking-strip"><div><span className="atlas-booking-icon">↗</span><div><strong>How booking works</strong><p>Send your dates, group size and riding experience. We reply with a clear itinerary, availability and a transparent quote before you decide.</p></div></div><a className="at-button" href="#overview-form">Check availability</a></div>
        </div>
      </section>

      <section className="at-section" id="included">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">YOUR TRIP ARRANGEMENTS</span>
              <h2 className="at-heading">What Is Included in Your Atlas Mountains Cycling Tour?</h2>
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

      <section className="atlas-difficulty-section" id="difficulty" aria-labelledby="difficulty-heading">
        <div className="at-container atlas-difficulty-grid">
          <div className="atlas-difficulty-image"><img src={images.valley} alt="Mountain bikers on a High Atlas trail" loading="lazy" /></div>
          <div className="atlas-difficulty-copy"><span className="at-eyebrow">HOW HARD IS IT?</span><h2 id="difficulty-heading">A rewarding mountain tour, adapted to your group</h2><p>The route combines paved mountain roads, compact rural tracks and sustained climbs between valleys. You should be comfortable riding for several hours and managing repeated climbs, but the guide can adjust the pace, stops and exact line to match your group.</p><ul><li><strong>Riding level</strong><span>Intermediate fitness and confidence on mixed surfaces</span></li><li><strong>Typical riding day</strong><span>≈ 28–42 km · ≈ 400–950 m ascent</span></li><li><strong>Support</strong><span>Local guide, route briefing and agreed transfer support</span></li></ul></div>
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
              the Atlas Mountains Cycling Tour. Contact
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
          <span className="at-eyebrow">YOUR ATLAS MOUNTAINS CYCLING ADVENTURE STARTS HERE</span>
          <h2>Ready to Ride Marrakech and the Atlas by Bike?</h2>
          <p>
            Tell us your preferred dates, group size,
            cycling experience and bicycle requirements.
            We can organise this six-day guided cycling
            adventure around your group, riding level and
            preferred equipment.
          </p>
          <a className="at-button" href="/contact">Plan Your Atlas Mountains Cycling Tour <span>→</span></a>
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
          <article className="cycling-home__tour-card english-tour-card" key={tour.title}>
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

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20mountains%20cycling%20tour%206%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">Close <span aria-hidden="true">×</span></button>
        </div>
        <ContactEnquiryForm
          tourName="Atlas Mountains Cycling Tour – 6 Days"
          destination="Marrakech and the Atlas Mountains"
          cyclingType="Guided Cycling"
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20mountains%20cycling%20tour%206%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}
