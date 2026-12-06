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
  title: "South Morocco Gravel Expedition – 5 Days | Mountain Bike Morocco",
  description:
    "Discover southern Morocco on a five-day gravel cycling expedition through changing landscapes, remote countryside, mountain roads and traditional villages. A private gravel adventure with Mountain Bike Morocco.",
  alternates: {
    canonical: "/cycling-trips/trip/south-morocco-gravel-expedition-5-day",
  },
};

const images = {
  hero: "/images/gravel-desert-cycling-morocco.JPG",
  overview: "/images/gravel-adventure-morocco.jpg",
  mountains: "/images/gravel-cycling-atlas-mountains.jpg",
  trails: "/images/gravel-adventure-cycling-morocco.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  valley: "/images/gravel-cycling-morocco-expeditions.jpg",
  cycling: "/images/gravel-desert-cycling-expedition.jpg",
  final: "/images/gravel-atlas-to-sahara-desert-mtb-tour.jpg",
};

const facts = [
  ["Duration", "5 days / 4 nights"],
  ["Destination", "South Morocco"],
  ["Starting point", "To be confirmed"],
  ["Main areas", "Southern Morocco and surrounding mountain landscapes"],
  ["Cycling style", "Gravel cycling"],
  ["Difficulty", "To be confirmed against the final route"],
  ["Experience", "Previous cycling experience recommended"],
  ["Tour format", "Private multi-day gravel expedition"],
  ["Best season", "Spring and autumn; conditions vary"],
];

const highlights = [
  {
    number: "01",
    title: "Discover Southern Morocco",
    text: "Explore the landscapes of southern Morocco on a five-day gravel cycling expedition, travelling beyond the main roads and discovering a changing environment throughout the journey.",
  },
  {
    number: "02",
    title: "Ride Remote Gravel Roads",
    text: "Discover selected gravel roads, rural tracks and quiet connecting roads. The daily route is planned according to the terrain, road conditions and your group's riding experience.",
  },
  {
    number: "03",
    title: "Experience Traditional Villages",
    text: "Pass through rural settlements and discover the architecture, agricultural landscapes and local communities that give southern Morocco its distinctive character.",
  },
  {
    number: "04",
    title: "Five Days of Gravel Adventure",
    text: "Enjoy a private multi-day cycling experience combining varied terrain, changing scenery and time on the bike, with the final programme planned around your group.",
  },
];

