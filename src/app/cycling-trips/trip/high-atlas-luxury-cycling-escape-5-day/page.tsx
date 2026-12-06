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
  title: "High Atlas Luxury Cycling Escape – 5 Days | Mountain Bike Morocco",
  description:
    "Discover the High Atlas on a 5-day luxury cycling escape in Morocco. Enjoy scenic mountain roads, traditional villages and a private cycling experience planned around your preferences.",
  alternates: {
    canonical: "/cycling-trips/trip/high-atlas-luxury-cycling-escape-5-day",
  },
};

const images = {
  hero: "/images/atlas-mountains-road-cycling-tour.jpg",
  overview: "/images/7-days-cycling-road-from-marrakech.jpg",
  mountains: "/images/atlas-mountains-cycling-expedition.jpg",
  pass: "/images/atlas-valley-cycling-morocco.jpg",
  village: "/images/morocco-berber-valley.jpg",
  valley: "/images/adventure-road-cycling-morocco.jpg",
  cycling: "/images/road-cycling-tour-morocco.jpg",
  final: "/images/road-cycling-holiday-morocco.jpg",
};

const facts = [
  ["Duration", "5 days"],
  ["Destination", "Morocco"],
  ["Region", "High Atlas Mountains"],
  ["Starting point", "To be confirmed"],
  ["Cycling style", "Road cycling"],
  ["Difficulty", "Adapted to the selected route"],
  ["Experience", "Previous cycling experience recommended"],
  ["Tour format", "Private luxury escape"],
  ["Best season", "Spring and autumn, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "A Luxury Atlas Cycling Escape",
    text: "Enjoy five days of cycling through the High Atlas region, combining scenic roads, mountain landscapes and a carefully planned private travel experience.",
  },
  {
    number: "02",
    title: "Ride the High Atlas Mountains",
    text: "Discover the dramatic scenery of the Atlas, with mountain roads, changing landscapes and opportunities to experience the character of rural Morocco.",
  },
  {
    number: "03",
    title: "Private and Personalised Experience",
    text: "Enjoy a private programme planned around your preferred dates, cycling background, riding pace and travel interests.",
  },
  {
    number: "04",
    title: "Comfort Beyond the Ride",
    text: "Discuss accommodation standards, transfers, meals and additional services as part of a personalised luxury cycling holiday proposal.",
  },
];

