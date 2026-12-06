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
  title: "Atlas Enduro Trail Adventure – 8 Days | Mountain Bike Morocco",
  description:
    "Ride the Atlas Mountains on an eight-day enduro mountain biking adventure in Morocco. Discover technical trails, mountain singletrack, remote valleys and traditional Amazigh villages with a private local cycling team.",
  alternates: { canonical: "/cycling-trips/trip/atlas-enduro-trail-adventure-8-day" },
};

const images = {
  hero: "/images/enduro-cycling-holiday-morocco.jpg",
  overview: "/images/atlas-mountains-enduro-biking-tour.jpg",
  atlas: "/images/enduro-expedition-cycling-morocco.JPG",
  valley: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  village: "/images/group-cycling-tour-morocco.jpg",
  cycling: "/images/singletrack-mtb-atlas-mountains.jpg",
  trail: "/images/enduro-morrocco-cycling-tour.jpg",
  final: "/images/atlas-mtb-tour-morocco.jpg",
};

const facts = [
  ["Tour format", "Private eight-day guided enduro MTB adventure"],
  ["Destination", "High Atlas Mountains and remote valleys"],
  ["Starting point", "Marrakech – agreed meeting point"],
  ["Main areas", "Imlil, Atlas valleys and mountain singletrack"],
  ["Cycling style", "Enduro mountain biking"],
  ["Difficulty", "Intermediate to advanced technical riding"],
  ["Experience", "Previous MTB experience recommended"],
  ["Duration", "8 days / 7 nights"],
  ["Travel dates", "On request"],
];

const highlights = [
  { number: "01", title: "Atlas Mountain Singletrack", text: "Discover natural mountain trails winding through the High Atlas, with changing landscapes and memorable riding through remote environments." },
  { number: "02", title: "Enduro Trail Descents", text: "Experience selected descending trails and technical sections chosen around your riding ability, trail conditions and the confirmed route plan." },
  { number: "03", title: "Remote Mountain Landscapes", text: "Ride beyond the busy roads and explore mountain valleys, rocky landscapes and traditional settlements across Morocco's Atlas region." },
  { number: "04", title: "Local Guides and Support", text: "Ride with a local team familiar with the region, with trail guidance, transfers and support arrangements confirmed for your group." },
];

const beyondTrail = [
  { title: "Amazigh mountain culture", text: "Discover traditional villages and the character of mountain communities throughout the Atlas region." },
  { title: "Local hospitality", text: "Experience the welcoming atmosphere of Morocco's mountain communities and enjoy opportunities to connect with local life." },
  { title: "Spectacular landscapes", text: "Explore ridgelines, valleys, rocky slopes and traditional settlements between your riding stages." },
  { title: "Time away from the trails", text: "Balance demanding riding days with opportunities to relax, enjoy local food and appreciate the places you discover." },
];

