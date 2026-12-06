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
  title: "Morocco Gravel Group Journey – 4 to 6 Days | Mountain Bike Morocco",
  description:
    "Explore Morocco by gravel bike on a flexible 4 to 6 day group journey. Link Atlas foothills, remote valleys and changing southern landscapes on a guided adventure shaped around your group's riding level, preferred terrain and travel dates.",
  alternates: {
    canonical: "/cycling-trips/trip/morocco-gravel-group-journey-4-to-6-days",
  },
};

const images = {
  hero: "/images/gravel-adventure-bike-morocco.jpg",
  overview: "/images/gravel-cycling-atlas-mountains.jpg",
  mountains: "/images/gravel-bike-atlas-mountains.JPG",
  road: "/images/gravel-cycling-morocco.jpg",
  village: "/images/gravel-morocco-cycling-tour.JPG",
  valley: "/images/gravel-desert-cycling-morocco.JPG",
  cycling: "/images/gravel-adventure-cycling-morocco.jpg",
  final: "/images/gravel-atlas-to-sahara-desert-mtb-tour.jpg",
};

const facts = [
  ["Duration", "4 to 6 days / flexible nights"],
  ["Destination", "Atlas Mountains and Morocco's southern landscapes"],
  ["Starting point", "Marrakech – meeting point to be confirmed"],
  ["Cycling style", "Guided gravel cycling on mixed-surface routes"],
  ["Difficulty", "Moderate to challenging, depending on route"],
  ["Experience", "Confident cyclists comfortable with longer days"],
  ["Tour format", "Private or organised gravel group"],
  ["Accommodation", "As confirmed in your personalised proposal"],
  ["Best season", "Spring and autumn, subject to local conditions"],
];

const highlights = [
  {
    number: "01",
    title: "A Gravel Journey Made for Your Group",
    text: "Bring your riding group to Morocco for four to six days of mixed-surface cycling. Choose a shorter four-day journey or add extra stages for a longer exploration, with the final programme shaped around your group's dates, experience and preferred pace.",
  },
  {
    number: "02",
    title: "Ride Beyond the Tarmac",
    text: "Explore a changing mix of quiet paved roads, compacted tracks, rural lanes and gravel surfaces. The balance of terrain is agreed during planning to suit your bicycles, tyres and the riding style your group enjoys.",
  },
  {
    number: "03",
    title: "From Atlas Foothills to Southern Landscapes",
    text: "Discover Morocco's contrasts as the route moves through mountain scenery, broad valleys and drier landscapes. The exact route and overnight stops are selected with your group and confirmed before departure.",
  },
  {
    number: "04",
    title: "Shared Miles, Local Support",
    text: "Enjoy the atmosphere of a group expedition with local route knowledge and support arrangements agreed in advance. Build in time for regrouping, refreshments, photographs and encounters along the way.",
  },
];

