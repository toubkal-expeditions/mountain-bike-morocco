import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";
import type { Metadata } from "next";
import { isValidElement, type ReactNode } from "react";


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
  title: "Guided South Morocco E-Bike Tour – 8 Days",
  description:
    "Discover southern Morocco on an eight-day private E-bike adventure through mountain landscapes, traditional villages, valleys and desert scenery.",
  alternates: {
    canonical: "/cycling-trips/trip/south-morocco-e-bike-tour-8-day",
  },
};

const images = {
  hero: "/images/south-morocco-cycling-tour.jpg",
  overview: "/images/southern-ebike-cycling-expeditions.jpg",
  mountains: "/images/eBike-tour-atlas-mountains-morocco.jpg",
  trails: "/images/ouirgane-valley-ebike-tour.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  valley: "/images/south-morocco-cycling-expedition.jpg",
  desert: "/images/sahara-desert-ebike-expeditions.jpg",
  cycling: "/images/south-ebike-tourmorocco.jpg",
  oasis: "/images/atlas-desert-cycling-tour.jpg",
  final: "/images/south-morocco-cycling-tours.jpg",
};

const facts = [
  ["Duration", "8 days / 7 nights"],
  ["Destination", "Southern Morocco"],
  ["Starting point", "Marrakech"],
  ["Main areas", "Atlas region and southern landscapes"],
  ["Cycling style", "Private E-bike adventure"],
  ["Difficulty", "Adapted to rider experience and confirmed route"],
  ["Experience", "Previous cycling experience recommended"],
  ["Tour format", "Private guided cycling journey"],
  ["Best season", "Spring and autumn"],
];

const highlights = [
  {
    number: "01",
    title: "Discover Southern Morocco",
    text: "Explore the changing landscapes of southern Morocco, from mountain scenery and rural valleys to open and dramatic desert environments.",
  },
  {
    number: "02",
    title: "Ride Through Traditional Villages",
    text: "Discover rural settlements, traditional architecture and the landscapes surrounding communities along the proposed route.",
  },
  {
    number: "03",
    title: "Explore Valleys and Desert Scenery",
    text: "Experience the contrast between mountain environments, dry valleys and the distinctive landscapes of southern Morocco.",
  },
  {
    number: "04",
    title: "Eight Days of E-Bike Adventure",
    text: "Enjoy a multi-day private cycling experience with a route and riding stages discussed according to your group's ability.",
  },
];

