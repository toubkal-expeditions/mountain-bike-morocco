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
    "Saghro Cycling Adventure Morocco – 7 Days | Mountain Bike Morocco",
  description:
    "Explore Morocco's dramatic Jebel Saghro on a 7-day guided cycling adventure. Ride remote mountain tracks, rocky landscapes, desert valleys and traditional Amazigh villages on a private journey tailored to your experience.",
  alternates: {
    canonical: "/cycling-trips/trip/saghro-cycling-adventure-7-day",
  },
};

const images = {
  hero: "/images/saghro-morocco-bike-tour.jpg",
  overview: "/images/mtb-morocco-Saghro.JPG",
  saghro: "/images/saghro-morocco-bike-tour.jpg",
  valley: "/images/mtb-morocco-Saghro.JPG",
  village: "/images/group-cycling-tour-morocco.jpg",
  mountain: "/images/mountain-bike-morocco-hero.jpg",
  cycling: "/images/saghro-morocco-bike-tour.jpg",
  final: "/images/mtb-morocco-Saghro.JPG",
};

const facts = [
  ["Duration", "7 days / 6 nights"],
  ["Destination", "Jebel Saghro, Anti-Atlas, Morocco"],
  ["Starting point", "Marrakech"],
  ["Main areas", "Saghro mountain region and surrounding valleys"],
  ["Cycling style", "Off-road mountain cycling and rugged tracks"],
  ["Difficulty", "To be confirmed against the final route"],
  ["Experience", "Previous off-road cycling experience recommended"],
  ["Tour format", "Private cycling adventure"],
  ["Best season", "Spring and autumn"],
];

const highlights = [
  {
    number: "01",
    title: "Jebel Saghro Landscapes",
    text: "Explore the dramatic rocky mountain scenery, striking formations and wide remote valleys that make the Saghro region one of southern Morocco's distinctive cycling destinations.",
  },
  {
    number: "02",
    title: "Remote Mountain Tracks",
    text: "Ride selected off-road routes through rugged terrain, open valleys and mountain landscapes, with the riding programme adapted to your experience and conditions.",
  },
  {
    number: "03",
    title: "Amazigh Villages and Culture",
    text: "Discover traditional communities, rural architecture and the hospitality of the Amazigh people while travelling through the remote mountain region.",
  },
  {
    number: "04",
    title: "Anti-Atlas Adventure",
    text: "Experience the transition between rugged mountain landscapes and the arid southern regions of Morocco on a private cycling journey.",
  },
];

