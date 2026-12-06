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
    "Mountain Biking Atlas Mountains – 8 Days | Mountain Bike Morocco",
  description:
    "Discover an 8-day mountain biking adventure in Morocco's Atlas Mountains. Ride selected mountain trails, explore Amazigh villages and valleys, and experience Morocco on a private guided MTB journey.",
  alternates: {
    canonical:
      "/cycling-trips/trip/mountain-biking-atlas-mountains-8-day",
  },
};

const images = {
  hero: "/images/singletrack-mtb-atlas-mountains.jpg",
  overview: "/images/mountain-bike-morocco-hero.jpg",
  atlas: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  valley: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  village: "/images/group-cycling-tour-morocco.jpg",
  cycling: "/images/singletrack-mtb-atlas-mountains.jpg",
  mountain: "/images/mtb-morocco-Saghro.JPG",
  final: "/images/mountain-biking-atlas-mountains-morocco.jpg",
};

const facts = [
  ["Duration", "8 days / 7 nights"],
  ["Destination", "High Atlas Mountains, Morocco"],
  ["Starting point", "Marrakech"],
  ["Main areas", "Atlas Mountains, valleys and villages"],
  ["Cycling style", "Mountain biking"],
  ["Difficulty", "Depends on the selected routes"],
  ["Experience", "Previous MTB experience recommended"],
  ["Tour format", "Private guided MTB journey"],
  ["Best season", "Spring and autumn"],
];

const highlights = [
  {
    number: "01",
    title: "Atlas Mountain Trails",
    text: "Explore selected mountain-bike routes through the High Atlas, discovering dramatic landscapes, mountain paths and the changing scenery of Morocco's mountain regions.",
  },
  {
    number: "02",
    title: "Private MTB Experience",
    text: "Enjoy a mountain-biking programme planned around your experience, fitness, preferred terrain and travel dates, with routes discussed before your trip.",
  },
  {
    number: "03",
    title: "Remote Valleys and Villages",
    text: "Ride through beautiful mountain landscapes and discover traditional Amazigh villages, terraced fields and rural communities along the journey.",
  },
  {
    number: "04",
    title: "Eight Days of Discovery",
    text: "Combine mountain biking with time to appreciate Morocco's landscapes and culture, with the daily programme arranged around the agreed route and riding conditions.",
  },
];

