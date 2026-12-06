
import type { Metadata } from "next";
import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";

import { isValidElement, type ReactNode } from "react";

function renderTourHighlight(item: unknown): ReactNode {
  if (isValidElement(item)) return item;
  if (typeof item === "string" || typeof item === "number") return item;
  if (Array.isArray(item)) return item.map(renderTourHighlight);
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



const pageUrl =
  "https://mountain-bike-morocco.com/cycling-trips/trip/agafay-and-southern-morocco-emtb-flexible-duration";

export const metadata: Metadata = {
  title: "Agafay & Southern Morocco e-MTB Tour | Mountain Bike Morocco",
  description:
    "Ride Agafay and southern Morocco by guided e-MTB on a flexible day or multi-day adventure from Marrakech. Enquire now to plan your private route.",
  alternates: {
    canonical: "/cycling-trips/trip/agafay-and-southern-morocco-emtb-flexible-duration",
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: "Agafay and Southern Morocco e-MTB Adventures",
    description:
      "A private guided electric mountain-bike adventure in Agafay and southern Morocco, with flexible duration, route options and riding pace.",
    url: pageUrl,
    touristType: [
      "Mountain biking enthusiasts",
      "Electric mountain-bike riders",
      "Adventure travellers",
    ],
    itinerary: {
      "@type": "ItemList",
      name: "Flexible Agafay and Southern Morocco e-MTB itinerary",
      description:
        "A custom day ride or multi-day itinerary planned around the selected riding region, group experience and travel dates.",
      url: `${pageUrl}#itinerary`,
    },
    provider: {
      "@type": "Organization",
      name: "Mountain Bike Morocco",
      url: "https://mountain-bike-morocco.com",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://mountain-bike-morocco.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Cycling Tours",
        item: "https://mountain-bike-morocco.com/cycling-trips",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Agafay & Southern Morocco e-MTB Adventures",
        item: pageUrl,
      },
    ],
  },
];

const images = {
  hero: "/images/Agafay-desert-morocco.jpg",
  overview: "/images/atlas-mountains-ebike-tour.jpg",
  atlas: "/images/sahara-desert-ebike-expeditions.jpg",
  valley: "/images/south-morocco-cycling-expedition.jpg",
  village: "/images/atlas-desert-mtb-tour-morocco.JPG",
  cycling: "/images/southern-ebike-cycling-expeditions.jpg",
  mountain: "/images/atlas-desert-cycling-tour.jpg",
  final: "/images/south-ebike-tourmorocco.jpg",
};