const beyondTrail = [
  {
    title: "Amazigh village life",
    text: "Discover traditional villages, stone houses, local agriculture and the hospitality that gives this remote mountain region its distinctive character.",
  },
  {
    title: "Dramatic geology",
    text: "Experience rugged ridges, volcanic-looking rock formations, wide valleys and striking desert-like scenery throughout the Saghro landscape.",
  },
  {
    title: "Southern Morocco traditions",
    text: "Enjoy opportunities to discover regional food, traditional architecture and the cultural heritage of communities across southern Morocco.",
  },
  {
    title: "Remote landscapes",
    text: "Take time to appreciate the quieter mountain region beyond the main tourist routes, with open scenery and a feeling of space and remoteness.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Marrakech",
    location: "Marrakech",
    distance: "0 km",
    elevation: "0 m", riding: "Arrival and cycling preparation",
    image: images.overview,
    text: "Arrive in Marrakech and meet the local team. After settling into your accommodation, discuss the seven-day Saghro cycling programme, your riding experience and the type of terrain you enjoy. Review your bicycle and equipment, go through the proposed arrangements and prepare for the journey towards southern Morocco. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Arrival and welcome in Marrakech",
      "Meet the local cycling team",
      "Bicycle and equipment check",
      "Review the proposed riding programme",
    ],
  },
  {
    day: "02",
    title: "Marrakech to the Saghro Region",
    location: "Marrakech – Southern Morocco",
    distance: "Optional, 35–57 km",
    elevation: "Optional, 500–1100 m", riding: "Transfer and optional acclimatisation ride",
    image: images.saghro,
    text: "Leave Marrakech and travel towards the Jebel Saghro region through the changing landscapes of southern Morocco. The transfer follows the route agreed for your trip, potentially passing through the Ouarzazate area. Depending on arrival time, conditions and the final programme, an optional short acclimatisation ride may be arranged. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Journey from Marrakech towards southern Morocco",
      "Discover changing mountain and valley scenery",
      "Optional short ride if time and conditions allow",
      "Overnight location according to the confirmed itinerary",
    ],
  },
  {
    day: "03",
    title: "First Saghro Mountain Riding Stage",
    location: "Jebel Saghro region",
    distance: "≈ 38–60 km",
    elevation: "≈ 580–1180 m", riding: "Off-road mountain tracks",
    image: images.valley,
    text: "Begin exploring the Saghro region by bicycle. Ride selected mountain tracks through rugged terrain, rocky landscapes and open valleys. The route is planned around the group's riding experience and the conditions on the ground, allowing you to discover the character of this remote mountain environment. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Explore selected Saghro mountain tracks",
      "Discover rocky landscapes and open valleys",
      "Adapt the route to the group's experience",
      "Enjoy the remote mountain scenery",
    ],
  },
  {
    day: "04",
    title: "Saghro Valleys and Remote Landscapes",
    location: "Saghro mountain valleys",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Off-road cycling and mountain terrain",
    image: images.mountain,
    text: "Continue through the Saghro landscape on a full day of cycling. The proposed stage may connect mountain tracks, remote valleys and striking rocky scenery, depending on the final route. Take time to appreciate the region's distinctive geology and the changing landscapes of southern Morocco. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Explore selected mountain valleys",
      "Ride rugged off-road terrain",
      "Discover the distinctive Saghro scenery",
      "Enjoy a full day in the mountains",
    ],
  },
  {
    day: "05",
    title: "Mountain Villages and Rugged Terrain",
    location: "Jebel Saghro region",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Mountain tracks and remote routes",
    image: images.village,
    text: "Enjoy another cycling stage through the Saghro region, discovering the relationship between the mountain landscape and its traditional communities. The route may pass through remote settlements and rugged terrain, with the day's riding adapted to the group's fitness, experience and preferred style. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Continue the Saghro cycling adventure",
      "Explore selected mountain tracks",
      "Discover traditional rural communities",
      "Adapt the stage to the group and conditions",
    ],
  },
  {
    day: "06",
    title: "Final Saghro Riding Stage",
    location: "Saghro region and surrounding valleys",
    distance: "≈ 38–60 km",
    elevation: "≈ 580–1180 m", riding: "Selected off-road routes",
    image: images.cycling,
    text: "Enjoy the final planned riding stage of your Saghro adventure. Depending on the confirmed route, explore additional mountain tracks and surrounding valleys before preparing for the return journey. The stage is designed around the agreed programme, available time and local conditions. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Final planned cycling stage",
      "Explore the agreed route through the region",
      "Enjoy the last mountain landscapes",
      "Prepare for the return journey",
    ],
  },
  {
    day: "07",
    title: "Return to Marrakech",
    location: "Southern Morocco – Marrakech",
    distance: "0 km",
    elevation: "0 m", riding: "Return journey",
    image: images.final,
    text: "After breakfast, begin the return journey towards Marrakech according to the transfer arrangements in your confirmed itinerary. Enjoy the changing scenery on the way back to the city. Any additional riding or overnight arrangements must be agreed as part of the final trip proposal. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Breakfast according to the accommodation arrangements",
      "Final equipment and luggage arrangements",
      "Return transfer towards Marrakech",
      "End of the Saghro cycling adventure",
    ],
  },
];

