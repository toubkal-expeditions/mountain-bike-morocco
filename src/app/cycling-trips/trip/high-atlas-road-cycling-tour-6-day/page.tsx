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
  title: "High Atlas Road Cycling Tour – 6 Days | Mountain Bike Morocco",
  description:
    "Discover the High Atlas on a 6-day private road cycling adventure through scenic mountain roads, challenging climbs, valleys and traditional villages in Morocco.",
  alternates: {
    canonical: "/cycling-trips/trip/high-atlas-road-cycling-tour-6-day",
  },
};

const images = {
  hero: "/images/gravel-cycling-atlas-mountains.jpg",
  overview: "/images/gravel-cycling-morocco-expeditions.jpg",
  mountains: "/images/gravel-adventure-cycling-morocco.jpg",
  trails: "/images/gravel-adventure-morocco.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  valley: "/images/gravel-desert-cycling-expedition.jpg",
  cycling: "/images/gravel-desert-cycling-morocco.JPG",
  final: "/images/gravel-atlas-to-sahara-desert-mtb-tour.jpg",
};

const facts = [
  ["Duration", "6 days"],
  ["Destination", "High Atlas Mountains, Morocco"],
  ["Starting point", "Marrakech – to be confirmed"],
  ["Main areas", "High Atlas mountain region"],
  ["Cycling style", "Road cycling"],
  ["Difficulty", "To be confirmed against the final route"],
  ["Experience", "Previous road cycling experience recommended"],
  ["Tour format", "Private multi-day road cycling adventure"],
  ["Best season", "Spring and autumn, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Discover the High Atlas Mountains",
    text: "Explore the spectacular mountain landscapes of the High Atlas, with impressive peaks, quiet paved roads, dramatic climbs and beautiful valleys throughout your six-day cycling journey.",
  },
  {
    number: "02",
    title: "Ride Scenic Mountain Roads",
    text: "Experience the pleasure of road cycling through selected mountain routes, connecting rural landscapes, traditional settlements and panoramic viewpoints.",
  },
  {
    number: "03",
    title: "Experience Traditional Amazigh Villages",
    text: "Discover rural mountain communities, traditional architecture, local culture and the welcoming atmosphere of the High Atlas region.",
  },
  {
    number: "04",
    title: "Six Days of Road Cycling",
    text: "Enjoy a private multi-day road cycling experience combining mountain climbs, rewarding descents and scenic paved roads across Morocco's Atlas region.",
  },
];

