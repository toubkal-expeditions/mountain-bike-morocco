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
  title: "High Atlas Family Adventure – 5 Days | Mountain Bike Morocco",
  description:
    "Discover the High Atlas on a 5-day family cycling adventure in Morocco. Explore mountain scenery, valley tracks and traditional villages on a guided itinerary planned around your family's ages and riding experience.",
  alternates: {
    canonical: "/cycling-trips/trip/high-atlas-family-adventure-5-day",
  },
};

const images = {
  hero: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
  overview: "/images/atlas-mountains-cycling-expedition.jpg",
  mountains: "/images/Explore-Atlas-Mountains-bike.jpg",
  road: "/images/atlas-valley-cycling-morocco.jpg",
  village: "/images/morocco-berbre-villages.jpg",
  valley: "/images/atlas-mtb-tour-morocco.jpg",
  cycling: "/images/mountain-biking-holiday-morocco.jpeg",
  final: "/images/atlas-mountains-cycling-tour.jpg",
};

const facts = [
  ["Duration", "5 days"],
  ["Destination", "High Atlas Mountains, Morocco"],
  ["Starting point", "Marrakech – exact meeting point to be confirmed"],
  ["Cycling style", "Family mountain biking and scenic valley riding"],
  ["Difficulty", "Adapted to the family's experience and selected routes"],
  ["Experience", "Confident bicycle riders; off-road ability discussed before booking"],
  ["Tour format", "Guided family adventure"],
  ["Accommodation", "As confirmed in your personalised trip proposal"],
  ["Best season", "Spring and autumn, subject to mountain conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Five Days in Morocco's High Atlas Mountains",
    text: "Spend five days discovering the landscapes of the High Atlas on a family cycling adventure. The journey brings together mountain scenery, quiet valley routes and time to enjoy the region beyond Marrakech.",
  },
  {
    number: "02",
    title: "A Route Planned Around Your Family",
    text: "Share the ages, confidence and cycling experience of everyone joining. The route, daily distance and riding pace can then be discussed with the team so the programme is appropriate for the whole family.",
  },
  {
    number: "03",
    title: "Mountain Views, Valleys and Berber Villages",
    text: "Explore selected High Atlas routes through changing mountain landscapes, with opportunities to discover traditional villages and enjoy viewpoints along the way. Exact locations depend on the agreed itinerary.",
  },
  {
    number: "04",
    title: "A Family Adventure with Time to Explore",
    text: "The five-day format allows the riding plan to include breaks, scenic stops and time together. Your guide can discuss suitable route options based on the group's ability and local trail conditions.",
  },
];