const beyondTrail = [
  {
    title: "Mountain landscapes",
    text: "Discover the changing scenery of the Atlas region, with mountain slopes, open valleys and views across the surrounding countryside.",
  },
  {
    title: "Traditional villages",
    text: "Explore rural communities and traditional architecture, experiencing a quieter side of Morocco away from the main cities.",
  },
  {
    title: "Southern culture",
    text: "Enjoy opportunities to discover regional traditions, local food and the hospitality of communities along the journey.",
  },
  {
    title: "Desert and valley scenery",
    text: "Experience the distinctive colours and open landscapes of southern Morocco as the route moves away from the mountains.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Marrakech and Tour Preparation",
    location: "Marrakech",
    distance: "0 km",
    elevation: "0 m", riding: "Arrival and bicycle preparation",
    image: images.overview,
    text: "Arrive in Marrakech and meet the local team. The first day is dedicated to preparing for your eight-day E-bike adventure through southern Morocco. Review the proposed route, discuss your cycling experience and check the available bicycles and equipment. The team will explain the planned stages and confirm the practical arrangements before departure. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Arrival and welcome in Marrakech",
      "Meet the local cycling team",
      "Review bicycle sizes and equipment",
      "Discuss the proposed route and daily stages",
    ],
  },
  {
    day: "02",
    title: "Marrakech Towards the Atlas Mountains",
    location: "Marrakech – Atlas region",
    distance: "≈ 33–52 km",
    elevation: "≈ 650–1300 m", riding: "Introductory E-bike stage",
    image: images.mountains,
    text: "Leave Marrakech and travel towards the Atlas Mountains. Begin discovering the mountain environment on a selected cycling route, with time to become familiar with the E-bike and its electric assistance. The route and riding distance are selected according to the confirmed itinerary, current conditions and the group's cycling experience. Settle into the rhythm of the route and use the first climb to find a steady pace. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Travel towards the Atlas mountain region",
      "Prepare and adjust the bicycles",
      "Begin the mountain cycling journey",
      "Enjoy views across the surrounding landscape",
    ],
  },
  {
    day: "03",
    title: "Cycling Through Mountain Valleys and Villages",
    location: "Atlas Mountains",
    distance: "≈ 36–55 km",
    elevation: "≈ 730–1380 m", riding: "E-bike mountain and rural routes",
    image: images.trails,
    text: "Continue through the Atlas region, discovering mountain valleys and rural landscapes by E-bike. Depending on the route selected, the stage may include quiet roads, rural tracks and suitable mountain sections. Enjoy scenic stops and opportunities to discover traditional villages along the way. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Ride through selected mountain routes",
      "Discover rural valleys and traditional villages",
      "Enjoy scenic stops along the journey",
      "Continue towards the next overnight location",
    ],
  },
  {
    day: "04",
    title: "Journey Towards Southern Morocco",
    location: "Atlas region – Southern Morocco",
    distance: "≈ 30–49 km",
    elevation: "≈ 570–1220 m", riding: "Cross-region cycling and transfer arrangements",
    image: images.valley,
    text: "Continue the journey towards the landscapes of southern Morocco. The scenery gradually changes as the route moves away from the higher mountain environment towards more open valleys and drier landscapes. The exact cycling sections and any transfers depend on the final route and overnight arrangements. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Continue towards southern Morocco",
      "Discover changing rural landscapes",
      "Follow the confirmed cycling route",
      "Overnight according to the final itinerary",
    ],
  },
  {
    day: "05",
    title: "Explore Southern Valleys and Rural Landscapes",
    location: "Southern Morocco",
    distance: "≈ 33–52 km",
    elevation: "≈ 650–1300 m", riding: "E-bike rural and valley routes",
    image: images.oasis,
    text: "Discover the landscapes of southern Morocco on a selected E-bike stage. Depending on the confirmed programme, the route may include quiet rural roads, valley tracks and scenic sections through the countryside. Enjoy time to appreciate the changing scenery and the character of the region. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Explore selected rural cycling routes",
      "Discover southern valleys and open landscapes",
      "Enjoy stops along the route",
      "Continue to the agreed overnight location",
    ],
  },
  {
    day: "06",
    title: "Desert Landscapes and Traditional Settlements",
    location: "Southern Morocco",
    distance: "≈ 36–55 km",
    elevation: "≈ 730–1380 m", riding: "E-bike exploration",
    image: images.desert,
    text: "Continue through the distinctive landscapes of southern Morocco, where dry valleys, open terrain and traditional settlements create a different atmosphere from the Atlas stages. The exact riding route is selected according to surface conditions, weather and the group's experience. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Discover the region's open landscapes",
      "Ride selected suitable tracks and roads",
      "Explore traditional settlements along the route",
      "Enjoy the scenery of southern Morocco",
    ],
  },
  {
    day: "07",
    title: "Final Southern Morocco Cycling Experience",
    location: "Southern Morocco",
    distance: "≈ 30–49 km",
    elevation: "≈ 570–1220 m", riding: "Final planned E-bike stage",
    image: images.cycling,
    text: "Enjoy another day exploring the landscapes of southern Morocco by E-bike. The final cycling stage can be adapted to the group's preferred pace and riding ability. Take time for scenic stops and enjoy the final part of this private journey before the return arrangements. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Enjoy the final planned cycling stage",
      "Explore selected countryside routes",
      "Take time for photographs and scenic stops",
      "Prepare for the return journey",
    ],
  },
  {
    day: "08",
    title: "Return Journey to Marrakech",
    location: "Southern Morocco – Marrakech",
    distance: "≈ 33–52 km",
    elevation: "≈ 650–1300 m", riding: "Departure and return arrangements",
    image: images.final,
    text: "Enjoy breakfast and the final moments of your southern Morocco adventure. Depending on the confirmed programme, the day is dedicated to the return journey to Marrakech or your agreed onward arrangements. The eight-day private E-bike tour concludes according to the transfer plan confirmed before departure. Build toward the final scenic section, then regroup before the planned finish or transfer. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast and final preparations",
      "Check-out from the accommodation",
      "Return transfer according to the agreed plan",
      "End of the eight-day journey",
    ],
  },
];

