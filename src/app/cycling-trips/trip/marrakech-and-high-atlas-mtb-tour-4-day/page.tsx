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
  title: "Marrakech & Atlas MTB Tour – 4 Days | Mountain Bike Morocco",
  description:
    "Cycling from Marrakech into Morocco’s High Atlas on a 4-day guided mountain-bike journey through mountain valleys, Amazigh villages and rugged trails. The route, daily riding and services are tailored and confirmed for your group.",
  alternates: {
    canonical: "/cycling-trips/trip/marrakech-and-high-atlas-mtb-tour-4-day",
  },
};

const images = {
  hero: "/images/mountain-biking-atlas-mountains-morocco.jpg",
  overview: "/images/atlas-mountains-cycling-expedition.jpg",
  atlas: "/images/atlas-mountains-enduro-biking-tour-3-day.jpg",
  valley: "/images/atlas-valley-cycling-morocco.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  cycling: "/images/mtb-tour-atlas-mountains-2.jpg",
  mountain: "/images/mountain-biking-holiday-morocco.jpeg",
  final: "/images/atlas-mtb-tour-morocco.jpg",
};

const facts = [
  ["Tour format", "Guided multi-day mountain-bike tour"],
  ["Destination", "Marrakech and the High Atlas Mountains"],
  ["Starting point", "Marrakech – agreed meeting point"],
  ["Main areas", "High Atlas valleys, mountain tracks and Amazigh villages"],
  ["Cycling style", "Mountain biking"],
  ["Difficulty", "Adapted to selected routes and group ability"],
  ["Experience", "Previous MTB experience recommended"],
  ["Duration", "4 days / 3 nights"],
  ["Travel dates", "On request"],
];

const highlights = [
  {
    number: "01",
    title: "From Marrakech to the High Atlas",
    text: "Leave the energy of Marrakech behind and head towards the mountain landscapes of the High Atlas, with the riding programme shaped around your dates, group and preferred MTB terrain.",
  },
  {
    number: "02",
    title: "Four Days on the Mountain Bike",
    text: "Enjoy a multi-day journey with time for varied riding, mountain scenery and relaxed stops. Daily routes and riding demands are confirmed with your guide before the trip.",
  },
  {
    number: "03",
    title: "Amazigh Villages and Valley Landscapes",
    text: "Ride through selected mountain communities, cultivated terraces and highland valleys, discovering the landscapes and everyday character of rural Morocco along the way.",
  },
  {
    number: "04",
    title: "A Route Matched to Your Group",
    text: "Discuss your technical confidence, fitness and preferred riding style in advance so the proposed stages, support and pace are appropriate for your group.",
  },
];

