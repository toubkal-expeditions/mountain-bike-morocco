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
  title: "Private Road Cycling Tour in Morocco – 4 to 7 Days | Mountain Bike Morocco",
  description:
    "Discover Morocco on a private 4 to 7-day road cycling tour. Ride scenic Atlas mountain roads, quiet countryside routes and rewarding climbs on a flexible itinerary planned around your fitness, experience and travel dates.",
  alternates: {
    canonical: "/cycling-trips/trip/private-road-cycling-tour-4-to-7-days",
  },
};

const images = {
  hero: "/images/road-bike-tour-morocco.jpg",
  overview: "/images/atlas-mountains-road-cycling-tour.jpg",
  mountains: "/images/road-cycling-holiday-morocco.jpg",
  road: "/images/road-cycling-tour-morocco.jpg",
  village: "/images/adventure-road-cycling-morocco.jpg",
  valley: "/images/7-days-cycling-road-from-marrakech.jpg",
  cycling: "/images/road-cycling-holiday-tour-morocco.jpg",
  final: "/images/7-days-cycling-road-from.jpeg",
};

const facts = [
  ["Duration", "4 to 7 days / flexible itinerary"],
  ["Destination", "High Atlas Mountains and selected regions of Morocco"],
  ["Starting point", "Marrakech – meeting point to be confirmed"],
  ["Cycling style", "Private guided road cycling"],
  ["Difficulty", "Moderate to challenging, depending on route"],
  ["Experience", "Road cyclists with good fitness and consecutive-day endurance"],
  ["Tour format", "Private tour for individuals, couples or groups"],
  ["Accommodation", "Selected according to your personalised itinerary"],
  ["Best season", "Spring and autumn, subject to route and weather conditions"],
];

const highlights = [
  {
    number: "01",
    title: "A Private Road Cycling Tour Built Around You",
    text: "Enjoy four to seven days of road cycling in Morocco with a private itinerary shaped around your dates, fitness, experience and preferred riding style. Travel at your own pace, with route choices and daily stages discussed before departure.",
  },
  {
    number: "02",
    title: "Climb into the High Atlas",
    text: "Discover the dramatic scenery of the Atlas Mountains on selected paved mountain roads. Depending on your chosen route, enjoy sustained climbs, flowing descents and panoramic views across valleys and mountain villages.",
  },
  {
    number: "03",
    title: "Quiet Roads and Changing Landscapes",
    text: "Link mountain roads, rural routes and open countryside on a journey that reveals different sides of Morocco. The exact regions and road conditions are selected according to the season and your riding goals.",
  },
  {
    number: "04",
    title: "Your Own Pace, Your Own Challenge",
    text: "Choose a shorter four-day escape or extend the experience to seven days. Daily distances, climbing, rest stops and support arrangements are discussed to create a rewarding private cycling holiday.",
  },
];