const beyondTrail = [
  {
    title: "Amazigh hospitality",
    text: "Discover traditional mountain communities and experience the local hospitality that makes travelling through the Atlas Mountains memorable.",
  },
  {
    title: "Moroccan cuisine",
    text: "Enjoy opportunities to discover regional dishes, traditional cooking and local flavours during your journey through Morocco.",
  },
  {
    title: "Mountain villages",
    text: "Explore traditional settlements, terraced fields and stone-built houses set among the landscapes of the High Atlas.",
  },
  {
    title: "Beyond the trails",
    text: "Balance your riding days with opportunities to appreciate the scenery, discover local culture and enjoy the places along your route.",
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
    text: "Arrive in Marrakech and meet your local team according to your confirmed arrangements. Settle into your accommodation and enjoy time to discover the atmosphere of the city. Your mountain-biking experience, riding background and equipment requirements can be discussed before travelling into the Atlas Mountains. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Arrival and welcome in Marrakech",
      "Accommodation according to your confirmed proposal",
      "Discuss your MTB experience and preferences",
      "Review the planned mountain-biking programme",
    ],
  },
  {
    day: "02",
    title: "Marrakech to the Atlas Mountains",
    location: "Marrakech – High Atlas",
    distance: "≈ 38–62 km",
    elevation: "≈ 550–1200 m", riding: "Transfer and optional introductory ride",
    image: images.atlas,
    text: "Leave Marrakech and travel towards the High Atlas Mountains. As the scenery changes from the city to mountain valleys and traditional villages, discover the landscapes that make this region a rewarding mountain-biking destination. An introductory ride may be arranged if it is included in your confirmed programme and conditions permit. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Journey towards the High Atlas Mountains",
      "Discover mountain scenery and traditional villages",
      "Optional introductory MTB ride, if arranged",
      "Overnight accommodation according to your itinerary",
    ],
  },
  {
    day: "03",
    title: "First Mountain-Biking Stage",
    location: "High Atlas Mountains",
    distance: "≈ 41–65 km",
    elevation: "≈ 630–1280 m", riding: "Guided mountain biking",
    image: images.cycling,
    text: "Begin your main mountain-biking programme on selected routes in the Atlas Mountains. Ride through mountain landscapes and explore terrain chosen according to the agreed itinerary, your riding experience and the conditions on the day. The exact route and technical difficulty should be confirmed before departure. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Guided mountain-biking experience",
      "Explore selected Atlas Mountain routes",
      "Discover the surrounding mountain landscapes",
      "Route chosen according to the agreed programme",
    ],
  },
  {
    day: "04",
    title: "Mountain Trails and Amazigh Villages",
    location: "Atlas Mountain valleys",
    distance: "≈ 35–59 km",
    elevation: "≈ 470–1120 m", riding: "Mountain biking and cultural discovery",
    image: images.valley,
    text: "Continue through the Atlas Mountains on a planned mountain-biking stage. Discover rural landscapes, traditional Amazigh villages and mountain paths, with the route selected to suit the group's ability and the conditions. Opportunities for cultural discovery depend on the final itinerary. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Ride selected mountain trails",
      "Discover traditional Amazigh villages",
      "Explore mountain valleys and rural landscapes",
      "Daily route adapted to the confirmed programme",
    ],
  },
  {
    day: "05",
    title: "A Full Day on the Atlas Trails",
    location: "High Atlas region",
    distance: "≈ 38–62 km",
    elevation: "≈ 550–1200 m", riding: "Mountain biking",
    image: images.mountain,
    text: "Enjoy another day exploring the Atlas Mountains by mountain bike. Depending on the agreed route, the stage may combine mountain tracks, rural paths and varied terrain. The day's distance, elevation gain and technical demands should be matched to your experience and confirmed before the tour. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Planned mountain-biking stage",
      "Explore selected trails and mountain terrain",
      "Discover changing landscapes along the route",
      "Riding pace based on the agreed programme",
    ],
  },
  {
    day: "06",
    title: "Explore More of the Mountain Landscape",
    location: "Atlas Mountains",
    distance: "≈ 41–65 km",
    elevation: "≈ 630–1280 m", riding: "Guided MTB stage",
    image: images.cycling,
    text: "Continue your mountain-biking journey through selected areas of the Atlas Mountains. The route can be planned around your preferred riding style, with suitable trails and terrain chosen according to your ability, local conditions and the time available. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Guided MTB experience",
      "Explore the agreed mountain route",
      "Enjoy the landscapes of the Atlas region",
      "Route and riding difficulty confirmed in advance",
    ],
  },
  {
    day: "07",
    title: "Final MTB Ride and Return Towards Marrakech",
    location: "Atlas Mountains – Marrakech",
    distance: "≈ 35–59 km",
    elevation: "≈ 470–1120 m", riding: "Final ride and return transfer",
    image: images.village,
    text: "Enjoy the final planned mountain-biking experience of your journey, subject to the confirmed schedule and transfer arrangements. After the ride, prepare for the return towards Marrakech. The timing and location of the final stage depend on the route agreed for your group. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Final planned mountain-biking stage",
      "Enjoy the last selected mountain trails",
      "Prepare bicycles and luggage for the transfer",
      "Return towards Marrakech according to your itinerary",
    ],
  },
  {
    day: "08",
    title: "Departure from Marrakech",
    location: "Marrakech",
    distance: "0 km",
    elevation: "0 m", riding: "Departure",
    image: images.final,
    text: "Enjoy your final morning in Morocco before departure according to your travel arrangements. Your eight-day mountain-biking journey concludes with the agreed transfer and departure arrangements. Additional nights or activities can be discussed separately if required. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Breakfast according to accommodation arrangements",
      "Final luggage and equipment arrangements",
      "Transfer if included in your confirmed package",
      "Departure from Marrakech",
    ],
  },
];

const inclusions = [
  "Private trip planning and itinerary coordination",
  "Local MTB guide as specified in your proposal",
  "Accommodation according to your confirmed package",
  "Meals explicitly listed in your confirmed itinerary",
  "Private transfers where specified in your proposal",
  "Support vehicle where included in your arrangements",
  "Luggage assistance where included",
  "On-trip coordination and practical assistance",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Mountain-bike rental unless specified in your proposal",
  "Personal cycling equipment and protective gear",
  "Meals and drinks not specified in the itinerary",
  "Personal expenses and tips",
  "Additional nights and transfers not included in your proposal",
  "Services not specifically listed in your confirmed booking",
];