const beyondTrail = [
  {
    title: "The High Atlas Mountains",
    text: "Discover the mountain scenery of Morocco, with dramatic valleys, traditional settlements and beautiful roads through the Atlas region.",
  },
  {
    title: "Traditional Amazigh communities",
    text: "Experience the rural character of the High Atlas and discover traditional villages and communities along your selected route.",
  },
  {
    title: "Mountain landscapes",
    text: "Travel through changing scenery, from green valleys and mountain slopes to open high-altitude landscapes.",
  },
  {
    title: "A More Personal Journey",
    text: "Enjoy a private travel experience with a programme discussed around your group's preferred pace, interests and comfort requirements.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival and Introduction to the High Atlas",
    location: "Confirmed starting point – Morocco",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Road cycling – introductory selected route",
    image: images.overview,
    text: "Begin your five-day luxury cycling escape with the agreed arrival arrangements. Meet the team, review the cycling programme and prepare your bicycle before discovering the first selected roads in the High Atlas region. Enjoy an introductory ride suited to your experience and preferred pace. The precise starting point, route, distance, elevation gain and overnight arrangements will be confirmed in your personalised itinerary. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet the team at the agreed starting point",
      "Review your five-day private cycling programme",
      "Prepare and check your road bicycle",
      "Begin the selected introductory cycling route",
      "Discover the surrounding mountain scenery",
      "Enjoy planned breaks and suitable viewpoints",
      "Finish at the agreed accommodation",
      "Review the following day's arrangements",
    ],
  },
  {
    day: "02",
    title: "Cycling Through the High Atlas Mountains",
    location: "High Atlas – selected cycling route",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Road cycling – mountain roads and valleys",
    image: images.pass,
    text: "Continue your journey with a selected road cycling route through the High Atlas. Ride through mountain scenery and rural landscapes, enjoying the changing views along the way. The day's programme will be planned according to your group's cycling experience, preferred pace and local conditions. Exact roads, distance, elevation gain and overnight arrangements will be confirmed before departure. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's route and weather conditions",
      "Prepare your bicycle and personal equipment",
      "Set out on the selected mountain road route",
      "Ride through the agreed Atlas region",
      "Discover valleys and traditional settlements",
      "Take planned breaks and refreshments",
      "Finish at the agreed accommodation",
      "Review the next day's arrangements",
    ],
  },
  {
    day: "03",
    title: "Discover Scenic Mountain Roads and Villages",
    location: "High Atlas – selected route",
    distance: "≈ 38–60 km",
    elevation: "≈ 580–1180 m", riding: "Road cycling – mountain roads and countryside",
    image: images.mountains,
    text: "Spend another day discovering the High Atlas by road bike. Follow the selected route through mountain landscapes and traditional countryside, experiencing the character of the region along the way. Your private programme can be discussed around your group's cycling level and preferred pace. Exact roads, daily distance, elevation gain and overnight arrangements will be confirmed in your final itinerary. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's cycling programme",
      "Prepare your bicycle and equipment",
      "Begin the selected regional road cycling route",
      "Ride through mountain and rural landscapes",
      "Discover traditional villages along the route",
      "Enjoy planned stops and refreshments",
      "Finish at the agreed accommodation",
      "Prepare for the following day's ride",
    ],
  },
  {
    day: "04",
    title: "A Memorable Day on the Roads of the Atlas",
    location: "High Atlas – selected cycling region",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Road cycling – selected mountain route",
    image: images.valley,
    text: "Enjoy another day of cycling through the landscapes of the High Atlas. Discover selected mountain roads and rural scenery at a pace suited to your private group. The route will be planned around your experience, the final programme and local conditions. Daily distance, elevation gain, finishing point and accommodation arrangements will be confirmed during trip planning. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's route and local conditions",
      "Prepare for the day's road cycling",
      "Begin the selected mountain road route",
      "Experience the changing Atlas landscapes",
      "Discover rural areas and traditional settlements",
      "Take suitable breaks and refreshments",
      "Finish at the agreed accommodation",
      "Confirm the following day's arrangements",
    ],
  },
  {
    day: "05",
    title: "Final Cycling Experience and Departure",
    location: "Confirmed finishing point – Morocco",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Road cycling – selected final route",
    image: images.final,
    text: "Complete your five-day High Atlas luxury cycling escape with a final selected ride or the agreed departure arrangements. Enjoy the last mountain landscapes before finishing at your confirmed destination. Depending on the programme, the final day may include a shorter ride or a direct departure arrangement. The finishing point, return transfer and luggage arrangements will be specified in your final proposal. Build toward the final scenic section, then regroup before the planned finish or transfer. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Enjoy breakfast according to your accommodation arrangements",
      "Prepare your bicycle and equipment",
      "Complete the selected final ride if included",
      "Enjoy the last views of the Atlas region",
      "Finish at the agreed destination",
      "Pack your cycling equipment and luggage",
      "Arrange the return transfer if included",
      "Complete your five-day cycling escape",
    ],
  },
];

const inclusions = [
  "Five-day route planning and cycling arrangements",
  "Private programme planning for your group",
  "Local cycling support as agreed in your itinerary",
  "Luxury accommodation only when specifically included",
  "Road bicycle rental if specifically included",
  "Transfers specified in your final proposal",
  "Support vehicle if explicitly included in your proposal",
  "Meals and refreshments only when listed in your proposal",
  "Additional comfort services if agreed",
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
    text: "Use a road bicycle in good mechanical condition, with suitable gearing, reliable brakes and tyres appropriate for the confirmed mountain roads.",
  },
  {
    title: "Prepare for Five Days of Cycling",
    text: "A five-day cycling escape requires suitable fitness and the ability to manage consecutive days on the bicycle. Previous road cycling experience is recommended.",
  },
  {
    title: "Bring Your Cycling Equipment",
    text: "Bring a suitable helmet, cycling clothing, gloves, glasses, footwear, hydration equipment, sun protection and basic personal repair supplies.",
  },
  {
    title: "Be Ready for Mountain Conditions",
    text: "Weather and temperatures can change with altitude in the High Atlas. Carry suitable layers and protection against sun, wind and changing conditions.",
  },
];

