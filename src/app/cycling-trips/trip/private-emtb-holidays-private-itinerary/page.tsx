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
  title: "Private e-MTB Holidays in Morocco – Tailor-Made Itinerary | Mountain Bike Morocco",
  description:
    "Plan a private e-MTB holiday in Morocco with a tailor-made itinerary. Choose your trip length, riding style and preferred landscapes, from the High Atlas to southern Morocco, with routes matched to your group.",
  alternates: {
    canonical: "/cycling-trips/trip/private-emtb-holidays-private-itinerary",
  },
};

const images = {
  hero: "/images/deluxe-ebike-tour-morocco.jpg",
  overview: "/images/luxury-biking-ebike-tours-morocco.jpg",
  atlas: "/images/atlas-to-desert-e-mtb-tour.jpg",
  valley: "/images/scott-ebike-tour-morocco.jpg",
  village: "/images/south-ebike-tourmorocco.jpg",
  cycling: "/images/group-emtb-tour-morocco.jpg",
  mountain: "/images/emtb-tour-morocco.jpg",
  final: "/images/saghro-morocco-e-bike-tour.jpg",
};

const facts = [
  ["Tour format", "Private, tailor-made guided e-MTB holiday"],
  ["Destination", "High Atlas and other Moroccan riding regions"],
  ["Starting point", "Marrakech or an agreed meeting point"],
  ["Duration", "Flexible; planned around your dates"],
  ["Cycling style", "Electric mountain biking (e-MTB)"],
  ["Terrain", "Mountain trails, valley tracks and remote routes"],
  ["Difficulty", "Selected to match your riding ability"],
  ["Group size", "Private group; confirm on enquiry"],
  ["Travel dates", "Available by arrangement"],
];

const highlights = [
  { number: "01", title: "Your Holiday, Your Itinerary", text: "Choose the length of your holiday, the regions you want to explore and the balance of riding, rest and cultural discovery. The route is built around your priorities." },
  { number: "02", title: "Private e-MTB Guiding", text: "Ride with a local guide who can adapt the pace, daily route and technical challenge to your group's experience, confidence and preferred style of riding." },
  { number: "03", title: "More Than One Landscape", text: "Combine High Atlas valleys and mountain trails with other suitable regions, subject to the time available, season, transfers and trail conditions." },
  { number: "04", title: "Equipment and Logistics Planned", text: "Discuss bike models, frame sizes, battery capacity, charging, transfers, accommodation and support before your itinerary is confirmed." },
];

const beyondTrail = [
  { title: "Choose your riding region", text: "Focus on the High Atlas or discuss a wider journey that links mountain valleys with southern Moroccan landscapes." },
  { title: "Meet local communities", text: "Include respectful stops in rural villages and time to appreciate the landscapes and everyday life along the route." },
  { title: "Ride at your own rhythm", text: "Set a daily pace that suits your group, with options for longer rides, easier days and time away from the bike." },
  { title: "A genuinely private experience", text: "Keep the group, guide service and itinerary focused on your own dates, interests and riding goals." },
];

const itinerary = [
  {
    day: "01", title: "Arrival and Personal Ride Briefing", location: "Marrakech or your agreed starting point", distance: "≈ 27–44 km", elevation: "≈ 520–1120 m", riding: "Bike set-up and an optional introductory ride",
    image: images.overview,
    text: "Meet your guide and review the holiday plan, rider experience and equipment. If timing allows, begin with a short introductory ride to check bike fit, handling, assistance modes and comfort. This first stage gives the guide a chance to fine-tune the route before the main riding days. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: ["Meet the guide and review your tailor-made programme", "Confirm bike size, controls, brakes and battery condition", "Discuss route options, daily effort and support arrangements", "Enjoy an introductory ride when included in the agreed plan"],
  },
  {
    day: "02", title: "Explore the High Atlas by e-MTB", location: "Selected Atlas valley and mountain trail network", distance: "≈ 30–47 km", elevation: "≈ 600–1200 m", riding: "Guided mountain tracks, trails and climbs",
    image: images.atlas,
    text: "Ride a route chosen for the group's skills and interests. Depending on the itinerary, the day may combine valley tracks, village paths, mountain roads and selected singletrack. Your guide manages the pace and plans battery use around the actual elevation, terrain, weather and charging opportunities. Settle into the rhythm of the route and use the first climb to find a steady pace. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: ["Review the day's route and weather conditions", "Set an assistance strategy for the planned climbs", "Ride selected trails and tracks with local guidance", "Take breaks for refreshments, views and local experiences"],
  },
  {
    day: "03", title: "A New Valley or a More Technical Trail Day", location: "A second route area selected for your holiday", distance: "0 km", elevation: "0 m", riding: "A route matched to your preferred challenge",
    image: images.valley,
    text: "Continue into a different part of the region or spend more time exploring a trail network you particularly enjoy. The route can be shaped around flowing tracks, technical riding, panoramic viewpoints or a more relaxed valley journey. For longer holidays, this stage can be repeated with a new area or a rest day inserted. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: ["Choose a route focus based on the group's feedback", "Ride at a pace that keeps the group together", "Allow time for lunch and scenic stops", "Check and recharge equipment for the next stage"],
  },
  {
    day: "04", title: "Final Ride and Departure", location: "Final riding area and agreed drop-off point", distance: "0 km", elevation: "0 m", riding: "Optional shorter ride or transfer day",
    image: images.village,
    text: "Finish with a final ride, a relaxed village route or a transfer depending on the length and structure of your holiday. The programme can be extended with additional riding days, rest days or a journey into another region. Your final departure arrangements are agreed before travel. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: ["Enjoy a final ride if time and logistics allow", "Return hired equipment and complete a bike check", "Confirm any onward transfer or accommodation arrangements", "Depart from the agreed location"],
  },
];

