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
  title: "Road Cycling from Marrakech – 1 Day | Mountain Bike Morocco",
  description:
    "Discover Morocco by road bike on a 1day cycling adventure from Marrakech. Ride through the countryside, explore the Atlas foothills and enjoy spectacular mountain scenery.",
  alternates: {
    canonical: "/cycling-trips/trip/road-cycling-from-marrakech-1-day",
  },
};

const images = {
  hero: "/images/7-days-cycling-road-from-marrakech.jpg",
  overview: "/images/adventure-road-cycling-morocco.jpg",
  mountains: "/images/atlas-mountains-road-cycling-tour.jpg",
  road: "/images/road-cycling-tour-morocco.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  valley: "/images/atlas-valley-cycling-morocco.jpg",
  cycling: "/images/road-cycling-morocco.jpg",
  final: "/images/cycling-tour-from-marrakech.jpg",
};

const facts = [
  ["Duration", "1 day"],
  ["Destination", "Marrakech and surrounding countryside"],
  ["Starting point", "Marrakech"],
  ["Main route", "To be confirmed"],
  ["Cycling style", "Road cycling"],
  ["Difficulty", "Adapted to the selected route"],
  ["Experience", "Previous road cycling experience recommended"],
  ["Tour format", "Private one-day cycling experience"],
  ["Best season", "Spring and autumn, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Start Your Ride in Marrakech",
    text: "Begin your cycling experience from Marrakech and leave the busy city behind as you discover the quieter roads and landscapes surrounding the Red City.",
  },
  {
    number: "02",
    title: "Explore the Moroccan Countryside",
    text: "Ride through open countryside, rural landscapes and traditional settlements, discovering a different side of Morocco beyond the city.",
  },
  {
    number: "03",
    title: "Discover the Atlas Foothills",
    text: "Enjoy changing views towards the Atlas Mountains, with a route selected according to your cycling experience, preferred distance and riding pace.",
  },
  {
    number: "04",
    title: "A Day Dedicated to Cycling",
    text: "Enjoy a private road cycling experience with time on the bicycle, scenic surroundings and arrangements planned around your group.",
  },
];

const beyondTrail = [
  {
    title: "Marrakech countryside",
    text: "Discover the landscapes beyond the city, where quieter roads and rural surroundings offer a different perspective on the region.",
  },
  {
    title: "Atlas Mountain views",
    text: "Depending on the selected route and weather, enjoy views towards the High Atlas and the mountains rising beyond the Marrakech plain.",
  },
  {
    title: "Traditional villages",
    text: "Explore rural settlements and traditional communities along the countryside roads, with opportunities to experience local life.",
  },
  {
    title: "Moroccan landscapes",
    text: "Experience the changing scenery around Marrakech, from open agricultural areas to foothills and mountain landscapes.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "One-Day Road Cycling from Marrakech",
    location: "Marrakech – Moroccan countryside",
    distance: "≈ 57–89 km",
    elevation: "≈ 420–1170 m", riding: "Road cycling – route dependent",
    image: images.road,
    text: "Meet the team at the agreed starting point in Marrakech and prepare for your one-day road cycling experience. After checking your bicycle and equipment, begin the selected route beyond the city. Depending on the planned itinerary, ride through the surrounding countryside and towards the Atlas foothills, discovering rural landscapes and changing mountain views. The exact route, distance, elevation gain, riding time and finishing arrangements will be planned according to your experience, preferred pace and the conditions on the day. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet the team at the agreed location in Marrakech",
      "Review the selected cycling route and road conditions",
      "Check your road bicycle and cycling equipment",
      "Leave Marrakech and begin the planned ride",
      "Explore the countryside and surrounding landscapes",
      "Enjoy planned breaks and scenic viewpoints",
      "Complete the ride at the agreed finishing point",
      "Arrange the return transfer if included in your proposal",
    ],
  },
];

