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
  title: "Ouirgane Valley Family MTB Escape – 2 Days | Mountain Bike Morocco",
  description:
    "Enjoy a 2-day family mountain-bike escape in Ouirgane Valley, Morocco. Discover scenic Atlas foothills, rural tracks and traditional villages on a guided cycling experience planned around your family's ages and riding abilities.",
  alternates: {
    canonical: "/cycling-trips/trip/ouirgane-valley-family-mtb-escape-2-day",
  },
};

const images = {
  hero: "/images/atlas-valley-cycling-morocco.jpg",
  overview: "/images/atlas-mountains-cycling-expedition.jpg",
  mountains: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  road: "/images/adventure-cycling-morocco.jpg",
  village: "/images/morocco-berbre-villages.jpg",
  valley: "/images/atlas-valley-cycling-morocco.jpg",
  cycling: "/images/group-cycling-tour-morocco.jpg",
  final: "/images/mountain-bike-morocco-hero.jpg",
};

const facts = [
  ["Duration", "2 days"],
  ["Destination", "Ouirgane Valley, High Atlas"],
  ["Region", "Western High Atlas Mountains"],
  ["Starting point", "Marrakech – to be confirmed"],
  ["Cycling style", "Family-friendly mountain biking"],
  ["Difficulty", "Easy to moderate, depending on route"],
  ["Experience", "Family riding experience to be discussed"],
  ["Tour format", "Private family MTB escape"],
  ["Best season", "Spring and autumn, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Discover Ouirgane Valley Together",
    text: "Escape the city and spend two days exploring the beautiful landscapes of Ouirgane Valley. Enjoy a family mountain-bike experience surrounded by Atlas foothills, open countryside and traditional rural scenery.",
  },
  {
    number: "02",
    title: "Family-Friendly Riding Routes",
    text: "Enjoy selected routes planned around the ages, confidence and cycling experience of everyone in your family. The terrain, distance and daily riding programme will be discussed before your trip.",
  },
  {
    number: "03",
    title: "Villages and Atlas Landscapes",
    text: "Discover the rural character of the valley, traditional villages and mountain scenery. Enjoy opportunities to stop, take photographs and appreciate the landscapes along the selected route.",
  },
  {
    number: "04",
    title: "Two Days at Your Family's Pace",
    text: "Enjoy a relaxed two-day escape with time for cycling, breaks and exploring the surroundings. The programme can be adapted to your family's comfort and riding ability.",
  },
];

const beyondTrail = [
  {
    title: "The Landscapes of Ouirgane",
    text: "Discover the varied scenery of Ouirgane Valley, with mountain foothills, open landscapes and rural tracks providing the setting for your family cycling escape.",
  },
  {
    title: "Traditional Atlas Villages",
    text: "Depending on the selected route, pass through or near traditional settlements and discover the architecture and everyday atmosphere of rural mountain communities.",
  },
  {
    title: "Time to Enjoy the Valley",
    text: "Two days allow time to enjoy the surroundings without treating the experience as a race. Make space for scenic stops, photographs and family breaks.",
  },
  {
    title: "A Private Family Experience",
    text: "The programme is planned around the ages, cycling confidence and interests of your group. Route choices and the pace of each day are discussed before departure.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Discover Ouirgane Valley by Mountain Bike",
    location: "Marrakech – Ouirgane Valley",
    distance: "≈ 15–29 km",
    elevation: "≈ 170–570 m", riding: "Family MTB ride – selected route",
    image: images.overview,
    text: "Meet your guide at the agreed starting point in Marrakech or at the confirmed meeting location. Travel to Ouirgane Valley according to your confirmed arrangements. After discussing the riding plan and checking that everyone's bicycle and equipment are suitable, begin your first family mountain-bike ride. Follow a selected route through the valley and its surrounding countryside, enjoying rural scenery and views of the Atlas foothills. The route and pace will reflect the ages, confidence and cycling experience of your family. Enjoy regular breaks and scenic stops before completing the day's ride. Accommodation and evening arrangements will follow the programme confirmed in your proposal.",
    details: [
      "Meet your guide at the agreed starting point",
      "Travel to Ouirgane according to confirmed arrangements",
      "Discuss the route and riding plan for your family",
      "Check bicycles, helmets and personal equipment",
      "Begin your family mountain-bike ride",
      "Explore selected valley tracks and rural scenery",
      "Enjoy scenic stops, photographs and regular breaks",
      "Finish the day's ride and follow the agreed overnight arrangements",
    ],
  },
  {
    day: "02",
    title: "A Second Day of Family Cycling in the Atlas Foothills",
    location: "Ouirgane Valley – Marrakech",
    distance: "≈ 18–32 km",
    elevation: "≈ 250–650 m", riding: "Family MTB ride – selected route",
    image: images.valley,
    text: "Enjoy the second day of your family mountain-bike escape in the Ouirgane area. After breakfast according to your accommodation arrangements, meet your guide and prepare for another selected ride. The route will be planned around your family's comfort and the experience gained on the first day. Discover more of the valley's rural landscapes and enjoy time together on suitable tracks and trails. Take breaks when needed and enjoy the scenery at a comfortable pace. Complete the ride at the agreed finishing point before returning to Marrakech if this transfer is included in your confirmed programme.",
    details: [
      "Prepare for the second day's cycling programme",
      "Review the route and riding plan with your guide",
      "Check bicycles and equipment before departure",
      "Ride a selected route in the Ouirgane area",
      "Discover more of the valley's rural scenery",
      "Enjoy family breaks and scenic photographs",
      "Complete the ride at the agreed finishing point",
      "Return to Marrakech according to confirmed arrangements",
    ],
  },
];