const inclusions = [
  "Trip planning and route coordination",
  "Local cycling guide and support as agreed in your itinerary",
  "Accommodation specified in your final proposal",
  "Meals explicitly listed in your confirmed itinerary",
  "Support vehicle and transfers where specified in your proposal",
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
    title: "Choose a suitable bicycle",
    text: "A well-maintained mountain bike is recommended for rugged tracks and varied mountain terrain. Depending on the final route, a suitable gravel-capable bicycle may also be discussed. Confirm the recommended bicycle type, rental options and setup with the team before travelling.",
  },
  {
    title: "Protective equipment",
    text: "Bring a suitable helmet, gloves, cycling glasses and comfortable riding clothing. Knee protection may be useful on rougher sections. Choose equipment appropriate to the final route and the type of cycling you will be undertaking.",
  },
  {
    title: "Fitness for multi-day riding",
    text: "Prepare for a multi-day cycling journey. The programme may include consecutive riding stages, climbing, uneven surfaces and remote mountain tracks. Share your riding experience and fitness level before the route is confirmed.",
  },
  {
    title: "Personal essentials",
    text: "Bring sun protection, hydration equipment, layers for cooler evenings, personal medication and preferred cycling nutrition. A basic repair kit and suitable spare parts are useful for a remote cycling journey.",
  },
];

const faqs = [
  {
    q: "How long is the Saghro Cycling Adventure?",
    a: "The tour is planned over seven days and six nights, starting in Marrakech and exploring the Jebel Saghro region of southern Morocco.",
  },
  {
    q: "Where does the tour start?",
    a: "The journey starts in Marrakech before travelling towards the Saghro region. Transfer arrangements and the exact route are confirmed in your personalised itinerary.",
  },
  {
    q: "Where is Jebel Saghro?",
    a: "Jebel Saghro is a rugged mountain region in southern Morocco, associated with the Anti-Atlas and the transition towards the Sahara. The landscape is known for rocky formations, remote valleys and traditional settlements.",
  },
  {
    q: "What type of terrain can I expect?",
    a: "The cycling experience focuses on rugged mountain tracks, rocky routes and remote valleys. The exact terrain and route depend on the final itinerary, local conditions and the group's riding experience.",
  },
  {
    q: "Is this tour suitable for beginner cyclists?",
    a: "Previous off-road cycling experience is recommended. The suitability of the trip depends on the selected route, terrain and your fitness. Share your cycling background so the team can discuss an appropriate programme.",
  },
  {
    q: "What bicycle should I bring?",
    a: "A suitable mountain bike is recommended for rugged mountain tracks. Depending on the agreed route, a gravel-capable bicycle may also be considered. Confirm the appropriate bicycle and rental possibilities before travelling.",
  },
  {
    q: "Are daily distances and elevation fixed?",
    a: "No fixed daily distances or elevation figures are promised on this page. They depend on the selected routes, the group's ability and the final itinerary agreed before booking.",
  },
  {
    q: "When is the best time for cycling in the Saghro region?",
    a: "Spring and autumn are generally suitable periods for cycling in the region. Conditions vary, and summer heat can be intense. The best dates depend on the route, weather and riding preferences.",
  },
  {
    q: "Can the itinerary be adapted to my riding level?",
    a: "The private trip can be discussed around your riding experience, fitness, preferred terrain and travel dates. Share your expectations so the route and daily stages can be planned appropriately.",
  },
  {
    q: "Are transfers and support included?",
    a: "Support arrangements, transfers, accommodation, meals and luggage assistance depend on the services specified in your final trip proposal. Check the confirmed itinerary before booking.",
  },
];

const relatedTours = [
  {
    category: "SINGLETRACK MTB",
    title: "Epic Singletrack Atlas Mountains",
    text: "Discover natural singletrack, remote valleys and spectacular mountain descents on an extended High Atlas MTB adventure.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/trip/epic-singletrack-atlas-mountains-8-day",
  },
  {
    category: "CYCLING ADVENTURE",
    title: "Atlas Mountains Cycling Tour",
    text: "Explore the High Atlas, traditional villages and beautiful mountain valleys on a multi-day cycling journey.",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/atlas-mountains-cycling-tour-6-day",
  },
  {
    category: "ENDURO MTB ADVENTURE",
    title: "Atlas Enduro MTB Tour",
    text: "Discover a trail-focused mountain biking experience with selected descents in Morocco's Atlas region.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/cycling-trips/trip/atlas-enduro-mtb-tour-5-day",
  },
];