const inclusions = [
  "Trip planning and route coordination",
  "Local cycling guide as agreed in your itinerary",
  "Accommodation specified in your final proposal",
  "Meals explicitly listed in your confirmed itinerary",
  "E-bike rental if specifically included",
  "Helmet and cycling equipment arrangements as confirmed",
  "Support vehicle and transfers specified in your proposal",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "E-bike rental unless agreed in your proposal",
  "Personal cycling equipment and clothing",
  "Meals and drinks not specified in the itinerary",
  "Personal expenses and tips",
  "Additional nights and transfers not included in your proposal",
];

const preparation = [
  {
    title: "Cycling Experience",
    text: "Previous cycling experience is recommended for this multi-day journey. Riders should be comfortable controlling and braking their bicycles on different surfaces and changing terrain.",
  },
  {
    title: "Fitness and Riding Ability",
    text: "The route should be selected according to the group's fitness and cycling experience. Share your riding background before booking so that the proposed stages can be discussed.",
  },
  {
    title: "E-Bike Equipment",
    text: "Confirm bicycle sizes, battery arrangements, charging opportunities and equipment availability before travelling. Bring any personal equipment you prefer to use during the tour.",
  },
  {
    title: "Clothing and Protection",
    text: "Bring comfortable cycling clothing, suitable footwear, gloves, sun protection and a water bottle. Conditions can vary between mountain and southern regions.",
  },
];

const faqs = [
  {
    q: "How long is the South Morocco E-Bike Tour?",
    a: "The tour is planned over eight days and seven nights, starting in Marrakech and exploring selected mountain and southern Moroccan landscapes.",
  },
  {
    q: "Where does the tour start?",
    a: "The journey starts in Marrakech. Meeting arrangements, bicycle preparation and departure details are confirmed before the trip.",
  },
  {
    q: "Where does the tour finish?",
    a: "The proposed journey returns to Marrakech on the eighth day. The exact return arrangements are confirmed in the final itinerary.",
  },
  {
    q: "Is this tour suitable for beginners?",
    a: "Previous cycling experience is recommended. Suitability depends on the selected terrain, daily distances and each rider's experience and fitness.",
  },
  {
    q: "Are daily distances and elevation figures fixed?",
    a: "No fixed distances or elevation figures are promised on this page. They depend on the selected route, confirmed overnight locations and actual riding conditions. The daily stages should be discussed and confirmed before booking.",
  },
  {
    q: "Can I use an electric mountain bike?",
    a: "The tour is designed around E-bike cycling. Bicycle model, frame size, battery capacity and availability must be confirmed for your travel dates before the booking is finalised.",
  },
  {
    q: "What type of terrain should I expect?",
    a: "The journey may include selected paved roads, rural tracks and suitable off-road sections. Exact surfaces and technical demands depend on the route agreed for your tour.",
  },
  {
    q: "What is included in the tour?",
    a: "Inclusions depend on your confirmed proposal. Accommodation, guiding, bicycle rental, meals, transfers and support services should be clearly listed before you confirm your booking.",
  },
  {
    q: "What is the best time to do this tour?",
    a: "Spring and autumn are generally suitable periods for cycling in Morocco. Conditions vary between mountain and southern regions, so travel dates and the route should be considered together.",
  },
  {
    q: "Can the itinerary be customised?",
    a: "The private itinerary can be discussed around your travel dates, cycling experience, preferred riding style and practical requirements. The final route and services are agreed before booking.",
  },
];

