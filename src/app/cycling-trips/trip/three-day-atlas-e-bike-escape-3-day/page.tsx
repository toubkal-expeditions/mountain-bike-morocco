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
  title: "Three-Day Atlas E-Bike Escape – 3 Days | Mountain Bike Morocco",
  description:
    "Ride the High Atlas on a three-day guided e-bike escape from Marrakech. Explore mountain valleys, Berber villages and scenic trails with pedal-assist support and a route matched to your experience.",
  alternates: {
    canonical: "/cycling-trips/trip/three-day-atlas-e-bike-escape-3-day",
  },
};

const images = {
  hero: "/images/atlas_mountain_ebike_tour_3days-6.jpg",
  overview: "/images/e-mtb-tour-from-marrakech.jpg",
  atlas: "/images/e-bike-tour-atlas-mountains.jpg",
  valley: "/images/ouirgane-valley-ebike-tour.jpg",
  village: "/images/atlas-mountains-ebike-tour.jpg",
  cycling: "/images/deluxe-ebike-tour-morocco.jpg",
  mountain: "/images/e-mtb-tour-morocco 2.jpg",
  final: "/images/eBike-tour-atlas-mountains-morocco.jpg",
};

const facts = [
  ["Tour format", "Private guided e-bike escape"],
  ["Destination", "High Atlas Mountains, Morocco"],
  ["Starting point", "Marrakech"],
  ["Duration", "3 days / 2 nights"],
  ["Cycling style", "Electric mountain biking (e-MTB)"],
  ["Terrain", "Mountain tracks, village paths and scenic trails"],
  ["Difficulty", "Moderate; route adapted to the group"],
  ["Group size", "Private groups; confirm on enquiry"],
  ["Travel dates", "Available by arrangement"],
];

const highlights = [
  { number: "01", title: "Three Days in the High Atlas", text: "Leave Marrakech behind and spend three days exploring mountain landscapes, traditional villages and quieter routes with a local cycling guide." },
  { number: "02", title: "Pedal-Assist for the Climbs", text: "E-bike assistance helps make sustained climbs more manageable, leaving energy to enjoy the trails, scenery and time in the valleys." },
  { number: "03", title: "Valleys, Villages and Mountain Views", text: "Discover the changing scenery of the Atlas, from cultivated valley floors and terraced slopes to high viewpoints and remote tracks." },
  { number: "04", title: "A Private Ride at Your Pace", text: "The guide adapts the daily route, pace and technical challenge to your group's experience, with equipment and battery arrangements confirmed before departure." },
];

const beyondTrail = [
  { title: "High Atlas panoramas", text: "Enjoy broad views across mountain ridges, cultivated valleys and villages set into the slopes." },
  { title: "Berber village life", text: "Pause along the route to experience the rural landscapes and welcoming communities of the Atlas respectfully." },
  { title: "More freedom on the climbs", text: "Pedal-assist supports the uphill sections while keeping the ride active and engaging." },
  { title: "A relaxed three-day rhythm", text: "Balance riding with local stops, meals and time to appreciate the mountain setting." },
];

const itinerary = [
  {
    day: "01", title: "From Marrakech into the Atlas Foothills", location: "Marrakech to the Ouirgane area", distance: "≈ 27–44 km", elevation: "≈ 520–1120 m", riding: "Introductory e-bike ride on valley tracks and trails",
    image: images.overview,
    text: "Meet your guide in Marrakech and transfer towards the Atlas foothills. After checking bike fit, brakes, battery charge and assistance modes, set out on a first ride through the surrounding countryside. The route offers an introduction to the terrain and a chance to settle into the rhythm of the trip, with time for scenic stops before reaching your overnight accommodation. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: ["Meet in Marrakech and travel to the agreed trail area", "Complete bike set-up and e-bike safety briefing", "Ride a welcoming route through the foothills and valley", "Enjoy dinner and overnight accommodation as confirmed"],
  },
  {
    day: "02", title: "Ride Deeper into the High Atlas", location: "Atlas valleys and surrounding mountain trails", distance: "≈ 30–47 km", elevation: "≈ 600–1200 m", riding: "A full guided e-MTB day with climbs and descents",
    image: images.atlas,
    text: "After breakfast, explore a longer route through the High Atlas. Depending on conditions and the group's skills, the ride may combine mountain tracks, village paths and flowing trail sections. Your guide manages the pace and plans the day around the e-bike battery capacity, available charging and the group's preferred level of challenge. Pause for lunch and viewpoints along the way. Settle into the rhythm of the route and use the first climb to find a steady pace. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: ["Breakfast and daily route briefing", "Check battery charge and agree assistance strategy", "Explore mountain trails, tracks and traditional villages", "Take a relaxed lunch and photo stops", "Return to the overnight base for the evening"],
  },
  {
    day: "03", title: "A Final Mountain Ride and Return to Marrakech", location: "Selected Atlas route to Marrakech", distance: "≈ 33–50 km", elevation: "≈ 680–1280 m", riding: "Scenic morning ride followed by return transfer",
    image: images.valley,
    text: "Enjoy a final ride selected to suit the group's energy and available time. The morning can focus on a different section of the valley or a shorter scenic loop before the bikes are checked and the return journey to Marrakech begins. Your exact finish time depends on the chosen route and transfer arrangements. Build toward the final scenic section, then regroup before the planned finish or transfer. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: ["Breakfast and final route briefing", "Ride a final scenic loop or village-to-village route", "Return equipment and complete a bike check", "Transfer back to Marrakech and finish at the agreed drop-off point"],
  },
];