export default function SaghroCyclingAdventure7DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Cycling through the rugged rocky landscapes of Morocco's Jebel Saghro" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · JEBEL SAGHRO · 7 DAYS</span>
            <h1>Saghro Cycling Adventure</h1>
            <p className="at-landscape-lead">7 days of cycling through Saghro mountain region and surrounding valleys.</p>
            <p className="at-hero-description">
            Seven days of cycling through the rugged landscapes of Jebel
            Saghro. Discover remote mountain tracks, dramatic rocky scenery,
            dry valleys and traditional Amazigh villages on a private
            adventure planned around your riding experience.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="7 Days">
          <strong>7</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Saghro Cycling Adventure</h2>
          <div className="at-trip-proof"><span>Jebel Saghro, Anti-Atlas, Morocco</span>
              <span>Off-road mountain cycling and rugged tracks</span>
              <span>Private cycling adventure</span></div>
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
                <div><span>Destination</span><strong>Jebel Saghro, Anti-Atlas, Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>7 days / 6 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>To be confirmed against the final route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Off-road mountain cycling and rugged tracks</strong></div>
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
              The Saghro Cycling Adventure is a seven-day journey through
              one of southern Morocco's most distinctive mountain regions.
              Starting in Marrakech, travel towards Jebel Saghro and discover
              a landscape of rugged rock formations, remote valleys and
              traditional Amazigh communities.
            </p>
<p className="at-copy">
              The cycling experience focuses on off-road mountain tracks
              and varied terrain. Routes are selected according to the
              final programme, the group's experience and the conditions
              encountered in the region.
            </p>
<p className="at-copy">
              This private adventure offers time to explore the Saghro
              landscape while discovering the cultural character of
              southern Morocco. Exact riding stages, distances, overnight
              stops and support arrangements are agreed before your trip
              is confirmed.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Saghro Cycling Adventure"} destination={"Jebel Saghro, Anti-Atlas, Morocco"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">SEVEN DAYS IN SOUTHERN MOROCCO</span>
              <h2 className="at-heading">Saghro Cycling Adventure Itinerary</h2>
            </div>
            <p>
              A seven-day journey connecting Marrakech with the Jebel Saghro
              region. The programme combines travel, selected cycling
              stages and time to discover the landscapes and communities
              of southern Morocco.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary below provides an overview of the experience.
            Daily distances, elevation gain, exact riding routes and
            overnight arrangements depend on the final programme agreed
            with your group. Transfer details and accommodation locations
            must be confirmed in your final proposal.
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
              <h2 className="at-heading">What Is Included in Your Cycling Tour?</h2>
            </div>
            <p>
              The final inclusions are confirmed in your booking proposal.
              Review the services listed below and check your personalised
              itinerary before confirming your seven-day trip.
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
              Find answers to common questions about this seven-day
              cycling adventure in the Jebel Saghro region. Contact our
              team if you need more details before planning your trip.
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
          <img
            src={images.final}
            alt="Dramatic rocky mountain scenery in Morocco's Jebel Saghro region"
          />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR SAGHRO ADVENTURE STARTS HERE</span>
          <h2>Ready to Explore the Wild Landscapes of Jebel Saghro?</h2>
          <p>
            Tell us your preferred dates, group size and cycling experience.
            We will discuss a private seven-day Saghro cycling adventure
            and help you plan your journey through southern Morocco.
          </p>
          <a className="at-button" href="/contact">
            Plan Your Saghro Adventure <span>→</span>
          </a>
        </div>
      </section>

      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Cycling Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to experience Morocco, from scenic Atlas
              cycling journeys to focused singletrack and enduro mountain
              biking adventures.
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
            <img
              src="/images/logo-mountain-bike-morocco-footer.png"
              alt="Mountain Bike Morocco"
            />
            <p>
              Discover Morocco by bike. Explore the Atlas Mountains,
              remote valleys and unforgettable trails with Mountain Bike Morocco.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20saghro%20cycling%20adventure%207%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}