const beyondTrail = [
  {
    title: "The character of the High Atlas",
    text: "Discover a dramatic mountain region shaped by rugged peaks, terraced hillsides, rocky landscapes and valleys that change character as you ride.",
  },
  {
    title: "Scenic mountain roads",
    text: "Ride through selected paved mountain roads and rural connections, with changing views across the High Atlas countryside.",
  },
  {
    title: "Traditional mountain villages",
    text: "Depending on the selected route, pass through Amazigh villages and settlements where traditional architecture reflects the history of the Atlas region.",
  },
  {
    title: "Local culture and hospitality",
    text: "Experience the atmosphere of mountain life and discover regional traditions, local food and the hospitality of communities along the journey.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival and Introduction to the High Atlas",
    location: "Marrakech – High Atlas region",
    distance: "≈ 72–109 km",
    elevation: "≈ 720–1520 m", riding: "Road cycling – programme to be confirmed",
    image: images.overview,
    text: "Meet the local team and review the arrangements for your six-day High Atlas road cycling adventure. Depending on the confirmed programme, travel from Marrakech towards the selected starting point in the mountains. Check your road bicycle and equipment, discuss the route and prepare for the days ahead. Any riding planned for this day will depend on your arrival time and the final itinerary. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet the team and review the trip arrangements",
      "Discuss the planned road cycling programme",
      "Travel to the agreed starting point if required",
      "Check your road bicycle and personal equipment",
      "Review the route and conditions for the following day",
      "Reach the agreed overnight accommodation",
    ],
  },
  {
    day: "02",
    title: "First Road Cycling Stage in the High Atlas",
    location: "High Atlas – Selected Mountain Roads",
    distance: "≈ 75–112 km",
    elevation: "≈ 800–1600 m", riding: "Road cycling",
    image: images.mountains,
    text: "Begin your road cycling journey through the mountain landscapes of the High Atlas. Ride selected paved roads connecting rural countryside and mountain scenery. The route will be planned according to the confirmed programme, road conditions and the group's riding level. Enjoy the changing views, mountain atmosphere and opportunities to stop along the way. Daily distance and elevation gain will be confirmed before departure. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast and preparation for the cycling stage",
      "Begin the selected paved mountain route",
      "Ride through rural landscapes and mountain scenery",
      "Experience the climbs and descents on the route",
      "Enjoy planned breaks and scenic stops",
      "Reach the agreed overnight location",
    ],
  },
  {
    day: "03",
    title: "Mountain Climbs and Panoramic Roads",
    location: "High Atlas – Mountain Region",
    distance: "≈ 78–115 km",
    elevation: "≈ 1000–1800 m", riding: "Road cycling",
    image: images.trails,
    text: "Continue your journey with another day of road cycling through the High Atlas. The selected route will focus on paved mountain roads, scenic climbs and rewarding descents. Experience the changing landscapes as the road crosses rural areas and mountain valleys. The exact route, distance and elevation will depend on the final programme and the group's experience. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Prepare for another day in the saddle",
      "Ride selected paved mountain roads",
      "Experience the climbs included in the route",
      "Enjoy scenic descents and mountain viewpoints",
      "Take planned breaks along the way",
      "Arrive at the agreed overnight accommodation",
    ],
  },
  {
    day: "04",
    title: "Discover the Valleys of the High Atlas",
    location: "High Atlas – Selected Valley Routes",
    distance: "≈ 72–109 km",
    elevation: "≈ 720–1520 m", riding: "Road cycling",
    image: images.valley,
    text: "Explore another part of the High Atlas through selected paved roads and rural connections. This stage offers opportunities to discover the character of the mountain valleys, traditional settlements and changing scenery. The daily route will be selected according to road conditions, available time and the group's riding level. Distance and elevation figures will be confirmed during trip planning. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast and preparation for the road stage",
      "Follow the selected mountain road route",
      "Discover rural valleys and mountain countryside",
      "Ride the planned climbs and descents",
      "Enjoy scenic stops along the route",
      "Continue to the agreed overnight location",
    ],
  },
  {
    day: "05",
    title: "Road Cycling Through Traditional Mountain Landscapes",
    location: "High Atlas – Rural Mountain Roads",
    distance: "≈ 75–112 km",
    elevation: "≈ 800–1600 m", riding: "Road cycling",
    image: images.village,
    text: "Enjoy another day exploring the High Atlas by road bike. Ride selected paved roads through mountain countryside and traditional villages, discovering the rural character of the region. The route can be discussed around your preferred riding pace and experience. The exact road selection, daily distance and elevation gain will be confirmed in your final itinerary. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Prepare for the fifth day of the journey",
      "Ride selected paved roads through the mountains",
      "Discover traditional villages and rural landscapes",
      "Experience the planned climbs and descents",
      "Enjoy breaks and opportunities for photographs",
      "Reach the agreed overnight accommodation",
    ],
  },
  {
    day: "06",
    title: "Final Road Cycling Stage and Return",
    location: "High Atlas – Final Destination",
    distance: "≈ 78–115 km",
    elevation: "≈ 880–1680 m", riding: "Road cycling",
    image: images.cycling,
    text: "Complete your six-day road cycling adventure with a final stage through the landscapes selected for your programme. Enjoy the last mountain roads and scenic views before reaching the agreed finishing point. Depending on the final arrangements, the day may include an onward transfer towards Marrakech. The finishing location, cycling distance and transfer details will be confirmed before departure. Build toward the final scenic section, then regroup before the planned finish or transfer. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast and final equipment check",
      "Begin the last selected road cycling stage",
      "Enjoy the final mountain roads and scenery",
      "Complete the six-day cycling programme",
      "Reach the agreed finishing point",
      "Arrange onward travel according to the confirmed itinerary",
    ],
  },
];

