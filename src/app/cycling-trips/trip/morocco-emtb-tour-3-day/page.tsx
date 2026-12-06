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
  title: "Morocco E-MTB Tour – 3 Days | Mountain Bike Morocco",
  description:
    "Discover the Atlas Mountains on a 3-day guided E-MTB tour from Marrakech. Ride mountain trails, explore traditional Berber villages and enjoy spectacular valleys on an electric mountain bike adventure.",
  alternates: {
    canonical: "/cycling-trips/trip/morocco-emtb-tour-3-day",
  },
};

const images = {
  hero: "/images/e-bike-tour-atlas-mountains.jpg",
  overview: "/images/eBike-tour-atlas-mountains-morocco.jpg",
  mountains: "/images/atlas-mountains-ebike-tour.jpg",
  trails: "/images/ouirgane-valley-ebike-tour.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  valley: "/images/atlas-mountains-cycling-expedition.jpg",
  cycling: "/images/scott-ebike-tour-morocco.jpg",
  final: "/images/group-ebike-tour-morocco.jpg",
};

const facts = [
  ["Duration", "3 days / 2 nights"],
  ["Destination", "Atlas Mountains, Morocco"],
  ["Starting point", "Marrakech"],
  ["Main areas", "Imlil, Azzaden and surrounding valleys"],
  ["Cycling style", "Electric mountain biking"],
  ["Difficulty", "Adapted to selected routes"],
  ["Experience", "Basic MTB experience recommended"],
  ["Tour format", "Guided cycling adventure"],
  ["Best season", "Spring and autumn"],
];

const highlights = [
  {
    number: "01",
    title: "Ride the Atlas Mountains",
    text: "Discover the mountain landscapes surrounding Marrakech, riding selected off-road routes through valleys, traditional villages and spectacular natural scenery.",
  },
  {
    number: "02",
    title: "Electric Mountain Bike Adventure",
    text: "Enjoy electric assistance on suitable climbs and mountain tracks. Explore more of the Atlas while adapting your riding pace to the terrain and your experience.",
  },
  {
    number: "03",
    title: "Traditional Berber Villages",
    text: "Ride through mountain communities and discover traditional architecture, terraced fields and the distinctive rural landscapes of the High Atlas.",
  },
  {
    number: "04",
    title: "Three Days of Adventure",
    text: "Make the most of a compact three-day journey combining mountain cycling, scenic stops and opportunities to experience the culture and hospitality of Morocco.",
  },
];

const beyondTrail = [
  {
    title: "High Atlas landscapes",
    text: "Discover dramatic mountain scenery, green valleys, rocky slopes and panoramic views across one of Morocco's most impressive natural regions.",
  },
  {
    title: "Traditional villages",
    text: "Explore rural mountain settlements and discover the traditional architecture and everyday life of communities throughout the Atlas.",
  },
  {
    title: "Moroccan hospitality",
    text: "Enjoy opportunities to experience local hospitality and discover the traditions and culture of the mountain communities along the journey.",
  },
  {
    title: "A different side of Morocco",
    text: "Travel beyond Marrakech and experience quieter mountain roads, natural trails and landscapes far removed from the busy city.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Marrakech – Imlil – Atlas Mountain Trails",
    location: "Marrakech – Imlil",
    distance: "≈ 27–44 km",
    elevation: "≈ 520–1120 m", riding: "Mountain E-bike adventure",
    image: images.mountains,
    text: "Your adventure begins with the journey from Marrakech towards the High Atlas Mountains. Meet your local cycling team, prepare the E-bikes and review the selected route before starting your first ride. Explore mountain tracks and traditional villages around the Imlil area, enjoying changing views across the valleys and surrounding peaks. The route and riding pace are adapted to the group's experience and the conditions of the day. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Departure from Marrakech towards the Atlas Mountains",
      "Meet your guide and prepare the E-bikes",
      "Explore selected mountain routes around Imlil",
      "Discover traditional villages and mountain scenery",
      "Overnight arrangements according to your confirmed itinerary",
    ],
  },
  {
    day: "02",
    title: "Azzaden Valley – Ouirgane Mountain Adventure",
    location: "Azzaden Valley – Ouirgane",
    distance: "≈ 30–47 km",
    elevation: "≈ 600–1200 m", riding: "Full-day E-MTB exploration",
    image: images.trails,
    text: "Continue your journey through the Atlas Mountains with a day dedicated to exploring selected mountain routes and rural valleys. Ride through traditional settlements and discover the changing landscapes of the Azzaden and Ouirgane areas. Depending on the confirmed route, the day can combine mountain tracks, off-road sections and scenic stops. Electric assistance can help on suitable climbs, while your guide adapts the pace to the group's riding ability. Settle into the rhythm of the route and use the first climb to find a steady pace. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Explore selected trails and mountain tracks",
      "Discover traditional villages and rural landscapes",
      "Enjoy views across the surrounding Atlas valleys",
      "Take breaks at suitable scenic locations",
      "Overnight arrangements according to your confirmed itinerary",
    ],
  },
  {
    day: "03",
    title: "Final Mountain Ride – Return to Marrakech",
    location: "Atlas Mountains – Marrakech",
    distance: "≈ 33–50 km",
    elevation: "≈ 680–1280 m", riding: "Final E-MTB stage and return transfer",
    image: images.valley,
    text: "Enjoy your final day of mountain biking in Morocco. After breakfast, prepare for another selected E-MTB route through the Atlas foothills and surrounding rural landscapes. The final riding stage is planned according to your departure schedule, route conditions and riding preferences. After the ride, return to Marrakech by the agreed transfer arrangements, bringing your three-day mountain biking experience to an end. Build toward the final scenic section, then regroup before the planned finish or transfer. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast and preparation for the final ride",
      "Explore a selected final mountain cycling route",
      "Enjoy the last views of the Atlas Mountains",
      "Finish the riding programme",
      "Return transfer towards Marrakech",
    ],
  },
];

