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
  title: "Atlas Mountain Passes Cycling Holiday – 7 Days | Mountain Bike Morocco",
  description:
    "Discover Morocco on 7-day road cycling holiday through the Atlas Mountains. Ride spectacular mountain roads, explore traditional villages and experience the legendary mountain passes of Morocco.",
  alternates: {
    canonical: "/cycling-trips/trip/atlas-mountain-passes-cycling-holiday-7-day",
  },
};

const images = {
  hero: "/images/7-days-cycling-road-from-marrakech.jpg",
  overview: "/images/adventure-road-cycling-morocco.jpg",
  mountains: "/images/atlas-mountains-road-cycling-tour.jpg",
  road: "/images/road-cycling-tour-morocco.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  valley: "/images/atlas-valley-cycling-morocco.jpg",
  cycling: "/images/road-cycling-morocco.jpg",
  final: "/images/cycling-tour-from-marrakech.jpg",
};

const facts = [
  ["Duration", "7 days / 6 nights"],
  ["Destination", "High Atlas Mountains, Morocco"],
  ["Starting point", "Marrakech"],
  ["Main route", "Atlas mountain passes"],
  ["Cycling style", "Road cycling"],
  ["Difficulty", "Challenging – route dependent"],
  ["Experience", "Road cycling experience recommended"],
  ["Tour format", "Private cycling holiday"],
  ["Best season", "Spring and autumn, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Discover the High Atlas Mountains",
    text: "Experience the dramatic landscapes of Morocco's High Atlas as you travel through mountain valleys, traditional villages and spectacular high-altitude scenery.",
  },
  {
    number: "02",
    title: "Ride Legendary Mountain Passes",
    text: "Challenge yourself on Morocco's mountain roads, climbing through changing landscapes and enjoying rewarding descents across the Atlas region.",
  },
  {
    number: "03",
    title: "Explore Traditional Berber Villages",
    text: "Discover the culture and everyday life of mountain communities, passing through rural settlements and valleys far from the busy streets of Marrakech.",
  },
  {
    number: "04",
    title: "Seven Days of Road Cycling",
    text: "Enjoy a multi-day cycling holiday combining mountain climbs, scenic roads, local experiences and time to discover the landscapes of Morocco.",
  },
];

const beyondTrail = [
  {
    title: "High Atlas landscapes",
    text: "Discover the spectacular mountain scenery of the High Atlas, with dramatic peaks, remote valleys and winding roads.",
  },
  {
    title: "Mountain villages",
    text: "Pass through traditional Amazigh communities and discover the villages and agricultural landscapes that shape life in the Atlas Mountains.",
  },
  {
    title: "Moroccan mountain culture",
    text: "Experience the hospitality, traditions and local character of the mountain communities along your cycling journey.",
  },
  {
    title: "Scenic mountain roads",
    text: "Enjoy quiet mountain routes, changing elevations and panoramic views across the landscapes of central Morocco.",
  },
];

