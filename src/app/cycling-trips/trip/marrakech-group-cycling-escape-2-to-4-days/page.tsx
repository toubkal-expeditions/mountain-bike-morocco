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
  title: "Marrakech Group Cycling Escape – 2 to 4 Days | Mountain Bike Morocco",
  description:
    "Enjoy a 2 to 4day group cycling escape from Marrakech. Discover the city surroundings, countryside and Atlas foothills on guided rides planned around your group.",
  alternates: {
    canonical: "/cycling-trips/trip/marrakech-group-cycling-escape-2-to-4-days",
  },
};

const images = {
  hero: "/images/cycling-tour-from-marrakech.jpg",
  overview: "/images/atlas-marrakech-cycling-tour.jpg",
  mountains: "/images/imlil-cycling-adventure-tour.jpeg",
  road: "/images/marrakech-city-bike-tou.jpeg",
  village: "/images/morocco-berbre-villages.jpg",
  valley: "/images/ouirgane-valley-ebike-tour.jpg",
  cycling: "/images/group-cycling-morocco.JPG",
  final: "/images/group-cycling-tour-morocco.jpg",
};

const facts = [
  ["Duration", "2 to 4 days / flexible group itinerary"],
  ["Destination", "Marrakech, Atlas foothills and nearby countryside"],
  ["Starting point", "Marrakech – meeting point to be confirmed"],
  ["Cycling style", "Guided group cycling on selected roads and tracks"],
  ["Difficulty", "Flexible, based on the selected route and group experience"],
  ["Experience", "Leisurely explorers and regular recreational cyclists"],
  ["Tour format", "Group cycling escape for friends, clubs or organised groups"],
  ["Accommodation", "Selected according to the agreed itinerary"],
  ["Best season", "Spring and autumn are popular; conditions vary by route and season"],
];

const highlights = [
  {
    number: "01",
    title: "Ride Out from Marrakech",
    text: "Begin your cycling escape in Marrakech and discover a different side of the city as the route leads towards palm groves, open countryside and the foothills beyond the busy centre. The exact starting point and riding area are agreed before departure.",
  },
  {
    number: "02",
    title: "Discover the Atlas Foothills",
    text: "Add scenic rides through the landscapes surrounding the High Atlas. Depending on the chosen route, the group can experience quiet rural roads, valley scenery, traditional villages and changing mountain views.",
  },
  {
    number: "03",
    title: "A Shared Group Experience",
    text: "Enjoy the journey together with a guide, planned breaks and a daily rhythm suited to the group. The route and riding pace are discussed in advance so the experience matches the group's cycling interests and available time.",
  },
  {
    number: "04",
    title: "Choose a Two-to-Four-Day Escape",
    text: "Make two days the heart of your Marrakech cycling break, then add a third or fourth day for another ride, a new landscape or a more relaxed programme. The final schedule is shaped around your group's priorities.",
  },
];

const beyondTrail = [
  {
    title: "Marrakech and Its Countryside",
    text: "Experience the contrast between the energy of Marrakech and the quieter landscapes just beyond the city. Routes may pass through palm groves, agricultural areas and rural settlements, depending on the agreed ride.",
  },
  {
    title: "Atlas Mountain Scenery",
    text: "Use an additional day to explore towards the Atlas foothills and selected valleys. Mountain views, changing terrain and village stops bring a different atmosphere to the cycling escape.",
  },
  {
    title: "Local Stops Along the Way",
    text: "Allow time for refreshments, photographs and relaxed stops during the ride. Any planned village visits, meals or cultural activities are confirmed as part of the group's itinerary.",
  },
  {
    title: "Extend Your Escape to Four Days",
    text: "The two-day programme is the core option. Optional third and fourth days can add further cycling or a less hurried schedule, with the route and overnight arrangements agreed in advance.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Meet in Marrakech and Ride into the Countryside",
    location: "Marrakech – surrounding countryside",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Welcome ride on the agreed route",
    image: "/images/cycling-tour-from-marrakech.jpg",
    text: "Meet your guide at the confirmed meeting point in Marrakech and review the group's route, equipment and schedule. Set off on a first ride beyond the city, with the route selected according to the group's interests and the conditions on the day. Depending on the agreed plan, the ride may explore quieter roads, palm groves or countryside tracks. Take time for breaks and an introduction to the landscapes around Marrakech before returning to the agreed finish or overnight location. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet the guide and confirm the group's programme",
      "Check bicycles, helmets and essential equipment",
      "Leave Marrakech on the selected cycling route",
      "Explore countryside scenery and planned stops",
      "Return to the agreed finish or accommodation",
    ],
  },
  {
    day: "02",
    title: "Cycle Towards the Atlas Foothills",
    location: "Marrakech region – selected Atlas foothill route",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Guided countryside and foothill ride",
    image: "/images/atlas-marrakech-cycling-tour.jpg",
    text: "After breakfast, continue the escape with a ride selected from the routes available around Marrakech and the Atlas foothills. The day may bring more open landscapes, mountain views and traditional villages, depending on the chosen area. Enjoy a steady group rhythm with suitable breaks before completing the two-day core programme. Return transfers and the final finish point are arranged according to the confirmed itinerary. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the route and local riding conditions",
      "Ride through the selected countryside or foothill area",
      "Enjoy mountain views and planned refreshment stops",
      "Explore village landscapes where the route allows",
      "Complete the two-day escape or continue with an extension",
    ],
  },
  {
    day: "03",
    title: "Optional Extension – Explore Another Marrakech Cycling Area",
    location: "Additional route near Marrakech – to be confirmed",
    distance: "Optional, 38–60 km",
    elevation: "Optional, 580–1180 m", riding: "Optional additional group ride",
    image: "/images/imlil-cycling-adventure-tour.jpeg",
    text: "Add a third day to discover another riding area or enjoy a longer and more relaxed cycling programme. Depending on the route selected, the group may head towards further foothill scenery, a valley landscape or another countryside loop. The day's distance, terrain, transfer requirements and finish point are agreed with your group before travel. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Add a third day to the group itinerary",
      "Choose the additional route with your organiser and guide",
      "Agree the riding distance, terrain and transfer plan",
      "Allow time for scenic stops and refreshments",
      "Continue to the fourth day or finish the escape",
    ],
  },
  {
    day: "04",
    title: "Optional Fourth Day – A Final Ride and Return to Marrakech",
    location: "Selected final route – Marrakech",
    distance: "Optional, 32–54 km",
    elevation: "Optional, 420–1020 m", riding: "Optional final ride and departure arrangements",
    image: "/images/group-cycling-morocco.JPG",
    text: "For the four-day option, enjoy one more ride before returning to Marrakech or the agreed departure point. The final stage can be planned as a shorter scenic loop or another route that complements the earlier days. After the ride, prepare bicycles and luggage for the onward journey. Any transfers, meals and accommodation are provided only as listed in the confirmed programme. Build toward the final scenic section, then regroup before the planned finish or transfer. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Enjoy breakfast and review the final day's schedule",
      "Complete the agreed final group ride",
      "Take time for a final scenic stop",
      "Prepare bicycles and luggage for departure",
      "Return to Marrakech or the agreed finish point if included",
    ],
  },
];