const beyondTrail = [
  {
    title: "Amazigh mountain hospitality",
    text: "Discover the welcome and traditions of mountain communities while travelling through villages and landscapes of the High Atlas.",
  },
  {
    title: "Local food and mountain stays",
    text: "Experience regional flavours and the atmosphere of mountain accommodation, with the exact meals and overnight arrangements confirmed in your trip proposal.",
  },
  {
    title: "Village paths and terraced fields",
    text: "See how rural settlements, cultivated terraces and stone-built homes are woven into the dramatic mountain environment.",
  },
  {
    title: "Time beyond the ride",
    text: "Balance the cycling stages with opportunities to enjoy viewpoints, village life and the changing landscapes between Marrakech and the High Atlas.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Marrakech to the High Atlas – First Mountain Ride",
    location: "Marrakech · High Atlas foothills",
    distance: "≈ 25–44 km",
    elevation: "≈ 570–1220 m", riding: "Warm-up MTB stage · route dependent",
    image: images.overview,
    text: "Meet in Marrakech at the agreed time and travel towards the High Atlas using the transport arrangements confirmed in your booking. Once in the riding area, meet your guide, check the bikes and complete a safety briefing. Begin with a first ride selected to introduce the terrain and help the group settle into the trip. Depending on the agreed route, the stage may follow rural tracks, mountain roads and village paths, with time to enjoy the scenery before reaching the confirmed overnight accommodation. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meeting point and transfer arrangements confirmed before departure",
      "Bike setup, route briefing and equipment check",
      "First guided ride adapted to the group's ability",
      "Stops for views, refreshments and local discovery",
      "Overnight stay as specified in the confirmed package",
    ],
  },
  {
    day: "02",
    title: "High Atlas Valleys – A Full Day of Mountain Biking",
    location: "High Atlas mountain villages and valleys",
    distance: "≈ 28–47 km",
    elevation: "≈ 650–1300 m", riding: "Guided MTB stage · climbing and descending vary",
    image: images.atlas,
    text: "After breakfast, set out for a longer day exploring the High Atlas by mountain bike. The route may link remote tracks, valley paths and mountain roads, with the exact riding chosen according to trail access, weather and the group's technical level. Enjoy breaks to take in the mountain views and discover the villages along the way. Return to the planned overnight base or continue to the next agreed accommodation, depending on the final itinerary. Settle into the rhythm of the route and use the first climb to find a steady pace. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast and daily ride briefing",
      "Guided mountain-bike stage through selected Atlas terrain",
      "Planned rest stops and lunch arrangements as confirmed",
      "Flexible pace based on the group and trail conditions",
      "Overnight accommodation according to the itinerary",
    ],
  },
  {
    day: "03",
    title: "Mountain Tracks and Amazigh Villages – The Final Full Ride",
    location: "High Atlas villages · mountain trails",
    distance: "≈ 31–50 km",
    elevation: "≈ 730–1380 m", riding: "Guided MTB stage · route dependent",
    image: images.cycling,
    text: "Continue deeper into the landscapes selected for your journey, riding a further stage through mountain terrain and rural communities. Your guide will choose suitable tracks and adjust the pace to the group's energy and conditions. There is time to appreciate the landscape, pause in villages where appropriate and enjoy the final full day on the bike before reaching the confirmed overnight stop. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast and review of the day's route",
      "Guided ride on selected mountain tracks and village routes",
      "Time for photographs and cultural discovery",
      "Lunch and support arrangements as listed in your proposal",
      "Final overnight stay in the High Atlas or agreed location",
    ],
  },
  {
    day: "04",
    title: "High Atlas to Marrakech – Return Journey",
    location: "High Atlas · Marrakech",
    distance: "Optional, 25–44 km",
    elevation: "Optional, 570–1220 m", riding: "Return transfer · riding arrangements confirmed in advance",
    image: images.final,
    text: "Enjoy breakfast and take time for a final look at the mountain surroundings. Depending on your confirmed programme, the morning may include a short optional ride or a relaxed village visit. Then travel back towards Marrakech using the agreed transport arrangements, bringing your four-day High Atlas MTB journey to a close. Arrival time depends on the location of the overnight stay, road conditions and the transfer plan. Build toward the final scenic section, then regroup before the planned finish or transfer. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast at the confirmed accommodation",
      "Optional short ride or local visit only if agreed in advance",
      "Pack and prepare bikes and luggage for the return",
      "Return transfer to Marrakech where included",
      "End of the four-day programme at the agreed location",
    ],
  },
];

const inclusions = [
  "Four-day itinerary planning and route coordination",
  "Local mountain-bike guide where specified in your proposal",
  "Mountain-bike rental if included in your package",
  "Helmet and riding equipment only where specified",
  "Three nights of accommodation when listed in your confirmed package",
  "Meals explicitly listed in the itinerary",
  "Transfers between Marrakech and the riding areas where included",
  "Support vehicle and luggage assistance where confirmed",
  "Water, refreshments and route-support arrangements as confirmed",
];

const exclusions = [
  "International flights and airport services unless specified",
  "Travel insurance and emergency assistance cover",
  "Bike rental unless specified in your proposal",
  "Personal cycling equipment and protective gear",
  "Meals and drinks not listed in the itinerary",
  "Personal expenses and tips",
  "Additional nights and transfers not included in your package",
  "Personal bike repairs or replacement parts unless agreed",
  "Services not specifically listed in your confirmed booking",
];

const preparation = [
  {
    title: "Cycling Experience and Fitness",
    text: "Share your recent riding experience, fitness and confidence on climbs, descents and uneven surfaces. A multi-day MTB trip requires enough stamina to ride on consecutive days, while the technical level depends on the selected route.",
  },
  {
    title: "Bike and Equipment",
    text: "Confirm whether you will bring your own mountain bike or request a rental. Check brakes, tyres, gears and suspension, and discuss spares, luggage transport and bike transfer arrangements before travelling.",
  },
  {
    title: "Hydration and Mountain Weather",
    text: "Temperatures and conditions can change with altitude and season. Confirm daily riding expectations, water availability, rest stops and support arrangements, and carry suitable sun and weather protection.",
  },
  {
    title: "Clothing and Overnight Essentials",
    text: "Bring suitable cycling clothing, gloves, footwear, a helmet, sun protection and hydration equipment. Pack layers and personal essentials for three nights away from Marrakech.",
  },
];

