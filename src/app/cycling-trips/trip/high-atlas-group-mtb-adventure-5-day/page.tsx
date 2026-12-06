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
  title: "High Atlas Group MTB Adventure – 5 Days | Mountain Bike Morocco",
  description:
    "Join a 5-day guided mountain bike adventure in Morocco's High Atlas. Ride mountain trails, singletrack and scenic valley routes with a local team, with the itinerary adapted to your group's experience and riding preferences.",
  alternates: {
    canonical: "/cycling-trips/trip/high-atlas-group-mtb-adventure-5-day",
  },
};

const images = {
  hero: "/images/group-adventure-cycling-morocco.jpg",
  overview: "/images/atlas-mountains-singletrack.jpg",
  mountains: "/images/singletrack-mtb-atlas-mountains.jpg",
  road: "/images/mtb-tour-atlas-mountains.jpg",
  village: "/images/atlas-berber-valley-bike.JPG",
  valley: "/images/morocco-berber-valley.jpg",
  cycling: "/images/group-cycling-atlas-mountains.jpg",
  final: "/images/enduro-cycling-expeditions-morocco.jpg",
};

const facts = [
  ["Duration", "5 days / 4 nights"],
  ["Destination", "High Atlas Mountains, Morocco"],
  ["Starting point", "Marrakech – meeting point to be confirmed"],
  ["MTB style", "Guided mountain biking and MTB trails"],
  ["Difficulty", "Adapted to the group's agreed riding level"],
  ["Experience", "Suitable for mountain bikers with relevant trail experience"],
  ["Tour format", "Private group MTB adventure"],
  ["Accommodation", "As confirmed in your personalised trip proposal"],
  ["Best season", "Spring and autumn, subject to mountain conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Five Days on High Atlas Trails",
    text: "Spend five days exploring Morocco's High Atlas by mountain bike, linking mountain scenery, rural valleys and rewarding trail sections in a guided group adventure.",
  },
  {
    number: "02",
    title: "Routes Matched to Your Group",
    text: "The route plan is discussed around your group's trail experience, fitness, preferred riding style and group size. Daily distances, climbing and technical sections are agreed before the trip is confirmed.",
  },
  {
    number: "03",
    title: "Singletrack and Mountain Landscapes",
    text: "Explore selected trails and mountain routes with changing terrain and expansive Atlas views. The exact trails and stages are selected according to the agreed itinerary and local conditions.",
  },
  {
    number: "04",
    title: "A Shared MTB Experience",
    text: "Enjoy the atmosphere of a private mountain bike trip with a local team supporting the agreed programme, with time for breaks, photographs and relaxed evenings after riding.",
  },
];