const faqs = [
  {
    q: "How long is the High Atlas Luxury Cycling Escape?",
    a: "This is a five-day cycling escape in Morocco's High Atlas region. The programme combines selected cycling routes with the travel and accommodation arrangements agreed for your group.",
  },
  {
    q: "Is this a private cycling holiday?",
    a: "The experience is planned as a private cycling holiday. Your dates, cycling programme and travel arrangements can be discussed according to your group's requirements.",
  },
  {
    q: "What makes this a luxury cycling escape?",
    a: "The holiday is designed around a more personalised travel experience. Accommodation standards, transfers, meals and additional comfort services can be discussed and specified in your proposal.",
  },
  {
    q: "Where does the tour start?",
    a: "The exact starting point will be confirmed in your trip proposal. Departure arrangements and any transfer from Marrakech can be discussed when planning your holiday.",
  },
  {
    q: "Where does the tour finish?",
    a: "The finishing point depends on the selected route and your agreed programme. The precise destination and any return transfer will be confirmed in your final itinerary.",
  },
  {
    q: "Which areas of the High Atlas will we visit?",
    a: "The route will be planned around selected areas of the High Atlas. Exact roads, towns, villages and overnight stops depend on the itinerary confirmed for your group.",
  },
  {
    q: "Can the itinerary be adapted to our group?",
    a: "The private format allows the programme to be discussed around your group's cycling background, preferred pace and travel requirements. The final route will also depend on road conditions and practical logistics.",
  },
  {
    q: "How far will we cycle each day?",
    a: "Daily distances have not been fixed on this page. They depend on the selected route, your group's experience, road conditions and the agreed programme. Exact distances will be confirmed during trip planning.",
  },
  {
    q: "How much climbing should we expect?",
    a: "Elevation gain depends on the selected mountain roads and route. Exact daily figures should be confirmed once the itinerary has been planned.",
  },
  {
    q: "Is this holiday suitable for beginner cyclists?",
    a: "Previous road cycling experience is recommended because the holiday involves several days of riding and may include mountain climbs. The final difficulty depends on the selected routes, daily distances and your group's experience.",
  },
  {
    q: "Is luxury accommodation included?",
    a: "Accommodation arrangements depend on your selected programme. The accommodation category, included nights and meal arrangements will be clearly specified in your final proposal.",
  },
  {
    q: "Are transfers included?",
    a: "Transfers depend on your selected starting point, finishing point and final proposal. Any included pick-up, drop-off or support vehicle arrangements will be confirmed before booking.",
  },
  {
    q: "Can we rent road bicycles in Morocco?",
    a: "You can discuss bringing your own road bicycles or arranging rentals. Bicycle availability, specifications and rental costs must be confirmed before booking.",
  },
  {
    q: "What is the best season for cycling in the High Atlas?",
    a: "Spring and autumn can offer suitable conditions for cycling in the High Atlas. Weather varies with altitude and selected routes, so conditions should be checked before departure.",
  },
  {
    q: "What should we bring for the five-day escape?",
    a: "Bring a helmet, road cycling clothing, gloves, suitable shoes, hydration, sun protection, a windproof layer and personal bicycle repair supplies. Bring personal items required for your agreed accommodation arrangements.",
  },
];

