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
  title: "Agafay Gravel Escape – 1 Day",
  description:
    "Escape Marrakech on a one-day gravel cycling adventure in the Agafay region. Discover rocky desert landscapes, rural tracks and spectacular views towards the Atlas Mountains.",
  alternates: {
    canonical: "/cycling-trips/trip/agafay-gravel-escape-1-day",
  },
};

const images = {
  hero: "/images/gravel-desert-cycling-morocco.JPG",
  overview: "/images/gravel-adventure-morocco.jpg",
  mountains: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
  trails: "/images/gravel-adventure-cycling-morocco.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  valley: "/images/gravel-cycling-morocco-expeditions.jpg",
  cycling: "/images/gravel-desert-cycling-expedition.jpg",
  final: "/images/gravel-atlas-to-sahara-desert-mtb-tour.jpg",
};

const facts = [
  ["Duration", "1 day"],
  ["Destination", "Agafay Desert, Morocco"],
  ["Starting point", "Marrakech"],
  ["Main area", "Agafay rocky desert"],
  ["Cycling style", "Gravel cycling"],
  ["Difficulty", "To be confirmed against the final route"],
  ["Experience", "Previous cycling experience recommended"],
  ["Tour format", "Private gravel cycling experience"],
  ["Best season", "Spring and autumn"],
];

const highlights = [
  {
    number: "01",
    title: "Discover the Agafay Desert",
    text: "Leave Marrakech behind and explore the distinctive rocky landscapes of Agafay, a dramatic desert environment of dry hills, open plateaus and rugged terrain.",
  },
  {
    number: "02",
    title: "Ride Remote Gravel Tracks",
    text: "Follow selected gravel roads and rural tracks through the Agafay countryside, discovering a landscape that changes with every turn of the route.",
  },
  {
    number: "03",
    title: "Enjoy Atlas Mountain Views",
    text: "Take in wide-open views towards the High Atlas Mountains, with the mountain skyline creating a striking backdrop to your gravel cycling adventure.",
  },
  {
    number: "04",
    title: "A Private Day on Two Wheels",
    text: "Enjoy a private cycling experience planned around your riding ability, preferred pace, available time and the conditions of the selected route.",
  },
];

const beyondTrail = [
  {
    title: "The Rocky Agafay Landscape",
    text: "Discover the distinctive terrain of Agafay, where rocky hills, dry valleys and open plateaus create a dramatic setting just outside Marrakech.",
  },
  {
    title: "Rural Moroccan Communities",
    text: "Depending on the selected route, pass through rural settlements and cultivated areas that reveal the traditional character of the countryside.",
  },
  {
    title: "Atlas Mountain Scenery",
    text: "Enjoy changing views towards the High Atlas Mountains, with the landscape offering a remarkable contrast between the dry Agafay hills and the distant mountain peaks.",
  },
  {
    title: "A Different Way to Explore",
    text: "Gravel cycling offers an active way to experience Agafay, combining outdoor adventure, open landscapes and the freedom to discover the region at cycling pace.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Agafay Gravel Escape",
    location: "Marrakech – Agafay Desert – Marrakech",
    distance: "≈ 22–44 km",
    elevation: "≈ 100–420 m", riding: "Full-day gravel cycling",
    image: images.overview,
    text: "Meet your local cycling team in Marrakech and prepare for your Agafay gravel adventure. After checking your bicycle and reviewing the day's arrangements, travel towards the Agafay region. Begin your ride through the distinctive rocky desert landscape, following selected gravel roads and rural tracks through open countryside. Enjoy the changing scenery, with opportunities to stop for photographs and take in views towards the Atlas Mountains. Depending on the confirmed route, the ride may pass through rural settlements and quiet areas of the Agafay countryside. After completing the cycling stage, return to Marrakech according to the agreed arrangements. The exact route, distance, elevation gain, riding time and transfer arrangements will be confirmed before departure.",
    details: [
      "Meet the team in Marrakech and review the day's arrangements",
      "Transfer towards the Agafay region if required",
      "Check your gravel bicycle and personal equipment",
      "Begin cycling through selected Agafay gravel routes",
      "Enjoy scenic stops and views towards the Atlas Mountains",
      "Take a break during the ride according to the agreed programme",
      "Complete the cycling stage and return to Marrakech",
    ],
  },
];