const inclusions = [
  "Route planning and cycling arrangements",
  "Local cycling support as agreed in your itinerary",
  "Road bicycle rental if specifically included",
  "Transfers specified in your final proposal",
  "Support vehicle if explicitly included in your proposal",
  "Refreshments or meals only when listed in your proposal",
  "Equipment or luggage assistance if agreed",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Road bicycle unless included in your proposal",
  "Personal cycling equipment and clothing",
  "Meals and drinks not specified in your itinerary",
  "Personal expenses and tips",
  "Additional accommodation",
  "Services not specifically listed in your proposal",
];

const preparation = [
  {
    title: "Choose the Right Road Bike",
    text: "Use a road bicycle in good mechanical condition, with suitable gearing, reliable brakes and tyres appropriate for the confirmed route.",
  },
  {
    title: "Prepare for Your Ride",
    text: "The required fitness level depends on the selected route, distance and elevation. Previous road cycling experience is recommended for a more enjoyable day.",
  },
  {
    title: "Bring Your Cycling Equipment",
    text: "Bring a suitable helmet, cycling clothing, gloves, glasses, footwear, hydration equipment, sun protection and basic personal repair supplies.",
  },
  {
    title: "Be Ready for Changing Conditions",
    text: "Weather and temperatures can vary between Marrakech and the surrounding countryside. Carry an extra layer and suitable protection against wind and sun.",
  },
];

const faqs = [
  {
    q: "How long is the road cycling experience from Marrakech?",
    a: "The experience is planned as a one-day road cycling tour. The actual time on the bicycle depends on the confirmed route, distance, elevation gain, stops and riding pace.",
  },
  {
    q: "Where does the ride start?",
    a: "The experience starts in Marrakech. The exact meeting point and departure arrangements will be confirmed in your trip proposal.",
  },
  {
    q: "Where will we cycle from Marrakech?",
    a: "The route will be selected according to your cycling experience and preferences. Options can include countryside roads and routes towards the Atlas foothills. The final route will be confirmed before departure.",
  },
  {
    q: "How far will we cycle?",
    a: "The exact distance depends on the selected route and your group's preferences. Distance and estimated riding time will be confirmed during trip planning.",
  },
  {
    q: "How much elevation gain should I expect?",
    a: "Elevation gain depends on the selected route. The final figures should be confirmed once the route has been planned.",
  },
  {
    q: "Is this road cycling tour suitable for beginners?",
    a: "Suitability depends on the route, distance and elevation. Share your cycling experience and fitness level so the team can discuss an appropriate option for your day.",
  },
  {
    q: "Do I need my own road bicycle?",
    a: "You can discuss bringing your own road bicycle or arranging a rental. Bicycle availability, specifications and rental costs must be confirmed before booking.",
  },
  {
    q: "Are the roads paved?",
    a: "The experience is designed as a road cycling ride using a selected route. The road surface and current conditions should be checked when the route is confirmed.",
  },
  {
    q: "Is hotel pick-up in Marrakech included?",
    a: "Pick-up and transfer arrangements depend on your selected programme. Any included hotel pick-up, drop-off or support vehicle will be clearly specified in your proposal.",
  },
  {
    q: "Will a support vehicle accompany the ride?",
    a: "Support vehicle arrangements can be discussed when planning your trip. Vehicle support is only included when it is specifically confirmed in your proposal.",
  },
  {
    q: "What is the best season for road cycling from Marrakech?",
    a: "Spring and autumn can offer pleasant conditions for cycling, depending on the weather and selected route. Summer temperatures can be high, so departure times and route planning should take conditions into account.",
  },
  {
    q: "Can the ride be organised privately?",
    a: "Yes. The experience can be discussed as a private ride, with the route and arrangements planned around your group, cycling experience and preferred date.",
  },
  {
    q: "What should I bring?",
    a: "Bring a helmet, road cycling clothing, gloves, suitable shoes, hydration, sun protection, a windproof layer and personal bicycle repair supplies.",
  },
];