const itinerary = [
  { day: "01", title: "Arrival in Marrakech", location: "Marrakech", distance: "0 km", elevation: "0 m", riding: "Arrival and preparation", image: images.overview, text: "Arrive in Marrakech and meet the local team. Settle into the confirmed accommodation, review your riding experience and discuss the eight-day enduro programme. The day is reserved for arrival and preparation before travelling towards the Atlas Mountains. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.", details: ["Arrival and welcome in Marrakech", "Meet the local cycling team", "Review the enduro programme and equipment", "Confirm transfers and accommodation arrangements", "Prepare bikes and protective equipment"] },
  { day: "02", title: "Marrakech – High Atlas and Introductory Ride", location: "Marrakech · Asni · Imlil area", distance: "22 km", elevation: "450 m", riding: "Transfer and progressive introductory ride", image: images.atlas, text: "Leave Marrakech and travel towards the High Atlas. After reaching the mountain region, complete the bike and suspension check and ride a short introductory loop near the base. This stage allows the group to settle into the altitude, surface and rhythm before the full trail days begin. Settle into the rhythm of the route and use the first climb to find a steady pace. Ride natural trails, rocky traverses and technical descents selected to match the group’s confidence. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Transfer from Marrakech towards the Atlas", "Discover mountain scenery and traditional villages", "Complete the bicycle and protective-equipment check", "Ride a short introductory trail loop", "Overnight in the Imlil or selected Atlas area"] },
  { day: "03", title: "First Enduro Trails around Imlil", location: "Imlil and surrounding mountain trails", distance: "35 km", elevation: "1,100 m", riding: "Natural singletrack and progressive descents", image: images.cycling, text: "Begin the main enduro programme on natural trails around Imlil. Climb through mountain villages and connecting tracks before riding selected singletrack and descending lines. The guide introduces the terrain gradually and adapts the technical sections to the group. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Ride natural trails, rocky traverses and technical descents selected to match the group’s confidence. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Morning trail briefing and safety check", "Climb on mountain roads and connecting tracks", "Ride natural singletrack around Imlil", "Complete progressive technical descents", "Regroup for views and mountain refreshments"] },
  { day: "04", title: "Mountain Singletrack and Technical Descents", location: "Atlas mountain trails", distance: "42 km", elevation: "1,350 m", riding: "Full-day enduro trail stage", image: images.trail, text: "Continue across the Atlas trail network with a full day focused on mountain singletrack and technical descending. Expect varied natural terrain, rocky sections and changing trail characteristics as the route moves between open slopes and village landscapes. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Ride natural trails, rocky traverses and technical descents selected to match the group’s confidence. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Ride selected mountain singletrack", "Climb towards the day's trail zone", "Complete guided technical descending sections", "Pause for lunch and panoramic views", "Return to the overnight accommodation"] },
  { day: "05", title: "Remote Valleys and New Mountain Trails", location: "High Atlas valleys", distance: "38 km", elevation: "1,050 m", riding: "Enduro riding and valley exploration", image: images.valley, text: "Discover another part of the Atlas Mountains and explore a different mountain environment. The stage combines climbing, natural tracks and selected descents through remote valleys, traditional settlements and open mountain landscapes. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Ride natural trails, rocky traverses and technical descents selected to match the group’s confidence. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Transfer or ride to the selected valley", "Explore natural trails and mountain tracks", "Ride selected descents suited to the group", "Discover villages and cultivated valley slopes", "Finish at the confirmed mountain accommodation"] },
  { day: "06", title: "A Full Day of Atlas Enduro Riding", location: "High Atlas region", distance: "45 km", elevation: "1,450 m", riding: "Main enduro riding stage", image: images.cycling, text: "Enjoy the principal riding stage of the adventure, linking longer climbs with technical trail sections and rewarding descents. The guide selects the most suitable lines for the group while the support plan keeps riders supplied throughout the day. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Ride natural trails, rocky traverses and technical descents selected to match the group’s confidence. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Full planned enduro riding day", "Climb through high mountain terrain", "Ride technical sections where suitable", "Take a supported lunch and regrouping breaks", "Complete the day's main descent"] },
  { day: "07", title: "Final Mountain Ride and Return to Marrakech", location: "Atlas Mountains · Marrakech", distance: "28 km", elevation: "650 m", riding: "Final trail stage and return transfer", image: images.village, text: "Enjoy the final opportunity to ride in the Atlas Mountains on a shorter scenic trail stage. After the final descent, prepare the bikes and luggage and return towards Marrakech. The adventure closes with a final evening in the city. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Ride natural trails, rocky traverses and technical descents selected to match the group’s confidence. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Final trail briefing and equipment check", "Ride the selected final mountain loop", "Complete the last natural descent", "Pack bikes and prepare luggage", "Return transfer towards Marrakech"] },
  { day: "08", title: "Departure from Marrakech", location: "Marrakech", distance: "0 km", elevation: "0 m", riding: "Departure", image: images.final, text: "Enjoy breakfast and your remaining time in Marrakech before departure. The eight-day Atlas Enduro Trail Adventure concludes with the airport or onward-transfer arrangements confirmed in your booking. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.", details: ["Breakfast according to accommodation arrangements", "Prepare luggage and cycling equipment", "Airport or onward transfer if included", "End of the Morocco enduro adventure"] },
];