const beyondTrail = [
  {
    title: "Agafay's rugged desert terrain",
    text: "Ride across stony plains, low hills and dry riverbeds within reach of Marrakech.",
  },
  {
    title: "Southern Morocco's open landscapes",
    text: "Explore remote tracks, mountain backdrops and dramatic transitions between desert and valley terrain.",
  },
  {
    title: "Rural stops along the way",
    text: "Pause for refreshments and take time to appreciate local landscapes and communities respectfully.",
  },
  {
    title: "One region or a longer expedition",
    text: "Focus on Agafay for a shorter ride or build a multi-day route into southern Morocco.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Explore the Agafay Desert Tracks",
    location: "Marrakech to the Agafay area",
    distance: "≈ 27–44 km",
    elevation: "≈ 520–1120 m", riding: "Guided e-MTB desert ride and rocky tracks",
    image: images.overview,
    text: "Meet in Marrakech or at an agreed meeting point before travelling towards Agafay. After checking the bikes, battery levels and riding set-up, set out across the stony desert landscape. The guide adjusts the route to the group's confidence, with time for viewpoints and breaks along the way. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet the guide and complete an e-MTB safety and equipment check",
      "Review assistance modes, battery use and desert riding conditions",
      "Ride selected Agafay tracks, plateaus and dry riverbeds",
      "Return to Marrakech or stay locally if included in the plan",
    ],
  },
  {
    day: "02",
    title: "Travel South for a New Desert Landscape",
    location: "Agreed southern Morocco region, subject to logistics",
    distance: "≈ 30–47 km",
    elevation: "≈ 600–1200 m", riding: "Remote tracks, rocky valleys and scenic climbs",
    image: images.valley,
    text: "For a multi-day option, continue south to explore a different character of Moroccan terrain. The route may combine rugged mountain scenery, open valleys and remote tracks. Your guide selects a ride that balances scenery, climbing and technical challenge, with transfers planned around the chosen region. Settle into the rhythm of the route and use the first climb to find a steady pace. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast and route briefing",
      "Transfer to the selected southern riding area where required",
      "Ride suitable tracks with stops for photographs and refreshments",
      "Overnight locally or continue according to the agreed itinerary",
    ],
  },
  {
    day: "03",
    title: "Discover More Southern Trails",
    location: "Selected southern Morocco riding area",
    distance: "≈ 33–50 km",
    elevation: "≈ 680–1280 m", riding: "A tailored e-MTB ride matched to your group",
    image: images.atlas,
    text: "Add another day to explore a different trail area or revisit a favourite landscape. The route can be more relaxed or more demanding depending on your experience and the group's preferences. Daily distances and climbing are agreed only after the exact trails and logistics are confirmed. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Select the preferred route and riding character",
      "Check battery charge and support arrangements",
      "Enjoy a guided ride at a comfortable group pace",
      "Finish with a local overnight stay or planned transfer",
    ],
  },
  {
    day: "04",
    title: "Optional Extra Ride and Return",
    location: "Selected southern region to Marrakech",
    distance: "Optional, 27–44 km",
    elevation: "Optional, 520–1120 m", riding: "Extra trail time or a relaxed departure",
    image: images.final,
    text: "Longer holidays can include another ride, a scenic stop or a relaxed morning before returning to Marrakech. This fourth stage is optional and illustrates how the flexible programme can be extended to suit your schedule and chosen destination. Build toward the final scenic section, then regroup before the planned finish or transfer. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Optional short e-MTB ride if time and conditions allow",
      "Return equipment and complete bike checks",
      "Transfer towards Marrakech if included",
      "Finish at your hotel or agreed drop-off point",
    ],
  },
];