const inclusions = [
  "Private local e-MTB guide for the riding days stated in your proposal",
  "e-MTB rental, helmet and accessories only when selected and confirmed",
  "Accommodation and meals only as listed in the confirmed itinerary",
  "Transfers, luggage support and vehicle assistance where specified",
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
  { title: "Tell Us How You Ride", text: "Share your mountain-bike experience, fitness, technical confidence and preferred terrain. Recent riding examples help us choose realistic routes rather than relying on a broad ability label." },
  { title: "Choose Your Holiday Priorities", text: "Let us know your preferred dates, duration, regions, accommodation style and the balance you want between riding, rest and cultural experiences." },
  { title: "Confirm Your e-MTB Equipment", text: "Discuss bike model, frame size, battery capacity, charger, pedals and helmet in advance. Rental and equipment are included only when clearly stated in your booking." },
  { title: "Prepare for Changing Conditions", text: "Bring comfortable riding clothing, gloves, suitable shoes, eye protection, sun protection and a light waterproof layer. Weather and trail conditions can vary with altitude and season." },
];

const faqs = [
  { q: "How long can a private e-MTB holiday be?", a: "The duration is flexible and can be planned around your available dates and preferred riding experience. Share the number of days you have and we can discuss a realistic route and logistics." },
  { q: "Can you create a completely private itinerary?", a: "Yes. The route, riding days, regions and pace can be planned for your private group, subject to trail access, season, weather and practical transfer arrangements." },
  { q: "Which regions can we ride?", a: "The High Atlas is a natural starting point, and other Moroccan regions may be considered where they suit your dates, riding level and logistics. The final route is confirmed in your proposal." },
  { q: "Is the e-MTB included?", a: "Bike rental can be arranged, but it is not automatically included. Your proposal should confirm the bike model, size, battery, charger, helmet and rental cost." },
  { q: "Can beginners join a private e-MTB holiday?", a: "The trip is best suited to riders with basic mountain-bike handling skills. Some easier routes may be possible, but technical trails require suitable experience. We will match the route to the least experienced rider in the group." },
  { q: "How do you plan battery range and charging?", a: "Battery use depends on elevation, terrain, rider weight, assistance mode and temperature. The guide plans each day around the actual bike system, route and available charging rather than promising a fixed range." },
  { q: "Can we include rest days or non-cycling activities?", a: "Yes. Rest days, cultural visits and shorter rides can be included where they fit the route and timing. These arrangements will be detailed in the proposed itinerary." },
  { q: "When will we receive the final route details?", a: "The written proposal should confirm the planned regions, riding days, estimated distances and climbing, accommodation, transfers, equipment and included services before you book." },
];