const beyondTrail = [
  {
    title: "The Atlas on Two Wheels",
    text: "Ride through mountain foothills and open valleys, where the scenery changes with every stage. Route choices depend on the selected region, season and the group's gravel experience.",
  },
  {
    title: "Rural Tracks and Traditional Settlements",
    text: "Selected stages may pass through rural communities and traditional villages. Pause along the way to appreciate local landscapes and the character of the regions you travel through.",
  },
  {
    title: "A Changing Landscape",
    text: "A longer itinerary can extend beyond the Atlas riding area towards drier southern terrain. The four-day format focuses on the core journey, while the fifth and sixth days allow more time to explore.",
  },
  {
    title: "A Route That Fits Your Group",
    text: "Discuss your preferred daily distances, climbing, surface mix, group size and support needs before travel. The final route plan is confirmed around the bikes and abilities of the riders taking part.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Marrakech to the Atlas – Meet, Prepare and Ride",
    location: "Marrakech – selected Atlas riding area",
    distance: "≈ 47–74 km",
    elevation: "≈ 470–1070 m", riding: "Transfer, bike checks and introductory gravel ride",
    image: "/images/gravel-adventure-bike-morocco.jpg",
    text: "Meet the local team at the agreed point in Marrakech and travel towards the selected starting area if a transfer is part of your arrangements. Check bicycles, tyres, brakes, gearing, luggage and essential equipment before setting out. If timing and conditions allow, enjoy a first ride on suitable local roads and gravel tracks, getting used to the terrain and reviewing the plan for the following stages. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet the guide and review the group journey plan",
      "Transfer to the agreed starting area if included",
      "Check bicycles, tyres, brakes, gearing and luggage setup",
      "Review route surfaces, group pace and support arrangements",
      "Enjoy an introductory ride if timing and conditions allow",
      "Settle into the confirmed overnight arrangements",
    ],
  },
  {
    day: "02",
    title: "Gravel Roads and Atlas Valley Tracks",
    location: "Selected Atlas foothills and valleys",
    distance: "≈ 50–77 km",
    elevation: "≈ 550–1150 m", riding: "Full guided gravel stage",
    image: "/images/gravel-cycling-atlas-mountains.jpg",
    text: "After breakfast, begin a guided gravel stage through the selected Atlas riding area. Follow a route combining suitable quiet roads and unpaved tracks, with the surface mix and climbing chosen to match the group's agreed level. Regroup at planned points and allow time for refreshments, photographs and views across the surrounding mountains and valleys. Settle into the rhythm of the route and use the first climb to find a steady pace. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's route, weather and surface conditions",
      "Ride a selected combination of gravel tracks and quiet roads",
      "Regroup at agreed points to keep the group together",
      "Pause for refreshments and scenic stops",
      "Finish the stage and continue to the confirmed accommodation",
    ],
  },
  {
    day: "03",
    title: "Across Open Country and Remote Gravel Routes",
    location: "Atlas region – selected rural and mountain routes",
    distance: "≈ 53–80 km",
    elevation: "≈ 630–1230 m", riding: "Main group gravel ride",
    image: "/images/gravel-bike-atlas-mountains.JPG",
    text: "Enjoy a principal riding day on a route selected for the group's preferred distance, climbing and terrain. The stage may link remote gravel tracks, rural lanes and sections of quiet tarmac where needed. Exact distances, elevation gain and resupply points are confirmed during planning, with the daily route adapted to local conditions and the group's pace. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Start with a briefing and bicycle check",
      "Ride the agreed route through open mountain and valley scenery",
      "Allow for changing surfaces and planned regrouping points",
      "Take a lunch or refreshment break as arranged",
      "Arrive at the overnight stop confirmed in your itinerary",
    ],
  },
  {
    day: "04",
    title: "The Fourth-Day Gravel Stage – Complete the Core Journey",
    location: "Selected route – agreed finish point",
    distance: "Optional, 47–74 km",
    elevation: "Optional, 470–1070 m", riding: "Final stage for the four-day option",
    image: "/images/gravel-morocco-cycling-tour.JPG",
    text: "Ride the final stage of the four-day option, following a route chosen to bring the core journey to a satisfying finish. Depending on the selected itinerary, this may include further valley tracks, rural roads or a transition towards drier landscapes. Groups extending to five or six days continue with the optional stages below. Return transfers and the finishing point are confirmed in your proposal. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the final-stage route and departure arrangements",
      "Ride the agreed gravel route at the group's planned pace",
      "Enjoy a final scenic stop and regroup with the team",
      "Finish the four-day journey or continue with an extension",
      "Transfer arrangements follow the confirmed itinerary",
    ],
  },
  {
    day: "05",
    title: "Optional Extension – Further Southern Gravel Landscapes",
    location: "Southern route extension – location to be confirmed",
    distance: "Optional, 50–77 km",
    elevation: "Optional, 550–1150 m", riding: "Optional additional gravel stage",
    image: "/images/gravel-desert-cycling-morocco.JPG",
    text: "For groups choosing the five-day format, add another day of riding and exploration. The route can extend into a different landscape or allow a more relaxed pace with shorter stages and additional stops. The precise terrain, distance, overnight location and any transfers depend on the route selected with your group. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Choose the additional stage as part of the five-day itinerary",
      "Ride the route agreed with your guide and group",
      "Explore further rural or drier landscapes where suitable",
      "Allow time for local stops and refreshments",
      "Stay overnight according to the confirmed programme",
    ],
  },
  {
    day: "06",
    title: "Optional Final Ride and Return Journey",
    location: "Selected southern route – Marrakech or agreed finish point",
    distance: "Optional, 53–80 km",
    elevation: "Optional, 630–1230 m", riding: "Optional final gravel ride and departure",
    image: "/images/gravel-atlas-to-sahara-desert-mtb-tour.jpg",
    text: "The six-day option adds a final ride before the journey concludes. Depending on the route and departure schedule, enjoy a shorter morning stage or a final point-to-point section before preparing bicycles and luggage for the return journey. The exact finish location, transfer time and services are confirmed in your personalised proposal. Build toward the final scenic section, then regroup before the planned finish or transfer. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Enjoy breakfast and review the final day's schedule",
      "Complete the optional final gravel stage if timing allows",
      "Prepare bicycles and luggage for the return journey",
      "Transfer to Marrakech or the agreed finish point if included",
      "Conclude your Morocco Gravel Group Journey",
    ],
  },
];