const preparation = [
  {
    title: "Mountain-Biking Experience",
    text: "Share your previous MTB experience, fitness level and preferred terrain before booking. This helps determine whether the proposed routes and riding stages are suitable for you.",
  },
  {
    title: "Bike and Equipment",
    text: "Bring a suitable helmet, gloves, cycling glasses and comfortable riding clothing. Confirm whether you will bring your own mountain bike or arrange a rental before travelling.",
  },
  {
    title: "Fitness and Terrain",
    text: "Prepare for consecutive days of cycling and potentially varied mountain terrain. The actual demands depend on the selected routes, distance, elevation and technical difficulty.",
  },
  {
    title: "Personal Essentials",
    text: "Bring sun protection, hydration equipment, suitable layers and personal medication. Mountain temperatures and weather conditions can vary during the day.",
  },
];

const faqs = [
  {
    q: "How long is the Atlas Mountains MTB tour?",
    a: "The journey is planned over eight days and seven nights, starting in Marrakech and exploring selected mountain-biking areas of the Atlas Mountains.",
  },
  {
    q: "Where does the tour start?",
    a: "The tour starts in Marrakech. The transfer arrangements and the starting point of the first MTB stage are determined by the confirmed itinerary.",
  },
  {
    q: "What type of riding can I expect?",
    a: "The programme focuses on mountain biking in the Atlas Mountains. The specific trails, terrain and technical demands depend on the selected routes and your riding experience.",
  },
  {
    q: "Is the tour suitable for beginners?",
    a: "Suitability depends on your cycling experience, fitness and the final routes. Share your experience before booking so the programme can be discussed realistically.",
  },
  {
    q: "Are daily distances and elevation fixed?",
    a: "No fixed distances or elevation figures are promised on this page. These depend on the actual routes selected and should be confirmed in your final itinerary.",
  },
  {
    q: "Can I bring my own mountain bike?",
    a: "You can discuss bringing your own bicycle when arranging the trip. Confirm transport, bike handling and equipment arrangements with the team before travelling.",
  },
  {
    q: "Is mountain-bike rental included?",
    a: "Bike rental is included only if it is specified in your confirmed proposal. Check the final package before booking if you need a rental bicycle.",
  },
  {
    q: "What accommodation is included?",
    a: "Accommodation depends on the package and the confirmed itinerary. The exact properties, room arrangements and included services should be agreed before booking.",
  },
  {
    q: "When is the best time for MTB in the Atlas Mountains?",
    a: "Spring and autumn are generally suitable periods for mountain biking in the Atlas Mountains. Conditions vary by location, elevation and weather, so the best dates depend on the planned routes.",
  },
  {
    q: "Can this mountain-biking tour be customised?",
    a: "The route, riding stages, group arrangements and travel dates can be discussed when planning your private trip. Final arrangements depend on availability and the agreed itinerary.",
  },
];

const relatedTours = [
  {
    category: "ATLAS MOUNTAIN CYCLING",
    title: "Atlas Mountains Cycling Tour",
    text: "Discover mountain roads, traditional villages and beautiful valleys on a multi-day cycling journey.",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/atlas-mountains-cycling-tour-6-day",
  },
  {
    category: "E-MTB EXPERIENCE",
    title: "E-MTB Tour in Morocco",
    text: "Explore the Atlas Mountains by electric mountain bike on selected routes through spectacular landscapes.",
    image: "/images/e-mtb-tour-morocco.jpg",
    href: "/cycling-trips/trip/emtb-tour-morocco",
  },
  {
    category: "PRIVATE MTB EXPERIENCE",
    title: "Mountain Biking from Marrakech",
    text: "Discover mountain-biking opportunities from Marrakech, with routes planned around your experience and available time.",
    image: "/images/day-ebike-tour-from-marrakech.jpg",
    href: "/cycling-trips/trip/cycling-tour-from-marrakech",
  },
];