const itinerary = [
  { day: "1", title: "Marrakech arrival", location: "Marrakech", distance: "0 km", elevation: "0 m", riding: "Arrival and bike preparation", image: images.overview, text: "Arrive in Marrakech and meet the local cycling team. Settle into your accommodation, review the seven-day programme and check the road bicycle, clothing and equipment before the mountain stages begin. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.", details: ["Arrival and welcome in Marrakech", "Meet the cycling team", "Review the mountain-pass programme", "Check bicycle and personal equipment", "Overnight in Marrakech"] },
  { day: "2", title: "Marrakech to the Atlas Foothills", location: "Marrakech · Asni · Ouirgane", distance: "≈ 62 km", elevation: "≈ 700 m", riding: "Road cycling towards the mountains", image: images.road, text: "Leave Marrakech and ride south towards the Atlas foothills. The route passes through changing countryside, olive groves and rural communities before reaching the Ouirgane area. This opening stage builds a steady rhythm and introduces the mountain roads used throughout the holiday. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Depart Marrakech after the morning briefing", "Ride towards Asni and the Atlas foothills", "Pass rural villages and cultivated landscapes", "Climb gradually towards Ouirgane", "Finish at the confirmed accommodation"] },
  { day: "3", title: "Climbing into the High Atlas", location: "Ouirgane · High Atlas", distance: "≈ 84 km", elevation: "≈ 1,450 m", riding: "Long mountain-road climbing stage", image: images.mountains, text: "Continue deeper into the High Atlas on a demanding road stage. The route climbs through mountain valleys and traditional settlements, with long steady gradients and rewarding views from higher ground. Planned stops allow the group to refuel, recover and enjoy the changing landscape. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Prepare for a full mountain-road stage", "Climb through Atlas valleys and villages", "Ride sustained gradients at a controlled pace", "Take planned refreshment and recovery stops", "Descend or transfer to the overnight location"] },
  { day: "4", title: "Tizi n’Test Mountain Pass", location: "High Atlas · Tizi n’Test pass", distance: "≈ 92 km", elevation: "≈ 1,800 m", riding: "Major pass crossing and descent", image: images.valley, text: "Take on the principal mountain-pass day of the journey. Follow the approach roads towards Tizi n’Test, climb through increasingly dramatic terrain and cross the pass according to the confirmed route. The descent reveals wide valley views before the stage finishes at the agreed overnight location. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Morning route and safety briefing", "Ride the approach to Tizi n’Test", "Complete the main pass climb", "Stop at viewpoints and regrouping points", "Descend towards the next valley and recover"] },
  { day: "5", title: "Atlas Valleys and Mountain Villages", location: "High Atlas valleys", distance: "≈ 78 km", elevation: "≈ 1,250 m", riding: "Scenic valley road cycling", image: images.cycling, text: "Continue across the Atlas road network through a sequence of valleys and mountain villages. The stage combines rolling roads, further climbs and long scenic sections, giving the group time to experience rural Morocco away from the main tourist routes. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Ride through selected Atlas valleys", "Pass traditional Amazigh villages", "Climb and descend between rural communities", "Enjoy planned lunch and water stops", "Finish near the confirmed overnight accommodation"] },
  { day: "6", title: "Final Atlas Cycling Stage and Marrakech", location: "Atlas foothills · Marrakech", distance: "≈ 65 km", elevation: "≈ 800 m", riding: "Final road stage and return", image: images.road, text: "Enjoy the final planned road-cycling stage before returning to Marrakech. Follow a scenic route out of the mountains, complete the last climbs and descents of the holiday and meet the support vehicle or transfer according to the confirmed arrangements. Finish with a final evening in the city. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Breakfast and final route briefing", "Ride the last selected Atlas road stage", "Complete the final mountain climbs and descents", "Return towards Marrakech", "Check in and prepare for departure"] },
  { day: "7", title: "Departure", location: "Marrakech", distance: "0 km", elevation: "0 m", riding: "Departure arrangements", image: images.final, text: "Enjoy breakfast and your remaining time in Marrakech before the onward journey. The seven-day Atlas Mountain Passes Cycling Holiday ends with the airport or transfer arrangements confirmed in your booking. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.", details: ["Breakfast at the accommodation", "Pack bicycle and personal equipment", "Transfer if included in your proposal", "End of the road-cycling holiday"] },
];

const inclusions = [
  "Seven-day cycling holiday arrangements as specified in your proposal",
  "Accommodation according to the confirmed itinerary",
  "Breakfasts and other meals where specified",
  "Local cycling guide or support as agreed",
  "Route planning and daily cycling arrangements",
  "Transfers specifically listed in your proposal",
  "Support vehicle when explicitly included",
  "Luggage transportation when agreed",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Road bicycle unless included in your proposal",
  "Personal cycling equipment and clothing",
  "Meals and drinks not specified in your itinerary",
  "Personal expenses and tips",
  "Additional accommodation outside the programme",
  "Services not specifically listed in your proposal",
];

const preparation = [
  {
    title: "Prepare for Mountain Climbs",
    text: "This holiday involves road cycling in mountainous terrain. Regular cycling and climbing experience will help you prepare for sustained ascents and longer days on the bicycle.",
  },
  {
    title: "Choose Suitable Gearing",
    text: "A road bicycle with suitable climbing gears, reliable brakes and tyres appropriate for the confirmed route is important for mountain cycling.",
  },
  {
    title: "Bring Your Cycling Equipment",
    text: "Bring a helmet, cycling clothing, gloves, glasses, suitable footwear, hydration equipment, sun protection and basic personal repair supplies.",
  },
  {
    title: "Prepare for Changing Weather",
    text: "Mountain weather and temperatures can vary significantly with altitude and season. Bring warm layers, wind protection and suitable rain protection.",
  },
];