const inclusions = [
  "Private local cycling guide for the agreed riding days",
  "e-MTB rental and helmet only when selected and confirmed",
  "Accommodation and meals only as listed in the confirmed proposal",
  "Transfers to trailheads and luggage support where specified",
  "Battery charging arrangements and technical support as agreed",
  "Any additional activities or services expressly stated in the booking",
];

const exclusions = [
  "International flights and travel to Morocco",
  "Travel insurance, medical cover and personal accident insurance",
  "e-MTB rental, accessories or equipment unless included in the package",
  "Meals, drinks and personal expenses not listed in the itinerary",
  "Tips and optional activities",
  "Personal riding clothing, shoes and any unlisted equipment",
  "Services not expressly included in the final booking confirmation",
];

const preparation = [
  { title: "Be Comfortable on a Mountain Bike", text: "You should be confident starting, stopping, braking and controlling a bike on uneven surfaces. Tell us about your trail experience so the route can be selected responsibly." },
  { title: "Confirm Your E-Bike Set-Up", text: "Discuss bike model, frame size, battery capacity, charger, pedals and helmet before departure. Rental is included only when it is clearly stated in your booking." },
  { title: "Plan for Three Days Outdoors", text: "Bring comfortable riding clothing, gloves, suitable shoes, eye protection, sun protection and a light waterproof layer. Mountain weather can change with altitude and season." },
  { title: "Allow for Battery and Route Conditions", text: "Battery range varies with elevation, terrain, rider weight, assistance mode and temperature. The guide will plan each day's route around the actual equipment and conditions." },
];

const faqs = [
  { q: "Is this a three-day e-bike tour from Marrakech?", a: "Yes. The sample programme is designed as a three-day, two-night escape starting and finishing in Marrakech. Exact meeting, transfer and accommodation arrangements are confirmed in your proposal." },
  { q: "Do I need previous e-bike experience?", a: "Previous e-bike experience is useful but not essential for every route. You should have basic mountain-bike handling skills and be comfortable riding the terrain selected for the group." },
  { q: "Is the e-bike included in the price?", a: "Bike rental may be arranged, but it is not automatically included. Your written proposal should confirm the bike model, size, battery, charger, helmet and rental cost." },
  { q: "How difficult is the riding?", a: "The route is planned around your fitness and technical confidence. Expect uneven mountain terrain; some trail options may include rocky or steep sections and require stronger skills." },
  { q: "Where will we stay for the two nights?", a: "Accommodation depends on the confirmed route and availability. Your proposal will identify the overnight locations, room arrangements and which meals are included." },
  { q: "How far will we ride each day?", a: "Daily distance and climbing depend on the selected trails, group ability, weather and battery capacity. We confirm realistic route details before departure rather than promising a fixed distance in advance." },
  { q: "Can the itinerary be customised?", a: "Yes. The three-day structure can be adapted to your riding level, preferred scenery and dates, subject to local access, weather and practical logistics." },
  { q: "What should I bring?", a: "Bring riding clothes, gloves, suitable shoes, eye protection, sun cream, a refillable water bottle and a light waterproof layer. Confirm any specialist equipment needs with us before travel." },
];