const inclusions = [
  "Trip planning and itinerary coordination",
  "Local cycling guide as specified in your proposal",
  "Accommodation for two nights as confirmed",
  "Meals explicitly listed in your itinerary",
  "E-MTB rental if specifically included and confirmed",
  "Helmet and cycling equipment where specified",
  "Transfers from and to Marrakech where agreed",
  "Support vehicle or luggage assistance where specified",
];

const exclusions = [
  "International flights",
  "Travel insurance",
  "E-MTB rental unless specified in your proposal",
  "Personal cycling equipment and clothing",
  "Meals and drinks not listed in the itinerary",
  "Personal expenses and tips",
  "Additional nights and transfers not included",
  "Optional activities and services not listed in your proposal",
];

const preparation = [
  {
    title: "Mountain Biking Experience",
    text: "Basic mountain biking experience is recommended. You should be comfortable riding on uneven surfaces, controlling your bicycle and managing braking on changing terrain. Tell us about your riding experience before booking.",
  },
  {
    title: "E-MTB and Equipment",
    text: "Discuss your preferred E-MTB, frame size and equipment requirements before travelling. Bicycle models, sizes, helmets and rental availability must be confirmed in advance.",
  },
  {
    title: "Fitness and Riding Confidence",
    text: "The route should match your fitness, riding confidence and experience. Electric assistance can help on suitable climbs, but mountain biking still requires balance, control and confidence on off-road terrain.",
  },
  {
    title: "Clothing and Essentials",
    text: "Bring padded cycling shorts, gloves, suitable footwear, sunglasses and comfortable riding clothing. A light waterproof layer, sun protection and a reusable water bottle are also recommended.",
  },
];

const faqs = [
  {
    q: "What is the Morocco E-MTB Tour – 3 Days?",
    a: "It is a three-day electric mountain biking adventure from Marrakech into the Atlas Mountains. The proposed experience combines selected mountain routes, rural landscapes and traditional villages.",
  },
  {
    q: "How long is the tour?",
    a: "The tour is planned over three days and two nights. The exact overnight arrangements depend on the itinerary confirmed for your booking.",
  },
  {
    q: "Where does the tour start?",
    a: "The journey starts in Marrakech and travels towards the Atlas Mountains. The exact meeting point and transfer arrangements are confirmed before departure.",
  },
  {
    q: "Do I need mountain biking experience?",
    a: "Basic mountain biking experience is recommended. Your ability to ride on uneven surfaces, control your bicycle and manage descents should be considered when selecting the route.",
  },
  {
    q: "Are E-MTB bikes included?",
    a: "E-MTB rental must be confirmed in your trip proposal. Bicycle models, frame sizes, availability and any additional equipment should be agreed before booking.",
  },
  {
    q: "What is the difficulty level?",
    a: "Difficulty depends on the selected route, terrain, riding distance and your experience. The itinerary should be discussed with the cycling team so the route is appropriate for your group.",
  },
  {
    q: "How far will we ride each day?",
    a: "Daily distances and elevation depend on the selected routes and the conditions of the trip. Exact figures should be confirmed with your final itinerary rather than assumed in advance.",
  },
  {
    q: "Will we ride through Berber villages?",
    a: "The proposed experience includes opportunities to discover traditional villages and rural mountain landscapes. The exact villages visited depend on the final route.",
  },
  {
    q: "Is the tour guided?",
    a: "Local cycling guide arrangements should be confirmed in your booking proposal, including the guiding service and any additional support.",
  },
  {
    q: "What is the best season for this tour?",
    a: "Spring and autumn are generally suitable periods for cycling in the Atlas Mountains. Conditions can vary with elevation and weather, so the selected dates and routes should be discussed before booking.",
  },
  {
    q: "Can the itinerary be customised?",
    a: "The route and riding programme can be discussed around your travel dates, experience and preferences. Any changes to accommodation, transfers and included services must be confirmed before booking.",
  },
];