const inclusions = [
  "Trip planning and route coordination",
  "Local cycling support as agreed in your itinerary",
  "Accommodation specified in your confirmed itinerary",
  "Meals explicitly listed in your confirmed itinerary",
  "Road bicycle rental if specifically included",
  "Luggage or equipment transfers if agreed",
  "Transfers specified in your final proposal",
  "Support vehicle if explicitly included in your proposal",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Road bicycle unless included in your proposal",
  "Personal cycling equipment and clothing",
  "Meals and drinks not specified in the itinerary",
  "Personal expenses and tips",
  "Additional accommodation before or after the tour",
  "Additional activities and services not included in your proposal",
];

const preparation = [
  {
    title: "Choose a Suitable Road Bike",
    text: "Bring a road bicycle suitable for the selected mountain roads. Gearing, brakes, tyres and overall setup should be checked against the confirmed route and the climbs included in the programme.",
  },
  {
    title: "Prepare for Mountain Climbs",
    text: "The High Atlas includes varied mountain landscapes and challenging gradients. Suitable climbing gears, reliable brakes and appropriate tyres are important for the selected paved roads and descents.",
  },
  {
    title: "Build Your Cycling Endurance",
    text: "This is a six-day cycling experience. Previous road cycling experience and preparation for consecutive days in the saddle are recommended. Share your usual riding distances and fitness level when planning.",
  },
  {
    title: "Pack for Six Days of Cycling",
    text: "Bring a suitable helmet, gloves, cycling glasses, comfortable clothing, footwear, sun protection, hydration equipment and personal repair supplies. Pack appropriate layers for changing mountain temperatures.",
  },
];

const faqs = [
  {
    q: "How long is the High Atlas Road Cycling Tour?",
    a: "The tour is planned as a six-day road cycling experience. Exact riding time and daily distances depend on the final route and the group's preferences.",
  },
  {
    q: "Where does the tour start?",
    a: "The starting arrangements will be confirmed in your trip proposal. The programme can be discussed around departure from Marrakech and the selected route through the High Atlas.",
  },
  {
    q: "What type of roads can we expect?",
    a: "This tour is designed around road cycling on selected paved mountain roads and rural connections. Exact road selection and conditions depend on the confirmed route.",
  },
  {
    q: "Will there be mountain climbs?",
    a: "The High Atlas is a mountainous region, and the selected programme may include sustained climbs and descents. The exact gradients and elevation gain will be confirmed once the route is agreed.",
  },
  {
    q: "Do we need our own road bicycles?",
    a: "You can discuss bringing your own bicycle or arranging a rental. Bicycle availability, specifications, rental costs and equipment arrangements must be confirmed in your trip proposal.",
  },
  {
    q: "How difficult is the High Atlas Road Cycling Tour?",
    a: "Difficulty depends on the selected route, daily distance, elevation gain, gradients and weather conditions. Previous road cycling experience and preparation for consecutive riding days are recommended.",
  },
  {
    q: "Are the daily distances and elevation fixed?",
    a: "Exact daily distance and elevation figures have not been specified here. They depend on the confirmed route and will be agreed before the tour.",
  },
  {
    q: "Is accommodation included?",
    a: "Accommodation arrangements will be specified in your final proposal. Check the confirmed itinerary for the overnight locations, accommodation standard and included services.",
  },
  {
    q: "Is a support vehicle available?",
    a: "Support vehicle arrangements can be discussed when planning your tour. Any included vehicle support, luggage transfers or assistance will be specified in your final proposal.",
  },
  {
    q: "What is the best time for road cycling in the High Atlas?",
    a: "Spring and autumn can offer suitable conditions for cycling in the High Atlas, depending on the route and weather. Your travel dates should be considered when selecting the programme.",
  },
  {
    q: "Can the route be customised?",
    a: "This private experience can be discussed around your riding level, preferred routes, travel dates and available services. The final route and arrangements should be agreed before booking.",
  },
  {
    q: "What should I bring for the tour?",
    a: "Bring a helmet, road cycling clothing, gloves, suitable footwear, hydration equipment, sun protection and personal bicycle tools. Pack layers for changing mountain temperatures and the six-day programme.",
  },
];

