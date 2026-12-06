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
  title: "Private Cycling Holiday from Marrakech – Custom Itinerary | Mountain Bike Morocco",
  description:
    "Design a private cycling holiday from Marrakech around your preferred dates, riding style and pace. Explore the High Atlas, Berber valleys, desert landscapes or combine regions in a tailor-made Moroccan cycling journey.",
  alternates: {
    canonical: "/cycling-trips/trip/private-cycling-holiday-from-marrakech-custom-itinerary",
  },
};

const images = {
  hero: "/images/luxury-cycling-holiday-trip-morocco.jpg",
  overview: "/images/atlas-mountains-cycling-expedition.jpg",
  atlas: "/images/atlas-mountains-cycling-tour.jpg",
  valley: "/images/morocco-berber-valley.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  cycling: "/images/explore-morocco-cycling-holiday.jpg",
  mountain: "/images/atlas-desert-cycling-tour.jpg",
  final: "/images/atlas-to-desert-biking-tour.jpg",
};

const facts = [
  ["Tour format", "Private tailor-made cycling holiday"],
  ["Starting point", "Marrakech – hotel or agreed meeting point"],
  ["Destinations", "High Atlas, Berber valleys, Agafay or southern Morocco"],
  ["Cycling style", "MTB, e-MTB, gravel or road cycling"],
  ["Terrain", "Selected trails, mountain roads, pistes and quiet rural lanes"],
  ["Difficulty", "Designed around your riding level and goals"],
  ["Duration", "Flexible – set around your available dates"],
  ["Group size", "Private group – size confirmed on enquiry"],
  ["Travel dates", "On request throughout the season"],
];

const highlights = [
  { number: "01", title: "Your Route, Your Kind of Riding", text: "Choose the riding that excites you: technical singletrack, flowing mountain descents, gravel exploration, road cycling or a varied combination. Your itinerary is shaped around your experience and priorities." },
  { number: "02", title: "Start and Finish in Marrakech", text: "Use Marrakech as your convenient gateway to Morocco's riding regions. We can discuss airport or hotel transfers, warm-up rides and the best sequence of destinations for your dates." },
  { number: "03", title: "Explore More Than One Landscape", text: "Build a journey around the High Atlas and its valleys, or extend south towards the Agafay and desert landscapes. The route depends on your preferred terrain, available time and season." },
  { number: "04", title: "Private Support and Flexible Pace", text: "Travel with a private guide and agree the support, accommodation standard, transfers, rest days and daily riding ambitions before departure. The final arrangements are set out in your personal proposal." },
];

const beyondTrail = [
  { title: "High Atlas mountain landscapes", text: "Ride among dramatic peaks, terraced valleys and remote mountain communities, choosing routes that match your ability and the conditions." },
  { title: "Berber villages and local encounters", text: "Allow time to discover the architecture, hospitality and everyday life of mountain communities respectfully along the way." },
  { title: "From mountain trails to open desert", text: "For longer holidays, combine contrasting regions and terrain, linking mountain riding with wide-open southern landscapes where logistics allow." },
  { title: "A holiday designed around you", text: "Set the balance between full riding days, scenic transfers, cultural visits, comfortable stays and time to relax." },
];

