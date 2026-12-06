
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
  title: "Private E-MTB Group Holiday in Morocco – 3 to 5 Days | Mountain Bike Morocco",
  description:
    "Plan a private 3 to 5-day e-MTB holiday in Morocco's Atlas Mountains. Ride guided mountain trails and valley routes with a programme tailored to your group's experience, preferred pace and dates.",
  alternates: {
    canonical: "/cycling-trips/trip/private-emtb-group-holiday-3-to-5-days",
  },
};

const images = {
  hero: "/images/e-mtb-tour-morocco.jpg",
  overview: "/images/atlas-mountains-ebike-tour.jpg",
  mountains: "/images/eBike-tour-atlas-mountains-morocco.jpg",
  road: "/images/e-mtb-tour-from-marrakech.jpg",
  village: "/images/ouirgane-valley-ebike-tour.jpg",
  valley: "/images/atlas_mountain_ebike_tour_3days-2.jpg",
  cycling: "/images/scott-ebike-tour-morocco.jpg",
  final: "/images/deluxe-ebike-tour-morocco.jpg",
};

const facts = [
  ["Duration", "3 to 5 days / 2 to 4 nights"],
  ["Destination", "Atlas Mountains and surrounding valleys, Morocco"],
  ["Starting point", "Marrakech or an agreed Atlas meeting point"],
  ["Cycling style", "Guided electric mountain biking (E-MTB)"],
  ["Difficulty", "Adapted to the group's riding ability and chosen trails"],
  ["Experience", "Suitable for riders comfortable on mountain-bike trails"],
  ["Tour format", "Private group holiday"],
  ["Accommodation", "Selected and confirmed with your trip proposal"],
  ["Best season", "Spring and autumn; conditions vary by altitude"],
];

const highlights = [
  { number: "01", title: "A Private Ride for Your Group", text: "Enjoy a dedicated E-MTB holiday planned around your own group, preferred dates, riding experience and the kind of mountain-bike terrain you want to explore." },
  { number: "02", title: "Explore the High Atlas by E-MTB", text: "Ride selected mountain tracks, valley trails and scenic routes with electric assistance helping you manage longer climbs and enjoy more time exploring." },
  { number: "03", title: "Choose Three, Four or Five Days", text: "Shape the holiday around your schedule. Choose a three-day escape or add further riding days for a longer Atlas experience." },
  { number: "04", title: "Ride at a Group-Friendly Pace", text: "Your guide can discuss suitable routes, regrouping points and daily objectives after learning about the group's fitness, trail skills and E-MTB experience." },
];

const beyondTrail = [
  { title: "Mountain Landscapes", text: "Discover the changing scenery of the High Atlas, from rugged slopes and high viewpoints to quieter mountain tracks selected for your group." },
  { title: "Valleys and Berber Villages", text: "Ride through selected valley landscapes and rural communities, with time to appreciate the region beyond the trails." },
  { title: "More Riding with Electric Assist", text: "E-MTB assistance can make sustained climbs more manageable, while route choice and assistance settings still need to suit each rider and bike." },
  { title: "Your Own Group Experience", text: "Keep the holiday private, with dates, daily ride length, trail character and rest stops discussed directly with your guide." },
];