const relatedTours = [
  {
    category: "ROAD CYCLING",
    title: "High Atlas Road Cycling Adventure",
    text: "Discover the mountain roads, scenic climbs and rural valleys of Morocco's High Atlas region.",
    image: "/images/gravel-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/road",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Anti-Atlas Gravel Discovery",
    text: "Explore the rugged landscapes of southern Morocco on a gravel cycling adventure.",
    image: "/images/gravel-atlas-to-sahara-desert-mtb-tour.jpg",
    href: "/cycling-trips/trip/anti-atlas-gravel-discovery-4-day",
  },
  {
    category: "CYCLING FROM MARRAKECH",
    title: "Cycling Trips from Marrakech",
    text: "Discover cycling experiences through selected mountain and countryside routes around Marrakech.",
    image: "/images/gravel-desert-cycling-morocco.JPG",
    href: "/cycling-trips",
  },
];

export default function HighAtlasRoadCyclingTour6DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Road cycling through the High Atlas Mountains of Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · HIGH ATLAS · ROAD CYCLING · 6 DAYS</span>
            <h1>High Atlas Road Cycling Tour</h1>
            <p className="at-landscape-lead">6 days of cycling through High Atlas mountain region.</p>
            <p className="at-hero-description">
            Discover the mountain landscapes of Morocco
            on a six-day road cycling adventure through
            the High Atlas, riding scenic paved roads,
            mountain climbs and traditional villages.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="6 Days">
          <strong>6</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>High Atlas Road Cycling Tour</h2>
          <div className="at-trip-proof"><span>High Atlas Mountains, Morocco</span>
              <span>Road cycling</span>
              <span>Private multi-day road cycling adventure</span></div>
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
                <div><span>Duration</span><strong>6 days</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>To be confirmed against the final route</strong></div>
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
              The High Atlas Road Cycling Tour is a
              six-day cycling experience designed to
              explore the mountain landscapes of Morocco.
              Discover dramatic peaks, rural valleys and
              traditional mountain communities.
            </p>
<p className="at-copy">
              The journey is planned around selected
              paved mountain roads and rural connections.
              Ride through the High Atlas, experience
              mountain climbs and enjoy scenic descents
              through the region.
            </p>
<p className="at-copy">
              This private road cycling adventure can be
              discussed around your riding level, preferred
              routes and travel dates. The exact route,
              daily distances, elevation and accommodation
              arrangements should be confirmed before departure.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"High Atlas Road Cycling Tour"} destination={"High Atlas Mountains, Morocco"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">SIX DAYS IN MOROCCO</span>
              <h2 className="at-heading">High Atlas Road Cycling Tour Itinerary</h2>
            </div>
            <p>
              A suggested six-day structure exploring
              selected paved mountain roads through
              the High Atlas region. The final route,
              daily distances, riding time and transfers
              are confirmed during trip planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines the proposed structure
            of the experience. Exact route selection,
            daily distance, elevation gain, road conditions,
            accommodation, meeting point and transfer
            arrangements depend on the final programme
            agreed with your group.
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
              <h2 className="at-heading">What Is Included in Your Road Cycling Tour?</h2>
            </div>
            <p>
              Final inclusions are confirmed in your
              booking proposal. Review the services
              listed below and check your personalised
              itinerary before confirming your trip.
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
              the High Atlas Road Cycling Tour.
              Contact our team if you need more details
              before planning your journey.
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
          <img src={images.final} alt="Mountain cycling landscape in the High Atlas region" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR ROAD CYCLING ADVENTURE STARTS HERE</span>
          <h2>Ready to Discover the High Atlas by Road Bike?</h2>
          <p>
            Tell us your preferred dates, group size,
            cycling experience and bicycle requirements.
            We can discuss a six-day road cycling adventure
            through the High Atlas and help plan an
            experience suited to your riding style.
          </p>
          <a className="at-button" href="/contact">Plan Your Road Cycling Adventure <span>→</span></a>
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
              Discover more ways to experience Morocco,
              from road cycling in the Atlas Mountains
              to gravel journeys through southern
              landscapes and the Anti-Atlas region.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20high%20atlas%20road%20cycling%20tour%206%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}