const beyondTrail = [
  {
    title: "The High Atlas Mountains",
    text: "Discover dramatic mountain landscapes, high ridgelines and deep valleys surrounding the selected riding area, with changing views throughout the journey.",
  },
  {
    title: "Berber Villages and Valley Life",
    text: "Depending on the route, ride through or near traditional mountain villages and experience the rural character of the Atlas region between trail sections.",
  },
  {
    title: "More Than Five Days on the Bike",
    text: "Balance rewarding trail time with scenic stops, local hospitality and the shared experience of discovering Morocco's mountain landscapes as a group.",
  },
  {
    title: "A Programme Built Around Your Riders",
    text: "Discuss your preferred trail style, technical level, daily riding time and support needs before travel. The final route plan is confirmed with your group and local team.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Marrakech to the High Atlas – Arrival and Bike Setup",
    location: "Marrakech – selected High Atlas riding area",
    distance: "≈ 25–44 km",
    elevation: "≈ 570–1220 m", riding: "Transfer, bike checks and optional introductory ride",
    image: "/images/atlas-mtb-tour-morocco.jpg",
    text: "Meet the local team at the agreed point in Marrakech and travel towards the selected High Atlas base. After arrival, check bicycles, suspension, brakes, tyres, gearing and protective equipment. If timing and conditions allow, enjoy a relaxed introductory ride to get comfortable with the terrain and review the trail plan for the days ahead. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet the local team and review the five-day MTB programme",
      "Transfer from Marrakech if included in your confirmed arrangements",
      "Check bikes, suspension, brakes and riding equipment",
      "Discuss group pace, trail etiquette and support arrangements",
      "Enjoy a short introductory ride if timing and conditions allow",
      "Settle into the confirmed accommodation arrangements",
    ],
  },
  {
    day: "02",
    title: "First Atlas Trails and Mountain Singletrack",
    location: "High Atlas – selected local trails",
    distance: "≈ 28–47 km",
    elevation: "≈ 650–1300 m", riding: "Guided trail ride",
    image: "/images/singletrack-biking-morocco.jpg",
    text: "After breakfast, head out for the first full MTB stage. Ride selected trails through the mountain landscape, with the route chosen to suit the group's technical level and confidence. The day includes time to settle into the terrain, regroup at agreed points and enjoy the views across the surrounding valleys. Settle into the rhythm of the route and use the first climb to find a steady pace. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's route, weather and trail conditions",
      "Ride selected singletrack and mountain paths",
      "Regroup at suitable points along the route",
      "Pause for refreshments and photographs",
      "Return to the accommodation after the ride",
    ],
  },
  {
    day: "03",
    title: "High Atlas MTB Adventure – Valleys and Flowing Trails",
    location: "High Atlas – selected valley and mountain trail route",
    distance: "≈ 31–50 km",
    elevation: "≈ 730–1380 m", riding: "Full-day guided mountain bike stage",
    image: "/images/adventure-cycling-enduro-morocco.JPG",
    text: "Enjoy a full day exploring a different part of the selected riding area. Depending on the final route, the stage may combine mountain tracks, natural singletrack and connecting paths between villages and valleys. The local team will manage the day's timing and agreed support arrangements, adapting the pace to the group. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Start after breakfast with a trail and safety briefing",
      "Ride the agreed full-day route through Atlas landscapes",
      "Enjoy a mix of trail sections and scenic connecting routes",
      "Take a planned lunch or refreshment break as arranged",
      "Return to the base for a relaxed evening",
    ],
  },
  {
    day: "04",
    title: "The Main MTB Stage – Mountain Trails and Panoramic Views",
    location: "High Atlas – selected mountain trail network",
    distance: "≈ 25–44 km",
    elevation: "≈ 570–1220 m", riding: "Principal guided MTB stage",
    image: "/images/atlas-mountains-enduro-biking-tour.jpg",
    text: "Today is planned as the principal riding day of the adventure, with a route selected around the group's ability and preferred level of challenge. Expect a memorable day among the Atlas mountains, with trail sections, mountain scenery and time to regroup. Technical difficulty, distance and elevation gain are confirmed during trip planning. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the longer route and expected trail conditions",
      "Ride the main MTB stage selected for your group",
      "Allow time for regrouping and scenic viewpoints",
      "Take a lunch stop as arranged in the final programme",
      "Return to the accommodation for the final evening",
    ],
  },
  {
    day: "05",
    title: "Final Scenic Ride and Return to Marrakech",
    location: "High Atlas – Marrakech",
    distance: "≈ 28–47 km",
    elevation: "≈ 650–1300 m", riding: "Optional final ride and departure transfer",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    text: "Enjoy breakfast and, depending on departure timing, a final shorter ride or scenic loop. After riding, prepare bicycles and luggage for the return journey and travel back to Marrakech when transfers are part of your confirmed arrangements. The five-day High Atlas Group MTB Adventure concludes with a final shared mountain biking experience. Build toward the final scenic section, then regroup before the planned finish or transfer. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Enjoy breakfast and review the departure schedule",
      "Take a final scenic ride if timing and conditions allow",
      "Prepare bicycles and luggage for the return journey",
      "Transfer to Marrakech if included in your proposal",
      "Conclude the five-day High Atlas MTB adventure",
    ],
  },
];

const inclusions = [
  "Five-day mountain bike adventure programme planning",
  "Route planning based on the group's agreed riding level and preferences",
  "Local MTB guide or ride support as specified in your proposal",
  "Selected High Atlas trail stages and daily route arrangements",
  "Accommodation only when specified in your proposal",
  "Mountain bike rental if specifically included",
  "Luggage and bicycle transfers only when confirmed",
  "Transfers from Marrakech if specified in your proposal",
  "Meals and refreshments only when listed in your proposal",
  "On-route support only as detailed in your confirmed arrangements",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Bicycles unless included in your proposal",
  "Personal riding clothing, helmet and protective equipment",
  "Transfers unless specifically included",
  "Accommodation unless listed in your proposal",
  "Meals and drinks not specified in your itinerary",
  "Personal expenses and tips",
  "Additional activities not listed in your proposal",
  "Services not specifically listed in your proposal",
];

