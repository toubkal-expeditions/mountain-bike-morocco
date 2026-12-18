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
  title: "Agafay to Atlas E-MTB Expedition – 5 Days",
  description:
    "Ride from the Agafay Desert into Morocco’s High Atlas on a 5-day E-MTB expedition through Amizmiz, Marigha and Imlil.",
  alternates: { canonical: "/cycling-trips/trip/agafay-to-atlas-e-mtb-tour-5-day" },
}

const images = {
  hero: "/images/ebike-riders-mountain-dirt-road.webp",
  overview: "/images/ebike-riders-mountain-dirt-road.webp",
  atlas: "/images/ebike-team-agafay-desert-track.webp",
  valley: "/images/ebike-riders-passing-red-hills.webp",
  village: "/images/ebike-team-high-atlas-valley-view.webp",
  cycling: "/images/ebike-riders-mountain-dirt-road.webp",
  trail: "/images/ebike-riders-passing-red-hills.webp",
  final: "/images/ebike-team-high-atlas-valley-view.webp",
}

const facts = [
  ["Tour format", "Private or small-group 5-day E-MTB expedition"],
  ["Destination", "Agafay Desert and High Atlas, Morocco"],
  ["Starting point", "Marrakech Menara Airport or hotel"],
  ["Main areas", "Agafay, Amizmiz, Marigha and Imlil"],
  ["Cycling style", "Supported electric mountain biking"],
  ["Difficulty", "Moderate, with three consecutive riding days"],
  ["Experience", "Confident bicycle handling on uneven surfaces"],
  ["Duration", "5 days / 4 nights"],
  ["Travel dates", "On request"],
];

const highlights = [
  { number: "01", title: "Desert to mountain journey", text: "Start among the open stone landscapes of Agafay and finish beneath the Toubkal massif in Imlil." },
  { number: "02", title: "Three point-to-point riding days", text: "Ride from Agafay to Amizmiz, onward to Marigha and finally into Imlil on changing mountain terrain." },
  { number: "03", title: "Remote Amazigh valleys", text: "Follow rural tracks, rocky mountain trails and village roads away from Morocco’s busiest tourist routes." },
  { number: "04", title: "Supported E-MTB adventure", text: "Ride with electric assistance, local guides, planned battery support, meals and vehicle logistics." },
];

const beyondTrail = [
  { title: "Traditional mountain villages", text: "Discover rural communities, traditional houses and everyday life in villages scattered throughout the Atlas Mountains." },
  { title: "Spectacular mountain scenery", text: "Experience rugged slopes, open valleys and impressive views as you explore the region by electric mountain bike." },
  { title: "Azzaden and Imlil valleys", text: "Follow selected routes around Imlil, Azzaden and Ouirgane, with changing landscapes and rewarding viewpoints throughout the journey." },
  { title: "Moroccan hospitality", text: "Discover local traditions, regional food and the hospitality that makes travelling through the Atlas memorable." },
];

const itinerary = [
  { day: "1", title: "Welcome to Morocco", location: "Marrakech", distance: "0 km", elevation: "0 m", riding: "Arrival and expedition briefing", image: images.overview, text: "Arrive at Marrakech Menara Airport or meet the team at your hotel. Settle into the riad, explore the medina if time allows and meet the guide for a briefing on the Agafay-to-Atlas route. Check the E-MTB fit, battery and personal kit before the riding stages begin.", details: ["Airport arrival and transfer", "Riad check-in in Marrakech", "Meet the local expedition team", "E-MTB fit and route briefing", "Dinner and overnight in Marrakech"] },
  { day: "2", title: "Across the Agafay Desert", location: "Agafay Desert · Amizmiz", distance: "≈ 53 km", elevation: "+1,240 m", riding: "Agafay to Amizmiz · highest point ≈ 1,066 m", image: images.atlas, text: "After breakfast, transfer from Marrakech to the Agafay Desert and begin the expedition on the rocky plateau. Ride remote dirt tracks with the High Atlas rising ahead, using the E-MTB assistance to manage the rolling climbs. A prepared lunch breaks the stage before the route continues towards Amizmiz and the first mountain foothills. The support vehicle carries luggage and remains available where access permits.", details: ["Transfer to the Agafay starting point", "Ride desert tracks towards the Atlas foothills", "Lunch prepared for the expedition", "Battery and regrouping checks along the route", "Dinner and overnight in Amizmiz"] },
  { day: "3", title: "Beyond the Beaten Path", location: "Amizmiz · Marigha", distance: "≈ 47 km", elevation: "+1,250 m", riding: "Amizmiz to Marigha · highest point ≈ 1,502 m", image: images.valley, text: "Leave Amizmiz and travel deeper into the High Atlas through rocky valleys, rural roads and traditional Amazigh villages. The route changes from open desert to mountain terrain, with repeated climbs, descents and quiet tracks far from the main tourist routes. Stop for lunch surrounded by the mountains before continuing to Marigha for a traditional mountain stay.", details: ["Ride through remote mountain communities", "Climb rural tracks above the valley", "Pause for a freshly prepared lunch", "Cross changing terrain with guide support", "Dinner and overnight in Marigha"] },
  { day: "4", title: "Into the Heart of the High Atlas", location: "Marigha · Tizi n’Techt · Imlil", distance: "≈ 42 km", elevation: "+2,230 m", riding: "Marigha to Imlil · highest point ≈ 2,011 m", image: images.trail, text: "The final riding stage climbs into the heart of the High Atlas. Follow winding tracks and rocky mountain roads towards Tizi n’Techt, then continue through high valleys and traditional communities as the Toubkal massif comes into view. Electric assistance supports the sustained climbing, while the guide manages the pace and planned stops. Finish in Imlil before transferring back to Marrakech for a well-earned final evening.", details: ["Early breakfast and battery check", "Climb towards Tizi n’Techt", "Ride through high Atlas valleys", "Finish beneath the Toubkal massif in Imlil", "Lunch, transfer and overnight in Marrakech"] },
  { day: "5", title: "Departure", location: "Marrakech · Airport", distance: "0 km", elevation: "0 m", riding: "Breakfast and airport transfer", image: images.final, text: "Enjoy breakfast at the riad before your transfer to Marrakech Menara Airport. The expedition ends with the arrangements confirmed in your booking.", details: ["Breakfast at the riad", "Free time depending on your flight", "Airport transfer to RAK", "End of the Agafay-to-Atlas expedition"] },
];

