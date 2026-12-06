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
  title: "Imlil and Toubkal Road Cycling Escape – 3 Days | Mountain Bike Morocco",
  description:
    "Discover the Imlil and Toubkal region on a 3-day road cycling escape in Morocco's High Atlas. Ride scenic mountain roads, explore valleys and traditional Amazigh villages, and experience the landscapes around Mount Toubkal.",
  alternates: {
    canonical:
      "/cycling-trips/trip/imlil-and-toubkal-road-cycling-escape-3-day",
  },
};

const images = {
  hero: "/images/imlil-cycling-adventure-tour.jpeg",
  overview: "/images/toubkal-cycling-expedition.jpg",
  mountains: "/images/atlas-mountains-road-cycling-tour.jpg",
  pass: "/images/toubkal-adventure-cycling.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  valley: "/images/atlas-valley-cycling-morocco.jpg",
  cycling: "/images/adventure-road-cycling-morocco.jpg",
  final: "/images/road-cycling-morocco.jpg",
};

const facts = [
  ["Duration", "3 days"],
  ["Destination", "Imlil and the High Atlas"],
  ["Region", "Toubkal National Park area"],
  ["Starting point", "To be confirmed"],
  ["Cycling style", "Road cycling"],
  ["Difficulty", "Moderate to challenging – route dependent"],
  ["Experience", "Previous road cycling experience recommended"],
  ["Tour format", "Private multi-day cycling experience"],
  ["Best season", "Spring and autumn, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Discover the Imlil Region",
    text: "Explore the mountain roads and spectacular scenery around Imlil, a traditional mountain village in the heart of Morocco's High Atlas.",
  },
  {
    number: "02",
    title: "Ride in the Toubkal Region",
    text: "Experience road cycling in the landscapes surrounding Mount Toubkal, with impressive mountain views, changing terrain and memorable riding.",
  },
  {
    number: "03",
    title: "Amazigh Villages and Valleys",
    text: "Discover the rural character of the High Atlas, passing traditional settlements, terraced landscapes and mountain valleys along the selected route.",
  },
  {
    number: "04",
    title: "Three Days of Mountain Cycling",
    text: "Enjoy a multi-day cycling escape combining scenic road rides, mountain landscapes and time to experience the atmosphere of the Atlas region.",
  },
];