const beyondTrail = [
  {
    title: "The High Atlas Mountains",
    text: "Discover the varied scenery of Morocco's High Atlas, from mountain slopes and open landscapes to dramatic valley views. The exact riding areas are selected according to your family's experience and the conditions during your trip.",
  },
  {
    title: "Traditional Mountain Villages",
    text: "Selected routes may pass through or near traditional Berber villages, offering a glimpse of the architecture and everyday life of the Atlas region. Stops are planned respectfully and according to the day's route.",
  },
  {
    title: "Five Days of Discovery",
    text: "Enjoy a five-day programme that balances cycling with time to appreciate the scenery. Daily stages, distances and riding times are agreed during trip planning rather than fixed before your family's needs are known.",
  },
  {
    title: "A Guided Family Cycling Holiday",
    text: "Travel as your own family group with a local cycling guide. Share your preferred dates, ages and riding levels so the route and practical arrangements can be discussed before booking.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Marrakech to the High Atlas – Meet Your Team",
    location: "Marrakech – High Atlas Mountains, exact area to be confirmed",
    distance: "≈ 15–29 km",
    elevation: "≈ 170–570 m", riding: "Arrival, bike setup and introductory ride if scheduled",
    image: "/images/atlas-mountains-cycling-tour.jpg",
    text: "Meet your team at the agreed point in Marrakech and travel towards the High Atlas according to the arrangements confirmed in your proposal. Meet your guide, review the five-day family programme and check each rider's bicycle and equipment. If arrival time and the agreed plan allow, enjoy a short introductory ride to get comfortable with the bikes and local surroundings. Your guide will explain the route plan and practical arrangements for the days ahead. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet your guide and review the five-day family programme",
      "Transfer from Marrakech if included in your confirmed arrangements",
      "Check bicycle sizing, brakes, tyres, helmets and personal equipment",
      "Discuss the family's riding expectations and route options",
      "Enjoy an introductory ride if timing and the agreed programme allow",
      "Settle into the confirmed accommodation arrangements",
    ],
  },
  {
    day: "02",
    title: "First High Atlas Routes – Discover the Mountain Terrain",
    location: "High Atlas – selected family-suitable mountain routes",
    distance: "≈ 18–32 km",
    elevation: "≈ 250–650 m", riding: "Scenic cycling stage adapted to the group",
    image: "/images/atlas-mtb-tour-morocco.jpg",
    text: "After breakfast, prepare for your first full day of riding in the High Atlas. Your guide will select a route suited to the family's experience, introducing the local terrain and allowing everyone to settle into the rhythm of the journey. Expect selected mountain tracks and scenic riding, with regular stops and adjustments to the pace as needed. The exact distance, climbing and technical character will be confirmed once the route is agreed. Settle into the rhythm of the route and use the first climb to find a steady pace. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's route and local conditions with your guide",
      "Begin with a suitable warm-up before continuing onto selected tracks",
      "Ride at a pace appropriate to the least experienced family member",
      "Pause for water, photographs and refreshments",
      "Discuss the following day's route with your guide",
    ],
  },
  {
    day: "03",
    title: "High Atlas Valleys and Traditional Villages",
    location: "High Atlas – selected valley and village routes",
    distance: "≈ 21–35 km",
    elevation: "≈ 330–730 m", riding: "Scenic mountain and valley cycling",
    image: "/images/atlas-valley-cycling-morocco.jpg",
    text: "Continue your family adventure on a route through selected High Atlas valley landscapes. Depending on the agreed itinerary, the ride may link quiet tracks with village surroundings and viewpoints across the mountains. Your guide will adapt the stage to the group's confidence and energy, allowing time to enjoy the scenery rather than rushing between sections. Specific villages, surfaces and riding distances depend on the final route plan. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Set out on a selected valley and mountain route",
      "Explore village surroundings where appropriate to the route",
      "Pause at suitable viewpoints and rest locations",
      "Keep the route and pace matched to the family's ability",
      "Return to the confirmed overnight location",
    ],
  },
  {
    day: "04",
    title: "A Further Day Exploring the High Atlas",
    location: "High Atlas – route selected for the family's ability",
    distance: "≈ 15–29 km",
    elevation: "≈ 170–570 m", riding: "A tailored cycling stage with optional route variations",
    image: "/images/mountain-biking-holiday-morocco.jpeg",
    text: "Enjoy another day discovering the High Atlas by bike. After discussing how everyone is feeling, your guide will choose a suitable route for the group, which may reveal a different landscape or riding character from the previous days. The overall plan remains appropriate for the family, with opportunities for scenic pauses and route adjustments where suitable. The precise route and technical level are confirmed during trip planning and reviewed locally. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Check the group's energy, confidence and equipment before departure",
      "Explore another selected section of High Atlas terrain",
      "Discuss optional route variations with your guide where suitable",
      "Allow time for breaks and scenic stops",
      "Prepare for the final day's ride and departure logistics",
    ],
  },
  {
    day: "05",
    title: "Final Family Ride and Return to Marrakech",
    location: "High Atlas Mountains – Marrakech",
    distance: "≈ 18–32 km",
    elevation: "≈ 250–650 m", riding: "Final ride subject to departure time and agreed programme",
    image: "/images/imlil-cycling-adventure-tour.jpeg",
    text: "Enjoy the final morning of your High Atlas Family Adventure. If your departure time and the agreed programme allow, finish with a relaxed ride on a suitable local route. Return the bikes and equipment, complete the trip with your guide and travel back to Marrakech if the transfer is included in your arrangements. Your team will confirm the timing, finishing point and transport details in advance. Build toward the final scenic section, then regroup before the planned finish or transfer. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Enjoy breakfast and review the final day's schedule",
      "Take a final family ride if included in the confirmed programme",
      "Return hired bicycles and equipment where applicable",
      "Finish the guided cycling programme at the agreed point",
      "Transfer to Marrakech if included in your arrangements",
    ],
  },
];