const itinerary = [
  {
    day: "01", title: "Arrive in Marrakech – Welcome and Bike Preparation", location: "Marrakech", distance: "Optional, 32–54 km", elevation: "Optional, 420–1020 m", riding: "Arrival, bike check and optional short spin",
    image: images.overview,
    text: "Meet the team in Marrakech and review the outline of your private cycling holiday. Depending on your arrival time, settle into your accommodation, check bicycles and equipment, and discuss the route, weather and riding objectives for the days ahead. An optional short ride can be arranged if time and logistics allow. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: ["Airport or hotel transfer if included in your confirmed plan", "Meet your guide and review the tailor-made itinerary", "Bike set-up, equipment check and route briefing", "Confirm daily start times, support and luggage arrangements"],
  },
  {
    day: "02", title: "Into the High Atlas – Mountain Roads and Valley Trails", location: "Marrakech to the selected High Atlas riding area", distance: "≈ 35–57 km", elevation: "≈ 500–1100 m", riding: "Mountain biking, e-MTB, gravel or road option",
    image: images.atlas,
    text: "Leave Marrakech for the mountains and begin riding in the landscape selected for your trip. Depending on your chosen discipline, the day may focus on flowing trails, quiet mountain roads, gravel tracks or a combination. The guide adapts the route to conditions and the group's preferred challenge. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: ["Scenic transfer to the agreed starting area", "Ride a route selected for your bike and experience", "Pause for mountain views, village visits or refreshments", "Overnight in the accommodation specified in your proposal"],
  },
  {
    day: "03", title: "Discover Berber Valleys and Remote Countryside", location: "High Atlas valleys and surrounding villages", distance: "≈ 38–60 km", elevation: "≈ 580–1180 m", riding: "A varied day shaped around your preferred terrain",
    image: images.valley,
    text: "Continue through the mountain region with time to explore a different valley or trail network. Your route can prioritise technical riding, scenic exploration or a more relaxed day with cultural stops. The precise trail choice and any vehicle support are agreed with your guide. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: ["Breakfast and briefing on the day's route", "Ride through selected mountain and rural landscapes", "Time for a local lunch or village stop if arranged", "Review the following day's route and transfer plan"],
  },
  {
    day: "04", title: "Choose Your Next Chapter – More Mountains or Southern Landscapes", location: "High Atlas, Agafay or a southern destination by arrangement", distance: "≈ 32–54 km", elevation: "≈ 420–1020 m", riding: "Optional destination change or additional riding day",
    image: images.mountain,
    text: "For itineraries with enough time, extend the journey towards another riding region. You might remain in the Atlas for more mountain terrain or plan a transfer towards open, arid landscapes. This sample stage is illustrative: destination, riding and overnight location depend on the itinerary you approve. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: ["Travel between regions where included in the plan", "Explore a new landscape or enjoy a further day in the mountains", "Choose a full ride, shorter route or non-riding experience", "Stay overnight at the agreed accommodation"],
  },
  {
    day: "05", title: "Final Ride and Return to Marrakech", location: "Selected riding area to Marrakech", distance: "Optional, 35–57 km", elevation: "Optional, 500–1100 m", riding: "Final ride according to departure time",
    image: images.final,
    text: "Enjoy a final ride or a relaxed morning before returning to Marrakech. If your schedule allows, the team can discuss an additional scenic stop or cultural visit. Your departure transfer and finish time are arranged around your onward travel plans. Build toward the final scenic section, then regroup before the planned finish or transfer. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: ["Breakfast and final equipment check", "Optional short ride or scenic stop if time allows", "Return transfer to Marrakech", "Airport drop-off or hotel finish if included in your booking"],
  },
];

const inclusions = [
  "Private cycling guide for the agreed itinerary and riding days",
  "Accommodation and meal plan only as itemised in your confirmed proposal",
  "Support vehicle, luggage transfers and route transfers where specified",
  "Bike rental, e-bike or specialist equipment only if selected and confirmed",
  "Airport or Marrakech transfers when listed in your booking",
  "Any permits, activities or local services explicitly stated in your final itinerary",
];

const exclusions = [
  "International flights and visa or entry costs, where applicable",
  "Travel insurance, medical cover and personal accident insurance",
  "Bike rental, equipment or repairs unless included in your package",
  "Meals, drinks and personal expenses not listed in the proposal",
  "Tips and optional activities not included in the agreed programme",
  "Single-room supplements or accommodation upgrades unless confirmed",
  "Any service not expressly listed in your final booking confirmation",
];