const faqs = [
  {
    q: "How long is the Atlas Mountain Passes cycling holiday?",
    a: "The programme is designed as a seven-day cycling holiday. It includes arrival, cycling stages and departure arrangements. The final daily programme will be confirmed in your itinerary.",
  },
  {
    q: "Where does the cycling holiday start?",
    a: "The holiday starts in Marrakech, Morocco. Meeting arrangements and the exact departure schedule will be confirmed before your trip.",
  },
  {
    q: "What mountain passes will we ride?",
    a: "The holiday focuses on the mountain roads and passes of the Atlas region. The exact passes and daily route should be confirmed in your final itinerary before booking.",
  },
  {
    q: "How far will we cycle each day?",
    a: "Daily distances depend on the selected route, mountain passes and overall programme. Exact distances and estimated riding times should be confirmed once the route has been finalised.",
  },
  {
    q: "How much elevation gain should I expect?",
    a: "Elevation gain varies according to the selected mountain roads and daily stages. The final figures should be confirmed against the actual route before departure.",
  },
  {
    q: "What level of fitness is required?",
    a: "This holiday is intended for people with previous road cycling experience and a good level of fitness. Mountain climbing experience is recommended because the route includes cycling in mountainous terrain.",
  },
  {
    q: "Is this holiday suitable for beginner cyclists?",
    a: "A seven-day mountain-pass cycling holiday may be demanding for beginners. Share your cycling experience, usual riding distance and climbing background so the team can discuss whether the programme is suitable.",
  },
  {
    q: "Do I need to bring my own road bicycle?",
    a: "You can discuss bringing your own bicycle or arranging a rental. Bicycle availability, specifications, sizing and rental costs must be confirmed before booking.",
  },
  {
    q: "Are the routes paved?",
    a: "The holiday is designed around road cycling and selected mountain roads. The precise road surfaces and current conditions should be checked when the itinerary is confirmed.",
  },
  {
    q: "Is a support vehicle included?",
    a: "Support vehicle arrangements depend on your selected programme. Vehicle support is only included when it is specifically confirmed in your booking proposal.",
  },
  {
    q: "Is luggage transportation included?",
    a: "Luggage transportation can be discussed during trip planning. Any included luggage transfers and daily baggage arrangements will be specified in your final proposal.",
  },
  {
    q: "What is the best season for cycling in the Atlas Mountains?",
    a: "Spring and autumn can offer pleasant cycling conditions, depending on the route and weather. Mountain temperatures can change with altitude, and some routes may be affected by seasonal conditions.",
  },
  {
    q: "What accommodation is provided?",
    a: "Accommodation depends on the final route and selected programme. The type and location of each overnight stay should be confirmed in your personalised itinerary.",
  },
  {
    q: "Can the holiday be organised privately?",
    a: "Yes. The holiday can be discussed as a private cycling experience, with the route, dates and arrangements planned around your group.",
  },
  {
    q: "What should I bring for the seven-day trip?",
    a: "Bring your helmet, road cycling clothing, gloves, suitable shoes, hydration equipment, sun protection, warm layers, rain protection and personal bicycle repair supplies.",
  },
];

const relatedTours = [
  {
    category: "ROAD CYCLING",
    title: "Road Cycling from Marrakech",
    text: "Discover the countryside and Atlas foothills on a private one-day road cycling experience from Marrakech.",
    image: "/images/cycling-tour-from-marrakech.jpg",
    href: "/cycling-trips/trip/road-cycling-from-marrakech-1-day",
  },
  {
    category: "ROAD CYCLING",
    title: "Tizi n'Test Mountain Pass Ride",
    text: "Experience a challenging mountain road cycling adventure through the spectacular landscapes of the High Atlas.",
    image: "/images/road-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/tizi-n-test-mountain-pass-ride-1-day",
  },
  {
    category: "ROAD CYCLING",
    title: "High Atlas Road Cycling Tour",
    text: "Explore the mountain roads, climbs and valleys of Morocco's High Atlas on a multi-day road cycling adventure.",
    image: "/images/atlas-mountains-road-cycling-tour.jpg",
    href: "/cycling-trips/road",
  },
];