const beyondTrail = [
  {
    title: "The Landscapes of Southern Morocco",
    text: "Discover a region of changing scenery, open spaces, dry hills and mountain surroundings. The landscapes and terrain vary according to the selected route.",
  },
  {
    title: "Traditional Amazigh Communities",
    text: "Depending on the confirmed route, pass through rural settlements and discover the traditions, architecture and everyday life of local Amazigh communities.",
  },
  {
    title: "Rural Architecture and Agriculture",
    text: "Explore the character of southern Moroccan villages, where traditional buildings, cultivated land and local ways of life form part of the landscape.",
  },
  {
    title: "A Journey Beyond the Main Roads",
    text: "Gravel cycling offers an active way to explore the region, connecting quieter roads and suitable tracks while travelling at your own cycling pace.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival and First Gravel Stage",
    location: "Starting point – Southern Morocco",
    distance: "≈ 47–74 km",
    elevation: "≈ 470–1070 m", riding: "Gravel cycling stage",
    image: images.overview,
    text: "Meet the local team at the agreed starting point and review the arrangements for your five-day gravel expedition. After checking your bicycle and equipment, begin the first cycling stage along selected roads and gravel sections. This opening day introduces the landscapes and riding conditions of southern Morocco. The exact starting location, route, distance, elevation gain and overnight arrangements will be confirmed in your personalised itinerary. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet the team and review the expedition programme",
      "Check your gravel bicycle and personal equipment",
      "Review the route and daily riding arrangements",
      "Begin the first gravel cycling stage",
      "Enjoy scenic stops along the selected route",
      "Arrive at the agreed overnight accommodation",
    ],
  },
  {
    day: "02",
    title: "Gravel Roads and Southern Landscapes",
    location: "Southern Morocco – Rural Routes",
    distance: "≈ 50–77 km",
    elevation: "≈ 550–1150 m", riding: "Full-day gravel cycling",
    image: images.trails,
    text: "Continue your journey through the landscapes of southern Morocco. The route may combine suitable gravel tracks, rural roads and paved connections, depending on the selected area and road conditions. Enjoy a full day of cycling at a pace agreed with your group, with breaks planned along the way. The precise route and overnight location will be confirmed before departure. Settle into the rhythm of the route and use the first climb to find a steady pace. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Continue along the planned gravel route",
      "Explore selected rural roads and tracks",
      "Discover changing landscapes along the way",
      "Take breaks according to the group's riding pace",
      "Arrive at the planned overnight location",
    ],
  },
  {
    day: "03",
    title: "Through Villages and Remote Countryside",
    location: "Southern Morocco – Village and Countryside Routes",
    distance: "≈ 53–80 km",
    elevation: "≈ 630–1230 m", riding: "Full-day gravel cycling",
    image: images.village,
    text: "The third day continues the gravel expedition through the rural landscapes of southern Morocco. Depending on the confirmed route, ride through traditional settlements, cultivated areas and quieter countryside roads. Take time to appreciate the architecture and local atmosphere along the journey. The route, riding distance, elevation gain and accommodation arrangements depend on the final programme. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Set out on the third cycling stage",
      "Ride through selected rural and gravel routes",
      "Discover traditional villages along the route where applicable",
      "Enjoy stops for photographs and refreshments",
      "Complete the stage at the agreed overnight location",
    ],
  },
  {
    day: "04",
    title: "A Further Journey into Southern Morocco",
    location: "Southern Morocco – Selected Gravel Routes",
    distance: "≈ 47–74 km",
    elevation: "≈ 470–1070 m", riding: "Full-day gravel cycling",
    image: images.valley,
    text: "Enjoy another day exploring the changing terrain of southern Morocco. The selected route may include open countryside, mountain surroundings and remote gravel sections, depending on the final itinerary. Your daily riding programme will be discussed around the group's experience, the terrain and current conditions. Finish the day's stage at the accommodation specified in your confirmed trip proposal. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Prepare for the fourth gravel cycling stage",
      "Explore the selected roads and landscapes",
      "Ride at a pace suited to the group",
      "Enjoy planned stops during the day",
      "Arrive at the agreed overnight accommodation",
    ],
  },
  {
    day: "05",
    title: "Final Gravel Stage and Expedition Finish",
    location: "Southern Morocco – Agreed Finish Point",
    distance: "≈ 50–77 km",
    elevation: "≈ 550–1150 m", riding: "Final gravel cycling stage",
    image: images.cycling,
    text: "Complete your South Morocco Gravel Expedition with the final cycling stage. Follow the selected route towards the agreed finishing point, enjoying the last landscapes of your journey. At the end of the ride, the team will coordinate the departure arrangements specified in your confirmed itinerary. Any transfers, onward travel or additional services will be agreed before the expedition. Build toward the final scenic section, then regroup before the planned finish or transfer. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Prepare for the final cycling stage",
      "Ride the selected gravel route",
      "Enjoy the final landscapes of the expedition",
      "Complete the ride at the agreed finish point",
      "Continue with onward arrangements as confirmed",
    ],
  },
];

const inclusions = [
  "Trip planning and route coordination",
  "Local cycling support as agreed in your itinerary",
  "Accommodation if specified in your confirmed proposal",
  "Meals explicitly listed in your confirmed itinerary",
  "Gravel bicycle rental if specifically included",
  "Luggage or equipment transfers if agreed",
  "Transfers specified in your final proposal",
  "Support vehicle if explicitly included in your proposal",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Gravel bicycle unless included in your proposal",
  "Personal cycling equipment and clothing",
  "Meals and drinks not specified in the itinerary",
  "Personal expenses and tips",
  "Additional nights or accommodation not listed in your proposal",
  "Additional activities and services not included in your proposal",
];

