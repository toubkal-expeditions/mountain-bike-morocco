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
  title: "Morocco Luxury Cycling Tour – 7 Days | Mountain Bike Morocco",
  description:
    "Discover Morocco on a 7-day luxury cycling journey through the Atlas Mountains, beautiful valleys and traditional villages. Enjoy private guiding, carefully selected accommodation and a personalised cycling experience.",
  alternates: {
    canonical: "/cycling-trips/trip/morocco-luxury-cycling-tour-7-day",
  },
};

const images = {
  hero: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  overview: "/images/mountain-bike-morocco-hero.jpg",
  atlas: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  valley: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  village: "/images/group-cycling-tour-morocco.jpg",
  cycling: "/images/singletrack-mtb-atlas-mountains.jpg",
  luxury: "/images/day-ebike-tour-from-marrakech.jpg",
  final: "/images/atlas-mountains-cycling-tour-morocco.jpg",
};

const facts = [
  ["Duration", "7 days / 6 nights"],
  ["Destination", "Atlas Mountains and Morocco"],
  ["Starting point", "Marrakech"],
  ["Main areas", "High Atlas, mountain valleys and villages"],
  ["Cycling style", "Luxury road and off-road cycling options"],
  ["Difficulty", "Adapted to your cycling experience"],
  ["Experience", "Suitable for riders with an appropriate fitness level"],
  ["Tour format", "Private luxury cycling journey"],
  ["Best season", "Spring and autumn"],
];

const highlights = [
  {
    number: "01",
    title: "The High Atlas Mountains",
    text: "Discover spectacular mountain landscapes, beautiful valleys and traditional villages while exploring the Atlas Mountains on a private cycling journey.",
  },
  {
    number: "02",
    title: "Private Cycling Experience",
    text: "Enjoy a journey planned around your preferred cycling style, experience, fitness level and travel dates, with a private programme rather than a fixed group departure.",
  },
  {
    number: "03",
    title: "Carefully Selected Accommodation",
    text: "Enjoy comfortable accommodation selected according to your preferences and the confirmed itinerary, with opportunities to experience the character of Morocco along the way.",
  },
  {
    number: "04",
    title: "Culture and Local Experiences",
    text: "Discover Amazigh villages, traditional architecture, regional cuisine and the welcoming atmosphere of Morocco's mountain communities.",
  },
];

const beyondTrail = [
  {
    title: "Amazigh hospitality",
    text: "Discover the warmth of traditional mountain communities and experience the local hospitality that makes travelling through the Atlas Mountains special.",
  },
  {
    title: "Moroccan cuisine",
    text: "Enjoy opportunities to discover regional dishes, traditional cooking and local flavours throughout your journey.",
  },
  {
    title: "Mountain villages",
    text: "Explore traditional settlements, terraced fields and stone-built houses set among the dramatic landscapes of the High Atlas.",
  },
  {
    title: "Relaxed luxury",
    text: "Balance your days on the bicycle with time to relax, enjoy the scenery and appreciate the places you discover along the route.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Marrakech",
    location: "Marrakech",
    distance: "0 km",
    elevation: "0 m", riding: "Arrival and welcome",
    image: images.overview,
    text: "Arrive in Marrakech and meet your local team. Settle into your accommodation and enjoy time to discover the atmosphere of the city. Your cycling programme, preferred riding style and equipment requirements can be discussed before the journey into the Atlas Mountains. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Arrival and welcome in Marrakech",
      "Accommodation according to your confirmed proposal",
      "Meet your local cycling team",
      "Review your private cycling programme",
    ],
  },
  {
    day: "02",
    title: "Marrakech to the High Atlas Mountains",
    location: "Marrakech – Atlas Mountains",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Transfer and optional cycling",
    image: images.atlas,
    text: "Leave Marrakech and travel towards the High Atlas Mountains. Discover the changing scenery as the city gives way to mountain landscapes, traditional villages and green valleys. Depending on the final programme, time and conditions, an introductory cycling experience may be arranged. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Private journey towards the Atlas Mountains",
      "Discover mountain scenery and traditional villages",
      "Optional introductory cycling experience",
      "Overnight accommodation according to the itinerary",
    ],
  },
  {
    day: "03",
    title: "Cycling Through the High Atlas",
    location: "High Atlas Mountains",
    distance: "≈ 38–60 km",
    elevation: "≈ 580–1180 m", riding: "Private guided cycling",
    image: images.cycling,
    text: "Enjoy your first main cycling stage in the High Atlas. Explore selected mountain routes through beautiful valleys and traditional settlements. The route can be discussed around your preferred cycling style, whether you enjoy scenic road cycling, mountain biking or a combination of riding experiences. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Private guided cycling experience",
      "Explore selected Atlas Mountain routes",
      "Discover traditional mountain villages",
      "Route adapted to your riding preferences",
    ],
  },
  {
    day: "04",
    title: "Mountain Valleys and Amazigh Villages",
    location: "Atlas Mountain valleys",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Cycling and cultural discovery",
    image: images.valley,
    text: "Continue your journey through the Atlas Mountains, discovering mountain valleys and traditional Amazigh communities. Enjoy a cycling stage planned around the group's experience, with opportunities to appreciate the landscapes and local culture along the way. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Explore selected mountain routes",
      "Discover traditional Amazigh villages",
      "Enjoy the landscapes of the High Atlas",
      "Time for local experiences according to the programme",
    ],
  },
  {
    day: "05",
    title: "A Private Cycling Journey Through Morocco",
    location: "High Atlas region",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Scenic cycling experience",
    image: images.village,
    text: "Enjoy another day exploring Morocco by bicycle. Your route can be planned to include scenic mountain roads, quiet rural tracks or selected off-road sections, depending on your preferred style. The programme allows flexibility to balance riding with time to enjoy the places you visit. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Private cycling stage",
      "Selected scenic roads and mountain routes",
      "Discover rural landscapes and local communities",
      "Flexible programme according to your preferences",
    ],
  },
  {
    day: "06",
    title: "Final Atlas Mountain Cycling Experience",
    location: "Atlas Mountains",
    distance: "≈ 38–60 km",
    elevation: "≈ 580–1180 m", riding: "Final planned cycling stage",
    image: images.luxury,
    text: "Enjoy the final planned cycling experience of your luxury Morocco journey. Discover additional mountain scenery and selected routes before preparing for the return to Marrakech. The day's programme can be adapted to your preferred pace and the time available. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Final planned cycling stage",
      "Explore the agreed route",
      "Enjoy the last mountain landscapes",
      "Prepare for the return journey",
    ],
  },
  {
    day: "07",
    title: "Return to Marrakech",
    location: "Atlas Mountains – Marrakech",
    distance: "0 km",
    elevation: "0 m", riding: "Return journey",
    image: images.final,
    text: "After breakfast, return towards Marrakech according to your confirmed arrangements. Enjoy the changing scenery on the journey back to the city. Your seven-day luxury cycling experience concludes with the agreed transfer arrangements. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Breakfast according to accommodation arrangements",
      "Final luggage and equipment arrangements",
      "Return journey towards Marrakech",
      "End of your private cycling journey",
    ],
  },
];

