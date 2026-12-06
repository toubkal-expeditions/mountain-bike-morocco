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
  title: "Atlas Mountains e-MTB Tours – Flexible Duration | Mountain Bike Morocco",
  description:
    "Explore the Atlas Mountains on a private guided e-MTB tour with flexible duration. Ride mountain trails, remote valleys and Amazigh villages with routes adapted to your experience and pace.",
  alternates: { canonical: "/cycling-trips/trip/atlas-mountains-emtb-tours-flexible-duration" },
}

const images = {
  hero: "/images/atlas-mountains-ebike-tour.jpg",
  overview: "/images/e-mtb-tour-morocco.jpg",
  atlas: "/images/atlas_mountain_ebike_tour_3days-2.jpg",
  valley: "/images/ouirgane-valley-ebike-tour.jpg",
  village: "/images/group-ebike-tour-morocco.jpg",
  cycling: "/images/eBike-tour-atlas-mountains-morocco.jpg",
  trail: "/images/scott-ebike-tour-morocco.jpg",
  final: "/images/atlas-to-desert-e-mtb-tour.jpg",
}

const facts = [
  ["Tour format", "Private guided e-MTB experience"],
  ["Destination", "High Atlas Mountains, Morocco"],
  ["Starting point", "Marrakech or agreed Atlas meeting point"],
  ["Main areas", "Imlil, Azzaden, Ouirgane and remote valleys"],
  ["Cycling style", "Electric mountain biking"],
  ["Difficulty", "Routes matched to experience and fitness"],
  ["Experience", "Previous cycling experience recommended"],
  ["Duration", "Flexible – day rides to multi-day tours"],
  ["Terrain", "Mountain trails, tracks, village paths and scenic roads"],
];

const highlights = [
  { number: "01", title: "Explore the High Atlas", text: "Leave Marrakech behind and discover dramatic mountain scenery, remote valleys, traditional settlements and open views across the High Atlas." },
  { number: "02", title: "Ride with Electric Assistance", text: "Use electric assistance to make selected mountain climbs more manageable while keeping the route matched to your group’s pace and ability." },
  { number: "03", title: "Choose Your Riding Rhythm", text: "Build the programme around day rides, a short break or a longer multi-day journey, with the route refined to your dates and interests." },
  { number: "04", title: "Discover Amazigh Mountain Life", text: "Ride between villages, cultivated slopes, walnut groves and quiet valley tracks while experiencing the character of rural Morocco." },
];

const beyondTrail = [
  { title: "Traditional mountain villages", text: "Discover rural communities, traditional houses and everyday life in villages scattered throughout the Atlas Mountains." },
  { title: "Spectacular mountain scenery", text: "Experience rugged slopes, open valleys and impressive views as you explore the region by electric mountain bike." },
  { title: "Flexible route planning", text: "Choose a one-day ride, a short escape or a longer expedition, with the guide balancing terrain, battery range, weather and group energy." },
  { title: "Moroccan hospitality", text: "Discover local traditions, regional food and the hospitality that makes travelling through the Atlas memorable." },
];

const itinerary = [
  { day: "1", title: "Marrakech to the selected Atlas trail area", location: "Marrakech · Asni · High Atlas", distance: "≈ 32 km", elevation: "≈ 550 m", riding: "Guided e-MTB warm-up and mountain ride", image: images.overview, text: "Meet in Marrakech and travel towards the selected High Atlas trail area. After a full bicycle and battery check, ride quiet mountain roads, village tracks and foothill paths to settle into the terrain. This opening stage establishes the pace, assistance mode and riding level for the rest of the programme. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Welcome and route briefing in Marrakech", "Transfer towards the selected Atlas trail area", "Set up and adjust the electric mountain bikes", "Ride a guided warm-up route", "Confirm battery use and overnight arrangements"] },
  { day: "2", title: "Explore High Atlas Valleys and Mountain Trails", location: "Selected Atlas valley and surrounding trails", distance: "≈ 42 km", elevation: "≈ 950 m", riding: "Flowing trails, village paths and mountain tracks", image: images.atlas, text: "Spend a full day exploring the High Atlas on a route selected around your group’s experience and interests. Ride between traditional villages, cultivated slopes and mountain viewpoints, using electric assistance on the longer climbs. The guide plans rest points and battery use around the day’s terrain. Settle into the rhythm of the route and use the first climb to find a steady pace. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Briefing and battery check before departure", "Ride through a selected Atlas valley", "Climb mountain tracks with electric assistance", "Stop for local lunch and scenic viewpoints", "Return to the agreed accommodation or meeting point"] },
  { day: "3", title: "Discover a New Valley and Local Mountain Life", location: "A second selected Atlas riding area", distance: "≈ 38 km", elevation: "≈ 800 m", riding: "Scenic e-MTB exploration", image: images.trail, text: "Ride a different section of the Atlas to experience new scenery and village life. The route may link valley paths, natural tracks and quiet roads, with the guide adjusting the distance and technical character to the group. Expect changing views, short climbs and rewarding descents. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Choose the day’s route with your guide", "Ride village paths and natural mountain tracks", "Discover local agriculture and rural life", "Adapt the pace to the group and battery range", "Enjoy a relaxed finish and recharge the bicycles"] },
  { day: "4", title: "Add an Extra Ride or Return to Marrakech", location: "High Atlas · Marrakech", distance: "≈ 30 km", elevation: "≈ 500 m", riding: "Optional final ride or relaxed return", image: images.valley, text: "Finish with an optional morning ride or a relaxed return to Marrakech, depending on your preferred duration and departure time. If you ride, the guide selects a scenic final loop; otherwise, the support team arranges the transfer and concludes the flexible E-MTB experience. Build toward the final scenic section, then regroup before the planned finish or transfer. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Confirm the final ride or transfer plan", "Complete a scenic loop if time allows", "Enjoy a final village or valley viewpoint", "Return the bicycles and equipment", "Transfer to Marrakech or continue your journey"] },
];