const beyondTrail = [
  {
    title: "The village of Imlil",
    text: "Discover Imlil, a well-known mountain village and gateway to the Toubkal region, surrounded by dramatic High Atlas scenery.",
  },
  {
    title: "Mount Toubkal landscapes",
    text: "Experience the impressive mountain environment around North Africa's highest peak, with rugged slopes and spectacular views.",
  },
  {
    title: "Traditional Amazigh communities",
    text: "Discover the villages and rural communities of the High Atlas, where traditional architecture and mountain life remain part of the landscape.",
  },
  {
    title: "Valleys and mountain roads",
    text: "Enjoy changing scenery as the selected cycling route explores mountain roads, valley landscapes and the countryside around Imlil.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Marrakech to Imlil – Discover the High Atlas",
    location: "Marrakech – Imlil – High Atlas",
    distance: "≈ 72–109 km",
    elevation: "≈ 720–1520 m", riding: "Road cycling – introductory mountain ride",
    image: images.overview,
    text: "Begin your three-day cycling escape with the agreed departure arrangements from Marrakech or meet the team at the confirmed starting point. Travel towards Imlil and the High Atlas, where the mountain scenery provides the setting for your adventure. After preparing your bicycle and reviewing the selected route, enjoy an introductory ride on suitable mountain roads around the Imlil region. The day's cycling distance, elevation gain, meeting point and accommodation arrangements will be confirmed in your final programme. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet the team at the agreed starting point",
      "Travel towards the Imlil and High Atlas region if transfer is included",
      "Review the programme and local road conditions",
      "Check your road bicycle and cycling equipment",
      "Begin the selected introductory mountain road ride",
      "Discover the scenery and villages around Imlil",
      "Enjoy planned breaks and scenic viewpoints",
      "Confirm the following day's ride and arrangements",
    ],
  },
  {
    day: "02",
    title: "Road Cycling in the Imlil and Toubkal Region",
    location: "Imlil – Toubkal region – High Atlas",
    distance: "≈ 75–112 km",
    elevation: "≈ 800–1600 m", riding: "Road cycling – mountain roads and climbs",
    image: images.pass,
    text: "Enjoy the main cycling day of your escape in the High Atlas. Set out on the selected road cycling route around Imlil and the Toubkal region, discovering mountain landscapes, rural valleys and traditional Amazigh villages along the way. The route is planned according to your cycling experience, preferred pace and the conditions on the roads. This day focuses on experiencing the mountain environment by bicycle; it does not involve cycling to the summit of Mount Toubkal. Exact roads, distance and elevation gain will be confirmed during trip planning.",
    details: [
      "Review the day's route and weather conditions",
      "Prepare your bicycle and cycling equipment",
      "Begin the selected mountain road cycling route",
      "Explore the landscapes around Imlil and the Toubkal region",
      "Ride through selected valleys and rural areas",
      "Take breaks at suitable viewpoints and villages",
      "Return to the agreed overnight location",
      "Review the final day's cycling arrangements",
    ],
  },
  {
    day: "03",
    title: "Scenic Morning Ride and Return",
    location: "Imlil – High Atlas – agreed finishing point",
    distance: "≈ 78–115 km",
    elevation: "≈ 880–1680 m", riding: "Road cycling – scenic mountain ride",
    image: images.cycling,
    text: "Complete your three-day road cycling escape with a final ride in the Imlil and High Atlas region. Depending on your preferred pace and the agreed programme, enjoy a scenic morning route through the mountain landscape before finishing at the confirmed meeting point. If a return transfer to Marrakech is included in your proposal, the team will arrange the agreed departure after the ride. The final route, distance, elevation gain and transfer arrangements will be confirmed before your trip. Build toward the final scenic section, then regroup before the planned finish or transfer. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Enjoy breakfast if included in your accommodation arrangements",
      "Prepare for the final cycling day",
      "Ride the selected scenic mountain road route",
      "Discover more of the Imlil and High Atlas scenery",
      "Complete the ride at the agreed finishing point",
      "Pack your cycling equipment and luggage",
      "Arrange the return transfer if included in your proposal",
      "Finish your three-day cycling escape",
    ],
  },
];

const inclusions = [
  "Three-day route planning and cycling arrangements",
  "Local cycling support as agreed in your itinerary",
  "Accommodation only if specifically included in your proposal",
  "Road bicycle rental if specifically included",
  "Transfers specified in your final proposal",
  "Support vehicle if explicitly included in your proposal",
  "Meals and refreshments only when listed in your proposal",
  "Equipment or luggage assistance if agreed",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Road bicycle unless included in your proposal",
  "Personal cycling equipment and clothing",
  "Accommodation unless specifically included",
  "Meals and drinks not specified in your itinerary",
  "Personal expenses and tips",
  "Additional accommodation or nights",
  "Services not specifically listed in your proposal",
];

const preparation = [
  {
    title: "Choose the Right Road Bike",
    text: "Use a road bicycle in good mechanical condition, with suitable climbing gears, reliable brakes and tyres appropriate for the confirmed mountain road routes.",
  },
  {
    title: "Prepare for Three Days of Riding",
    text: "A multi-day mountain cycling escape requires suitable fitness and the ability to manage consecutive days on the bicycle. Previous road cycling experience is recommended.",
  },
  {
    title: "Bring Your Cycling Equipment",
    text: "Bring a suitable helmet, cycling clothing, gloves, glasses, footwear, hydration equipment, sun protection and basic personal repair supplies.",
  },
  {
    title: "Be Ready for Mountain Weather",
    text: "Weather can change with altitude and throughout the day. Carry an extra layer and suitable protection against wind, sun and changing temperatures.",
  },
];