const beyondTrail = [
  {
    title: "The High Atlas on Road Bike",
    text: "Ride through mountain scenery on selected paved routes, with the possibility of long climbs, sweeping descents and wide views. The exact roads depend on your preferred challenge and the conditions at the time of travel.",
  },
  {
    title: "Villages and Rural Morocco",
    text: "Selected stages pass through or near traditional settlements and agricultural valleys. Pause for refreshments, photographs and a closer appreciation of the landscapes along the route.",
  },
  {
    title: "A Journey That Can Grow to Seven Days",
    text: "The four-day itinerary provides the core private cycling escape. Optional fifth, sixth and seventh days create room for additional regions, longer rides, a more relaxed schedule or a recovery day.",
  },
  {
    title: "Private Support and Flexible Planning",
    text: "Discuss your preferred daily distance, climbing, pace, accommodation and support vehicle needs before booking. The final plan is confirmed around your experience and the roads selected for your trip.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Marrakech to the Atlas – Meet, Prepare and Ride",
    location: "Marrakech – selected Atlas riding area",
    distance: "≈ 72–109 km",
    elevation: "≈ 720–1520 m", riding: "Meet-up, bike check and introductory road ride",
    image: "/images/road-bike-tour-morocco.jpg",
    text: "Meet your guide at the agreed point in Marrakech and review the private tour plan. If a transfer is included, travel towards the selected starting area and prepare your road bike for the first stage. Check bike fit, tyres, brakes, gearing, bottles and essential equipment. When timing and conditions allow, enjoy a short introductory ride to settle into the roads and confirm the pace for the days ahead. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet your guide and review the private itinerary",
      "Transfer to the agreed starting area if included",
      "Check bike fit, tyres, brakes, gearing and equipment",
      "Review road conditions, riding pace and support arrangements",
      "Enjoy an introductory ride if timing and conditions allow",
      "Settle into the confirmed overnight arrangements",
    ],
  },
  {
    day: "02",
    title: "Ride the Scenic Roads of the High Atlas",
    location: "Selected High Atlas roads and valleys",
    distance: "≈ 75–112 km",
    elevation: "≈ 800–1600 m", riding: "Guided road cycling stage",
    image: "/images/atlas-mountains-road-cycling-tour.jpg",
    text: "After breakfast, set out on a road stage through the selected Atlas area. Follow paved mountain and valley roads, with the day's distance and climbing planned around your fitness and preferred pace. Enjoy the changing views, regroup where needed and take time for refreshments and photographs before reaching the overnight stop confirmed in your itinerary. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the route, weather and road conditions",
      "Ride the agreed paved mountain and valley roads",
      "Manage the pace around the day's climbing and distance",
      "Pause for refreshments and scenic stops",
      "Finish at the accommodation confirmed for your tour",
    ],
  },
  {
    day: "03",
    title: "A Full Day of Mountain Roads and Rewarding Climbs",
    location: "Selected Atlas mountain roads",
    distance: "≈ 78–115 km",
    elevation: "≈ 1000–1800 m", riding: "Main road cycling stage",
    image: "/images/road-cycling-holiday-morocco.jpg",
    text: "Enjoy a principal riding day on roads selected for the challenge you want from your private tour. The stage may include sustained climbs, rolling valley roads and flowing descents, with the exact route and elevation gain confirmed during planning. Your guide will help manage the day's rhythm, breaks and route adjustments in line with local conditions. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Start with a briefing and bicycle safety check",
      "Ride the agreed mountain-road route",
      "Set a sustainable pace for the day's climbing",
      "Stop for lunch or refreshments as arranged",
      "Arrive at the overnight location in your confirmed plan",
    ],
  },
  {
    day: "04",
    title: "Complete the Four-Day Private Cycling Escape",
    location: "Selected route – agreed finish point",
    distance: "Optional, 72–109 km",
    elevation: "Optional, 720–1520 m", riding: "Final stage for the four-day option",
    image: "/images/road-cycling-tour-morocco.jpg",
    text: "Ride the final stage of the four-day option, following a route chosen to bring your core Atlas road cycling experience to a satisfying finish. Depending on the itinerary, this may include another mountain climb, a scenic valley road or a point-to-point ride towards the agreed finish. Guests extending to five, six or seven days continue with the optional stages below. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the final-stage route and departure arrangements",
      "Ride the agreed road route at your preferred pace",
      "Enjoy a final scenic stop along the way",
      "Finish the four-day tour or continue with an extension",
      "Return transfer arrangements follow your confirmed itinerary",
    ],
  },
  {
    day: "05",
    title: "Optional Extension – Discover Another Road Cycling Region",
    location: "Additional region – to be confirmed",
    distance: "Optional, 75–112 km",
    elevation: "Optional, 800–1600 m", riding: "Optional additional road stage",
    image: "/images/adventure-road-cycling-morocco.jpg",
    text: "For the five-day option, add another day on the bike and explore a further section of the selected region or a new landscape. The route may be planned as a longer ride, a different mountain-road stage or a more relaxed day with extra time for stops. The precise roads, distance, climbing and overnight location are agreed in advance. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Add the fifth day to your private itinerary",
      "Ride the route selected with your guide",
      "Choose a stage that matches your preferred distance and climbing",
      "Allow time for refreshments and scenic stops",
      "Stay overnight according to the confirmed programme",
    ],
  },
  {
    day: "06",
    title: "Optional Sixth Day – A Longer Ride or a New Challenge",
    location: "Selected road cycling area – to be confirmed",
    distance: "Optional, 78–115 km",
    elevation: "Optional, 880–1680 m", riding: "Optional extended road cycling stage",
    image: "/images/road-cycling-holiday-tour-morocco.jpg",
    text: "The six- or seven-day format gives you another full day to explore. Depending on your goals, this can mean a longer point-to-point ride, an additional climb or a route through a different valley. Your private schedule can also include a more measured pace and extra recovery time between demanding stages. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the additional route and current conditions",
      "Ride a longer or alternative road stage as agreed",
      "Adapt the pace and breaks to your riding goals",
      "Enjoy time in the landscapes along the route",
      "Continue to the confirmed overnight stop",
    ],
  },
  {
    day: "07",
    title: "Optional Seventh Day – Final Ride and Return",
    location: "Selected final stage – Marrakech or agreed finish point",
    distance: "Optional, 72–109 km",
    elevation: "Optional, 720–1520 m", riding: "Optional final road ride and departure",
    image: "/images/7-days-cycling-road-from-marrakech.jpg",
    text: "Choose the seventh day for a final ride before the journey concludes. Depending on your departure schedule, enjoy a shorter morning stage or a final point-to-point route before preparing your bicycle and luggage for the return journey. The finishing location, transfer time and services are confirmed in your personalised proposal. Build toward the final scenic section, then regroup before the planned finish or transfer. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Enjoy breakfast and review the final day's schedule",
      "Complete the final road ride if timing allows",
      "Prepare bicycles and luggage for the return journey",
      "Transfer to Marrakech or the agreed finish point if included",
      "Conclude your Private Road Cycling Tour in Morocco",
    ],
  },
];