const relatedTours = [
  {
    category: "ROAD CYCLING",
    title: "Private Morocco Road Cycling Holiday",
    text: "Enjoy a private seven-day road cycling holiday planned around your group and preferred routes.",
    image: "/images/road-cycling-holiday-morocco.jpg",
    href: "/cycling-trips/trip/private-morocco-road-cycling-holiday-7-day",
  },
  {
    category: "ROAD CYCLING",
    title: "South Morocco Road Cycling Journey",
    text: "Discover southern Morocco on a multi-day road cycling journey through changing landscapes.",
    image: "/images/road-cycling-morocco.jpg",
    href: "/cycling-trips/trip/south-morocco-road-cycling-journey-6-day",
  },
  {
    category: "ROAD CYCLING",
    title: "Atlas to Sahara Road Cycling Expedition",
    text: "Explore a longer road cycling journey through Morocco's mountain and desert landscapes.",
    image: "/images/7-days-cycling-road-from-marrakech.jpg",
    href: "/cycling-trips/trip/atlas-to-sahara-road-cycling-expedition-8-day",
  },
];

export default function HighAtlasLuxuryCyclingEscape5DaysPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Cycling through the mountain landscapes of the High Atlas in Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · HIGH ATLAS · LUXURY CYCLING · 5 DAYS</span>
            <h1>High Atlas Luxury Cycling Escape</h1>
            <p className="at-landscape-lead">5 days of cycling through Morocco.</p>
            <p className="at-hero-description">
            Discover the High Atlas on a
            five-day private cycling escape.
            Ride scenic mountain roads,
            explore traditional villages and
            enjoy a personalised journey
            planned around your group,
            riding experience and comfort.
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
          <h2>High Atlas Luxury Cycling Escape</h2>
          <div className="at-trip-proof"><span>Morocco</span>
              <span>Road cycling</span>
              <span>Private luxury escape</span></div>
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
                <div><span>Destination</span><strong>Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>5 days</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Adapted to the selected route</strong></div>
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
              The High Atlas Luxury Cycling
              Escape is a five-day experience
              for riders who want to discover
              Morocco's mountain landscapes
              by bicycle while enjoying a
              personalised private travel
              programme.
            </p>
<p className="at-copy">
              Ride selected mountain roads,
              discover rural valleys and
              traditional villages, and enjoy
              a journey planned around your
              cycling background, preferred
              pace and travel interests.
            </p>
<p className="at-copy">
              Accommodation standards,
              daily routes, distances, elevation
              gain, starting point, overnight
              stops and transfers will be
              discussed and confirmed in
              your personalised proposal.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"High Atlas Luxury Cycling Escape"} destination={"Morocco"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">FIVE DAYS IN THE HIGH ATLAS</span>
              <h2 className="at-heading">High Atlas Luxury Cycling Itinerary</h2>
            </div>
            <p>
              Five days of private cycling
              through selected landscapes
              of the High Atlas. Daily routes,
              distances, elevation, overnight
              stops and transfers are confirmed
              during trip planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines the proposed
            structure of the five-day escape.
            Exact route selection, daily distance,
            elevation gain, meeting point,
            accommodation, finishing point,
            road conditions and transfer
            arrangements depend on the final
            programme agreed with your group.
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
              <h2 className="at-heading">What Is Included in Your Luxury Cycling Escape?</h2>
            </div>
            <p>
              Final inclusions are confirmed
              in your booking proposal.
              Check your personalised itinerary
              for accommodation, transport,
              meals and services included
              in your five-day experience.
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
              about the High Atlas Luxury
              Cycling Escape. Contact our
              team if you need more details
              before planning your five days.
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
          <img src={images.final} alt="Mountain road cycling landscape in Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR HIGH ATLAS JOURNEY STARTS HERE</span>
          <h2>Ready to Plan Your Luxury Cycling Escape?</h2>
          <p>
            Tell us your preferred dates,
            group size, cycling experience
            and accommodation preferences.
            We can discuss the daily routes,
            starting point, overnight stays,
            finishing point and arrangements
            for your five-day escape.
          </p>
          <a className="at-button" href="/contact">Plan Your Luxury Cycling Escape <span>→</span></a>
        </div>
      </section>

      {/* CONTACT ENQUIRY FORM */}
      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Road Cycling Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to experience
              Morocco by bike, from private
              cycling holidays in the Atlas
              Mountains to longer journeys
              across the country.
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
          <span>Ride the Atlas. Feel the Freedom.</span>
        </div>
      </footer>
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20high%20atlas%20luxury%20cycling%20escape%205%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}