const inclusions = [
  "Trip planning and route coordination",
  "Local cycling support as agreed in your itinerary",
  "Meals explicitly listed in your confirmed itinerary",
  "Bicycle rental if specifically included",
  "Transfers between Marrakech and Agafay if agreed",
  "Luggage or equipment transfers if agreed",
  "Support vehicle if explicitly included in your proposal",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Gravel bicycle unless included in your proposal",
  "Personal cycling equipment and clothing",
  "Meals and drinks not specified in the itinerary",
  "Personal expenses and tips",
  "Additional activities and services not included in your proposal",
];

const preparation = [
  {
    title: "Choose a Suitable Gravel Bike",
    text: "Bring a gravel bicycle suitable for the selected Agafay roads and surfaces. Tyre width, gearing, brakes and overall setup should match the confirmed route and terrain.",
  },
  {
    title: "Prepare for Rocky Desert Terrain",
    text: "Agafay is a rocky desert landscape rather than a sandy dune desert. The selected route may include gravel roads, rough tracks, stones and exposed sections.",
  },
  {
    title: "Be Ready for a Full Day",
    text: "Previous cycling experience is recommended. Share your usual riding distances, fitness level and experience on gravel surfaces so the route can be discussed realistically.",
  },
  {
    title: "Pack Essential Cycling Equipment",
    text: "Bring a suitable helmet, gloves, cycling glasses, comfortable clothing, suitable footwear, sun protection, hydration equipment and personal repair supplies.",
  },
];

const faqs = [
  {
    q: "How long is the Agafay Gravel Escape?",
    a: "The Agafay Gravel Escape is planned as a one-day cycling experience from Marrakech. The exact riding time and total distance depend on the confirmed route and your group's preferences.",
  },
  {
    q: "Where does the tour start?",
    a: "The proposed starting point is Marrakech. From there, the group travels towards the Agafay region. The meeting location, departure time and transfer arrangements will be confirmed before the tour.",
  },
  {
    q: "What is the Agafay Desert like?",
    a: "Agafay is a rocky desert landscape characterised by dry hills, stone-covered terrain and open plateaus. It is different from the sandy dunes of the Sahara Desert.",
  },
  {
    q: "Where will we ride?",
    a: "The ride explores selected gravel roads and rural tracks in the Agafay region. The exact route depends on road conditions, your riding experience and the final programme.",
  },
  {
    q: "Do we need our own gravel bicycles?",
    a: "You can discuss bringing your own bicycle or arranging a rental. Bicycle availability, specifications, rental costs and equipment arrangements must be confirmed in your trip proposal.",
  },
  {
    q: "How difficult is the ride?",
    a: "Difficulty depends on the selected route, riding distance, elevation gain, road surfaces and weather conditions. Share your cycling experience and usual riding distances so the route can be discussed around your ability.",
  },
  {
    q: "Are the cycling distance and elevation fixed?",
    a: "The exact distance and elevation figures have not been specified here. They depend on the confirmed route and will be agreed before the tour.",
  },
  {
    q: "Will we see the Atlas Mountains?",
    a: "The Agafay region offers views towards the Atlas Mountains in suitable weather conditions. Visibility and the views available depend on the selected route and conditions on the day.",
  },
  {
    q: "Is a support vehicle available?",
    a: "Support vehicle arrangements can be discussed when planning your tour. Any included vehicle support, transfers or assistance will be specified in your final proposal.",
  },
  {
    q: "Can the route be customised?",
    a: "This private experience can be discussed around your riding level, preferred terrain, available time and travel dates. The final route and services should be agreed before booking.",
  },
];

const relatedTours = [
  {
    category: "GRAVEL CYCLING",
    title: "Atlas Mountains Gravel Ride",
    text: "Discover mountain roads, rural valleys and traditional villages on a one-day gravel cycling adventure.",
    image: "/images/gravel-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-mountains-gravel-ride-4-day",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Gravel Cycling from Marrakech",
    text: "Explore the countryside surrounding Marrakech on a private one-day gravel cycling experience.",
    image: "/images/gravel-desert-cycling-morocco.JPG",
    href: "/cycling-trips/trip/gravel-cycling-from-marrakech-1-day",
  },
  {
    category: "MOUNTAIN BIKING",
    title: "Mountain Bike Day Tour from Marrakech",
    text: "Discover the trails and landscapes around Marrakech on a mountain bike adventure.",
    image: "/images/day-ebike-tour-from-marrakech.jpg",
    href: "/cycling-trips/mtb",
  },
];