const inclusions = [
  "Two-day family MTB programme planning",
  "Selected route planning based on family ages and riding experience",
  "Local cycling guide as specified in your proposal",
  "Family-friendly route selection and riding arrangements",
  "One night's accommodation only if specified in your proposal",
  "Bicycle rental if specifically included",
  "Helmets and protective equipment only when confirmed",
  "Transfers from Marrakech if specified in your proposal",
  "Meals and refreshments only when listed in your proposal",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Bicycles unless included in your proposal",
  "Personal cycling clothing and equipment",
  "Helmets and protective equipment unless confirmed",
  "Transfers unless specifically included",
  "Accommodation unless listed in your proposal",
  "Meals and drinks not specified in your itinerary",
  "Personal expenses and tips",
  "Additional activities not listed in your proposal",
  "Services not specifically listed in your proposal",
];

const preparation = [
  {
    title: "Discuss Every Family Member's Ability",
    text: "Before the trip, tell us the ages of the children, everyone's cycling experience and how comfortable each rider feels on different types of terrain. This helps us discuss suitable routes for both days.",
  },
  {
    title: "Choose Suitable Mountain Bikes",
    text: "Bicycles should be correctly sized and in good mechanical condition, with reliable brakes and tyres suitable for the selected routes. Discuss bicycle rental and available sizes before booking.",
  },
  {
    title: "Bring Essential Riding Equipment",
    text: "Bring a correctly fitting helmet for every rider, comfortable cycling clothing, gloves, suitable footwear, water bottles and personal sun protection. Confirm any additional protective equipment before departure.",
  },
  {
    title: "Prepare for Two Days in the Valley",
    text: "Bring a small overnight bag, personal essentials and suitable clothing for changing temperatures. The weather can vary between the valley and surrounding foothills, so bring an extra layer.",
  },
];