const faqs = [
  {
    q: "What is the Marrakech and High Atlas MTB Tour?",
    a: "It is a four-day guided mountain-bike journey beginning in Marrakech and exploring selected riding areas in Morocco's High Atlas. The exact route, daily stages and overnight locations are confirmed in your trip proposal.",
  },
  {
    q: "How many days do we ride?",
    a: "The programme runs over four days. The first three days are planned around guided mountain-bike stages; the fourth day is primarily the return to Marrakech, with a short ride only if included in the confirmed itinerary.",
  },
  {
    q: "Where does the tour start and finish?",
    a: "Marrakech is the planned start and finish point. Your confirmed booking will specify the meeting point, transfer arrangements and expected return details.",
  },
  {
    q: "What level of mountain-bike experience do I need?",
    a: "Previous mountain-bike experience is recommended, particularly confidence with braking, bike handling and uneven terrain. Share your ability and fitness so the route can be discussed at an appropriate level.",
  },
  {
    q: "How difficult is the tour?",
    a: "Difficulty depends on the selected trails, climbing, surface conditions and daily riding time. There are no fixed distance or elevation figures on this page; these should be confirmed in the itinerary prepared for your group.",
  },
  {
    q: "Are the daily distances and elevation fixed?",
    a: "No. Distances, climbing and descent vary with the chosen route, trail access, weather and group ability. Ask for the proposed daily route details before confirming your booking.",
  },
  {
    q: "Is a mountain bike included?",
    a: "Bike rental is included only when it is specifically listed in your confirmed proposal. You can also discuss bringing your own suitable mountain bike and arranging its transport.",
  },
  {
    q: "Where do we stay during the tour?",
    a: "The itinerary includes three overnight stays when accommodation is listed in your package. The accommodation type and locations should be confirmed in the final proposal, as they depend on the selected route.",
  },
  {
    q: "Are meals included?",
    a: "Meals are included only when stated in your confirmed booking. Check which breakfasts, lunches, dinners and refreshments are covered before departure.",
  },
  {
    q: "Is a support vehicle available?",
    a: "A support vehicle, luggage transfer and mechanical assistance are provided only when specified in your confirmed arrangements. Ask which support services are available on each riding stage.",
  },
  {
    q: "When is the best time to ride in the High Atlas?",
    a: "Spring and autumn are often comfortable periods for mountain biking, although conditions vary by altitude and route. Winter can bring colder weather at higher elevations, while summer may be hot on exposed sections. Check conditions for your travel dates.",
  },
  {
    q: "Can the tour be customised for a private group?",
    a: "Yes. Discuss your preferred dates, group size, riding level, bike requirements and interests. The final route and services depend on local conditions, availability and the arrangements confirmed in your proposal.",
  },
];

const relatedTours = [
  {
    category: "HIGH ATLAS MTB ADVENTURE",
    title: "Atlas Mountain Bike Day Trip",
    text: "Discover a guided day of mountain biking on selected trails and tracks in the Atlas region.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/cycling-trips/trip/atlas-mountain-bike-day-trip-1-day",
  },
  {
    category: "MOROCCO MTB EXPEDITION",
    title: "High Atlas Enduro Mountain Bike Tour",
    text: "Explore more technical mountain terrain on a multi-day enduro-focused journey.",
    image: "/images/atlas-mountains-enduro-biking-tour.jpg",
    href: "/cycling-trips/mtb",
  },
  {
    category: "ATLAS CYCLING HOLIDAY",
    title: "Marrakech to Atlas Cycling Escape",
    text: "Combine the atmosphere of Marrakech with a guided journey into the High Atlas landscape.",
    image: "/images/atlas-marrakech-cycling-tour.jpg",
    href: "/cycling-trips/trip/marrakech-to-atlas-cycling-escape-2-days",
  },
];