const itinerary = [
  { day: "01", title: "Arrive in the Atlas – Bike Setup and First Trails", location: "Marrakech and the selected Atlas riding area", distance: "≈ 27–44 km", elevation: "≈ 520–1120 m", riding: "Arrival, E-MTB checks and introductory ride", image: "/images/e-mtb-tour-holiday-morocco.jpg", text: "Meet your guide at the agreed point and travel to the selected Atlas riding area if this transfer is part of your package. Check the E-MTBs, battery condition, brakes, tyres and rider equipment before heading out for an introductory ride suited to the group's arrival time and ability. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Meet your guide and review the private holiday plan", "Check each E-MTB, battery, charger and riding equipment", "Discuss assistance modes, range and battery management", "Enjoy an introductory trail ride if timing and conditions allow", "Review the following day's route and arrangements"] },
  { day: "02", title: "Atlas Mountain Trails – A Full Day on the E-MTB", location: "Selected High Atlas mountain and valley trails", distance: "≈ 30–47 km", elevation: "≈ 600–1200 m", riding: "Guided E-MTB trail ride", image: "/images/atlas_mountain_ebike_tour_3days-6.jpg", text: "Set out on a longer guided ride through the Atlas terrain chosen for your group's skills. The day may combine mountain tracks, flowing trail sections and scenic climbs. Your guide will set the route and pace around the group's confidence, battery range and local trail conditions. Settle into the rhythm of the route and use the first climb to find a steady pace. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Check weather, trail conditions and battery charge", "Ride the selected mountain route with your private guide", "Use planned regrouping and refreshment stops", "Manage battery use in line with the day's climbing and distance", "Return to the agreed accommodation or meeting point"] },
  { day: "03", title: "Valley Routes and a Three-Day Holiday Finish", location: "Selected Atlas valley and trail network", distance: "Optional, 33–50 km", elevation: "Optional, 680–1280 m", riding: "Guided E-MTB ride; three-day option concludes", image: "/images/group-emtb-tour-morocco.jpg", text: "Explore a different part of the selected riding area, with a route shaped around the group's interests and the previous days' riding. For the three-day option, this is the final ride before the agreed departure arrangements. Groups staying longer can continue with the optional additional stages below. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Choose a route that complements the first two days", "Ride selected valley trails and connecting tracks", "Take time for scenic stops and a relaxed lunch break", "For the three-day option, prepare for the confirmed departure", "For longer holidays, review the next stage with your guide"] },
  { day: "04", title: "Optional Extra Day – New Trails and Higher Viewpoints", location: "An additional Atlas route selected for the group", distance: "Optional, 27–44 km", elevation: "Optional, 520–1120 m", riding: "Optional guided E-MTB ride for four-day holidays", image: "/images/e-bike-tour-atlas-mountains.jpg", text: "Add a fourth day to extend the holiday with another route in the Atlas region. Depending on weather, trail access and group ability, your guide can select a new valley, mountain track or viewpoint ride. This stage is included in the four- and five-day options only when confirmed in your itinerary. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Review the group's energy and preferred ride length", "Select a suitable additional trail route with the guide", "Ride at a pace that works for the whole group", "Allow time for breaks and photographs", "Four-day option concludes after the agreed ride"] },
  { day: "05", title: "Optional Final Ride – A Last Atlas Adventure", location: "Selected final trail area in the Atlas region", distance: "Optional, 30–47 km", elevation: "Optional, 600–1200 m", riding: "Optional guided E-MTB ride for five-day holidays", image: "/images/saghro-morocco-e-bike-tour.jpg", text: "For the five-day holiday, enjoy one final guided ride selected to round off the trip. The route may focus on a favourite trail style or a different landscape, depending on the group's preferences and current conditions. After the ride, follow the confirmed transfer or departure arrangements. Build toward the final scenic section, then regroup before the planned finish or transfer. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Confirm the final route and battery plan with your guide", "Enjoy the last selected E-MTB trails of the holiday", "Return bikes and chargers if rental equipment is used", "Prepare luggage for the agreed onward transfer", "Conclude your private E-MTB group holiday"] },
];

const inclusions = [
  "Private E-MTB holiday planning and route coordination",
  "Local guide for the rides as specified in your proposal",
  "Three, four or five-day programme according to the option booked",
  "Selected Atlas mountain and valley riding stages",
  "E-MTB rental, battery and charger only if specifically included",
  "Helmet and protective equipment only when listed in your proposal",
  "Accommodation only when confirmed in the booking details",
  "Transfers from Marrakech or between riding areas only when confirmed",
  "Meals, refreshments and support vehicle only as detailed in your proposal",
  "Mechanical assistance and luggage handling only as specified",
];

const exclusions = [
  "International flights and travel to Morocco",
  "Travel insurance and personal accident cover",
  "E-MTB rental unless included in your proposal",
  "Personal cycling clothing, shoes and protective equipment unless listed",
  "Transfers unless specifically confirmed",
  "Accommodation unless included in the written itinerary",
  "Meals and drinks not specified in the proposal",
  "Personal expenses and tips",
  "Additional activities or extra riding days not booked",
  "Services not specifically listed in your confirmed arrangements",
];