const faqs = [
  {
    q: "How long is the Ouirgane Valley Family MTB Escape?",
    a: "This is a two-day family mountain-bike experience in the Ouirgane Valley area. The exact meeting time, daily routes, riding duration and finishing arrangements will be confirmed in your proposal.",
  },
  {
    q: "Is this tour suitable for families with children?",
    a: "The experience is designed around family cycling. Suitability depends on the ages, confidence and cycling experience of the children and adults in your group. Share these details with us so we can discuss appropriate routes for both days.",
  },
  {
    q: "What age do children need to be to join?",
    a: "A fixed minimum age has not been specified for this tour. The appropriate age depends on the child's cycling ability, confidence, bicycle size and the terrain selected. Please tell us the ages of everyone joining before booking.",
  },
  {
    q: "Do children need previous mountain-bike experience?",
    a: "Previous mountain-bike experience is not necessarily required for every possible route, but all riders should be able to ride a bicycle confidently. Route suitability depends on each child's ability and the conditions of the selected terrain.",
  },
  {
    q: "Is this tour suitable for beginner cyclists?",
    a: "Riders should be comfortable riding a bicycle before joining a mountain-bike route. Whether the escape is suitable for beginners depends on the selected terrain and the experience of everyone in the family. Discuss your family's ability with us before booking.",
  },
  {
    q: "Where is Ouirgane Valley?",
    a: "Ouirgane Valley is in the High Atlas region of Morocco, south of Marrakech. The exact meeting point and route locations for your family escape will be confirmed during trip planning.",
  },
  {
    q: "What kind of trails will we ride?",
    a: "Routes will be selected according to your family's experience and confidence. They may include suitable countryside tracks, rural paths and selected mountain-bike trails. The exact terrain and technical difficulty will be discussed before the trip.",
  },
  {
    q: "How difficult is the Ouirgane Valley family ride?",
    a: "The intended difficulty is easy to moderate, depending on the selected routes. Trail surfaces, gradients and distances can vary. The final programme should be chosen after reviewing the experience and ability of everyone in your family.",
  },
  {
    q: "How far will we cycle each day?",
    a: "Daily distances have not been fixed on this page. They will depend on the selected routes, the ages and abilities of the riders and the agreed pace. Both days' distances will be discussed during trip planning.",
  },
  {
    q: "How much time will we spend cycling?",
    a: "The riding duration depends on the selected routes, the group's ability and the number of breaks. Your planned schedule and approximate riding times for both days will be discussed before booking.",
  },
  {
    q: "Is accommodation included?",
    a: "Accommodation arrangements depend on your selected programme and final proposal. The tour is designed as a two-day escape, but the accommodation type and whether it is included must be confirmed before booking.",
  },
  {
    q: "Are mountain bikes available for children?",
    a: "Bicycle availability and children's sizes need to be confirmed before booking. Please provide the height or approximate bicycle size needed for each rider so that suitable equipment can be discussed.",
  },
  {
    q: "Are helmets included?",
    a: "Helmet availability and inclusion depend on the equipment arrangements confirmed in your proposal. Every rider should have a correctly fitting helmet suitable for mountain biking.",
  },
  {
    q: "How do we get from Marrakech to Ouirgane?",
    a: "Transport arrangements depend on your selected programme and final proposal. If you need transfers from your accommodation in Marrakech, mention this when enquiring so the available options can be discussed.",
  },
  {
    q: "Are meals included during the two days?",
    a: "Meals and refreshments depend on the arrangements confirmed in your proposal. Check your personalised itinerary for the meals included and any opportunities to arrange additional refreshments.",
  },
  {
    q: "What is the best season for cycling in Ouirgane Valley?",
    a: "Spring and autumn can offer pleasant conditions for cycling in the region. Temperatures and weather vary throughout the year, so the selected routes and departure times should be checked before the trip.",
  },
  {
    q: "Can we organise a private trip just for our family?",
    a: "The programme can be discussed as a private family experience. Share your preferred dates, family size, children's ages and cycling abilities so that the routes and arrangements can be planned around your group.",
  },
  {
    q: "What should we bring for the two-day escape?",
    a: "Bring a correctly fitting helmet, comfortable cycling clothing, gloves, suitable footwear, water and sun protection for every rider. You should also bring personal overnight essentials and an extra layer for cooler conditions.",
  },
  {
    q: "Can the routes be adapted for younger children?",
    a: "Route selection should take the ages and abilities of all riders into account. Tell us about the youngest riders and their cycling experience so that suitable options can be discussed before confirming the programme.",
  },
];

const relatedTours = [
  {
    category: "FAMILY MOUNTAIN BIKING",
    title: "Family Friendly Atlas MTB Weekend",
    text: "Enjoy a family mountain-bike escape in the Atlas Mountains, with selected routes planned around your group's ages and riding experience.",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/family-friendly-atlas-mtb-weekend-2-day",
  },
  {
    category: "FAMILY CYCLING",
    title: "Marrakech Family Mountain Bike Ride",
    text: "Enjoy a one-day family cycling experience around Marrakech, discovering selected countryside routes and rural landscapes together.",
    image: "/images/day-ebike-tour-from-marrakech.jpg",
    href: "/cycling-trips/trip/marrakech-family-mountain-bike-ride-1-day",
  },
  {
    category: "MOUNTAIN BIKING",
    title: "Atlas Mountains Mountain Bike Tour",
    text: "Explore the mountain landscapes of Morocco on a guided MTB adventure through selected Atlas trails, valleys and traditional villages.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/mtb",
  },
];