const inclusions = [
  "Four-to-seven-day private road cycling programme planning",
  "Route planning around your fitness, experience and preferred riding goals",
  "Private road cycling guide or ride support as specified in your proposal",
  "Selected road cycling stages and daily route arrangements",
  "Accommodation only when specified in your proposal",
  "Road bicycle rental if specifically included",
  "Luggage handling and bicycle transfers only when confirmed",
  "Transfers from Marrakech if specified in your proposal",
  "Meals and refreshments only when listed in your proposal",
  "Support vehicle or mechanical assistance only as detailed in your confirmed arrangements",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Road bicycle unless included in your proposal",
  "Personal cycling clothing, shoes, helmet and equipment",
  "Transfers unless specifically included",
  "Accommodation unless listed in your proposal",
  "Meals and drinks not specified in your itinerary",
  "Personal expenses and tips",
  "Additional activities or extra nights not listed in your proposal",
  "Services not specifically listed in your proposal",
];

const preparation = [
  {
    title: "Bring a Road Bike Suited to the Route",
    text: "Use a well-maintained road bike with gearing appropriate for the climbs included in your itinerary. Check tyres, brakes, chain and drivetrain before travel. Discuss rental sizes, pedals, bike transport and any preferred setup before confirming your tour.",
  },
  {
    title: "Build Endurance for Consecutive Riding Days",
    text: "Prepare for several days in the saddle and include longer rides and climbing in your training. Share your typical weekly distance, climbing experience and preferred pace so the daily stages can be planned realistically.",
  },
  {
    title: "Carry Essential Cycling Equipment",
    text: "Bring a helmet, gloves, cycling shoes, suitable layers, water bottles and personal repair essentials. A spare tube or tubeless repair kit, pump or CO₂ inflator, tyre levers and a multi-tool are useful; confirm what support equipment will be provided.",
  },
  {
    title: "Pack for Mountain Weather",
    text: "Temperatures can change with altitude, season and time of day. Pack sun protection, a windproof layer, warm clothing for cooler descents and evenings, personal medication and comfortable off-bike clothes. Confirm luggage limits and resupply arrangements in advance.",
  },
];

const faqs = [
  {
    q: "Can I choose a four-, five-, six- or seven-day private tour?",
    a: "Yes. The itinerary is flexible from four to seven days. Day 4 completes the core four-day option, while Days 5, 6 and 7 are optional extensions. The final route, overnight arrangements and services are confirmed in your personalised proposal.",
  },
  {
    q: "What kind of roads will we ride?",
    a: "The tour focuses on paved roads selected for your experience and preferred challenge. Depending on the route, stages may include mountain climbs, valley roads, rolling countryside and connecting sections. Exact road conditions and stages are discussed before departure.",
  },
  {
    q: "Do I need previous road cycling experience?",
    a: "You should be comfortable riding a road bike and have sufficient fitness for the distances and climbing agreed for your itinerary. Share your recent riding experience, typical distances and climbing ability so the route can be matched to you.",
  },
  {
    q: "Where does the tour start and finish?",
    a: "Marrakech is the proposed meeting point. The actual starting area, route direction, finishing point and transfer arrangements depend on the selected itinerary and will be confirmed in your personalised proposal.",
  },
  {
    q: "Can the daily distances and climbs be customised?",
    a: "The route can be discussed around your fitness, preferred daily distance, climbing goals and available time. Exact distances, elevation gain and riding times are confirmed once the route has been selected.",
  },
  {
    q: "Can I bring my own road bike?",
    a: "Yes, you can discuss travelling with your own road bike. Share its size and transport requirements in advance. Rental may be available if specifically arranged and listed in your proposal.",
  },
  {
    q: "Is a support vehicle available?",
    a: "A support vehicle, luggage transfer or mechanical assistance can be discussed, but availability depends on the chosen route and service level. Your proposal should clearly specify which support services are included.",
  },
  {
    q: "What is the best time of year for this trip?",
    a: "Spring and autumn are often suitable periods for multi-day cycling in Morocco, but the best dates depend on the route, altitude and weather. Confirm seasonal conditions for your selected travel dates before booking.",
  },
];

