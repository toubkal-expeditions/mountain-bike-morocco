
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
  title: "Marrakech to Atlas Cycling Escape – 2 Days | Mountain Bike Morocco",
  description:
    "Escape Marrakech for two days of guided cycling in the Atlas foothills and mountain valleys. Ride scenic rural roads and tracks, stay overnight in a mountain guesthouse and explore a new route on day two.",
  alternates: {
    canonical:
      "/cycling-trips/trip/marrakech-to-atlas-cycling-escape-2-day",
  },
};

const images = {
  hero: "/images/mountain-bike-morocco-hero.jpg",
  overview: "/images/atlas-mountains-cycling-expedition.jpg",
  atlas: "/images/atlas-mountains-cycling-tour.jpg",
  valley: "/images/atlas-valley-cycling-morocco.jpg",
  village: "/images/atlas-berber-valley-bike.JPG",
  cycling: "/images/atlas-marrakech-cycling-tour.jpg",
  mountain: "/images/morocco-berber-valley.jpg",
  final: "/images/lunch-spot-cycling-morocco.jpg",
};

const facts = [
  ["Tour format", "Guided two-day cycling escape"],
  ["Destination", "Marrakech and the High Atlas foothills"],
  ["Starting point", "Marrakech – agreed meeting point"],
  ["Main areas", "Atlas foothills, rural valleys and mountain villages"],
  ["Cycling style", "Mountain cycling"],
  ["Difficulty", "Adapted to selected routes"],
  ["Experience", "Previous cycling experience recommended"],
  ["Duration", "2 days / 1 night"],
  ["Travel dates", "On request"],
];

const highlights = [
  { number: "01", title: "Leave Marrakech for the Atlas", text: "Trade the city for open countryside, foothill roads and mountain scenery on a two-day escape planned around your group and preferred riding style." },
  { number: "02", title: "Two Days of Varied Riding", text: "Enjoy a first ride into the Atlas foothills followed by a second day exploring a different valley or mountain route, subject to the agreed programme and local conditions." },
  { number: "03", title: "Stay in a Mountain Guesthouse", text: "Pause between the riding days with an overnight stay in a locally run guesthouse when accommodation is included in your confirmed package." },
  { number: "04", title: "Discover Rural Atlas Life", text: "Ride through traditional villages, cultivated terraces and quiet mountain landscapes, with time for local encounters and scenic stops." },
];

const beyondTrail = [
  { title: "Amazigh village hospitality", text: "Discover the warmth and traditions of mountain communities as the route passes through rural settlements and cultivated valleys." },
  { title: "Moroccan mountain cuisine", text: "Enjoy opportunities to experience regional dishes and local flavours during the overnight stay and planned meal stops, according to your package." },
  { title: "Terraced valleys and village life", text: "See traditional stone-built homes, agricultural terraces and changing landscapes as you leave the Marrakech plain and enter the Atlas foothills." },
  { title: "An unhurried overnight escape", text: "Break the journey with a night in the mountains, giving you time to relax and prepare for the second day of riding." },
];

const itinerary = [
  {
    day: "01",
    title: "Marrakech to the Atlas Foothills – First Day on the Bike",
    location: "Marrakech · Atlas foothills · Mountain guesthouse",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Guided mountain-bike ride",
    image: images.atlas,
    text: "Meet in Marrakech at the agreed time and begin the journey towards the Atlas foothills. Depending on the confirmed route and transfer arrangements, start riding from the city edge or a nearby rural trailhead. Follow a planned route across quiet country roads, rolling foothill tracks and traditional villages, with climbs and descents selected to suit the group. Stop for refreshments and lunch according to the programme, then continue towards the overnight location. Arrive at the mountain guesthouse, settle in and enjoy the evening meal if included in your package.",
    details: ["Meeting point and transfer arrangements confirmed before departure", "Bike setup and safety briefing", "Guided ride through foothill landscapes and rural villages", "Planned lunch and refreshment stops as confirmed", "Overnight at the agreed guesthouse when included"],
  },
  {
    day: "02",
    title: "Explore the Atlas – Valley Ride and Return to Marrakech",
    location: "Atlas foothills · Mountain valleys · Marrakech",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Guided mountain-bike ride",
    image: images.valley,
    text: "After breakfast, prepare for the second day on the bike. Follow a different section of the Atlas foothills or a nearby valley route, with the riding surface and elevation matched to the agreed itinerary. The day may combine quiet rural roads, compacted tracks, village lanes and scenic viewpoints. Enjoy a planned lunch or rest stop, then finish the ride at the agreed meeting point for the return journey to Marrakech. The exact finish location and transport arrangements are confirmed before departure. Build toward the final scenic section, then regroup before the planned finish or transfer. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: ["Breakfast and departure arrangements as confirmed", "Second guided ride on a planned route", "Time for village and landscape stops", "Lunch and refreshments according to the package", "Return transfer to Marrakech where included"],
  },
];