export default function OuirganeValleyFamilyMtbEscape2DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Scenic Ouirgane Valley in the High Atlas Mountains of Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · OUIRGANE VALLEY · FAMILY MTB · PRIVATE · 2 DAYS</span>
            <h1>Ouirgane Valley Family MTB Escape</h1>
            <p className="at-landscape-lead">2 days of cycling through Ouirgane Valley, High Atlas.</p>
            <p className="at-hero-description">
            Escape to the Atlas Mountains
            for two days of family cycling
            in beautiful Ouirgane Valley.
            Discover rural tracks, traditional
            villages and mountain scenery
            on a guided experience planned
            around your family's ages,
            confidence and riding ability.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="2 Days">
          <strong>2</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Ouirgane Valley Family MTB Escape</h2>
          <div className="at-trip-proof"><span>Ouirgane Valley, High Atlas</span>
              <span>Family-friendly mountain biking</span>
              <span>Private family MTB escape</span></div>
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
                <div><span>Destination</span><strong>Ouirgane Valley, High Atlas</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>2 days</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Easy to moderate, depending on route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Family-friendly mountain biking</strong></div>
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
              The Ouirgane Valley Family
              MTB Escape is a two-day
              mountain-bike experience
              for families who want to
              explore the High Atlas
              countryside together.
            </p>
<p className="at-copy">
              Discover selected tracks,
              rural landscapes and
              traditional villages while
              enjoying the scenery of
              Ouirgane Valley and its
              surrounding foothills.
            </p>
<p className="at-copy">
              Both days' routes, distances,
              riding durations, accommodation,
              meeting point and transfer
              arrangements will be discussed
              and confirmed after we
              understand your family's
              experience and needs.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Ouirgane Valley Family MTB Escape"} destination={"Ouirgane Valley, High Atlas"} cyclingType={"Mountain Bike"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">TWO DAYS IN OUIRGANE VALLEY</span>
              <h2 className="at-heading">Ouirgane Valley Family MTB Escape Itinerary</h2>
            </div>
            <p>
              Two days of family mountain
              biking through selected
              valley landscapes. Daily
              routes, distances and riding
              durations are confirmed
              during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines the
            proposed structure of the
            two-day experience. The exact
            routes, distances, riding times,
            accommodation, meeting point,
            finishing point and transfer
            arrangements depend on the
            final programme agreed with
            your family and the riding
            experience of everyone joining.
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
              <h2 className="at-heading">What Is Included in Your Family MTB Escape?</h2>
            </div>
            <p>
              Final inclusions are confirmed
              in your booking proposal.
              Check your personalised itinerary
              for guiding, bicycles, equipment,
              accommodation, transport
              and meals included in your
              two-day experience.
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
              about the Ouirgane Valley
              Family MTB Escape. Contact
              our team if you need more
              details before planning
              your two-day cycling trip.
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
          <img src={images.final} alt="Mountain biking adventure in Morocco's Atlas Mountains" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR OUIRGANE FAMILY ESCAPE STARTS HERE</span>
          <h2>Ready to Plan Your Two-Day Family MTB Escape?</h2>
          <p>
            Tell us your preferred dates,
            family size, children's ages
            and cycling experience.
            We can discuss suitable routes,
            daily riding durations,
            equipment, accommodation
            and transfers for your
            two-day Ouirgane Valley
            cycling adventure.
          </p>
          <a className="at-button" href="/contact">Plan Your Family MTB Escape <span>→</span></a>
        </div>
      </section>

      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Family and Mountain Bike Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to explore
              Morocco by bike, from family
              cycling days around Marrakech
              to mountain-bike weekends
              in the Atlas Mountains and
              guided MTB adventures.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20ouirgane%20valley%20family%20mtb%20escape%202%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}