const inclusions = ["Trip planning and route coordination", "Local cycling guide and E-MTB support as specified in your proposal", "Accommodation according to the selected duration and confirmed package", "Meals explicitly listed in your confirmed itinerary", "Electric mountain bike rental if specifically included", "Battery and charging arrangements as agreed", "Support vehicle and transfers specified in your proposal", "On-trip coordination and practical assistance"];
const exclusions = ["International flights and airport services", "Travel insurance and emergency assistance cover", "Electric mountain bike unless agreed in your proposal", "Personal cycling equipment and clothing", "Meals and drinks not specified in the itinerary", "Personal expenses and tips", "Additional nights and transfers not included", "Services not specifically listed in your confirmed booking"];
const preparation = [
  { title: "Choose the Right E-MTB", text: "Your electric mountain bike should be suitable for the confirmed terrain. Discuss bicycle type, suspension, brakes and recommended setup with the team before travelling." },
  { title: "Battery Range and Charging", text: "Battery range depends on the bicycle, assistance mode, rider weight, elevation and terrain. Charging arrangements are planned around each day’s route." },
  { title: "Fitness and Riding Experience", text: "Electric assistance helps on climbs, but mountain biking still requires balance, handling and confidence on varied terrain. Share your experience before confirming the route." },
  { title: "Cycling Equipment and Protection", text: "Bring a suitable helmet, gloves, cycling glasses, comfortable riding clothing, footwear, sun protection and hydration equipment." },
];
const faqs = [
  { q: "How long is the Atlas Mountains e-MTB tour?", a: "The experience is flexible: it can be arranged as a day ride, a short escape or a longer multi-day journey. The sample itinerary on this page shows four riding days." },
  { q: "How much riding is planned each day?", a: "For the sample four-day programme, Day 1 is approximately 32 km / 550 m, Day 2 approximately 42 km / 950 m, Day 3 approximately 38 km / 800 m and Day 4 approximately 30 km / 500 m. The route can be shortened or extended to suit your group." },
  { q: "What type of bicycle is used?", a: "The experience is designed around electric mountain bikes. The exact bicycle model, battery capacity, rental arrangements and equipment are confirmed in your trip proposal." },
  { q: "Do I need experience riding an electric mountain bike?", a: "Previous cycling experience is recommended. Electric assistance helps with climbing, but riders still need confidence with braking, balance, handling and changing trail conditions." },
  { q: "Are the daily distances fixed?", a: "No. The figures shown are a sample route plan. Final distances and elevation are adjusted to your chosen duration, experience, battery range, weather, access and group pace." },
  { q: "Are accommodation, meals and transfers included?", a: "These services are included only when listed in your confirmed proposal. The final itinerary specifies accommodation, meals, transfers, E-MTB rental and support." },
  { q: "Can the flexible itinerary be customised?", a: "Yes. Travel dates, number of riding days, riding level, route style, accommodation preferences, bicycle setup and support services can all be discussed before booking." },
];
const relatedTours = [
  { category: "E-MTB ADVENTURE", title: "Atlas Marrakech E-Bike Tour – 7 Days", text: "Combine Marrakech, Atlas valleys and traditional villages on a longer private electric mountain bike journey.", image: "/images/e-mtb-tour-from-marrakech.jpg", href: "/cycling-trips/trip/atlas-marrakech-e-bike-tour-7-day" },
  { category: "E-MTB EXPERIENCE", title: "Three Valley E-Bike Tour – 3 Days", text: "Explore selected mountain valleys and traditional settlements on a private electric mountain bike journey.", image: "/images/ouirgane-valley-ebike-tour.jpg", href: "/cycling-trips/trip/three-valley-e-bike-tour-3-day" },
  { category: "MOUNTAIN CYCLING", title: "Atlas Singletrack Mountain Bike Tour", text: "Explore selected natural singletrack, mountain trails and rural landscapes in the High Atlas.", image: "/images/singletrack-mtb-atlas-mountains.jpg", href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day" },
];

export default function AtlasMountainsEmtbToursFlexibleDurationPage() {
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
            <span className="at-eyebrow">PRIVATE GUIDED E-MTB · HIGH ATLAS · FLEXIBLE DURATION</span>
            <h1>Atlas Mountains e-MTB Tours</h1>
            <p className="at-landscape-lead">Flexible mountain-bike days through Atlas valleys, trails and Amazigh villages.</p>
            <p className="at-hero-description">
              Choose a day ride, a short escape or a longer private e-MTB journey
              from Marrakech into the High Atlas, with routes adapted to your group,
              experience, dates and preferred pace.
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
          <h2>Atlas Mountains e-MTB Tours</h2>
          <div className="at-trip-proof"><span>High Atlas Mountains, Morocco</span>
              <span>Electric mountain biking</span>
              <span>Private guided e-MTB experience</span></div>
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
                <div><span>Duration</span><strong>Flexible – day rides to multi-day tours</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Routes matched to experience and fitness</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private guided e-MTB experience</strong></div>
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
                    Atlas Mountains e-MTB Tours are private electric mountain biking experiences
                    connecting Marrakech with Imlil, Azzaden, Ouirgane and remote Atlas valleys.
                  </p>
<p className="at-copy">
                    Follow selected E-MTB routes through mountain valleys, cultivated slopes and rural tracks.
                    Each stage reveals a different landscape, with battery planning, route support and a pace
                    matched to your experience and preferences.
                  </p>
<p className="at-copy">
                    The sample four-day programme includes approximately 142 km of riding and 2,800 m of
                    elevation gain. The duration and daily plan can be changed during trip planning.
                  </p>
<p className="at-copy">
                    Begin in Marrakech, transfer to the High Atlas and choose the number of riding
                    days that works for your group, from a single scenic stage to a longer expedition.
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
            <ContactEnquiryForm tourName={"Atlas Mountains e-MTB Tours"} destination={"High Atlas Mountains, Morocco"} cyclingType={"E-MTB Tour"} />
          </aside>
        </div>
      </section>











      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">FLEXIBLE DAYS IN MOROCCO</span>
              <h2 className="at-heading">Atlas Mountains e-MTB Sample Itinerary</h2>
            </div>
            <p>
              A four-day sample connecting Marrakech,
              Imlil, Azzaden, Ouirgane and remote
              High Atlas valleys.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary below gives the planned route, approximate riding distance and elevation
            gain for each day of a sample four-day programme. The route can be shortened, extended
            or adjusted to match your dates, experience, battery range and preferred pace. The sample
            stages total approximately 142 km with 2,800 m of elevation gain.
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
              <h2 className="at-heading">What Is Included in Your Atlas Mountains e-MTB Tour?</h2>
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
              the Atlas Mountains e-MTB experience. Contact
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
          <span className="at-eyebrow">YOUR ATLAS MOUNTAINS E-MTB ADVENTURE STARTS HERE</span>
          <h2>Ready to Plan Your Atlas e-MTB Tour?</h2>
          <p>
            Tell us your preferred dates, group size,
            cycling experience and bicycle requirements.
            We can organise a day ride or multi-day guided
            E-MTB adventure around your group, riding level
            and preferred equipment.
          </p>
          <a className="at-button" href="/contact">Plan Your Atlas Mountains e-MTB Tour <span>→</span></a>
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

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20mountains%20emtb%20tours%20flexible%20duration%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">Close <span aria-hidden="true">×</span></button>
        </div>
        <ContactEnquiryForm
          tourName="Atlas Mountains e-MTB Tour – Flexible Duration"
          destination="High Atlas Mountains, Morocco"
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20mountains%20emtb%20tours%20flexible%20duration%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}