export default function MarrakechHighAtlasMtbTourPage() {
  return (
    <main className="atlas-tour at-editorial-tour">


      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Mountain biking in Morocco’s High Atlas Mountains" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · MARRAKECH & HIGH ATLAS · FOUR-DAY MTB TOUR</span>
            <h1>Marrakech and High Atlas Mountain Bike Tour</h1>
            <p className="at-landscape-lead">4 days of cycling through High Atlas valleys, mountain tracks and Amazigh villages.</p>
            <p className="at-hero-description">
            Enjoy a guided cycling adventure from Marrakech. Discover
            the spectacular High Atlas and its traditional Amazigh mountain villages, with the riding pace and terrain
            matched to your experience and the conditions on the day.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="4 Days">
          <strong>4</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Marrakech and High Atlas Mountain Bike Tour</h2>
          <div className="at-trip-proof"><span>Marrakech and the High Atlas Mountains</span>
              <span>Mountain biking</span>
              <span>Guided multi-day mountain-bike tour</span></div>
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
                <div><span>Destination</span><strong>Marrakech and the High Atlas Mountains</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>4 days / 3 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Adapted to selected routes and group ability</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Guided multi-day mountain-bike tour</strong></div>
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
              This four-day MTB tour from Marrakech gives you the opportunity to
              discover High Atlas mountain tracks, valleys and traditional villages by mountain bike, with a
              programme discussed around your own group rather than a fixed
              departure itinerary.
            </p>
<p className="at-copy">
              From the routes you want to ride to the pace of each day, the
              planning process starts with your experience, preferences and
              travel dates. You can discuss High Atlas trails, mountain tracks and open viewpoints and the type of terrain you enjoy.
            </p>
<p className="at-copy">
              The final itinerary should clearly confirm the riding stages,
              distances, elevation, mountain bike arrangements, route and support plan, guiding,
              accommodation and transfers included in your package.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Marrakech and High Atlas Mountain Bike Tour"} destination={"Marrakech and the High Atlas Mountains"} cyclingType={"Mountain Bike"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">YOUR GUIDED PROGRAMME</span>
              <h2 className="at-heading">
                Example of a Guided Mountain-Bike Tour Itinerary
              </h2>
            </div>
            <p>
              Use this sample structure as a starting point for discussing
              your four-day journey. The daily riding stages and route details
              can be agreed during the planning process.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This is an illustrative four-day programme, not a fixed route
            sheet or a confirmed package. Daily distances, elevation, exact
            routes, bike rental, route conditions, refreshment, accommodation,
            meals and transfers must be confirmed in your final proposal.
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
                What Is Included in Your Guided Mountain-Bike Tour?
              </h2>
            </div>
            <p>
              Guided itineraries can involve different services and
              arrangements. The following lists are a guide; only the items
              specifically stated in your confirmed proposal are included.
            </p>
          </div>
          <div className="at-inclusions-grid">
            <div className="at-inclusion-card">
              <h3>Included When Confirmed</h3>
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
              <h3>Not Included Unless Agreed</h3>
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
            <h2 className="at-heading">
              Frequently Asked Questions
            </h2>
            <p className="at-copy">
              Find answers to common questions about the Marrakech and High Atlas MTB tour
              in Morocco. Contact our team to discuss your preferred routes,
              travel dates and bike and equipment requirements.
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
            alt="Rocky High Atlas landscape in Morocco"
          />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">
            YOUR MARRAKECH & HIGH ATLAS MTB JOURNEY STARTS HERE
          </span>
          <h2>Plan Your Marrakech and High Atlas MTB Tour</h2>
          <p>
            Tell us your preferred date, riding experience and the kind of mountain
            routes you want to discover. We can discuss the route, equipment,
            bike and support arrangements, meeting point, accommodation and services for your four-day tour.
          </p>
          <a className="at-button" href="/contact">
            Plan Your High Atlas MTB Tour <span>→</span>
          </a>
        </div>
      </section>

      {/* CONTACT ENQUIRY FORM */}
      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">
                More mountain bike and Cycling Adventures in Morocco
              </h2>
            </div>
            <p>
              Discover more ways to explore Morocco, from single-day mountain rides
              around Marrakech to longer cycling journeys across the Atlas Mountains.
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
              Discover Morocco by bike. Explore Marrakech, the High Atlas,
              mountain valleys and unforgettable cycling routes with
              Cycling Morocco.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="at-footer-links">
              <a href="/cycling-trips">All Cycling Tours</a>
              <a href="/cycling-trips/mtb">Cycling Tours</a>
              <a href="/cycling-trips/e-mtb">E-MTB Tours</a>
              <a href="/cycling-trips/gravel">Gravel Cycling</a>
            </div>
          </div>
          <div>
            <h3>Destinations</h3>
            <div className="at-footer-links">
              <a href="/destinations">All Destinations</a>
              <a href="/destinations/atlas-mountains">Atlas Mountains</a>
              <a href="/destinations/atlas-mountains">High Atlas</a>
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
            © {2026} Cycling Morocco. All rights reserved.
          </span>
          <span>Ride the Atlas. Feel the Freedom.</span>
        </div>
      </footer>
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20marrakech%20and%20high%20atlas%20mtb%20tour%204%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}