const inclusions = [
  "Two-day route planning and coordination",
  "Local cycling guide where specified in your proposal",
  "One night of guesthouse accommodation when included",
  "Mountain-bike rental if included in your package",
  "Helmet and riding equipment only where specified",
  "Meals explicitly listed in your proposal",
  "Transfers where included in your arrangements",
  "Support vehicle and luggage assistance where confirmed",
  "Water, refreshments and route-support arrangements as confirmed",
];

const exclusions = [
  "International flights",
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
  { title: "Cycling Experience", text: "Share your previous cycling experience, fitness level and confidence on mountain roads and uneven tracks. Good bike handling, braking and control are important throughout both days." },
  { title: "Bike and Equipment", text: "Confirm whether you will bring your own mountain bike or request a rental. Check tyre condition, brakes, gears and basic spares before travelling." },
  { title: "Overnight Essentials", text: "Pack a small overnight bag and confirm what luggage can be transferred to the guesthouse. Bring any personal items, medication and spare clothing you need for the evening." },
  { title: "Hydration and Weather Protection", text: "Mountain weather can change with altitude and season. Bring suitable layers, sun protection and hydration equipment, and confirm water and refreshment arrangements for both rides." },
];

const faqs = [
  { q: "What is the Marrakech to Atlas Cycling Escape?", a: "It is a guided two-day cycling journey from Marrakech into the Atlas foothills, combining two days of riding with an overnight stay when included in the confirmed package." },
  { q: "How long is the tour?", a: "The experience lasts two days and normally involves one overnight stay. Exact start and finish times depend on the route and transport arrangements." },
  { q: "Where does the cycling start?", a: "The trip is organised from Marrakech. The exact meeting point and whether the first ride starts in the city or at a nearby trailhead are confirmed in your proposal." },
  { q: "What kind of terrain should I expect?", a: "Depending on the selected route, riding may include quiet paved roads, compacted tracks, gravel sections, village lanes and uneven mountain surfaces. The final terrain is agreed around your experience and bike." },
  { q: "Is this tour suitable for beginners?", a: "Some previous cycling experience is recommended. Share your fitness and bike-handling experience so the route, climbing and technical sections can be selected appropriately." },
  { q: "Is accommodation included?", a: "One night of accommodation is included only when it is specifically listed in your confirmed proposal. The guesthouse and room arrangements should be confirmed before booking." },
  { q: "Are meals included?", a: "Meals are included only as listed in your confirmed package. Your proposal should specify which lunches, dinner and breakfast are covered." },
  { q: "Can I bring my own bike?", a: "Yes, you can discuss bringing your own suitable mountain bike. Confirm bike transport, luggage arrangements and the suitability of your tyres, brakes and gearing in advance." },
  { q: "Are bike rental and helmets provided?", a: "Bike rental, helmets and other equipment are included only when stated in your confirmed proposal. You can request rental options when enquiring." },
  { q: "How far will we ride each day?", a: "There are no fixed distances or elevation figures on this page. Daily distance and climbing depend on the selected route, terrain, group ability and local conditions, and will be confirmed before departure." },
  { q: "Is a support vehicle available?", a: "A support vehicle, luggage transfer and mechanical assistance are provided only when specified in your confirmed arrangements. Check these details before booking." },
  { q: "When is the best time to go?", a: "Spring and autumn are often comfortable seasons for cycling around the Atlas foothills. Conditions vary by altitude and weather, so the route and clothing should be checked for your travel dates." },
];

const relatedTours = [
  { category: "HIGH ATLAS CYCLING", title: "Marrakech to Atlas Cycling Escape", text: "Discover mountain villages and valley tracks on a guided day ride in the High Atlas.", image: "/images/imlil-cycling-adventure-tour.jpeg", href: "/cycling-trips/trip/imlil-valley-cycling-experience-1-day" },
  { category: "GRAVEL CYCLING", title: "Atlas Foothills Gravel Ride", text: "Explore rural tracks and open foothill landscapes on a one-day gravel adventure.", image: "/images/gravel-cycling-atlas-mountains.jpg", href: "/cycling-trips/trip/atlas-foothills-gravel-ride-1-day" },
  { category: "MOUNTAIN BIKE TOUR", title: "Atlas Mountain Bike Day Trip", text: "Ride selected mountain trails and discover the landscapes around the High Atlas.", image: "/images/atlas-mountains-singletrack.jpg", href: "/cycling-trips/trip/atlas-mountain-bike-day-trip-1-day" },
];