const relatedTours = [
  {
    category: "ROAD CYCLING",
    title: "High Atlas Road Cycling Tour",
    text: "Explore the mountain roads, climbs and valleys of Morocco's High Atlas on a multi-day road cycling adventure.",
    image: "/images/atlas-mountains-road-cycling-tour.jpg",
    href: "/cycling-trips/road",
  },
  {
    category: "ROAD CYCLING",
    title: "Tizi n'Test Mountain Pass Ride",
    text: "Discover a challenging mountain road cycling experience through the spectacular landscapes of the High Atlas.",
    image: "/images/road-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/tizi-n-test-mountain-pass-ride-1-day",
  },
  {
    category: "CYCLING FROM MARRAKECH",
    title: "Cycling Trips from Marrakech",
    text: "Explore more cycling experiences through the Atlas Mountains and countryside surrounding Marrakech.",
    image: "/images/cycling-tour-from-marrakech.jpg",
    href: "/cycling-trips",
  },
];

export default function RoadCyclingFromMarrakech1DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Road cycling adventure from Marrakech towards the Atlas Mountains" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · MARRAKECH · COUNTRYSIDE · 1 DAY</span>
            <h1>Road Cycling from Marrakech</h1>
            <p className="at-landscape-lead">1 day of cycling through Marrakech and surrounding countryside.</p>
            <p className="at-hero-description">
            Leave the city behind and discover Morocco
            by road bike. Enjoy a one-day cycling
            adventure from Marrakech through
            countryside landscapes and towards
            the spectacular Atlas foothills.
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
          <h2>Road Cycling from Marrakech</h2>
          <div className="at-trip-proof"><span>Marrakech and surrounding countryside</span>
              <span>Road cycling</span>
              <span>Private one-day cycling experience</span></div>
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
                <div><span>Destination</span><strong>Marrakech and surrounding countryside</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>1 day</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Adapted to the selected route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Road cycling</strong></div>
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
              This one-day road cycling experience
              starts in Marrakech and takes you beyond
              the city to discover the surrounding
              countryside and landscapes of central
              Morocco.
            </p>
<p className="at-copy">
              Ride along selected roads through rural
              areas, open landscapes and towards
              the Atlas foothills. Enjoy a day focused
              on cycling, scenery and discovering
              a different side of the Marrakech region.
            </p>
<p className="at-copy">
              The exact route, distance, elevation gain,
              riding time and finishing point will be
              confirmed according to your experience,
              preferred pace and selected programme.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Road Cycling from Marrakech"} destination={"Marrakech and surrounding countryside"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">ONE DAY FROM MARRAKECH</span>
              <h2 className="at-heading">Road Cycling from Marrakech Itinerary</h2>
            </div>
            <p>
              A one-day road cycling experience
              starting in Marrakech. The exact
              route, distance, elevation and finishing
              arrangements are confirmed during
              trip planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines the proposed
            structure of the ride. The selected route,
            distance, elevation gain, meeting point,
            road conditions and transfer arrangements
            depend on the final programme agreed
            with your group.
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
              <h2 className="at-heading">What Is Included in Your Ride?</h2>
            </div>
            <p>
              Final inclusions are confirmed in your
              booking proposal. Check your personalised
              itinerary for the services and arrangements
              included in your one-day experience.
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
              about the one-day Road Cycling
              from Marrakech experience.
              Contact our team if you need
              more details before planning your day.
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
          <img src={images.final} alt="Cycling landscape around Marrakech and the Atlas Mountains" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR MARRAKECH RIDE STARTS HERE</span>
          <h2>Ready to Discover Morocco by Road Bike?</h2>
          <p>
            Tell us your preferred date, group size,
            cycling experience and bicycle requirements.
            We can discuss the route, distance,
            starting arrangements and options
            for your one-day road cycling experience
            from Marrakech.
          </p>
          <a className="at-button" href="/contact">Plan Your Marrakech Ride <span>→</span></a>
        </div>
      </section>

      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Cycling Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to experience
              Morocco by bike, from road cycling
              in the Atlas Mountains to one-day
              rides and longer cycling journeys.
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
              <a href="/cycling-trips/e-mtb">E-MTB Tours</a>
              <a href="/cycling-trips/gravel">Gravel Cycling</a>
              <a href="/cycling-trips/road">Road Cycling</a>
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20road%20cycling%20from%20marrakech%201%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}