const preparation = [
  { title: "Tell Us About Every Rider", text: "Share the group size, mountain-bike experience, trail confidence, fitness and any differences in ability. Let us know whether everyone has ridden an E-MTB before so the route and pace can be discussed properly." },
  { title: "Understand E-MTB Range", text: "Battery range depends on rider weight, terrain, elevation, assistance mode, temperature and battery condition. Your guide will help plan suitable stages and charging arrangements, but the daily route must be matched to the actual bikes being used." },
  { title: "Bring Suitable Trail Equipment", text: "Bring a correctly fitting helmet, gloves, suitable footwear, eye protection and comfortable riding clothing. Knee and elbow protection are recommended for riders tackling more technical trails." },
  { title: "Prepare for Mountain Conditions", text: "Temperatures can change with altitude and weather. Pack layers, sun protection, a lightweight waterproof jacket and personal water capacity, and confirm what equipment is supplied before travelling." },
];

const faqs = [
  { q: "Can we choose a three-, four- or five-day holiday?", a: "Yes. The programme is designed to be flexible: the first three days form the core option, with a fourth and fifth riding day added for longer holidays. The exact sequence and departure arrangements will be confirmed in your proposal." },
  { q: "Is this a private group tour?", a: "Yes, this page describes a private group holiday. Your dates, group size, guide arrangements and riding plan are discussed for your group rather than joining a scheduled public departure." },
  { q: "Do all riders need E-MTB experience?", a: "Previous E-MTB experience is helpful but not always essential. Riders should have suitable mountain-bike handling skills for the selected trails. Tell us about each rider so the route and introductory briefing can be matched to the group." },
  { q: "Can we bring our own electric mountain bikes?", a: "You can discuss bringing your own bikes when enquiring. Confirm transport, battery and charger arrangements in advance. Rental may be available if the correct sizes and models are confirmed for your dates." },
  { q: "Are E-MTBs and batteries included?", a: "Bike rental is included only when it is specifically listed in your written proposal. If you bring your own bikes, discuss charging, battery transport and compatibility before travel." },
  { q: "How difficult are the trails?", a: "Difficulty depends on trail surface, gradient, exposure, technical features, weather and the riders' skills. Electric assistance helps on climbs but does not remove the need for good bike handling. The route should be agreed after reviewing the group's experience." },
  { q: "Where does the holiday take place?", a: "The programme focuses on selected Atlas mountain and valley riding areas. The precise base, trails, meeting point and any transfers from Marrakech are confirmed according to your dates and preferences." },
  { q: "Are accommodation, meals and transfers included?", a: "They are included only when specified in your confirmed proposal. Your itinerary will set out the accommodation, meals, transfers, bike arrangements and any additional support." },
  { q: "What is the best time of year for an E-MTB holiday?", a: "Spring and autumn are often comfortable periods for riding, but conditions vary with altitude and weather. The most suitable dates and trail areas should be checked when planning your trip." },
];

const relatedTours = [
  {
    category: "E-MTB ADVENTURE",
    title: "Atlas Mountains E-Bike Tour",
    text: "Explore mountain tracks and scenic valleys with electric assistance on a guided Atlas ride.",
    image: "/images/group-ebike-tour-morocco.jpg",
    href: "/cycling-trips/trip/atlas-mountains-e-bike-tour-4-day",
  },
  {
    category: "E-MTB FROM MARRAKECH",
    title: "E-MTB Tour from Marrakech",
    text: "Escape the city for a guided electric mountain-bike experience in the nearby Atlas region.",
    image: "/images/e-bike-day-tour-atlas-morocco.jpg",
    href: "/cycling-trips/trip/marrakech-emtb-adventure-1-day",
  },
  {
    category: "MULTI-DAY E-MTB",
    title: "Atlas to Desert E-MTB Tour",
    text: "Discover a longer electric mountain-bike journey through changing landscapes in Morocco.",
    image: "/images/atlas-to-desert-e-mtb-tour.jpg",
    href: "/cycling-trips/trip/atlas-and-desert-emtb-tour-8-day",
  },
];

export default function PrivateEMTBGroupHolidayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="E-MTB rider exploring a trail in Morocco's Atlas Mountains" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · PRIVATE E-MTB GROUP HOLIDAY · 3 TO 5 DAYS</span>
            <h1>Private E-MTB Group Holiday in Morocco</h1>
            <p className="at-landscape-lead">3 to 5 days of cycling through Atlas Mountains and surrounding valleys, Morocco.</p>
            <p className="at-hero-description">
            Explore the Atlas Mountains on a private electric mountain-bike holiday lasting three to five days.
            Ride selected trails and valley routes with your own guide, with the programme
            shaped around your group's trail skills, preferred pace and travel dates.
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
          <h2>Private E-MTB Group Holiday in Morocco</h2>
          <div className="at-trip-proof"><span>Atlas Mountains and surrounding valleys, Morocco</span>
              <span>Guided electric mountain biking (E-MTB)</span>
              <span>Private group holiday</span></div>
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
                <div><span>Destination</span><strong>Atlas Mountains and surrounding valleys, Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>3 to 5 days / 2 to 4 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Guided electric mountain biking (E-MTB)</strong></div>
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
              This private E-MTB holiday gives your group three to five days to explore selected trails and mountain routes in Morocco’s Atlas region. Ride with your own guide and shape the programme around your preferred terrain and ability.
            </p>
<p className="at-copy">
              Electric assistance can make sustained climbs more manageable and open up longer trail days. The exact routes, daily distances and elevation are selected around your group’s skills, battery range and local conditions.
            </p>
<p className="at-copy">
              Choose a three-day escape or extend the holiday to four or five days. Trail choices, accommodation, meeting point, bike arrangements and transfers are discussed and confirmed after we understand your group’s needs.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Private E-MTB Group Holiday in Morocco"} destination={"Atlas Mountains and surrounding valleys, Morocco"} cyclingType={"E-MTB Tour"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">THREE TO FIVE DAYS OF PRIVATE E-MTB RIDING</span>
              <h2 className="at-heading">Private E-MTB Group Holiday Itinerary</h2>
            </div>
            <p>
              Choose a three-, four- or five-day private E-MTB programme in the Atlas. Daily trails, distances, climbing and riding times are confirmed during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary shows a flexible five-day framework. The three-day option finishes after Day 3; the four-day option adds Day 4; and the five-day option includes all stages. Exact routes, distances, riding times, accommodation, meeting point and transfer arrangements depend on the programme agreed with your group.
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
              <h2 className="at-heading">What Is Included in Your Private E-MTB Group Holiday?</h2>
            </div>
            <p>
              Final inclusions are confirmed in your booking proposal. Check your personalised itinerary for guiding, E-MTBs, batteries, equipment, accommodation, transport and meals included in your private holiday.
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
              about your private E-MTB group holiday. Contact
              our team if you need more
              details before planning
              your three-to-five-day E-MTB holiday.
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
          <img src={images.final} alt="Private E-MTB adventure in Morocco’s Atlas Mountains" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR PRIVATE ATLAS E-MTB HOLIDAY STARTS HERE</span>
          <h2>Ready to Plan Your Private E-MTB Holiday?</h2>
          <p>
            Tell us your preferred dates, group size, riders’ experience and trail preferences. We can discuss suitable routes, daily distances, climbing, E-MTB rental, battery and charging arrangements, accommodation and transfers for your three-to-five-day private holiday.
          </p>
          <a className="at-button" href="/contact">Plan Your Private E-MTB Holiday <span>→</span></a>
        </div>
      </section>

      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More E-MTB Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to explore Morocco by electric mountain bike, from day rides near Marrakech to multi-day Atlas and desert adventures.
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
              Discover Morocco by bike. Explore the Atlas Mountains and surrounding valleys,
              rural valleys and unforgettable landscapes with
              Mountain Bike Morocco.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="at-footer-links">
              <a href="/cycling-trips">All Cycling Tours</a>
              <a href="/cycling-trips/mtb">Mountain Bike Tours</a>
              <a href="/cycling-trips/e-mtb">E-cycling Tours</a>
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20private%20emtb%20group%20holiday%203%20to%205%20days%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}