const relatedTours = [
  {
    category: "ATLAS CYCLING ESCAPE",
    title: "Marrakech to Atlas Cycling Escape – 2 Days",
    text: "A shorter guided journey from Marrakech into the High Atlas, ideal for a compact mountain break.",
    image: "/images/atlas-marrakech-cycling-tour.jpg",
    href: "/cycling-trips/trip/marrakech-to-atlas-cycling-escape-2-days",
  },
  {
    category: "BERBER VILLAGE CYCLING",
    title: "Atlas Berber Villages Cycling Tour – 3 Days",
    text: "Explore traditional Atlas villages and valley landscapes on a three-day guided cycling journey.",
    image: "/images/atlas-berber-valley-bike.JPG",
    href: "/cycling-trips/trip/atlas-berber-villages-cycling-tour-3-day",
  },
  {
    category: "ATLAS E-MTB TOUR",
    title: "Atlas Mountains e-MTB Tours – Flexible Duration",
    text: "Choose a guided e-MTB day ride or a longer mountain itinerary tailored to your group.",
    image: "/images/atlas-mountains-ebike-tour.jpg",
    href: "/cycling-trips/trip/atlas-mountains-emtb-tours-flexible-duration",
  },
];

export default function ThreeDayAtlasEBikeEscapePage() {
  return (
    <main className="atlas-tour at-editorial-tour">
      

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Three-day electric mountain-bike escape in the High Atlas Mountains of Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · HIGH ATLAS · THREE-DAY E-BIKE ESCAPE</span>
            <h1>Three-Day Atlas E-Bike Escape</h1>
            <p className="at-landscape-lead">3 days of cycling through High Atlas Mountains, Morocco.</p>
            <p className="at-hero-description">
            Spend three days exploring the High Atlas by electric mountain bike. Ride valley tracks, mountain trails and traditional village routes with a local guide, pedal-assist support and time to enjoy the scenery.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="3 Days">
          <strong>3</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Three-Day Atlas E-Bike Escape</h2>
          <div className="at-trip-proof"><span>High Atlas Mountains, Morocco</span>
              <span>Electric mountain biking (e-MTB)</span>
              <span>Private guided e-bike escape</span></div>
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
                <div><span>Destination</span><strong>High Atlas Mountains, Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>3 days / 2 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Moderate; route adapted to the group</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private guided e-bike escape</strong></div>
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
              Leave Marrakech for three days of guided electric mountain biking in the High Atlas. Pedal-assist makes the climbs more manageable while you explore mountain tracks, valley paths and villages with a local guide.
            </p>
<p className="at-copy">
              This three-day escape balances two nights in the mountains with a varied programme of riding. The route can include foothill tracks, a longer valley ride and a final scenic loop, with daily distances and climbing adapted to your group's experience.
            </p>
<p className="at-copy">
              Before departure, confirm your e-MTB model and size, battery and charging plan, route difficulty, daily riding time, transfers, accommodation and the services included in your booking.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Three-Day Atlas E-Bike Escape"} destination={"High Atlas Mountains, Morocco"} cyclingType={"E-MTB Tour"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">YOUR THREE-DAY PROGRAMME</span>
              <h2 className="at-heading">
                Three-Day Atlas E-Bike Itinerary
              </h2>
            </div>
            <p>
              This three-day outline shows the flow of the escape from Marrakech into the High Atlas. The precise trails, distances and overnight locations are confirmed around your dates, riding level and local conditions.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This is an illustrative three-day programme. Your final proposal will confirm the actual duration, routes, distances, elevation, e-MTB equipment, charging arrangements, accommodation, meals and transfers.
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
                What Is Included in Your Three-Day Atlas E-Bike Escape?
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
              Find answers about tour duration, e-MTB equipment, battery range, route difficulty and planning your Atlas Mountains ride.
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
            alt="Three-day electric mountain-bike escape through the High Atlas"
          />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">
            YOUR THREE-DAY ATLAS ESCAPE STARTS HERE
          </span>
          <h2>Enquire About the 3-Day Escape from Marrakech</h2>
          <p>
            Tell us your preferred dates, group size and riding experience. We can discuss the three-day route, e-bike rental, battery arrangements, transfers and two nights of accommodation in the Atlas.
          </p>
          <a className="at-button" href="/contact">
            Enquire About the 3-Day Escape <span>→</span>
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
              Explore more guided cycling journeys in Morocco, including High Atlas escapes and longer mountain expeditions.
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
              <a href="/destinations/toubkal">Toubkal</a>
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20three%20day%20atlas%20e%20bike%20escape%203%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}