const relatedTours = [
  {
    category: "GROUP CYCLING",
    title: "Atlas Cycling Club Tour",
    text: "Enjoy a guided cycling journey through scenic Atlas roads and valleys with an organised cycling group.",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-cycling-club-tour-4-day",
  },
  {
    category: "ATLAS & DESERT",
    title: "Atlas to Desert Group Expedition",
    text: "Explore changing landscapes from the Atlas region towards Morocco's southern routes on a multi-day cycling adventure.",
    image: "/images/atlas-to-desert-e-mtb-tour.jpg",
    href: "/cycling-trips/trip/atlas-to-desert-group-expedition-6-day",
  },
  {
    category: "PRIVATE MTB",
    title: "Private Atlas Mountain Bike Weekend",
    text: "Plan a private mountain-bike escape with selected trails and a flexible itinerary in the Atlas Mountains.",
    image: "/images/atlas-mountains-singletrack.jpg",
    href: "/cycling-trips/trip/private-atlas-mountain-bike-weekend-2-to-3-days",
  },
];

export default function PrivateRoadCyclingTourPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Road cycling adventure across Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · ROAD CYCLING · PRIVATE TOUR · 4–7 DAYS</span>
            <h1>Private Road Cycling Tour</h1>
            <p className="at-landscape-lead">4 to 7 days of cycling through High Atlas Mountains and selected regions of Morocco.</p>
            <p className="at-hero-description">
            Explore Morocco by road bike on a flexible four-to-seven-day private journey.
            Ride scenic paved mountain roads, quiet countryside routes and rewarding climbs,
            with a private guide and a route plan shaped around your
            fitness, experience and preferred pace.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="Flexible Trip">
          <strong>Flexible</strong><span>Trip</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Private Road Cycling Tour</h2>
          <div className="at-trip-proof"><span>High Atlas Mountains and selected regions of Morocco</span>
              <span>Private guided road cycling</span>
              <span>Private tour for individuals, couples or groups</span></div>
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
                <div><span>Destination</span><strong>High Atlas Mountains and selected regions of Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>4 to 7 days / flexible itinerary</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Moderate to challenging, depending on route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private guided road cycling</strong></div>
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
              The Private Road Cycling Tour is a flexible four-to-seven-day experience for riders who want to explore Morocco beyond the usual routes. Ride selected paved mountain roads, quiet valley routes and scenic countryside with a dedicated local guide.
            </p>
<p className="at-copy">
              Discover selected paved Atlas roads, valley routes and rural landscapes. The exact stages, daily distances and climbing are chosen according to your riding style and local conditions.
            </p>
<p className="at-copy">
              The route, distances, climbing, riding times, accommodation, meeting point and transfer arrangements will be discussed and confirmed after we understand your experience and preferences. Day 4 completes the shorter option; Days 5, 6 and 7 can extend the journey.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Private Road Cycling Tour"} destination={"High Atlas Mountains and selected regions of Morocco"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">FOUR TO SEVEN DAYS ON MOROCCAN ROAD ROUTES</span>
              <h2 className="at-heading">Private Road Cycling Tour Itinerary</h2>
            </div>
            <p>
              Choose four, five, six or seven days of private road cycling through selected Moroccan landscapes. Routes, distances, climbing and riding times are confirmed during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines a flexible four-to-seven-day private road cycling journey. Day 4 completes the core four-day option, while Days 5, 6 and 7 are optional extensions. Exact routes, roads, distances, riding times, accommodation, meeting point, finishing point and transfers depend on the programme agreed with you.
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
              <h2 className="at-heading">What Is Included in Your Private Road Cycling Tour?</h2>
            </div>
            <p>
              Final inclusions are confirmed in your booking proposal. Check your personalised itinerary for guiding, bicycles, equipment, accommodation, transport and meals included in your private road cycling experience.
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
              about Private Road Cycling Tour. Contact
              our team if you need more
              details before planning
              your road cycling holiday.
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
          <img src={images.final} alt="Road cycling adventure across Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR PRIVATE MOROCCO ROAD CYCLING TOUR STARTS HERE</span>
          <h2>Ready to Plan Your Private Road Cycling Tour?</h2>
          <p>
            Tell us your preferred dates, number of riders, cycling experience and preferred routes. We can discuss suitable road routes, daily distances, climbing, equipment, accommodation and transfers for your four-to-seven-day Private Road Cycling Tour.
          </p>
          <a className="at-button" href="/contact">Plan Your Private Road Cycling Tour <span>→</span></a>
        </div>
      </section>

      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Road Cycling Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to explore Morocco by road bike, from Atlas mountain routes to longer journeys through the country's varied landscapes.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20private%20road%20cycling%20tour%204%20to%207%20days%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}