export default function MarrakechToAtlasCyclingEscapePage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Mountain cycling in the Atlas foothills of Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · MARRAKECH TO HIGH ATLAS · TWO-DAY CYCLING ESCAPE</span>
            <h1>Marrakech to Atlas Cycling Escape</h1>
            <p className="at-landscape-lead">2 days of cycling through Atlas foothills, rural valleys and mountain villages.</p>
            <p className="at-hero-description">
            Leave Marrakech behind for two days of guided cycling through the Atlas foothills,
            with rural tracks, mountain scenery and an overnight stay along the way.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="2 Days">
          <strong>2</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Marrakech to Atlas Cycling Escape</h2>
          <div className="at-trip-proof"><span>Marrakech and the High Atlas foothills</span>
              <span>Mountain cycling</span>
              <span>Guided two-day cycling escape</span></div>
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
                <div><span>Destination</span><strong>Marrakech and the High Atlas foothills</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>2 days / 1 night</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Adapted to selected routes</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Guided two-day cycling escape</strong></div>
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
              A Marrakech to Atlas cycling escape gives you the opportunity to
              discover mountain tracks and open Atlas foothills landscapes by mountain bike, with a
              programme discussed around your own group rather than a fixed
              departure itinerary.
            </p>
<p className="at-copy">
              From the routes you want to ride to the pace of each day, the
              planning process starts with your experience, preferences and
              travel dates. You can discuss mountain trails in the Atlas foothills, mountain tracks, open viewpoints and the type of terrain you enjoy.
            </p>
<p className="at-copy">
              Your final itinerary should confirm both riding stages, daily distances and elevation,
              bike arrangements, route and support plan, guiding, overnight accommodation and
              transfers included in your package.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Marrakech to Atlas Cycling Escape"} destination={"Marrakech and the High Atlas foothills"} cyclingType={"Mixed Cycling Tour"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">YOUR GUIDED PROGRAMME</span>
              <h2 className="at-heading">
                Example of a Two-Day Cycling Itinerary
              </h2>
            </div>
            <p>
              Use this sample structure as a starting point for discussing
              your day adventure. The final number of days and riding stages
              can be agreed during the planning process.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This is an illustrative two-day programme, not a fixed route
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
                What Is Included in Your Two-Day Cycling Escape?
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
              Find answers to common questions about two-day Atlas cycling escapes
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
            alt="Rocky Atlas foothills landscape in Morocco"
          />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">
            YOUR MARRAKECH TO ATLAS CYCLING ESCAPE STARTS HERE
          </span>
          <h2>Plan Your Two-Day Atlas Cycling Escape</h2>
          <p>
            Tell us your preferred date, riding experience and the kind of mountain
            routes you want to discover. We can discuss the route, equipment,
            bike and support arrangements, meeting point and services for your two-day escape.
          </p>
          <a className="at-button" href="/contact">
            Plan Your Atlas Cycling Escape <span>→</span>
          </a>
        </div>
      </section>

      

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
              Discover more ways to explore Morocco, from two-day Atlas
              cycling escapes around Marrakech to multi-day Atlas
              Mountain cycling journeys.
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
              Discover Morocco by bike. Explore the Atlas foothills,
              mountain valleys and unforgettable cycling routes with
              Mountain Bike Morocco.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="at-footer-links">
              <a href="/cycling-trips">All Cycling Tours</a>
              <a href="/cycling-trips/mtb">MTB Tours</a>
              <a href="/cycling-trips/e-mtb">E-MTB Tours</a>
              <a href="/cycling-trips/gravel">Gravel Cycling</a>
            </div>
          </div>
          <div>
            <h3>Destinations</h3>
            <div className="at-footer-links">
              <a href="/destinations">All Destinations</a>
              <a href="/destinations/atlas-mountains">Atlas foothills</a>
              <a href="/destinations/imlil">Imlil Valley</a>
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
            © {2026} Mountain Bike Morocco. All rights reserved.
          </span>
          <span>Ride the Atlas. Feel the Freedom.</span>
        </div>
      </footer>
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20marrakech%20to%20atlas%20cycling%20escape%202%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}