const inclusions = [
  "Four-to-six-day gravel group programme planning",
  "Route planning around the group's agreed riding level and terrain preferences",
  "Local gravel cycling guide or ride support as specified in your proposal",
  "Selected gravel stages and daily route arrangements",
  "Accommodation only when specified in your proposal",
  "Bicycle rental if specifically included",
  "Luggage handling and bicycle transfers only when confirmed",
  "Transfers from Marrakech if specified in your proposal",
  "Meals and refreshments only when listed in your proposal",
  "On-route mechanical or vehicle support only as detailed in your confirmed arrangements",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Bicycles unless included in your proposal",
  "Personal cycling clothing, shoes, helmet and equipment",
  "Transfers unless specifically included",
  "Accommodation unless listed in your proposal",
  "Meals and drinks not specified in your itinerary",
  "Personal expenses and tips",
  "Additional activities or extra nights not listed in your proposal",
  "Services not specifically listed in your proposal",
];

const preparation = [
  {
    title: "Choose a Gravel Bike for Mixed Surfaces",
    text: "Bring a well-maintained gravel bike suited to the route agreed with your group. Tyre width, tread, gearing and luggage setup should match the expected mix of compact gravel, rougher tracks and paved roads. Discuss rental sizes and bike transport before booking.",
  },
  {
    title: "Prepare for Long Days in the Saddle",
    text: "Build your endurance before travelling and be comfortable riding consecutive days. Share your group's typical distances, climbing and pace so the daily stages can be planned realistically for everyone taking part.",
  },
  {
    title: "Carry Essential Repair Equipment",
    text: "Bring a helmet, gloves, cycling shoes, suitable layers, water capacity and personal repair essentials. Tubes or tubeless repair supplies, a pump or CO₂ inflator, tyre levers and a basic multi-tool are useful; confirm what support equipment will be provided.",
  },
  {
    title: "Pack for Changing Conditions",
    text: "Temperatures can vary between mountain areas, valleys and drier regions. Pack sun protection, a windproof layer, warm clothing for evenings, personal medication and comfortable off-bike clothes. Confirm luggage limits and resupply arrangements in advance.",
  },
];