const inclusions = ["Private trip planning and itinerary coordination", "Local mountain-biking guide as specified in your proposal", "Seven nights of accommodation according to your confirmed package", "Meals explicitly listed in your itinerary", "Private transfers where specified in your proposal", "Support vehicle where included in your arrangements", "Luggage assistance where included", "On-trip coordination and practical assistance"];
const exclusions = ["International flights and airport services", "Travel insurance and emergency cover", "Mountain bike rental unless specified in your proposal", "Personal cycling equipment and protective gear", "Meals and drinks not specified in the itinerary", "Personal expenses and tips", "Additional nights and transfers not included", "Services not specifically listed in your confirmed booking"];
const preparation = [
  { title: "Enduro Riding Experience", text: "Previous mountain-biking experience is recommended. Be comfortable riding natural trails and varied terrain, and tell us about your technical ability before the routes are confirmed." },
  { title: "Bike and Protective Equipment", text: "Bring a suitable enduro or trail bike, helmet, gloves, knee protection and appropriate clothing. A full-face helmet may be useful on more technical sections." },
  { title: "Fitness for Consecutive Trail Days", text: "Prepare for repeated climbs, uneven surfaces and technical descents across the riding stages. Your fitness and confidence help determine the most suitable programme." },
  { title: "Personal Essentials", text: "Bring hydration equipment, sun protection, basic repair items and layers for changing mountain temperatures. Confirm any additional equipment requirements before departure." },
];
const faqs = [
  { q: "How long is the Atlas Enduro Trail Adventure?", a: "The programme is planned over eight days and seven nights, beginning in Marrakech and exploring High Atlas trails, valleys and mountain villages." },
  { q: "How much riding is planned each day?", a: "Day 1 is 0 km and 0 m for arrival. Day 2 is 22 km and 450 m, Day 3 is 35 km and 1,100 m, Day 4 is 42 km and 1,350 m, Day 5 is 38 km and 1,050 m, Day 6 is 45 km and 1,450 m, Day 7 is 28 km and 650 m, and Day 8 is 0 km and 0 m for departure." },
  { q: "What type of trails can I expect?", a: "The adventure includes natural singletrack, rocky mountain tracks, technical sections and selected descents. Trail choices depend on your ability, weather, access and current conditions." },
  { q: "Is this tour suitable for beginners?", a: "Previous mountain-biking experience is recommended. Riders should be comfortable with sustained climbing, uneven surfaces and technical descents before booking this enduro programme." },
  { q: "Can I bring my own enduro bike?", a: "Yes. Bring a suitable, well-maintained enduro or trail bike and discuss transport, setup and mechanical support before travelling. Rental may be possible when arranged in advance." },
  { q: "Can the itinerary be adapted?", a: "Yes. The route can be discussed around your technical confidence, group size, preferred trail style and travel dates. Final stages depend on weather, access and local conditions." },
  { q: "Are accommodation, meals and transfers included?", a: "These services are included only when listed in your confirmed proposal. The final itinerary will specify accommodation, meals, luggage support and transfers." },
];
const relatedTours = [
  { category: "ENDURO MTB", title: "Atlas Enduro MTB Tour Morocco", text: "Ride a shorter five-day enduro programme around Imlil, with technical trails and supported mountain descents.", image: "/images/atlas-mountains-enduro-biking-tour.jpg", href: "/cycling-trips/trip/atlas-enduro-mtb-tour-5-day" },
  { category: "SINGLETRACK MTB", title: "Atlas Singletrack Mountain Bike Tour", text: "Discover natural singletrack, mountain trails and traditional villages in the High Atlas.", image: "/images/atlas-mtb-tour-6.jpg", href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day" },
  { category: "ATLAS MTB", title: "Epic Atlas Mountains Singletrack", text: "Explore remote Atlas valleys and demanding mountain trails on a supported multi-day MTB adventure.", image: "/images/singletrack-mtb-atlas-mountains.jpg", href: "/cycling-trips/trip/epic-singletrack-atlas-mountains-8-day" },
];

export default function AtlasEnduroTrailAdventurePage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Enduro riders exploring Morocco’s High Atlas" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">PRIVATE GUIDED MTB · ATLAS ENDURO ADVENTURE</span>
            <h1>Enduro Mountain Biking Adventure</h1>
            <p className="at-landscape-lead">Eight days of singletrack, technical descents and remote Atlas valleys.</p>
            <p className="at-hero-description">
              Travel from Marrakech to Imlil and ride natural Atlas singletrack,
              technical descents and remote mountain valleys on a fully supported
              eight-day enduro MTB journey.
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
          <h2>Enduro Mountain Biking Adventure</h2>
          <div className="at-trip-proof"><span>High Atlas Mountains and remote valleys</span>
              <span>Enduro mountain biking</span>
              <span>Private eight-day guided enduro MTB adventure</span></div>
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
                <div><span>Destination</span><strong>High Atlas Mountains and remote valleys</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>8 days / 7 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Intermediate to advanced technical riding</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private eight-day guided enduro MTB adventure</strong></div>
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
                    The Enduro Mountain Biking Adventure is a eight-day cycling experience
                    connecting Marrakech with the Atlas Mountains, Imlil and remote valleys.
                    Ride natural singletrack, rocky trails and technical descents with local support.
                  </p>
<p className="at-copy">
                    Follow selected trail networks through the High Atlas and remote valleys.
                    Each stage reveals a different landscape, with trail support and
                    technical choices matched to your riding ability.
                  </p>
<p className="at-copy">
                    The itinerary includes 210 km of planned riding and 6,050 m of planned
                    elevation gain across six riding stages.
                  </p>
<p className="at-copy">
                    Begin in Marrakech, transfer to the Atlas and spend six riding stages on
                    natural singletrack, remote valleys and technical descents before
                    returning to the city.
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
            <ContactEnquiryForm tourName={"Enduro Mountain Biking Adventure"} destination={"High Atlas Mountains and remote valleys"} cyclingType={"Mountain Bike"} />
          </aside>
        </div>
      </section>











      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EIGHT DAYS IN MOROCCO</span>
              <h2 className="at-heading">Enduro Mountain Biking Adventure Itinerary</h2>
            </div>
            <p>
              Eight days connecting Marrakech,
              Imlil, natural Atlas singletrack and
              remote mountain valleys.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary below gives the planned route,
            riding distance and elevation gain for each day.
            Days 1 and 8 are dedicated to arrival, preparation and departure.
            The six riding stages total 210 km with 6,050 m of planned elevation gain.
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
              <h2 className="at-heading">What Is Included in Your Enduro Mountain Biking Adventure?</h2>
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
              the Enduro Mountain Biking Adventure. Contact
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
          <span className="at-eyebrow">YOUR ATLAS ENDURO TRAIL ADVENTURE STARTS HERE</span>
          <h2>Ready to Ride the Atlas by Enduro MTB?</h2>
          <p>
            Tell us your preferred dates, group size,
            cycling experience and bicycle requirements.
            We can organise this eight-day Enduro Mountain Biking
            adventure around your group, riding level and
            preferred equipment.
          </p>
          <a className="at-button" href="/contact">Plan Your Enduro Mountain Biking Adventure <span>→</span></a>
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

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20enduro%20trail%20adventure%208%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">Close <span aria-hidden="true">×</span></button>
        </div>
        <ContactEnquiryForm
          tourName="Enduro Mountain Biking Adventure – 8 Days"
          destination="High Atlas Mountains, Imlil and remote valleys"
          cyclingType="Enduro Mountain Biking"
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
              <a href="/cycling-trips/e-mtb">Enduro Mountain Biking</a>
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20enduro%20trail%20adventure%208%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}