const relatedTours = [
  {
    category: "FLEXIBLE E-MTB TOUR",
    title: "Atlas Mountains e-MTB Tours – Flexible Duration",
    text: "Explore private guided e-MTB options in the Atlas, from a day ride to a longer mountain programme.",
    image: "/images/atlas-mountains-ebike-tour.jpg",
    href: "/cycling-trips/trip/atlas-mountains-emtb-tours-flexible-duration",
  },
  {
    category: "THREE-DAY E-BIKE ESCAPE",
    title: "Three-Day Atlas E-Bike Escape – 3 Days",
    text: "A ready-made three-day Atlas option with guided riding and two nights in the mountain region.",
    image: "/images/atlas_mountain_ebike_tour_3days-2.jpg",
    href: "/cycling-trips/trip/three-day-atlas-e-bike-escape-3-day",
  },
  {
    category: "PRIVATE CYCLING HOLIDAY",
    title: "Private Cycling Holiday from Marrakech – Custom Itinerary",
    text: "Build a private cycling holiday around your dates, preferred discipline and chosen Moroccan landscapes.",
    image: "/images/morocco-luxury-bike-tour.jpg",
    href: "/cycling-trips/trip/private-cycling-holiday-from-marrakech-custom-itinerary",
  },
];

export default function PrivateEMTBHolidaysPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Private electric mountain-bike holiday across Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · PRIVATE E-MTB HOLIDAYS · CUSTOM ITINERARY</span>
            <h1>Private e-MTB Holidays in Morocco</h1>
            <p className="at-landscape-lead">Flexible; planned around your dates of cycling through High Atlas and other Moroccan riding regions.</p>
            <p className="at-hero-description">
            Plan a private electric mountain-bike holiday around your dates, riding level and preferred landscapes. Choose your duration, explore the High Atlas and beyond, and enjoy a route shaped around your group.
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
          <h2>Private e-MTB Holidays in Morocco</h2>
          <div className="at-trip-proof"><span>High Atlas and other Moroccan riding regions</span>
              <span>Electric mountain biking (e-MTB)</span>
              <span>Private, tailor-made guided e-MTB holiday</span></div>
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
                <div><span>Destination</span><strong>High Atlas and other Moroccan riding regions</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>Flexible; planned around your dates</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Selected to match your riding ability</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private, tailor-made guided e-MTB holiday</strong></div>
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
              Set out on a private electric mountain-bike holiday shaped around your group. Choose the duration, route areas and riding style, then explore mountain tracks, valley paths and selected trails with a local guide.
            </p>
<p className="at-copy">
              Your itinerary can focus on the High Atlas or combine suitable regions for a longer journey. Riding days, rest days, accommodation and transfers are planned around your available time, ability and interests.
            </p>
<p className="at-copy">
              Before departure, confirm the route, daily riding expectations, e-MTB model and size, battery and charging plan, transfers, accommodation and every service included in your booking.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Private e-MTB Holidays in Morocco"} destination={"High Atlas and other Moroccan riding regions"} cyclingType={"E-MTB Tour"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">A FLEXIBLE SAMPLE PROGRAMME</span>
              <h2 className="at-heading">
                Private e-MTB Holiday Itinerary
              </h2>
            </div>
            <p>
              This sample framework illustrates how a private e-MTB holiday can take shape. It is not a fixed-duration package: add or remove riding stages, rest days and regions to suit your dates and the practical route plan.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The stages below are illustrative planning steps, not a promise of a four-day package. Your final proposal will confirm the actual duration, riding days, routes, distances, elevation, e-MTB equipment, charging arrangements, accommodation, meals and transfers.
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
                What Is Included in Your Private e-MTB Holiday?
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
              Find answers about flexible duration, private guiding, e-MTB equipment, battery range, route difficulty and planning your Morocco holiday.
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
            alt="Private e-MTB holiday in the Moroccan mountains"
          />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">
            YOUR PRIVATE E-MTB HOLIDAY STARTS HERE
          </span>
          <h2>Plan Your Private e-MTB Holiday from Marrakech</h2>
          <p>
            Tell us when you want to travel, how long you have, your group size and riding experience. We can shape a private e-MTB itinerary with suitable routes, equipment, transfers and accommodation.
          </p>
          <a className="at-button" href="/contact">
            Plan Your Private e-MTB Holiday <span>→</span>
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
              Explore other private cycling journeys in Morocco, from focused Atlas e-bike escapes to fully customised holidays.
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
              Discover Morocco by bike. Explore the High Atlas and beyond on private mountain-bike and e-MTB journeys designed around your group.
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
          <span>
            © {2026} Cycling Morocco. All rights reserved.
          </span>
          <span>Ride the Atlas. Feel the Freedom.</span>
        </div>
      </footer>
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20private%20emtb%20holidays%20private%20itinerary%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}