const inclusions = [
  "Two-to-four-day group cycling programme planning",
  "Guided group rides on the routes agreed in your itinerary",
  "Route planning based on the group's interests and riding experience",
  "Accommodation only when specified in your proposal",
  "Bicycle rental only when specifically included and confirmed",
  "Transfers from Marrakech only when listed in your proposal",
  "Luggage handling or vehicle support only when confirmed",
  "Meals and refreshments only when listed in your proposal",
  "Any additional activities or local visits specifically detailed in your confirmed arrangements",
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
    title: "Share Your Group's Cycling Experience",
    text: "Tell us how many people are riding, the group's recent cycling experience and the type of routes you enjoy. This helps us discuss suitable distances, terrain, pace and daily timing before the itinerary is confirmed.",
  },
  {
    title: "Choose the Right Bicycle",
    text: "The most suitable bicycle depends on the selected route. Road bikes, gravel bikes or mountain bikes may be appropriate for different itineraries, so confirm the surfaces and terrain before travelling. Bring a well-maintained bicycle or arrange rental in advance if available.",
  },
  {
    title: "Prepare for Comfortable Days on the Bike",
    text: "Build a comfortable base of fitness for the distances discussed with your organiser. Bring a helmet, gloves, suitable shoes, water bottles, sun protection and basic personal repair items. Confirm what support equipment is provided before departure.",
  },
  {
    title: "Pack for Marrakech and the Mountains",
    text: "Conditions can change between the city, countryside and higher foothill routes. Pack breathable riding clothing, a light layer, a waterproof or windproof jacket when appropriate, and comfortable clothes for time off the bike. Seasonal conditions should be checked before travel.",
  },
];

const faqs = [
  {
    q: "Can we choose a two-, three- or four-day cycling escape?",
    a: "Yes. Days 1 and 2 form the core two-day option, while Days 3 and 4 are optional extensions. The final route, accommodation and services are confirmed in your personalised proposal.",
  },
  {
    q: "Where does the Marrakech group cycling escape start?",
    a: "The meeting point is arranged in Marrakech and confirmed before departure. Depending on the selected route, the group may ride directly from the city or transfer to a nearby countryside or Atlas foothill starting point.",
  },
  {
    q: "What kind of terrain will we ride?",
    a: "Terrain depends on the route and bicycle style agreed for your group. Options may include paved roads, rural tracks or suitable off-road sections. Confirm the intended surfaces before choosing your bicycle.",
  },
  {
    q: "Is this tour suitable for a cycling club or group of friends?",
    a: "The escape can be planned for a group of friends, a cycling club or another organised group. Share your group size, preferred dates and riding experience so the route and practical arrangements can be discussed.",
  },
  {
    q: "Are bicycle rental and transfers included?",
    a: "Not automatically. Bicycle rental, transfers, accommodation, meals and vehicle support are included only when they are specifically listed in your confirmed proposal.",
  },
  {
    q: "Can the route be customised?",
    a: "The route can be discussed around your group's available time, preferred terrain and cycling interests. Exact distances, elevation, riding times and logistics are confirmed once the route has been selected.",
  },
  {
    q: "When is the best time to cycle around Marrakech?",
    a: "Spring and autumn are often comfortable periods for cycling, but conditions vary by altitude, route and year. Your itinerary should take account of seasonal temperatures, weather and daylight.",
  },
];