const inclusions = [
  "Private trip planning and itinerary coordination",
  "Local cycling guide as specified in your proposal",
  "Accommodation according to the confirmed luxury package",
  "Meals explicitly listed in your confirmed itinerary",
  "Private transfers where specified in your proposal",
  "Support vehicle where included in your arrangements",
  "Luggage assistance where included",
  "On-trip coordination and practical assistance",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Bicycle rental unless specified in your proposal",
  "Personal cycling equipment",
  "Meals and drinks not specified in the itinerary",
  "Personal expenses and tips",
  "Additional nights and transfers not included in your proposal",
  "Services not specifically listed in your confirmed booking",
];

const preparation = [
  {
    title: "Choose your cycling style",
    text: "Let us know whether you prefer road cycling, mountain biking, e-MTB or a combination of different cycling experiences. Your preferred style will help determine the routes and equipment required.",
  },
  {
    title: "Cycling equipment",
    text: "Bring a suitable helmet, gloves, cycling glasses and comfortable riding clothing. Bicycle rental and equipment arrangements should be confirmed before travelling.",
  },
  {
    title: "Fitness and experience",
    text: "Prepare for consecutive days of cycling and varied mountain terrain. Share your previous cycling experience and fitness level so the daily programme can be planned appropriately.",
  },
  {
    title: "Personal essentials",
    text: "Bring sun protection, hydration equipment, comfortable clothing for the evenings and personal medication. Mountain temperatures can change, so suitable layers are recommended.",
  },
];

const faqs = [
  {
    q: "How long is the Morocco Luxury Cycling Tour?",
    a: "The tour is planned over seven days and six nights, starting in Marrakech and exploring selected destinations in the Atlas Mountains.",
  },
  {
    q: "Where does the luxury cycling tour start?",
    a: "The journey starts in Marrakech. The route and transfer arrangements towards the Atlas Mountains are confirmed in your personalised itinerary.",
  },
  {
    q: "What makes this a luxury cycling tour?",
    a: "The experience is designed as a private journey with personalised planning, accommodation selected according to your preferences and support arrangements agreed in advance. Exact services depend on your confirmed package.",
  },
  {
    q: "What type of cycling can I do?",
    a: "Depending on your preferences and the agreed routes, the programme can be discussed around road cycling, mountain biking, e-MTB or a combination of cycling styles.",
  },
  {
    q: "Is this tour suitable for beginners?",
    a: "The tour can be discussed around different experience levels. The suitability of each route depends on your fitness, cycling background and preferred terrain. Share your experience before the itinerary is confirmed.",
  },
  {
    q: "What accommodation is included?",
    a: "Accommodation is selected according to the package and your preferences. The exact properties, room arrangements and included services are confirmed in your final proposal.",
  },
  {
    q: "Are daily distances and elevation fixed?",
    a: "No fixed daily distances or elevation figures are promised on this page. They depend on the selected routes, your cycling preferences and the final itinerary.",
  },
  {
    q: "Can the tour be customised?",
    a: "Yes. This is planned as a private cycling journey. The route, riding style, accommodation preferences and daily programme can be discussed before your booking is confirmed.",
  },
  {
    q: "Are private transfers included?",
    a: "Transfers and support arrangements depend on the services specified in your final trip proposal. Your confirmed itinerary will detail the arrangements included in your package.",
  },
  {
    q: "When is the best time for luxury cycling in Morocco?",
    a: "Spring and autumn are generally suitable periods for cycling in the Atlas Mountains. The best dates depend on the route, weather and your preferred riding experience.",
  },
];