const inclusions = ["Trip planning and route coordination", "Experienced local E-MTB guide for the three riding days", "Four nights of accommodation according to your confirmed package", "Breakfasts and route lunches as listed in the itinerary", "Electric mountain bike rental and helmet when included in your proposal", "Battery charging and mechanical assistance during the expedition", "Airport, route and return transfers specified in your proposal", "Support vehicle and luggage transport where access permits"];
const exclusions = ["International flights to and from Marrakech", "Travel insurance and emergency assistance cover", "Personal cycling clothing and equipment", "Evening meals in Marrakech unless listed in your proposal", "Drinks, personal expenses and tips", "Additional nights or private transfers not specified", "Services not specifically listed in your confirmed booking"];
const preparation = [
  { title: "Choose the Right E-MTB", text: "Your electric mountain bike should be suitable for the confirmed terrain. Discuss bicycle type, suspension, brakes and recommended setup with the team before travelling." },
  { title: "Battery Range and Charging", text: "Battery range depends on the bicycle, assistance mode, rider weight, elevation and terrain. Charging arrangements are planned around each day’s route." },
  { title: "Fitness and Riding Experience", text: "Electric assistance helps on climbs, but mountain biking still requires balance, handling and confidence on varied terrain. Share your experience before confirming the route." },
  { title: "Cycling Equipment and Protection", text: "Bring a suitable helmet, gloves, cycling glasses, comfortable riding clothing, footwear, sun protection and hydration equipment." },
];
const faqs = [
  { q: "How long is the Agafay to Atlas E-MTB expedition?", a: "It is a 5-day / 4-night journey from Marrakech to the Agafay Desert, Amizmiz, Marigha and Imlil, returning to Marrakech for departure." },
  { q: "How much riding is planned each day?", a: "Day 1 and Day 5 are arrival and departure days. Day 2 is approximately 53 km / +1,240 m, Day 3 approximately 47 km / +1,250 m, and Day 4 approximately 42 km / +2,230 m. The riding total is approximately 142 km and +4,720 m." },
  { q: "Is E-MTB hire included?", a: "E-MTB hire and helmet can be included in your proposal. Confirm the bicycle model, frame size, battery capacity and charging arrangements when you enquire." },
  { q: "Do I need to be an experienced mountain biker?", a: "You do not need to be an expert, but you should ride a bicycle confidently, manage uneven surfaces and be comfortable spending several hours in the saddle on three consecutive days." },
  { q: "What is the highest point?", a: "The highest planned point is approximately 2,011 m at Tizi n’Techt on the final riding day towards Imlil." },
  { q: "Are accommodation, meals and transfers included?", a: "The confirmed proposal specifies accommodation, meals, airport transfers, route transfers, E-MTB hire, support vehicle and luggage arrangements for your group." },
  { q: "Can the 5-day itinerary be private?", a: "Yes. The expedition can be arranged for a private group with dates, pace, accommodation and E-MTB requirements discussed before booking." },
];
const relatedTours = [
  { category: "E-MTB ADVENTURE", title: "Atlas Marrakech E-Bike Tour – 7 Days", text: "Combine Marrakech, Atlas valleys and traditional villages on a longer private electric mountain bike journey.", image: "/images/e-bike-tour-atlas-mountains.jpg", href: "/cycling-trips/trip/atlas-marrakech-e-bike-tour-7-day" },
  { category: "E-MTB EXPERIENCE", title: "Three Valley E-Bike Tour – 3 Days", text: "Explore selected mountain valleys and traditional settlements on a private electric mountain bike journey.", image: "/images/ouirgane-valley-ebike-tour.jpg", href: "/cycling-trips/trip/three-valley-e-bike-tour-3-day" },
  { category: "MOUNTAIN CYCLING", title: "Atlas Singletrack Mountain Bike Tour", text: "Explore selected natural singletrack, mountain trails and rural landscapes in the High Atlas.", image: "/images/singletrack-mtb-atlas-mountains.jpg", href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day" },
];

export default function AgafayToAtlasEMTBTour5DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="E-MTB riders exploring Marrakech and Morocco’s Atlas Mountains" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">SUPPORTED E-MTB EXPEDITION · AGAFAY TO ATLAS · MOROCCO</span>
            <h1>Agafay to Atlas by E-Mountain Bike</h1>
            <p className="at-landscape-lead">5 days from the Agafay Desert to Imlil beneath the Toubkal massif.</p>
            <p className="at-hero-description">
              Ride from the rocky Agafay plateau into remote High Atlas valleys on a
              supported 5-day E-MTB expedition with local guides, meals and transfers.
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
          <h2>Agafay to Atlas E-MTB Expedition</h2>
          <div className="at-trip-proof"><span>Agafay Desert and High Atlas, Morocco</span>
              <span>Electric mountain biking</span>
              <span>5-day supported E-MTB expedition</span></div>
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
                <div><span>Destination</span><strong>Agafay Desert and High Atlas</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>5 days / 4 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Beginner to intermediate, adapted to the route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Supported E-MTB expedition</strong></div>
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
                    Agafay to Atlas by E-Mountain Bike is a 5-day electric mountain biking expedition
                    connecting Marrakech, the Agafay Desert, Amizmiz, Marigha and Imlil.
                  </p>
<p className="at-copy">
                    Follow a point-to-point route that changes from rocky desert tracks to remote mountain roads, village trails and high Atlas passes.
                    Each stage reveals a different landscape, with battery planning, route support and a pace
                    matched to your experience and preferences.
                  </p>
<p className="at-copy">
                    The itinerary includes approximately 142 km of riding and 4,720 m of
                    elevation gain across three consecutive riding stages.
                  </p>
<p className="at-copy">
                    Begin in Marrakech, cross the Agafay Desert, ride through Amizmiz and Marigha,
                    climb towards Tizi n’Techt and finish in Imlil before returning to Marrakech.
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
            <ContactEnquiryForm tourName={"Agafay to Atlas by E-Mountain Bike – 5 Days"} destination={"Agafay Desert and High Atlas, Morocco"} cyclingType={"E-MTB Expedition"} />
          </aside>
        </div>
      </section>











      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">FIVE DAYS IN MOROCCO</span>
              <h2 className="at-heading">Agafay to Atlas E-MTB Itinerary</h2>
            </div>
            <p>
              Five days connecting Marrakech,
              the Agafay Desert, Amizmiz, Marigha
              and Imlil beneath Toubkal.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary below gives the planned route, approximate riding distance and elevation
            gain for each day. Day 1 is dedicated to arrival and Day 5 to departure. The three
            riding stages total approximately 142 km with 4,720 m of elevation gain.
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
              <h2 className="at-heading">What Is Included in Your Agafay to Atlas Expedition?</h2>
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
              the Agafay to Atlas E-MTB Expedition. Contact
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
          <span className="at-eyebrow">YOUR AGAFAY TO ATLAS E-MTB ADVENTURE STARTS HERE</span>
          <h2>Ready to Ride the High Atlas by E-MTB?</h2>
          <p>
            Tell us your preferred dates, group size,
            cycling experience and bicycle requirements.
            We can organise this 5-day guided E-MTB
            adventure around your group, riding level and
            preferred equipment.
          </p>
          <a className="at-button" href="/contact">Plan Your Agafay to Atlas Expedition <span>→</span></a>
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
          <article className="cycling-home__tour-card english-tour-card" key={tour.title}>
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

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20mountains%20e%20bike%20tour%204%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">Close <span aria-hidden="true">×</span></button>
        </div>
        <ContactEnquiryForm
          tourName="Agafay to Atlas by E-Mountain Bike – 5 Days"
          destination="Agafay Desert and High Atlas, Morocco"
          cyclingType="E-MTB"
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20mountains%20e%20bike%20tour%204%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}