const faqs = [
  {
    q: "Is the Morocco Gravel Group Journey available for four, five or six days?",
    a: "Yes. The journey is designed as a flexible four-to-six-day programme. Day 4 completes the core four-day option, while Days 5 and 6 are optional extensions. The final itinerary and overnight arrangements are confirmed in your proposal.",
  },
  {
    q: "What kind of terrain will we ride?",
    a: "The route is planned around a suitable mix of gravel tracks, rural lanes and quiet paved roads. Surface conditions vary by region and season, so the exact balance and route sections are agreed with your group before departure.",
  },
  {
    q: "Do we need previous gravel cycling experience?",
    a: "Confident road or gravel riders with good fitness may be suitable, but experience on loose and uneven surfaces is helpful. Share the group's riding background, bike setup and preferred daily distances so the team can discuss the right route.",
  },
  {
    q: "Where does the journey start and finish?",
    a: "Marrakech is the proposed meeting point. The starting area, route direction, finishing point and transfer arrangements depend on the selected itinerary and will be confirmed in your personalised proposal.",
  },
  {
    q: "Can our group choose the daily distances and difficulty?",
    a: "The route can be discussed around your group's experience, preferred pace, climbing and daily distance. Exact distances and elevation gain are confirmed once the route and local conditions have been reviewed.",
  },
  {
    q: "Can we bring our own gravel bikes?",
    a: "Yes. You can discuss bringing your own bikes and any transport requirements when enquiring. Rental may be possible if arranged in advance and specifically confirmed, including frame sizes and equipment.",
  },
  {
    q: "Are accommodation, meals and transfers included?",
    a: "These services are included only when listed in your confirmed proposal. The team will clarify accommodation, meals, luggage handling, bicycle transport and transfers for your selected dates and group size.",
  },
  {
    q: "Is support available during the ride?",
    a: "Guiding and any vehicle or mechanical support depend on the agreed service level. Your proposal should specify the support arrangements, luggage handling, resupply plan and emergency procedures for the selected route.",
  },
  {
    q: "What is the best time of year for this trip?",
    a: "Spring and autumn are commonly considered for multi-day cycling in Morocco, but suitable dates depend on the exact route, altitude and weather. Confirm seasonal conditions for your selected travel dates before booking.",
  },
];

const relatedTours = [
  {
    category: "GRAVEL CYCLING",
    title: "Atlas to Desert Group Expedition",
    text: "Explore changing terrain from the Atlas region towards Morocco's southern landscapes on a multi-day gravel journey.",
    image: "/images/gravel-atlas-to-sahara-desert-mtb-tour.jpg",
    href: "/cycling-trips/trip/atlas-to-desert-group-expedition-6-day",
  },
  {
    category: "GRAVEL ADVENTURE",
    title: "Atlas Cycling Club Tour",
    text: "Ride scenic Atlas roads and valley routes with an organised group on a guided cycling journey.",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-cycling-club-tour-4-day",
  },
  {
    category: "PRIVATE GROUP",
    title: "Private E-MTB Group Holiday",
    text: "Plan a private group mountain-bike holiday with route options and support arranged around your riders.",
    image: "/images/group-emtb-tour-morocco.jpg",
    href: "/cycling-trips/trip/private-e-mtb-group-holiday-3-to-5-day",
  },
];

export default function MoroccoGravelGroupJourneyPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Gravel cycling adventure across Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · GRAVEL CYCLING · GROUP JOURNEY · 4–6 DAYS</span>
            <h1>Morocco Gravel Group Journey</h1>
            <p className="at-landscape-lead">4 to 6 days of cycling through Atlas Mountains and Morocco&#x27;s southern landscapes.</p>
            <p className="at-hero-description">
            Explore Morocco by gravel bike on a flexible four-to-six-day group journey.
            Ride a changing mix of gravel tracks, rural roads and mountain routes,
            with a local guide and a route plan shaped around your group's
            riding level and preferred terrain.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="Flexible Trip">
          <strong>Flexible</strong><span>Trip</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Morocco Gravel Group Journey</h2>
          <div className="at-trip-proof"><span>Guided gravel cycling on mixed-surface routes</span>
              <span>Private or organised gravel group</span></div>
        </div>
        <div className="at-trip-actions">
          <span className="at-trip-save" aria-hidden="true">♡</span>
          <a className="at-trip-action" href="#itinerary">Customise Trip</a>
          <a className="at-trip-action at-trip-action-primary" href="#overview-form">Reserve Now <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="at-section at-summary-section at-overview-v2" id="overview">
        <div className="at-container at-overview-v2-grid">
          <div className="at-overview-v2-main">
            <section className="at-tour-information-card" aria-labelledby="tour-information-heading">
              <h2 id="tour-information-heading">Tour Information</h2>
              <div className="at-tour-information-grid"><div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>4 to 6 days / flexible nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Moderate to challenging, depending on route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Guided gravel cycling on mixed-surface routes</strong></div>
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
              Morocco Gravel Group Journey is a flexible four-to-six-day gravel cycling experience for groups who want to explore beyond the usual routes. Ride selected gravel tracks, rural roads and mountain landscapes together with a local team.
            </p>
<p className="at-copy">
              Discover selected Atlas gravel roads and tracks, valley routes and rural landscapes. The exact stages, daily distances and climbing are chosen according to your group's riding style and local conditions.
            </p>
<p className="at-copy">
              The route, distances, climbing, riding times, accommodation, meeting point and transfer arrangements will be discussed and confirmed after we understand your group's experience and preferences. Day 4 completes the shorter option; Days 5 and 6 can extend the journey.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Morocco Gravel Group Journey"} destination={""} cyclingType={"Gravel Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">FOUR TO SIX DAYS ON MOROCCAN GRAVEL ROUTES</span>
              <h2 className="at-heading">Morocco Gravel Group Journey Itinerary</h2>
            </div>
            <p>
              Choose four, five or six days of guided gravel cycling through selected Moroccan landscapes. Route surfaces, distances, climbing and riding times are confirmed during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines a flexible four-to-six-day guided gravel journey. Day 4 completes the core four-day option, while Days 5 and 6 are optional extensions. Exact routes, surfaces, distances, riding times, accommodation, meeting point, finishing point and transfers depend on the programme agreed with your group.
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
              <h2 className="at-heading">What Is Included in Your Morocco Gravel Group Journey?</h2>
            </div>
            <p>
              Final inclusions are confirmed in your booking proposal. Check your personalised itinerary for guiding, bicycles, equipment, accommodation, transport and meals included in your gravel group experience.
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
              Find answers to common questions
              about Morocco Gravel Group Journey. Contact
              our team if you need more
              details before planning
              your gravel cycling holiday.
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
          <img src={images.final} alt="Gravel cycling adventure across Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR MOROCCO GRAVEL GROUP JOURNEY STARTS HERE</span>
          <h2>Ready to Plan Your Morocco Gravel Group Journey?</h2>
          <p>
            Tell us your preferred dates, group size, riders' experience and preferred terrain. We can discuss suitable gravel routes, daily distances, climbing, equipment, accommodation and transfers for your four-to-six-day Morocco Gravel Group Journey.
          </p>
          <a className="at-button" href="/contact">Plan Your Morocco Gravel Group Journey <span>→</span></a>
        </div>
      </section>

      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Gravel and Group Cycling Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to explore Morocco by gravel bike, from Atlas mountain routes to longer journeys through the country's varied landscapes.
            </p>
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
              rural valleys and unforgettable landscapes with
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
              <a href="/cycling-trips/road">Road Cycling</a>
            </div>
          </div>
          <div>
            <h3>Destinations</h3>
            <div className="at-footer-links">
              <a href="/destinations">All Destinations</a>
              <a href="/destinations/atlas-mountains">Atlas Mountains</a>
              <a href="/destinations/anti-atlas">Anti-Atlas</a>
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
          <span> Ride the Atlas. Feel the Freedom.</span>
        </div>
      </footer>
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20morocco%20gravel%20group%20journey%204%20to%206%20days%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}