const inclusions = [
  "Five-day family cycling programme planning",
  "Route planning based on family ages and riding experience",
  "Local cycling guide as specified in your proposal",
  "Selected High Atlas routes and daily riding arrangements",
  "Accommodation only when specified in your proposal",
  "Bicycle rental if specifically included",
  "Helmets and protective equipment only when confirmed",
  "Transfers from Marrakech if specified in your proposal",
  "Meals and refreshments only when listed in your proposal",
  "On-route support only as detailed in your confirmed arrangements",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Bicycles unless included in your proposal",
  "Personal cycling clothing, shoes and equipment",
  "Helmets and protective equipment unless confirmed",
  "Transfers unless specifically included",
  "Accommodation unless listed in your proposal",
  "Meals and drinks not specified in your itinerary",
  "Personal expenses and tips",
  "Additional activities not listed in your proposal",
  "Services not specifically listed in your proposal",
];

const preparation = [
  {
    title: "Share Every Rider's Experience",
    text: "Tell us the ages, heights, cycling experience and confidence level of everyone joining. Be clear about previous off-road riding and any concerns so the route plan can be discussed realistically for the whole family.",
  },
  {
    title: "Choose Suitable Bicycles",
    text: "Bicycles should be correctly sized and mechanically sound, with reliable brakes, suitable tyres and gearing for the selected terrain. Discuss bike rental, children's sizes and any e-bike requirements before booking.",
  },
  {
    title: "Bring Essential Riding Equipment",
    text: "Bring a correctly fitting helmet for every rider, gloves, comfortable cycling clothing, suitable footwear, water bottles and personal sun protection. Confirm any additional protective equipment with your guide before departure.",
  },
  {
    title: "Pack for Five Days in the Mountains",
    text: "Prepare practical riding and evening clothing for changing mountain conditions. Bring a light extra layer, personal essentials and any medication or items your family needs during the five-day trip.",
  },
];

const faqs = [
  {
    q: "How long is the High Atlas Family Adventure?",
    a: "The tour is planned as a five-day family cycling adventure in Morocco's High Atlas Mountains. Daily routes, riding duration, meeting arrangements and finishing logistics will be confirmed in your personalised proposal.",
  },
  {
    q: "Is this High Atlas cycling adventure suitable for children?",
    a: "Suitability depends on each child's age, height, bicycle skills, off-road confidence and the routes selected. Share the details of every rider so the team can discuss appropriate terrain and support before confirming the trip.",
  },
  {
    q: "What age do children need to be to join?",
    a: "A fixed minimum age has not been specified for this tour. The appropriate age depends on a child's cycling ability, confidence, bicycle fit and the character of the agreed routes. Please provide the ages of everyone joining.",
  },
  {
    q: "Do we need previous mountain-biking experience?",
    a: "All participants should be confident bicycle riders. Previous off-road experience is useful if the agreed programme includes unpaved mountain tracks. The required level depends on the final route, so discuss each rider's experience before booking.",
  },
  {
    q: "How difficult are the routes?",
    a: "Difficulty is planned around the family's ability and the selected routes. High Atlas terrain can include different surfaces and gradients, so the final route choices and daily distances must be agreed after reviewing the group's experience.",
  },
  {
    q: "Where does the tour start?",
    a: "Marrakech is the proposed meeting and transfer point. The exact meeting location, departure time and transfer arrangements must be confirmed in your personalised proposal.",
  },
  {
    q: "Which areas of the High Atlas will we explore?",
    a: "The adventure focuses on selected mountain and valley routes in the High Atlas. Exact areas, villages and tracks depend on your family's needs, local conditions and the programme agreed before departure.",
  },
  {
    q: "How far will we cycle each day?",
    a: "Daily distances are not fixed on this page. They depend on the selected routes, climbing, trail conditions and the abilities of the riders. Approximate distance and riding time for each day will be discussed during trip planning.",
  },
  {
    q: "Can we book the adventure for our family only?",
    a: "Share your preferred dates, group size, riders' ages and cycling experience so the team can discuss a programme and arrangements around your family.",
  },
];