const relatedTours = [
  {
    category: "GROUP CYCLING",
    title: "Atlas Cycling Club Tour",
    text: "Explore scenic Atlas roads and mountain landscapes on an organised group cycling journey.",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-cycling-club-tour-4-day",
  },
  {
    category: "MARRAKECH CYCLING",
    title: "Marrakech Countryside Family Cycling",
    text: "Discover the countryside around Marrakech on a guided multi-day cycling experience.",
    image: "/images/biking-in-morocco-day.jpeg",
    href: "/cycling-trips/trip/marrakech-countryside-family-cycling-3-day",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Morocco Gravel Group Journey",
    text: "Ride beyond the city and explore Morocco's varied landscapes on a multi-day gravel journey.",
    image: "/images/gravel-cycling-morocco.jpg",
    href: "/cycling-trips/trip/morocco-gravel-group-journey-4-to-6-day",
  },
];

export default function MarrakechGroupCyclingEscapePage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Group cycling escape from Marrakech in Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · MARRAKECH CYCLING · GROUP ESCAPE · 2–4 DAYS</span>
            <h1>Marrakech Group Cycling Escape</h1>
            <p className="at-landscape-lead">2 to 4 days of cycling through Marrakech, Atlas foothills and nearby countryside.</p>
            <p className="at-hero-description">
            Discover Marrakech and the landscapes beyond the city on a two-to-four-day group cycling escape.
            Ride selected countryside routes and explore towards the Atlas foothills, with a guided
            programme shaped around your group's interests, available time and preferred riding style.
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
          <h2>Marrakech Group Cycling Escape</h2>
          <div className="at-trip-proof"><span>Marrakech, Atlas foothills and nearby countryside</span>
              <span>Guided group cycling on selected roads and tracks</span>
              <span>Group cycling escape for friends, clubs or organised groups</span></div>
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
                <span className="at-tour-information-icon" aria-hidden="true">⌖</span>
                <div><span>Destination</span><strong>Marrakech, Atlas foothills and nearby countryside</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>2 to 4 days / flexible group itinerary</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Flexible, based on the selected route and group experience</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Guided group cycling on selected roads and tracks</strong></div>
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
              Discover the landscapes around Marrakech on a guided group cycling escape. Depending on the route, rides can link the city surroundings with palm groves, rural roads, villages and the Atlas foothills.
            </p>
<p className="at-copy">
              The escape can be planned around road or suitable countryside routes, with the riding style chosen to match your group's interests. Exact stages, daily distances and climbing depend on the selected route and local conditions.
            </p>
<p className="at-copy">
              The route, distances, terrain, riding times, accommodation, meeting point and transfer arrangements are discussed and confirmed during planning. Days 1 and 2 form the core escape; Days 3 and 4 are optional extensions.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Marrakech Group Cycling Escape"} destination={"Marrakech, Atlas foothills and nearby countryside"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">TWO TO FOUR DAYS OF GROUP CYCLING</span>
              <h2 className="at-heading">Marrakech Group Cycling Escape Itinerary</h2>
            </div>
            <p>
              Choose two, three or four days of guided group cycling from Marrakech. The route, distances, terrain and riding times are discussed with your organiser and confirmed during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines a flexible two-to-four-day group cycling escape. Days 1 and 2 form the core option, while Days 3 and 4 are optional extensions. Exact routes, terrain, distances, riding times, accommodation, meeting point, finishing point and transfers depend on the programme agreed with you.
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
              <h2 className="at-heading">What Is Included in Your Group Cycling Escape?</h2>
            </div>
            <p>
              Final inclusions are confirmed in your booking proposal. Check your personalised itinerary for guiding, bicycles, equipment, accommodation, transport and meals included in your group cycling break.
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
              about your Marrakech Group Cycling Escape. Contact
              our team if you need more
              details before planning
              your group cycling holiday.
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
          <img src={images.final} alt="Group cycling escape from Marrakech in Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR MARRAKECH GROUP CYCLING ESCAPE STARTS HERE</span>
          <h2>Ready to Plan Your Marrakech Group Cycling Escape?</h2>
          <p>
            Tell us your preferred dates, group size and the type of cycling you enjoy. We can discuss suitable routes, daily distances, terrain, equipment, accommodation and transfers for your two-to-four-day Marrakech group cycling escape.
          </p>
          <a className="at-button" href="/contact">Plan Your Group Cycling Escape <span>→</span></a>
        </div>
      </section>

      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Group Cycling Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to explore Morocco by bike, from Atlas mountain routes to family-friendly and group cycling journeys through the country's varied landscapes.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20marrakech%20group%20cycling%20escape%202%20to%204%20days%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}