const preparation = [
  { title: "Tell Us What You Want to Ride", text: "Let us know whether you prefer MTB singletrack, enduro, e-MTB, gravel, road cycling or a mixed itinerary. Share your recent riding experience and the kind of terrain you enjoy." },
  { title: "Choose Your Dates and Holiday Style", text: "Tell us how many days you have, your preferred travel dates, group size and accommodation expectations. We can then shape a realistic route with suitable transfers and overnight stops." },
  { title: "Bring the Right Bike and Equipment", text: "If travelling with your own bike, check it is serviced and suitable for the planned terrain. If you need a rental bike, confirm size, type, availability, pedals and helmet arrangements before booking." },
  { title: "Plan for Mountain Conditions", text: "Pack layered riding clothing, gloves, suitable shoes, sun protection and a light waterproof layer. Conditions can change with altitude and season; your guide can advise on the final kit list." },
];

const faqs = [
  { q: "Can I customise the cycling holiday completely?", a: "Yes. The route, duration, riding discipline, accommodation style, support and pace can be discussed around your priorities. Your final itinerary will confirm what is feasible for your dates and group." },
  { q: "How many days should I allow?", a: "The duration is flexible. A shorter break can focus on the Atlas near Marrakech, while a longer holiday may combine several regions. Share your available dates and we can suggest a practical itinerary." },
  { q: "Which types of cycling can be included?", a: "Depending on the route and equipment, the trip can be planned for mountain biking, enduro, e-MTB, gravel or road cycling. A mixed itinerary may also be possible." },
  { q: "Where can we ride from Marrakech?", a: "Possible areas include the High Atlas and its valleys, the Agafay area and, for longer itineraries, selected southern destinations. The best choice depends on your riding style, season and available time." },
  { q: "Is this a private trip?", a: "The holiday is designed for a private group. Confirm the group size, guide arrangements and any support vehicle requirements in your written proposal." },
  { q: "Can you arrange accommodation and transfers?", a: "Accommodation, airport transfers, daily route transfers and luggage support can be discussed. Only services itemised in your confirmed proposal should be considered included." },
  { q: "Can I bring my own bike?", a: "Yes, you can discuss travelling with your own bike. Share the bike type and intended terrain so the route and transport arrangements can be checked. Rental options may be available by prior arrangement." },
  { q: "What level of fitness and experience is required?", a: "There is no single level for a custom trip. Tell us your fitness, technical ability and preferred daily effort so the route, distance and elevation can be planned appropriately." },
  { q: "Can non-riding partners join?", a: "This can often be discussed when designing the itinerary. Scenic transfers, cultural visits or relaxed days may be possible, depending on the destination and logistics." },
  { q: "Are the distances and elevation fixed?", a: "No. Distances, climbing and daily routes depend on the chosen region, discipline and ability. They should be confirmed in your final route plan rather than assumed from this sample itinerary." },
  { q: "When should I book?", a: "Enquire as early as possible, especially if you have fixed dates, specific rental-bike needs or preferred accommodation. Availability and final arrangements are confirmed individually." },
  { q: "How do I receive a quote?", a: "Send your dates, group size, preferred cycling style, experience, approximate budget and accommodation preferences. The team can use these details to prepare a tailored proposal for review." },
];

const relatedTours = [
  {
    category: "HIGH ATLAS CYCLING ESCAPE",
    title: "Marrakech to Atlas Cycling Escape",
    text: "A two-day private journey from Marrakech into the High Atlas, ideal for a shorter mountain-focused break.",
    image: "/images/atlas-marrakech-cycling-tour.jpg",
    href: "/cycling-trips/trip/marrakech-to-atlas-cycling-escape-2-days",
  },
  {
    category: "BERBER VALLEYS CYCLING",
    title: "Atlas Berber Villages Cycling Tour",
    text: "Explore mountain valleys and traditional settlements on a three-day guided cycling journey.",
    image: "/images/atlas-berber-valley-bike.JPG",
    href: "/cycling-trips/trip/atlas-berber-villages-cycling-tour-3-day",
  },
  {
    category: "ATLAS TO DESERT EXPEDITION",
    title: "Atlas to Desert Cycling Journey",
    text: "A five-day journey linking mountain landscapes with the changing scenery of southern Morocco.",
    image: "/images/atlas-to-desert-biking-tour.jpg",
    href: "/cycling-trips/trip/atlas-to-desert-cycling-journey-5-day",
  },
];