export default function AgafayGravelEscape1DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">


      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Gravel cycling across the rocky Agafay Desert near Marrakech, Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">PRIVATE GUIDED GRAVEL CYCLING · FROM MARRAKECH</span>
            <h1>Agafay Gravel Escape</h1>
            <p className="at-landscape-lead">A private gravel ride through Agafay’s open desert landscape.</p>
            <p className="at-hero-description">
              Explore Agafay’s rocky tracks and open plateaus on a guided gravel ride
              from Marrakech. Your route and pace are planned around your group
              and the conditions on the day.
            </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="1 Days">
          <strong>1</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Agafay Gravel Escape</h2>
          <div className="at-trip-proof"><span>Agafay Desert, Morocco</span>
              <span>Gravel cycling</span>
              <span>Private gravel cycling experience</span></div>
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
                <div><span>Destination</span><strong>Agafay Desert, Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>1 day</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>To be confirmed against the final route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Gravel cycling</strong></div>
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
                    Leave Marrakech and ride into the rocky Agafay landscape, where
                    open plateaus, dry valleys and rural tracks make a memorable day
                    on gravel. A local guide helps choose a route suited to your
                    group’s experience, pace and preferred terrain.
                  </p>
<p className="at-copy">
                    The ride can include quiet gravel roads, rougher tracks and
                    scenic stops with views towards the High Atlas. Your confirmed
                    plan sets the route, distance, climbing, riding time and meeting
                    arrangements before departure.
                  </p>
<p className="at-copy">
                    Share your dates, group size and recent cycling experience so
                    we can discuss the right bike setup, guide service, and any
                    transfers or other services you want included.
                  </p>
<p className="at-copy">
                    This private day ride is shaped around your cycling ability,
                    preferred pace, available time and route conditions. We’ll
                    confirm the final riding plan with you before the trip.
                  </p>
<p className="at-copy">
                    Tell us whether you need a gravel bike, Marrakech transport or
                    a support vehicle. We’ll list the agreed services in your
                    written proposal.
                  </p>
<p className="at-copy">
                    Distance and elevation depend on the chosen route. We’ll share
                    those figures once your route is confirmed, so you know what
                    the day involves before booking.
                  </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Agafay Gravel Escape"} destination={"Agafay Desert, Morocco"} cyclingType={"Gravel Cycling"} />
          </aside>
        </div>
      </section>

          <section className="at-section at-itinerary-section" id="itinerary">
            <div className="at-container">
              <div className="at-section-head">
                <div>
                  <span className="at-eyebrow">YOUR GUIDED PROGRAMME</span>
                  <h2 className="at-heading">
                    Agafay Gravel Escape Itinerary
                  </h2>
                </div>
                <p>
                  Follow your day from the Marrakech meeting point to the gravel
                  ride through Agafay and back. Your confirmed plan includes the
                  meeting time and route details.
                </p>
              </div>
              <p className="at-itinerary-intro">
                This is a sample schedule for a guided gravel ride. Your confirmed
                plan includes the final route, distance, elevation, timing,
                equipment and transfer arrangements.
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
                    What Is Included in Your Agafay Gravel Adventure?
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
                  Find answers about the one-day tour, gravel bike equipment,
                  route difficulty and planning your Agafay ride from Marrakech.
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
            alt="Gravel bike adventure in the Agafay Desert, Morocco"
          />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">
            YOUR AGAFAY GRAVEL ADVENTURE STARTS HERE
          </span>
          <h2>Plan Your Agafay Gravel Escape Adventure</h2>
          <p>
            Tell us your preferred date, group size and cycling experience. We can discuss a suitable
            Agafay route, gravel bike rental and any transfer arrangements
            required for your ride.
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
              Explore more guided gravel rides and cycling tours across
              Morocco’s mountain and desert landscapes.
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
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20agafay%20gravel%20escape%201%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <ContactEnquiryForm
          tourName="Agafay Gravel Escape – 1 Day"
          destination="Agafay Desert, Morocco"
          cyclingType="Gravel Cycling"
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
              <a href="/cycling-trips/gravel">Gravel Cycling</a>
              <a href="/cycling-trips">All Cycling Tours</a>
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20agafay%20gravel%20escape%201%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}