const preparation = [
  {
    title: "Share Your Group's MTB Experience",
    text: "Tell us the number of riders, typical trail experience, fitness level and preferred technical difficulty. Mention the range of abilities in your group so the route and regrouping arrangements can be discussed before travel.",
  },
  {
    title: "Prepare Your Mountain Bike",
    text: "Bring a well-maintained MTB suited to the agreed trails, with reliable brakes, tyres, drivetrain and suspension. Discuss bike transport, rental options, sizes and mechanical support before confirming the trip.",
  },
  {
    title: "Bring Suitable Riding Protection",
    text: "Pack a correctly fitting helmet, gloves, riding glasses, suitable shoes, padded shorts and water capacity. Knee and elbow protection may be useful depending on the trails and your preferred riding style.",
  },
  {
    title: "Plan for Five Days in the Mountains",
    text: "Mountain weather can change between valleys and higher elevations. Bring warm layers for mornings and evenings, a lightweight waterproof layer, personal medication and comfortable clothing for after riding. Confirm luggage limits in advance.",
  },
];

const faqs = [
  {
    q: "Who is the High Atlas Group MTB Adventure designed for?",
    a: "The tour is designed for private groups of mountain bikers who want to explore the High Atlas together. Share your group size, trail experience and preferred riding style so the programme can be discussed before booking.",
  },
  {
    q: "Is the tour five days and how many nights are included?",
    a: "The programme is planned over five days. The suggested format is four nights, subject to your final itinerary and confirmed accommodation arrangements.",
  },
  {
    q: "What type of mountain biking will we do?",
    a: "The tour focuses on guided mountain biking on selected Atlas trails and mountain routes. The precise trail surfaces, technical features and riding style are agreed with the team when you enquire, so the stages match your group's bikes and experience.",
  },
  {
    q: "Where does the tour start?",
    a: "Marrakech is the proposed meeting and transfer point. The exact meeting location, departure time and transport arrangements will be confirmed in your trip proposal.",
  },
  {
    q: "How difficult are the trails?",
    a: "Trail difficulty depends on the selected routes, terrain, weather and the group's experience. Share your technical ability and preferred level of challenge so suitable stages can be discussed before confirming the itinerary.",
  },
  {
    q: "Can the itinerary be adapted for our group?",
    a: "Yes. The route plan can be discussed around your preferred dates, group size, technical level, daily riding time and support needs. Final stages and services are confirmed in the written proposal.",
  },
  {
    q: "Can we bring our own mountain bikes?",
    a: "Yes. You can discuss bringing your own bicycles and any transport requirements when enquiring. MTB rental may be possible if arranged in advance and specifically confirmed.",
  },
  {
    q: "Are accommodation, meals and transfers included?",
    a: "These services are included only when listed in your confirmed proposal. The team will clarify accommodation, meals, luggage handling and transfers for your selected dates and group size.",
  },
  {
    q: "Do we need previous mountain biking experience?",
    a: "Relevant mountain biking experience is recommended. The group should be comfortable riding off-road and on the type of trails selected for the trip. Discuss your experience with the team before booking.",
  },
];

const relatedTours = [
  {
    category: "PRIVATE MTB",
    title: "Private Atlas Mountain Bike Weekend",
    text: "Enjoy a shorter private MTB escape on selected trails and mountain routes in the Atlas region.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/trip/private-atlas-mountain-bike-weekend-2-to-3-days",
  },
  {
    category: "ATLAS MTB",
    title: "Atlas Mountains Enduro Biking Tour",
    text: "Explore mountain trails and enduro-style riding in the spectacular High Atlas landscape.",
    image: "/images/atlas-mountains-enduro-biking-tour.jpg",
    href: "/cycling-trips/trip/atlas-mountains-enduro-biking-tour-3-day",
  },
  {
    category: "GROUP CYCLING",
    title: "High Atlas Group MTB Adventure",
    text: "Bring your mountain biking group together for a guided journey through Atlas roads and valleys.",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-mountain biking-group-tour-5-day",
  },
];