const preparation = [
  {
    title: "Choose a Suitable Gravel Bike",
    text: "Bring a gravel bicycle suitable for the confirmed roads and surfaces. Tyre width, gearing, brakes and overall setup should match the terrain and riding conditions of the expedition.",
  },
  {
    title: "Prepare for Multi-Day Riding",
    text: "Five consecutive days of cycling require suitable preparation. Previous cycling experience is recommended. Share your usual riding distances and fitness level when discussing the route.",
  },
  {
    title: "Be Ready for Changing Conditions",
    text: "Southern Morocco includes varied landscapes and potentially exposed riding conditions. Temperatures, wind and road surfaces can change according to the season and selected route.",
  },
  {
    title: "Pack Essential Cycling Equipment",
    text: "Bring a suitable helmet, gloves, cycling glasses, comfortable clothing, suitable footwear, sun protection, hydration equipment and personal repair supplies. Confirm luggage arrangements before departure.",
  },
];

const faqs = [
  {
    q: "How long is the South Morocco Gravel Expedition?",
    a: "The expedition is planned as a five-day gravel cycling tour, with four nights of accommodation if included in your confirmed programme. The exact daily riding time and distance depend on the selected route.",
  },
  {
    q: "Where does the expedition start?",
    a: "The starting point will be confirmed during trip planning. Your final proposal will specify the meeting location, departure arrangements and any transfers required before the first cycling stage.",
  },
  {
    q: "Which areas of southern Morocco will we explore?",
    a: "The expedition is designed around the landscapes of southern Morocco. The exact valleys, villages, roads and overnight locations have not been fixed on this page and will be specified in the confirmed route proposal.",
  },
  {
    q: "How many kilometres will we cycle each day?",
    a: "Daily distances have not been specified here. They will depend on the selected route, terrain, elevation gain, road conditions and your group's riding experience. The daily programme should be agreed before booking.",
  },
  {
    q: "How difficult is the South Morocco Gravel Expedition?",
    a: "The difficulty depends on the total distance, daily elevation gain, road surfaces, weather and the number of consecutive riding days. Previous cycling experience is recommended. Share your riding background so a suitable route can be discussed.",
  },
  {
    q: "Do we need to bring our own gravel bicycles?",
    a: "You can discuss bringing your own bicycle or arranging a rental. Bicycle availability, specifications, rental costs and equipment arrangements must be confirmed in your trip proposal.",
  },
  {
    q: "Is a support vehicle available during the expedition?",
    a: "Support vehicle arrangements can be discussed when planning your trip. Any included vehicle support, luggage transfers or mechanical assistance will be specified in your final proposal.",
  },
  {
    q: "What accommodation is included?",
    a: "Accommodation arrangements depend on the selected route and confirmed package. The type of accommodation, number of nights and included services should be clearly listed in your final proposal.",
  },
  {
    q: "What is the best time for gravel cycling in southern Morocco?",
    a: "Spring and autumn are generally suitable periods to consider for cycling in southern Morocco. Conditions vary by location and elevation, so the travel dates and route should be reviewed together before booking.",
  },
  {
    q: "Can the expedition be customised?",
    a: "This private expedition can be discussed around your riding level, preferred terrain, travel dates and group requirements. The final route, accommodation and support services should be agreed before booking.",
  },
  {
    q: "What should I bring for five days of gravel cycling?",
    a: "Bring a helmet, cycling clothing, gloves, suitable footwear, hydration equipment, sun protection and personal bicycle tools. You should also prepare suitable clothing and personal items for the overnight stops. The final equipment and luggage list will depend on the confirmed arrangements.",
  },
];