const faqs = [
  {
    q: "How long is the Imlil and Toubkal Road Cycling Escape?",
    a: "This is a three-day road cycling experience in the Imlil and High Atlas region of Morocco. The programme combines selected cycling routes with the agreed travel and overnight arrangements.",
  },
  {
    q: "Where does the tour start?",
    a: "The starting arrangements will be confirmed in your trip proposal. You can discuss departure from Marrakech or meeting the team at an agreed location in the Imlil region.",
  },
  {
    q: "Where will we cycle during the three days?",
    a: "The experience focuses on the mountain roads and landscapes around Imlil and the Toubkal region. The exact roads and daily routes will be selected according to your cycling level and confirmed programme.",
  },
  {
    q: "Is this tour suitable for beginner cyclists?",
    a: "The tour is intended for riders who are comfortable with road cycling and mountain terrain. Previous road cycling experience is recommended. The final difficulty depends on the selected routes, climbing and daily distances.",
  },
  {
    q: "How far will we cycle each day?",
    a: "Daily distances have not been fixed on this page. They depend on the selected routes, your cycling experience, road conditions and the agreed programme. Exact distances will be confirmed during trip planning.",
  },
  {
    q: "How much elevation gain should I expect?",
    a: "Elevation gain depends on the selected roads and daily routes around Imlil and the Toubkal region. Exact figures should be confirmed once the itinerary has been planned.",
  },
  {
    q: "Will we cycle to the summit of Mount Toubkal?",
    a: "No. This is a road cycling experience in the Imlil and Toubkal region. It explores selected mountain roads and surrounding landscapes; it does not involve cycling to the summit of Mount Toubkal.",
  },
  {
    q: "Do I need to bring my own road bicycle?",
    a: "You can discuss bringing your own road bicycle or arranging a rental. Bicycle availability, specifications and rental costs must be confirmed before booking.",
  },
  {
    q: "Is accommodation included in the three-day tour?",
    a: "Accommodation arrangements depend on your selected programme. Any included nights, accommodation category and meal arrangements will be clearly specified in your final proposal.",
  },
  {
    q: "Are transfers from Marrakech included?",
    a: "Transfers depend on your selected starting point and final proposal. Any included pick-up, drop-off or support vehicle arrangements will be confirmed before booking.",
  },
  {
    q: "Will a support vehicle accompany the rides?",
    a: "Support vehicle arrangements can be discussed when planning your trip. Vehicle support is only included when it is specifically confirmed in your proposal.",
  },
  {
    q: "What is the best season for cycling around Imlil?",
    a: "Spring and autumn can offer suitable conditions for road cycling in the High Atlas. Weather and road conditions vary, so the selected routes should be checked before departure.",
  },
  {
    q: "Can the tour be organised privately?",
    a: "Yes. The experience can be discussed as a private cycling escape, with the routes and arrangements planned around your group, cycling experience and preferred dates.",
  },
  {
    q: "What should I bring for the three days?",
    a: "Bring a helmet, road cycling clothing, gloves, suitable shoes, hydration, sun protection, a windproof layer and personal bicycle repair supplies. You should also bring any personal items needed for the agreed overnight arrangements.",
  },
];

const relatedTours = [
  {
    category: "ROAD CYCLING",
    title: "Tizi n'Test Mountain Pass Ride",
    text: "Take on a memorable High Atlas mountain road ride, with winding roads, challenging climbs and spectacular scenery.",
    image: "/images/atlas-mountains-road-cycling-tour.jpg",
    href: "/cycling-trips/trip/tizi-n-test-mountain-pass-ride-1-day",
  },
  {
    category: "ROAD CYCLING",
    title: "Road Cycling Adventures in Morocco",
    text: "Discover more road cycling experiences through Morocco's mountain landscapes, valleys and rural regions.",
    image: "/images/road-cycling-holiday-morocco.jpg",
    href: "/cycling-trips/road",
  },
  {
    category: "CYCLING FROM MARRAKECH",
    title: "Cycling Trips from Marrakech",
    text: "Explore cycling experiences through the Atlas Mountains and countryside around Marrakech.",
    image: "/images/cycling-tour-from-marrakech.jpg",
    href: "/cycling-trips",
  },
];