const relatedTours = [
  {
    category: "ATLAS MOUNTAIN CYCLING",
    title: "Atlas Mountains Cycling Tour",
    text: "Explore mountain roads, traditional villages and beautiful valleys on a multi-day cycling journey.",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/atlas-mountains-cycling-tour-6-day",
  },
  {
    category: "E-MTB EXPERIENCE",
    title: "E-MTB Tour in Morocco",
    text: "Discover the Atlas Mountains by electric mountain bike, with selected routes and spectacular scenery.",
    image: "/images/e-mtb-tour-morocco.jpg",
    href: "/cycling-trips/trip/emtb-tour-morocco",
  },
  {
    category: "PRIVATE CYCLING",
    title: "Cycling Trips from Marrakech",
    text: "Discover private cycling experiences from Marrakech, from mountain routes to scenic countryside rides.",
    image: "/images/day-ebike-tour-from-marrakech.jpg",
    href: "/cycling-trips/trip/cycling-tour-from-marrakech",
  },
];

export default function MoroccoLuxuryCyclingTour7DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Cycling in the Atlas Mountains of Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · ATLAS MOUNTAINS · 7 DAYS</span>
            <h1>Morocco Luxury Cycling Tour</h1>
            <p className="at-landscape-lead">7 days of cycling through High Atlas, mountain valleys and villages.</p>
            <p className="at-hero-description">
            Seven days discovering Morocco by bicycle. Explore the Atlas
            Mountains, beautiful valleys and traditional villages on a
            private cycling journey with carefully planned accommodation
            and experiences shaped around your preferences.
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
          <h2>Morocco Luxury Cycling Tour</h2>
          <div className="at-trip-proof"><span>Atlas Mountains and Morocco</span>
              <span>Luxury road and off-road cycling options</span>
              <span>Private luxury cycling journey</span></div>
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
                <div><span>Destination</span><strong>Atlas Mountains and Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>7 days / 6 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Adapted to your cycling experience</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Luxury road and off-road cycling options</strong></div>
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
              The Morocco Luxury Cycling Tour is a seven-day private journey
              designed to combine cycling, mountain scenery and opportunities
              to discover the culture of Morocco. Starting in Marrakech,
              travel towards the Atlas Mountains and explore a landscape
              of beautiful valleys, traditional villages and dramatic peaks.
            </p>
<p className="at-copy">
              The cycling programme can be discussed around your preferred
              style. Whether you enjoy scenic road cycling, mountain biking
              or a combination of routes, the itinerary can be shaped around
              your experience, fitness and interests.
            </p>
<p className="at-copy">
              The luxury element is built around a private travel experience,
              personalised planning and accommodation selected according
              to your preferences. Exact properties, services, daily routes
              and support arrangements are confirmed before booking.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Morocco Luxury Cycling Tour"} destination={"Atlas Mountains and Morocco"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">SEVEN DAYS IN MOROCCO</span>
              <h2 className="at-heading">Morocco Luxury Cycling Tour Itinerary</h2>
            </div>
            <p>
              A private seven-day journey connecting Marrakech with
              the Atlas Mountains. The programme combines travel,
              selected cycling stages and time to discover Morocco.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary below provides an overview of the experience.
            Daily distances, elevation gain, exact riding routes,
            accommodation properties and included services depend
            on the final programme agreed with your group.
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
              <h2 className="at-heading">What Is Included in Your Luxury Cycling Tour?</h2>
            </div>
            <p>
              The final inclusions depend on the package selected.
              Review the services below and check your personalised
              proposal before confirming your seven-day trip.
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
              Find answers to common questions about this private
              seven-day cycling journey in Morocco. Contact our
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
          <img src={images.final} alt="Mountain landscape in Morocco's Atlas Mountains" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR MOROCCAN CYCLING JOURNEY STARTS HERE</span>
          <h2>Discover Morocco in Comfort, One Ride at a Time</h2>
          <p>
            Tell us your preferred dates, group size, accommodation
            expectations and cycling experience. We will discuss
            a private seven-day luxury cycling journey planned
            around the way you want to discover Morocco.
          </p>
          <a className="at-button" href="/contact">
            Plan Your Luxury Cycling Tour <span>→</span>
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
              Discover more ways to experience Morocco, from scenic
              Atlas cycling journeys to electric mountain biking
              and private cycling experiences from Marrakech.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20morocco%20luxury%20cycling%20tour%207%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}