const relatedTours = [
  {
    category: "GRAVEL CYCLING",
    title: "Atlas to Desert Gravel Adventure",
    text: "Explore changing landscapes on a longer gravel journey connecting the Atlas region with southern Morocco.",
    image: "/images/gravel-atlas-to-sahara-desert-mtb-tour.jpg",
    href: "/cycling-trips/trip/atlas-to-desert-gravel-adventure-ride-5-day",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Three Valleys Gravel Tour",
    text: "Discover contrasting Atlas valleys, rural roads and traditional villages on a four-day gravel cycling adventure.",
    image: "/images/gravel-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/trip/three-valley-gravel-tour-4-day",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Anti-Atlas Gravel Discovery",
    text: "Explore the landscapes and rural roads of the Anti-Atlas on a multi-day gravel cycling journey.",
    image: "/images/gravel-cycling-morocco.jpg",
    href: "/cycling-trips/trip/anti-atlas-gravel-discovery-4-day",
  },
];

export default function SouthMoroccoGravelExpedition5DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Gravel cycling through the landscapes of southern Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · SOUTH MOROCCO · GRAVEL · 5 DAYS</span>
            <h1>South Morocco Gravel Expedition</h1>
            <p className="at-landscape-lead">5 days of cycling through Southern Morocco and surrounding mountain landscapes.</p>
            <p className="at-hero-description">
            Discover the landscapes of southern Morocco
            on a five-day gravel cycling expedition.
            Ride selected rural roads and gravel routes,
            explore traditional villages and experience
            the changing scenery of the region.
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
          <h2>South Morocco Gravel Expedition</h2>
          <div className="at-trip-proof"><span>South Morocco</span>
              <span>Gravel cycling</span>
              <span>Private multi-day gravel expedition</span></div>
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
                <div><span>Destination</span><strong>South Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>5 days / 4 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>To be confirmed against the final route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Gravel cycling</strong></div>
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
              The South Morocco Gravel Expedition is a
              five-day cycling journey designed to explore
              the changing landscapes of southern Morocco.
              Travel beyond the main roads and discover
              the region at cycling pace.
            </p>
<p className="at-copy">
              Depending on the selected route, the journey
              can combine suitable gravel tracks, rural
              roads and paved connections. The landscapes
              may include open countryside, mountain
              surroundings and traditional settlements.
            </p>
<p className="at-copy">
              This private expedition can be planned around
              your riding experience, preferred terrain and
              travel dates. The exact route, daily distances,
              elevation gain, accommodation and support
              arrangements should be confirmed before departure.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"South Morocco Gravel Expedition"} destination={"South Morocco"} cyclingType={"Gravel Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">FIVE DAYS IN MOROCCO</span>
              <h2 className="at-heading">South Morocco Gravel Expedition Itinerary</h2>
            </div>
            <p>
              A suggested five-day structure exploring
              selected gravel routes in southern Morocco.
              The final starting point, daily stages,
              accommodation and transfers are confirmed
              during trip planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines the proposed structure
            of the expedition. Exact route selection,
            daily distances, elevation gain, road surfaces,
            overnight locations and support arrangements
            depend on the final programme agreed with your group.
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
              <h2 className="at-heading">What Is Included in Your Gravel Expedition?</h2>
            </div>
            <p>
              Final inclusions are confirmed in your
              booking proposal. Review the services
              listed below and check your personalised
              itinerary before confirming your expedition.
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
              the South Morocco Gravel Expedition.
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
          <img src={images.final} alt="Gravel cycling landscape in southern Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR GRAVEL EXPEDITION STARTS HERE</span>
          <h2>Ready to Explore Southern Morocco by Gravel Bike?</h2>
          <p>
            Tell us your preferred dates, group size,
            cycling experience and bicycle requirements.
            We can discuss a five-day gravel expedition
            in southern Morocco and help plan a journey
            suited to your riding style.
          </p>
          <a className="at-button" href="/contact">Plan Your Gravel Expedition <span>→</span></a>
        </div>
      </section>

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Gravel Cycling Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to experience Morocco,
              from the Atlas Mountains and traditional
              valleys to longer gravel journeys through
              the landscapes of the south.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20south%20morocco%20gravel%20expedition%205%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}