export default function AtlasMountainPassesCyclingHoliday7DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Road cyclists riding Morocco’s High Atlas passes" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">PRIVATE GUIDED ROAD CYCLING · MARRAKECH & ATLAS</span>
            <h1>Atlas Mountain Passes Cycling Holiday</h1>
            <p className="at-landscape-lead">Seven days of mountain roads, legendary passes and Atlas villages.</p>
            <p className="at-hero-description">
              Travel from Marrakech into the Atlas Mountains and ride selected
              mountain roads, legendary passes and valley routes on a fully supported
              seven-day road-cycling holiday.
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
          <h2>Atlas Mountain Passes Cycling Holiday</h2>
          <div className="at-trip-proof"><span>High Atlas Mountains, Morocco</span>
              <span>Road cycling</span>
              <span>Private cycling holiday</span></div>
        </div>
        <div className="at-trip-actions">
          <span className="at-trip-save" aria-hidden="true">♡</span>
          <a className="at-trip-action" href="#itinerary">Customise Trip</a>
          <a className="at-trip-action at-trip-action-primary" href="#overview-form">Reserve Now <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <div className="at-container at-tour-body">
        <div className="at-tour-detail">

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
                <div><span>Duration</span><strong>7 days / 6 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Challenging – route dependent</strong></div>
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
                    The Atlas Mountain Passes Cycling Holiday is a seven-day road-cycling experience
                    connecting Marrakech with the High Atlas, legendary passes, traditional villages and
                    scenic mountain roads with local guide support.
                  </p>
<p className="at-copy">
                    Follow selected road routes through the Atlas Mountains and traditional villages.
                    Each stage reveals a different landscape, with climbing, descents and support
                    matched to your experience and the confirmed route plan.
                  </p>
<p className="at-copy">
                    The itinerary includes approximately 381 km of riding and 6,000 m of
                    elevation gain across five riding stages.
                  </p>
<p className="at-copy">
                    Begin in Marrakech, ride five road stages through the Atlas passes and valleys, then
                    return to Marrakech after a week of mountain cycling.
                  </p>
<p className="at-copy">
                    Share your cycling experience, preferred pace and equipment needs.
                    Your confirmed plan should set out the daily routes, accommodation,
                    meals, transfers and support services agreed for your group.
                  </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Atlas Mountain Passes Cycling Holiday"} destination={"High Atlas Mountains, Morocco"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>











      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">SEVEN DAYS IN MOROCCO</span>
              <h2 className="at-heading">Atlas Mountain Passes Cycling Holiday Itinerary</h2>
            </div>
            <p>
              Seven days connecting Marrakech,
              legendary Atlas passes, traditional villages
              and scenic mountain roads.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary below gives the planned road route, approximate riding distance and elevation
            gain for each day. Days 1 and 7 are dedicated to arrival and departure. The five
            riding stages total approximately 381 km with 6,000 m of elevation gain.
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
              <h2 className="at-heading">What Is Included in Your Atlas Mountain Passes Cycling Holiday?</h2>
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
              the Atlas Mountain Passes Cycling Holiday. Contact
              our team if you need more details before
              planning your journey.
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



        </div>
      </div>



<section className="at-final-cta">
        <div className="at-final-image">
          <img src={images.final} alt="Atlas High Atlas village cycling landscape in Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR ATLAS MOUNTAIN PASSES CYCLING ADVENTURE STARTS HERE</span>
          <h2>Ready to Ride Marrakech and the Atlas by Road Bike?</h2>
          <p>
            Tell us your preferred dates, group size,
            cycling experience and bicycle requirements.
            We can organise this seven-day guided road-cycling
            adventure around your group, riding level and
            preferred equipment.
          </p>
          <a className="at-button" href="/contact">Plan Your Atlas Mountain Passes Cycling Holiday <span>→</span></a>
        </div>
      </section>

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <h2 className="at-heading">More Cycling Adventures in Morocco</h2>
            </div>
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

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20mountain%20passes%20cycling%20holiday%207%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">Close <span aria-hidden="true">×</span></button>
        </div>
        <ContactEnquiryForm
          tourName="Atlas Mountain Passes Cycling Holiday – 7 Days"
          destination="Marrakech and the Atlas Mountains"
          cyclingType="Road Cycling"
        />
      </div>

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
              <a href="/cycling-trips/e-mtb">Cycling Tours</a>
              <a href="/cycling-trips/e-mtb">Guided Cycling</a>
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20mountain%20passes%20cycling%20holiday%207%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}