const relatedTours = [
  {
    category: "E-MTB ADVENTURE",
    title: "Atlas Mountains E-Bike Tour – 4 Days",
    text: "Discover selected mountain routes, traditional villages and spectacular landscapes on a private electric mountain biking adventure.",
    image: "/images/atlas-mountains-ebike-tour.jpg",
    href: "/cycling-trips/trip/atlas-mountains-e-bike-tour-4-day",
  },
  {
    category: "E-BIKE ADVENTURE",
    title: "Atlas to Atlantic Coast E-Bike Tour – 6 Days",
    text: "Ride from the Atlas region towards Morocco's Atlantic coastline on a private multi-day E-bike journey.",
    image: "/images/eBike-tour-atlas-mountains-morocco.jpg",
    href: "/cycling-trips/trip/atlas-to-atlantic-coast-ebike-tour-6-day",
  },
  {
    category: "E-BIKE ADVENTURE",
    title: "Morocco Family E-Bike Tour – 4 Days",
    text: "Enjoy a private family cycling experience with a flexible programme planned around the abilities of your group.",
    image: "/images/group-ebike-tour-morocco.jpg",
    href: "/cycling-trips/trip/morocco-family-e-bike-tour-4-day",
  },
];

export default function SouthMoroccoEBikeTour8DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="E-bike cycling adventure in southern Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · SOUTHERN MOROCCO · E-BIKE · 8 DAYS</span>
            <h1>South Morocco E-Bike Tour</h1>
            <p className="at-landscape-lead">8 days of cycling through Atlas region and southern landscapes.</p>
            <p className="at-hero-description">
            Discover the landscapes of southern Morocco
            on an eight-day private E-bike adventure
            through mountain scenery, traditional villages,
            open valleys and distinctive southern landscapes.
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
          <h2>South Morocco E-Bike Tour</h2>
          <div className="at-trip-proof"><span>Southern Morocco</span>
              <span>Private E-bike adventure</span>
              <span>Private guided cycling journey</span></div>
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
                <div><span>Destination</span><strong>Southern Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>8 days / 7 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Adapted to rider experience and confirmed route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private E-bike adventure</strong></div>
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
              The South Morocco E-Bike Tour is an
              eight-day private cycling journey designed
              to explore the varied landscapes beyond
              Marrakech and the Atlas region.
            </p>
<p className="at-copy">
              Travel through selected mountain and rural
              areas, discover traditional settlements and
              experience the distinctive scenery of
              southern Morocco along the way.
            </p>
<p className="at-copy">
              The final route, riding distances, elevation
              and overnight locations are confirmed during
              trip planning according to your experience,
              travel dates and actual riding conditions.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"South Morocco E-Bike Tour"} destination={"Southern Morocco"} cyclingType={"E-MTB Tour"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EIGHT DAYS IN MOROCCO</span>
              <h2 className="at-heading">South Morocco E-Bike Tour Itinerary</h2>
            </div>
            <p>
              A suggested eight-day journey from Marrakech
              through the Atlas region towards southern
              Morocco. Final riding stages, transfers
              and overnight arrangements are confirmed
              during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary below provides an overview of
            the proposed experience. Daily distances,
            elevation gain, exact cycling routes and
            overnight locations depend on the final
            programme agreed before booking.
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
              <h2 className="at-heading">What Is Included in Your E-Bike Tour?</h2>
            </div>
            <p>
              The final inclusions are confirmed in your
              booking proposal. Review the services listed
              below and check bicycle availability and
              support arrangements before confirming.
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
              the South Morocco E-bike journey.
              Contact our team to discuss your travel
              dates, cycling experience and route options.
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
          <img src={images.final} alt="Cycling adventure through the landscapes of Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR SOUTH MOROCCO E-BIKE ADVENTURE STARTS HERE</span>
          <h2>Ready to Discover Southern Morocco by E-Bike?</h2>
          <p>
            Tell us your preferred dates, group size
            and cycling experience. We will discuss
            suitable E-bikes, possible routes and
            arrangements for your eight-day journey
            through Morocco.
          </p>
          <a className="at-button" href="/contact">Plan Your E-Bike Adventure <span>→</span></a>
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
              Discover more ways to experience Morocco,
              from Atlas mountain E-bike adventures
              to longer journeys and family cycling trips.
            </p>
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
              rural valleys and southern landscapes with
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20south%20morocco%20e%20bike%20tour%208%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}