const relatedTours = [
  {
    category: "FAMILY CYCLING",
    title: "Four-Day Family Atlas Explorer",
    text: "Explore the Atlas together on a shorter family mountain and valley cycling journey.",
    image: "/images/atlas-berber-valley-bike.JPG",
    href: "/cycling-trips/trip/four-day-family-atlas-explorer-4-day",
  },
  {
    category: "FAMILY CYCLING",
    title: "Marrakech Countryside Family Cycling – 3 Days",
    text: "Discover countryside routes and family-friendly cycling landscapes beyond Marrakech.",
    image: "/images/ouirgane-valley-ebike-tour.jpg",
    href: "/cycling-trips/trip/marrakech-countryside-family-cycling-3-day",
  },
  {
    category: "MTB ADVENTURE",
    title: "Private Family MTB Holiday in Morocco – 5 Days",
    text: "Plan a private family mountain-bike holiday with selected Atlas trails and a tailored pace.",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/trip/private-family-mtb-holiday-morocco-5-day",
  },
];

export default function HighAtlasFamilyAdventurePage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="High Atlas family cycling ride in the Atlas Mountains of Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · HIGH ATLAS · FAMILY CYCLING · 5 DAYS</span>
            <h1>High Atlas Family Adventure</h1>
            <p className="at-landscape-lead">5 days of cycling through High Atlas Mountains, Morocco.</p>
            <p className="at-hero-description">
            Discover Morocco’s High Atlas on a five-day family cycling adventure.
            Explore mountain scenery, valley tracks and traditional villages
            with a guided programme planned around your family’s
            ages, confidence and riding experience.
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
          <h2>High Atlas Family Adventure</h2>
          <div className="at-trip-proof"><span>High Atlas Mountains, Morocco</span>
              <span>Family mountain biking and scenic valley riding</span>
              <span>Guided family adventure</span></div>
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
                <div><span>Duration</span><strong>5 days</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Family mountain biking and scenic valley riding</strong></div>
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
              High Atlas Family Adventure is a five-day
              journey for families who want to explore
              the mountain landscapes beyond the city together.
              Ride selected mountain trails and explore valley and village landscapes at a pace suited to your group.
            </p>
<p className="at-copy">
              Discover selected mountain trails, open landscapes and traditional villages while enjoying the varied scenery of the Atlas region.
            </p>
<p className="at-copy">
              All five days’ routes, distances, riding durations, accommodation, meeting point and transfer arrangements will be discussed and confirmed after we understand your group’s experience and needs.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"High Atlas Family Adventure"} destination={"High Atlas Mountains, Morocco"} cyclingType={"Mountain Bike"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">FIVE DAYS IN THE ATLAS MOUNTAINS</span>
              <h2 className="at-heading">High Atlas Family Adventure Itinerary</h2>
            </div>
            <p>
              Five days of family cycling through selected Atlas mountain and valley landscapes. Daily routes, distances and riding durations are confirmed during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines the proposed structure of the five-day family MTB holiday. Exact routes, distances, riding times, accommodation, meeting point, finishing point and transfer arrangements depend on the final programme agreed with your group and the riding experience of everyone joining.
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
              <h2 className="at-heading">What Is Included in Your High Atlas Family Adventure?</h2>
            </div>
            <p>
              Final inclusions are confirmed
              in your booking proposal.
              Check your personalised itinerary
              for guiding, bicycles, equipment,
              accommodation, transport
              and meals included in your
              five-day experience.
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
              about High Atlas Family Adventure. Contact
              our team if you need more
              details before planning
              your five-day mountain-bike holiday.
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
          <img src={images.final} alt="Family cycling adventure in Morocco's Atlas Mountains" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR FAMILY ATLAS MTB ADVENTURE STARTS HERE</span>
          <h2>Ready to Plan Your High Atlas Family Adventure?</h2>
          <p>
            Tell us your preferred dates,
            group size, riders' experience
            and cycling experience.
            We can discuss suitable routes,
            daily riding durations,
            equipment, accommodation
            and transfers for your
            five-day family cycling holiday in the Atlas Mountains of Morocco.
          </p>
          <a className="at-button" href="/contact">Plan Your High Atlas Family Adventure <span>→</span></a>
        </div>
      </section>

      {/* CONTACT ENQUIRY FORM */}
      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Village and Mountain Bike Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to explore
              Morocco by bike, from shorter family cycling escapes to longer private mountain-bike journeys in the Atlas and other regions of Morocco.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20high%20atlas%20family%20adventure%205%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}