export default function MountainBikingAtlasMountains8DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Mountain biking on trails in Morocco's Atlas Mountains" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · ATLAS MOUNTAINS · 8 DAYS</span>
            <h1>Mountain Biking Atlas Mountains</h1>
            <p className="at-landscape-lead">8 days of cycling through Atlas Mountains, valleys and villages.</p>
            <p className="at-hero-description">
            Eight days exploring Morocco by mountain bike. Discover selected
            Atlas Mountain trails, remote valleys and traditional Amazigh
            villages on a private MTB journey planned around your riding
            experience and preferences.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="8 Days">
          <strong>8</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Mountain Biking Atlas Mountains</h2>
          <div className="at-trip-proof"><span>High Atlas Mountains, Morocco</span>
              <span>Mountain biking</span>
              <span>Private guided MTB journey</span></div>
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
                <div><span>Destination</span><strong>High Atlas Mountains, Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>8 days / 7 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Depends on the selected routes</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Mountain biking</strong></div>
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
              The Mountain Biking Atlas Mountains tour is an eight-day journey
              designed for riders who want to explore Morocco by mountain bike.
              Starting in Marrakech, travel towards the Atlas Mountains and
              discover mountain landscapes, rural valleys and traditional
              villages along the way.
            </p>
<p className="at-copy">
              The mountain-biking programme focuses on selected routes and
              trails. The exact terrain, daily distances, elevation gain and
              technical difficulty depend on the itinerary agreed for your
              group and the conditions on the ground.
            </p>
<p className="at-copy">
              Your riding experience, fitness and preferred style of mountain
              biking can be discussed before booking. This helps establish
              whether the planned routes are suitable and what equipment
              arrangements are needed.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Mountain Biking Atlas Mountains"} destination={"High Atlas Mountains, Morocco"} cyclingType={"Mountain Bike"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EIGHT DAYS IN MOROCCO</span>
              <h2 className="at-heading">
                Mountain Biking Atlas Mountains Itinerary
              </h2>
            </div>
            <p>
              An eight-day journey connecting Marrakech with selected
              mountain-biking areas of the Atlas Mountains, with riding
              stages and cultural discovery along the way.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary below provides an overview of the planned
            experience, not a final route sheet. Daily distances, elevation
            gain, exact trails, accommodation and support arrangements must
            be confirmed against the final programme before booking.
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
              <h2 className="at-heading">
                What Is Included in Your MTB Tour?
              </h2>
            </div>
            <p>
              The final inclusions depend on the package selected. Review
              the services below and check your personalised proposal
              before confirming your eight-day mountain-biking trip.
            </p>
          </div>
          <div className="at-inclusions-grid">
            <div className="at-inclusion-card">
              <h3>Included</h3>
              <ul>
                {inclusions.map((item) => (
                  <li key={item}>
                    <span>+</span>
                    {renderTourHighlight(item)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="at-inclusion-card">
              <h3>Not Included</h3>
              <ul>
                {exclusions.map((item) => (
                  <li key={item}>
                    <span>−</span>
                    {renderTourHighlight(item)}
                  </li>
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
              Find answers to common questions about this eight-day
              mountain-biking journey in Morocco. Contact our team if you
              need more details before planning your trip.
            </p>
            <a className="at-text-link" href="/contact">
              Ask Us a Question →
            </a>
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
            alt="Mountain scenery in Morocco's Atlas Mountains"
          />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">
            YOUR MOROCCAN MTB ADVENTURE STARTS HERE
          </span>
          <h2>Discover the Atlas Mountains, One Trail at a Time</h2>
          <p>
            Tell us your preferred dates, group size, riding experience
            and expectations. We can discuss an eight-day mountain-biking
            journey planned around your preferred routes and the type of
            riding you want to experience in Morocco.
          </p>
          <a className="at-button" href="/contact">
            Plan Your MTB Adventure <span>→</span>
          </a>
        </div>
      </section>

      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">
                More Cycling Adventures in Morocco
              </h2>
            </div>
            <p>
              Discover more ways to explore Morocco, from Atlas Mountain
              cycling journeys to electric mountain biking and private
              cycling experiences from Marrakech.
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
          <span>
            © {2026} Mountain Bike Morocco. All rights reserved.
          </span>
          <span>Ride the Atlas. Feel the Freedom.</span>
        </div>
      </footer>
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20mountain%20biking%20atlas%20mountains%208%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}