export default function PrivateCyclingHolidayFromMarrakechPage() {
  return (
    <main className="atlas-tour at-editorial-tour">


      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Private cycling holiday across Morocco’s mountain landscapes" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · MARRAKECH START · PRIVATE CUSTOM CYCLING HOLIDAY</span>
            <h1>Private Cycling Holiday from Marrakech</h1>
            <p className="at-landscape-lead">Flexible – set around your available dates of cycling through Morocco.</p>
            <p className="at-hero-description">
            Plan a private cycling holiday from Marrakech with a route tailored to your dates, riding discipline and ambitions. Explore High Atlas trails, Berber valleys, gravel roads or combine mountain and southern landscapes.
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
          <h2>Private Cycling Holiday from Marrakech</h2>
          <div className="at-trip-proof"><span>MTB, e-MTB, gravel or road cycling</span>
              <span>Private tailor-made cycling holiday</span></div>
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
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>Flexible – set around your available dates</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Designed around your riding level and goals</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private tailor-made cycling holiday</strong></div>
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
              Start in Marrakech and build a private cycling holiday around the landscapes and riding style you want to experience. Choose from High Atlas singletrack, Berber valleys, gravel routes, road cycling or a combination of regions. Your guide and itinerary are planned around your group’s experience, available dates and preferred pace.
            </p>
<p className="at-copy">
              There is no single fixed route or duration. A shorter escape can concentrate on the Atlas close to Marrakech, while a longer journey can connect several riding areas with transfers and overnight stays. The final route, daily distances, elevation and support arrangements are agreed in your proposal.
            </p>
<p className="at-copy">
              Before departure, confirm the daily route plan, riding distances, climbing, accommodation, bike arrangements, transfers, meals and support services included in your booking.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Private Cycling Holiday from Marrakech"} destination={""} cyclingType={"Mixed Cycling Tour"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">YOUR GUIDED PROGRAMME</span>
              <h2 className="at-heading">
                Sample Five-Stage Cycling Itinerary
              </h2>
            </div>
            <p>
              This five-stage outline is one possible structure for a private holiday. Your own trip can be shorter or longer, with destinations and riding days tailored to your dates and preferences.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This is an illustrative five-stage framework, not a fixed five-day package. Your final proposal will confirm the actual duration, routes, distances, elevation, accommodation, equipment, meals and transfers.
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
                What Is Included in Your Private Cycling Holiday?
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
              Find answers about planning a private cycling holiday from Marrakech. Contact the team with your dates, group size, riding style and experience to begin shaping your itinerary.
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
            alt="A private cycling journey through Morocco’s mountain and desert landscapes"
          />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">
            YOUR PRIVATE MOROCCO CYCLING HOLIDAY STARTS HERE
          </span>
          <h2>Plan Your Private Cycling Holiday from Marrakech</h2>
          <p>
            Tell us your preferred dates, group size, cycling discipline, riding experience and accommodation preferences. We can then discuss suitable regions, daily routes, equipment, transfers and support for your tailor-made holiday.
          </p>
          <a className="at-button" href="/contact">
            Plan Your Private Cycling Holiday <span>→</span>
          </a>
        </div>
      </section>

      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">
                More Cycling Adventures in Morocco
              </h2>
            </div>
            <p>
              Explore more guided cycling journeys from Marrakech, from short High Atlas escapes to longer mountain and desert expeditions.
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
              Discover Morocco by bike. Ride the High Atlas, explore rural villages and experience unforgettable mountain and countryside cycling journeys.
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
              <a href="/destinations/desert">Desert</a>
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20private%20cycling%20holiday%20from%20marrakech%20custom%20itinerary%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}