export default function HighAtlasGroupMtbAdventurePage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Mountain Biking group riding through Morocco's High Atlas Mountains" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · HIGH ATLAS · GROUP MTB ADVENTURE · 5 DAYS</span>
            <h1>High Atlas Group MTB Adventure</h1>
            <p className="at-landscape-lead">5 days of cycling through High Atlas Mountains, Morocco.</p>
            <p className="at-hero-description">
            Discover Morocco’s High Atlas on a five-day guided mountain biking journey for your group.
            Explore singletrack, mountain trails, valley routes and traditional villages
            with a local guide and a route plan shaped around your group's
            riding level and mountain biking preferences.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="5 Days">
          <strong>5</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>High Atlas Group MTB Adventure</h2>
          <div className="at-trip-proof"><span>High Atlas Mountains, Morocco</span>
              <span>Private group MTB adventure</span></div>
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
                <div><span>Duration</span><strong>5 days / 4 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private group MTB adventure</strong></div>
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
              High Atlas Group MTB Adventure is a five-day group mountain biking journey for groups who want to explore the mountain landscapes beyond Marrakech. Ride scenic roads and valley routes together with a local team.
            </p>
<p className="at-copy">
              Discover selected Atlas trails, singletrack and rural landscapes. The exact stages, daily distances and climbing are chosen according to your group's riding style and local conditions.
            </p>
<p className="at-copy">
              The five-day route, distances, climbing, riding times, accommodation, meeting point and transfer arrangements will be discussed and confirmed after we understand your group's experience and preferences.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"High Atlas Group MTB Adventure"} destination={"High Atlas Mountains, Morocco"} cyclingType={"Mountain Bike"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">FIVE DAYS IN THE HIGH ATLAS MOUNTAINS</span>
              <h2 className="at-heading">High Atlas Group MTB Adventure Itinerary</h2>
            </div>
            <p>
              Five days of guided group mountain biking through the High Atlas. Daily routes, distances, climbing and riding times are confirmed during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines the proposed structure of the five-day guided group mountain biking tour. Exact routes, distances, riding times, accommodation, meeting point, finishing point and transfer arrangements depend on the final programme agreed with your group and the riding experience of everyone joining.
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
              <h2 className="at-heading">What Is Included in Your High Atlas Group MTB Adventure?</h2>
            </div>
            <p>
              Final inclusions are confirmed in your booking proposal. Check your personalised itinerary for guiding, bicycles, equipment, accommodation, transport and meals included in your five-day group experience.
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
              about High Atlas Group MTB Adventure. Contact
              our team if you need more
              details before planning
              your five-day mountain biking holiday.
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
          <img src={images.final} alt="Private mountain biking adventure in Morocco's Atlas Mountains" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR FIVE-DAY HIGH ATLAS GROUP MTB ADVENTURE STARTS HERE</span>
          <h2>Ready to Plan Your High Atlas Group MTB Adventure?</h2>
          <p>
            Tell us your preferred dates, group size, riders' experience and mountain biking goals. We can discuss suitable routes, daily distances, climbing, equipment, accommodation and transfers for your five-day High Atlas Group MTB Adventure.
          </p>
          <a className="at-button" href="/contact">Plan Your High Atlas Group MTB Adventure <span>→</span></a>
        </div>
      </section>

      {/* CONTACT ENQUIRY FORM */}
      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Group Mountain Biking Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to explore Morocco by bike, from shorter group mountain biking breaks to longer guided journeys through the Atlas and other regions of Morocco.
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
              Discover Morocco by bike. Explore the Atlas Mountains of Morocco,
              rural valleys and unforgettable landscapes with
              Mountain Bike Morocco.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="at-footer-links">
              <a href="/cycling-trips">All Mountain Biking Tours</a>
              <a href="/cycling-trips/mtb">Mountain Bike Tours</a>
              <a href="/cycling-trips/e-mtb">E-MTB Tours</a>
              <a href="/cycling-trips/gravel">Gravel Mountain Biking</a>
              <a href="/cycling-trips/road">Road Mountain Biking</a>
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
              <a href="/cycling-trips">Explore Mountain Biking Tours</a>
            </div>
          </div>
        </div>
        <div className="at-container at-footer-bottom">
          <span>© {2026} Mountain Bike Morocco. All rights reserved.</span>
          <span> Ride the Atlas. Feel the Freedom.</span>
        </div>
      </footer>
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20high%20atlas%20group%20mtb%20adventure%205%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}