const relatedTours = [
  {
    category: "E-MTB ADVENTURE",
    title: "Atlas Mountains E-Bike Tour – 4 Days",
    text: "Explore the Atlas Mountains on a longer electric mountain biking journey through valleys, villages and spectacular mountain scenery.",
    image: "/images/atlas-mountains-ebike-tour.jpg",
    href: "/cycling-trips/trip/atlas-mountains-e-bike-tour-4-day",
  },
  {
    category: "LUXURY E-BIKE",
    title: "Atlas Luxury E-Bike Tour – 5 Days",
    text: "Enjoy a private five-day E-bike journey with selected mountain routes and a personalised Atlas Mountains experience.",
    image: "/images/eBike-tour-atlas-mountains-morocco.jpg",
    href: "/cycling-trips/trip/atlas-luxury-e-bike-tour-5-day",
  },
  {
    category: "MOUNTAIN BIKE ADVENTURE",
    title: "Atlas Singletrack Mountain Bike Tour",
    text: "Discover natural singletrack, mountain trails and traditional villages on a guided High Atlas mountain biking adventure.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
];

export default function MoroccoEMtbTour3DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Electric mountain biking in the Atlas Mountains of Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · ATLAS MOUNTAINS · E-MTB · 3 DAYS</span>
            <h1>Morocco E-MTB Tour</h1>
            <p className="at-landscape-lead">3 days of cycling through Imlil, Azzaden and surrounding valleys.</p>
            <p className="at-hero-description">
            Three days of electric mountain biking through
            the spectacular Atlas Mountains. Discover
            mountain trails, traditional villages and
            beautiful valleys on a guided adventure from Marrakech.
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
          <h2>Morocco E-MTB Tour</h2>
          <div className="at-trip-proof"><span>Atlas Mountains, Morocco</span>
              <span>Electric mountain biking</span>
              <span>Guided cycling adventure</span></div>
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
                <div><span>Destination</span><strong>Atlas Mountains, Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>3 days / 2 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Adapted to selected routes</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Electric mountain biking</strong></div>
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
              Escape the energy of Marrakech and discover
              the spectacular mountain landscapes of the
              High Atlas on a three-day electric mountain
              biking adventure.
            </p>
<p className="at-copy">
              Explore selected off-road routes, traditional
              Berber villages and beautiful valleys while
              enjoying the assistance of an electric mountain
              bike on suitable climbs.
            </p>
<p className="at-copy">
              This compact cycling journey combines
              mountain riding with opportunities to experience
              the culture and landscapes of rural Morocco.
              The exact route, daily distances, accommodation
              and included services are confirmed before booking.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Morocco E-MTB Tour"} destination={"Atlas Mountains, Morocco"} cyclingType={"E-MTB Tour"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">THREE DAYS IN THE ATLAS</span>
              <h2 className="at-heading">Morocco E-MTB Tour Itinerary</h2>
            </div>
            <p>
              A suggested three-day programme from Marrakech
              into the Atlas Mountains, combining selected
              mountain routes and opportunities to discover
              traditional villages and valleys.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary is a proposed outline. Daily
            distances, elevation, exact trails, overnight
            locations, E-bike rental and transfers must
            be confirmed in your final trip proposal.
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
              <h2 className="at-heading">What Is Included in the E-MTB Tour?</h2>
            </div>
            <p>
              The final inclusions depend on the services
              agreed for your booking. Check the proposal
              for bicycle rental, accommodation, meals,
              transfers and support arrangements.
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
              our three-day electric mountain biking
              experience in the Atlas Mountains.
              Contact us to discuss your dates and
              riding experience.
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
          <img src={images.final} alt="Mountain biking adventure in the Atlas Mountains" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR MOROCCAN E-MTB ADVENTURE STARTS HERE</span>
          <h2>Ready to Ride the Atlas Mountains?</h2>
          <p>
            Tell us your preferred dates, group size
            and mountain biking experience. We will
            discuss suitable routes, E-MTB arrangements
            and the details of your three-day adventure
            from Marrakech.
          </p>
          <a className="at-button" href="/contact">Plan Your E-MTB Adventure <span>→</span></a>
        </div>
      </section>

      {/* CONTACT ENQUIRY FORM */}
      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Cycling Adventures in Morocco</h2>
            </div>
            <p>
              Looking for a longer journey or a different
              riding experience? Explore more electric
              mountain biking and mountain bike tours
              across Morocco.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20morocco%20emtb%20tour%203%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}