const inclusions = [
  "Private local cycling guide for the agreed riding days",
  "e-MTB rental and helmet only when selected and confirmed",
  "Transfers between Marrakech, Agafay and the selected southern region where specified",
  "Accommodation and meals only as listed in the confirmed proposal",
  "Battery charging arrangements and technical support as agreed",
  "Luggage support or additional services expressly stated in the booking",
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

const faqs = [
  {
    q: "Can Agafay and southern Morocco be combined in one e-MTB holiday?",
    a: "Yes. A multi-day itinerary can combine an Agafay ride with a selected southern Morocco region, subject to transfer time, route conditions and the length of your trip. You can also focus on Agafay for a shorter adventure.",
  },
  {
    q: "How long are the Agafay and southern Morocco e-MTB adventures?",
    a: "Duration is flexible. Enquire about a day ride, a two- or three-day escape or a longer private holiday. The final programme depends on your dates, riding level and preferred pace.",
  },
  {
    q: "Do I need previous e-MTB experience?",
    a: "Previous e-MTB experience is useful but not essential for every route. You should be comfortable riding a mountain bike on the selected terrain. Share your experience so a suitable route can be recommended.",
  },
  {
    q: "Is an electric mountain bike included?",
    a: "Bike rental may be arranged but is not automatically included. Confirm the bike model, frame size, battery, charger, pedals, helmet and rental cost in your written proposal.",
  },
  {
    q: "Are the routes suitable for beginners?",
    a: "Some easier tracks may suit confident recreational riders with basic mountain-bike handling skills. Loose stones, rocky tracks and remote routes require suitable skills, so discuss difficulty honestly before booking.",
  },
  {
    q: "Where does the tour start?",
    a: "Agafay rides can usually be arranged from Marrakech. Multi-day southern Morocco options may begin with a Marrakech pickup and a planned transfer to the selected riding region.",
  },
  {
    q: "Can the itinerary be customised?",
    a: "Yes. The route, duration, riding pace, overnight stops and balance between Agafay and southern Morocco can be discussed around your group and available time.",
  },
  {
    q: "What is included in the price?",
    a: "Inclusions vary by duration and service level. Your proposal should list guiding, bike rental, transfers, accommodation, meals and support individually.",
  },
];

const relatedTours = [
  {
    category: "ATLAS E-MTB TOUR",
    title: "Morocco e-MTB Tour – 3 Days",
    text: "Enjoy a guided three-day electric mountain-bike adventure in Morocco, with routes planned around your group and riding experience.",
    image: "/images/atlas_mountain_ebike_tour_3days-2.jpg",
    href: "/cycling-trips/trip/morocco-emtb-tour-3-day",
  },
  {
    category: "PRIVATE E-MTB GROUP",
    title: "Private e-MTB Group Holiday",
    text: "Plan a private electric mountain-bike holiday with a flexible programme for your group, dates and preferred riding level.",
    image: "/images/atlas-mountains-ebike-tour.jpg",
    href: "/cycling-trips/trip/private-emtb-group-holiday-3-to-5-days",
  },
  {
    category: "ATLAS TO ATLANTIC COAST",
    title: "Atlas to Atlantic Coast e-Bike Tour",
    text: "Discover Morocco on a longer e-bike journey connecting the Atlas region with the Atlantic coast.",
    image: "/images/south-ebike-tourmorocco.jpg",
    href: "/cycling-trips/trip/atlas-to-atlantic-coast-e-bike-tour-6-day",
  },
];

export default function AgafayAndSouthernMoroccoEmtbPage() {
  return (
    <main className="atlas-tour at-editorial-tour">
      {structuredData.map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Electric mountain biking across the rocky Agafay Desert near Marrakech, Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">PRIVATE GUIDED E-MTB · FROM MARRAKECH</span>
            <h1>Agafay &amp; Southern Morocco E-MTB Adventures</h1>
            <p className="at-landscape-lead">A desert day ride or a private multi-day escape.</p>
            <p className="at-hero-description">
              Follow Agafay’s rocky tracks and open plateaus, or continue
              into southern Morocco’s mountain valleys. Ride with a local
              guide on a route shaped around your group’s experience and pace.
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
          <h2>Agafay &amp; Southern Morocco E-MTB Adventures</h2>
          <div className="at-trip-proof"><span>Morocco cycling tour</span>
              <span>Trip details below</span></div>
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
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>Flexible Trip</strong></div>
              </div></div>
            </section>
            <section className="at-tour-highlights-card" aria-labelledby="tour-highlights-heading">
              <h2 id="tour-highlights-heading">Tour Highlights</h2>
              <ul>{itinerary.slice(0, 6).map((day) => (
                <li key={day.day}>
                  <span className="at-tour-highlight-check" aria-hidden="true">✓</span>
                  <span><strong>{day.title}</strong>{day.text ? <> — {day.text}</> : null}</span>
                </li>
              ))}</ul>
            </section>
            <div className="at-overview-copy-card"><h2>About This Tour</h2><p className="at-copy">
                    Discover the rocky desert terrain of Agafay near Marrakech, then
                    explore southern Morocco’s remote landscapes, rugged valleys and
                    changing desert scenery. A local guide helps select trails and
                    tracks that suit your group’s skills, fitness and appetite for
                    adventure.
                  </p>
<p className="at-copy">
                    Choose a focused ride in Agafay or combine it with a southern
                    Morocco expedition over several days. Multi-day options can
                    include different trail areas, overnight stays and transfers
                    between the selected regions. Exact distances, climbing and
                    technical features are confirmed in your route plan.
                  </p>
<p className="at-copy">
                    Before departure, confirm your e-MTB model and size, battery and
                    charging plan, route difficulty, daily riding time, transfers
                    between Agafay and Southern Morocco, accommodation and the
                    services included in your booking.
                  </p>
<p className="at-copy">
                    Your e-MTB adventure can focus on Agafay’s desert terrain or
                    southern Morocco’s remote landscapes or a combination of both.
                    We shape the riding around your group, available time, trail
                    conditions and the logistics between the selected regions.
                  </p>
<p className="at-copy">
                    Share your dates, group size, e-MTB experience and preferred level
                    of challenge. We can then discuss suitable trails, bike rental,
                    battery arrangements, transfers and overnight options.
                  </p>
<p className="at-copy">
                    Your proposal should confirm each riding day, route area,
                    estimated distance and climbing, bike and battery arrangements,
                    guide service, transfers, accommodation and meals where
                    applicable.
                  </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Agafay &amp; Southern Morocco E-MTB Adventures"} destination={""} cyclingType={"Mixed Cycling Tour"} />
          </aside>
        </div>
      </section>

          <section className="at-section at-itinerary-section" id="itinerary">
            <div className="at-container">
              <div className="at-section-head">
                <div>
                  <span className="at-eyebrow">YOUR GUIDED PROGRAMME</span>
                  <h2 className="at-heading">
                    Sample Flexible Agafay & Southern Morocco e-MTB Programme
                  </h2>
                </div>
                <p>
                  This sample four-stage outline shows how a flexible e-MTB
                  adventure could be arranged. Choose a single-day ride in Agafay,
                  continue south over two or three days, or extend the experience
                  with additional riding days.
                </p>
              </div>
              <p className="at-itinerary-intro">
                This is an illustrative programme, not a fixed four-day package.
                Your final proposal will confirm the actual duration, which
                valleys are included, routes, distances, elevation, e-MTB
                equipment, charging arrangements, accommodation, meals and
                transfers.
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
                    What Is Included in Your Agafay & Southern Morocco e-MTB
                    Adventure?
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
                <h2 className="at-heading">Frequently Asked Questions</h2>
                <p className="at-copy">
                  Find answers about tour duration, e-MTB equipment, battery
                  range, route difficulty and planning your Agafay and Southern
                  Morocco adventure.
                </p>
                <button className="at-text-link" type="button" popoverTarget="enquiry">
                  Ask Us a Question →
                </button>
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
                alt="Electric mountain-bike adventure in the Agafay Desert and southern Morocco"
              />
            </div>
            <div className="at-final-shade" />
            <div className="at-final-content">
              <span className="at-eyebrow">
                YOUR AGAFAY & SOUTHERN MOROCCO E-MTB ADVENTURE STARTS HERE
              </span>
              <h2>Plan Your Agafay &amp; Southern Morocco e-MTB Adventure</h2>
              <p>
                Tell us your preferred dates, group size, riding experience and the
                number of days you have available. We can discuss Agafay and
                Southern Morocco routes, e-MTB rental, battery arrangements,
                transfers between the selected regions and accommodation options.
              </p>
              <button className="at-button" type="button" popoverTarget="enquiry">
                Check Dates and Availability <span>→</span>
              </button>
            </div>
          </section>

        </div>
      </div>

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
              Explore related electric mountain-bike journeys, from a
              three-day Atlas escape to a private e-MTB holiday and a longer
              ride towards the Atlantic coast.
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

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20agafay%20and%20southern%20morocco%20emtb%20flexible%20duration%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <ContactEnquiryForm
          tourName="Agafay and Southern Morocco e-MTB Adventures – Flexible Duration"
          destination="Agafay Desert and Southern Morocco"
          cyclingType="Electric Mountain Bike (e-MTB)"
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
            <img
              src="/images/logo-mountain-bike-morocco-footer.png"
              alt="Mountain Bike Morocco"
            />
            <p>
              Discover Morocco by bike. Explore the High Atlas, ride through
              rural villages and experience unforgettable mountain and
              countryside cycling journeys.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="at-footer-links">
              <a href="/cycling-trips">All Cycling Tours</a>
              <a href="/cycling-trips/mtb">Cycling Tours</a>
              <a href="/cycling-trips/e-mtb">e-MTB Tours</a>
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
              <button type="button" popoverTarget="enquiry">Plan Your Trip</button>
              <a href="/cycling-trips">Explore Cycling Tours</a>
            </div>
          </div>
        </div>
        <div className="at-container at-footer-bottom">
          <span>© {2026} Cycling Morocco. All rights reserved.</span>
          <span>Ride the Atlas. Feel the Freedom.</span>
        </div>
      </footer>
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20agafay%20and%20southern%20morocco%20emtb%20flexible%20duration%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}