export default function ImlilAndToubkalRoadCyclingEscape3DaysPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Cycling adventure in the Imlil region of Morocco's High Atlas" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · IMLIL · TOUBKAL REGION · 3 DAYS</span>
            <h1>Imlil and Toubkal Road Cycling Escape</h1>
            <p className="at-landscape-lead">3 days of cycling through Imlil and the High Atlas.</p>
            <p className="at-hero-description">
            Discover the mountain roads and spectacular
            landscapes of the Imlil and Toubkal region.
            Enjoy three days of road cycling through
            High Atlas valleys, mountain scenery and
            traditional Amazigh villages.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="3 Days">
          <strong>3</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Imlil and Toubkal Road Cycling Escape</h2>
          <div className="at-trip-proof"><span>Imlil and the High Atlas</span>
              <span>Road cycling</span>
              <span>Private multi-day cycling experience</span></div>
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
                <div><span>Destination</span><strong>Imlil and the High Atlas</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>3 days</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Moderate to challenging – route dependent</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Road cycling</strong></div>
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
              The Imlil and Toubkal Road Cycling Escape
              is a three-day cycling experience in
              Morocco's High Atlas. It is designed
              for riders who want to discover the
              mountain roads and landscapes around
              one of the Atlas region's best-known
              mountain destinations.
            </p>
<p className="at-copy">
              Ride through changing mountain scenery,
              explore rural valleys and discover
              traditional Amazigh villages along
              the selected routes. Each day offers
              a different opportunity to experience
              the atmosphere of the High Atlas.
            </p>
<p className="at-copy">
              The exact starting point, daily routes,
              distances, elevation gain, accommodation
              and transfer arrangements will be
              confirmed according to your selected
              programme and cycling level.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Imlil and Toubkal Road Cycling Escape"} destination={"Imlil and the High Atlas"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">THREE DAYS IN THE HIGH ATLAS</span>
              <h2 className="at-heading">Imlil and Toubkal Road Cycling Itinerary</h2>
            </div>
            <p>
              Three days of road cycling in the
              Imlil and Toubkal region. The starting
              point, daily routes, distances,
              elevation, overnight arrangements
              and transfers are confirmed
              during trip planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines the proposed
            structure of the three-day escape.
            Exact route selection, daily distance,
            elevation gain, meeting point,
            accommodation, road conditions and
            transfer arrangements depend on
            the final programme agreed with your group.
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
              <h2 className="at-heading">What Is Included in Your Cycling Escape?</h2>
            </div>
            <p>
              Final inclusions are confirmed in
              your booking proposal. Check your
              personalised itinerary for the services,
              overnight arrangements and transport
              included in your three-day experience.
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
              about the Imlil and Toubkal Road
              Cycling Escape. Contact our team
              if you need more details before
              planning your three days.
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
          <img src={images.final} alt="High Atlas mountain landscape near Imlil and Toubkal in Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR HIGH ATLAS CYCLING ESCAPE STARTS HERE</span>
          <h2>Ready to Discover Imlil and Toubkal by Road Bike?</h2>
          <p>
            Tell us your preferred dates,
            group size, cycling experience
            and bicycle requirements.
            We can discuss the daily routes,
            starting point, accommodation
            and arrangements for your
            three-day High Atlas escape.
          </p>
          <a className="at-button" href="/contact">Plan Your Imlil and Toubkal Escape <span>→</span></a>
        </div>
      </section>

      {/* CONTACT ENQUIRY FORM */}
      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Cycling Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to experience
              Morocco by bike, from road cycling
              in the Atlas Mountains to cycling
              journeys around Marrakech.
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
              <a href="/cycling-trips/road">Road Cycling</a>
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20imlil%20and%20toubkal%20road%20cycling%20escape%203%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}