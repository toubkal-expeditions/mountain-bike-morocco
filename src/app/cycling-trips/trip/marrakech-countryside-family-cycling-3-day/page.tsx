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
  title: "Marrakech Countryside Family Cycling – 3 Days | Mountain Bike Morocco",
  description:
    "Enjoy a 3-day family cycling adventure in the countryside around Marrakech. Discover quiet rural tracks, traditional villages and open landscapes on a private guided journey planned around your family's ages and riding experience.",
  alternates: {
    canonical: "/cycling-trips/trip/marrakech-countryside-family-cycling-3-day",
  },
};

const images = {
  hero: "/images/cycling-tour-from-marrakech.jpg",
  overview: "/images/day-ebike-tour-from-marrakech.jpg",
  mountains: "/images/Agafay-desert-morocco.jpg",
  road: "/images/cycling-holiday-trip-from-marrakech.jpg",
  village: "/images/morocco-berbre-villages.jpg",
  valley: "/images/atlas-valley-cycling-morocco.jpg",
  cycling: "/images/group-ebike-tour-morocco.jpg",
  final: "/images/morocco-cycling-adventure.jpg",
};

const facts = [
  ["Duration", "3 days"],
  ["Destination", "Countryside around Marrakech, Morocco"],
  ["Starting point", "Marrakech – exact meeting point to be confirmed"],
  ["Cycling style", "Family-friendly countryside routes"],
  ["Difficulty", "Adapted to the family and selected route"],
  ["Experience", "Families with confident bicycle riders"],
  ["Tour format", "Private family adventure"],
  ["Accommodation", "As confirmed in your trip proposal"],
  ["Best season", "Spring and autumn, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Discover the Countryside Beyond Marrakech",
    text: "Leave the busy streets behind and spend three days exploring the rural landscapes around Marrakech. Enjoy open countryside, quiet tracks and traditional settlements on a family journey at a comfortable pace.",
  },
  {
    number: "02",
    title: "Routes Planned Around Your Family",
    text: "The daily riding programme is discussed around the ages, confidence and cycling experience of everyone joining. Route length, terrain and pace can be considered before the trip is confirmed.",
  },
  {
    number: "03",
    title: "Villages and Rural Landscapes",
    text: "Discover the character of the countryside outside Marrakech, with opportunities to pass traditional villages, enjoy open views and appreciate everyday rural life along the selected route.",
  },
  {
    number: "04",
    title: "Three Days at a Comfortable Pace",
    text: "A three-day journey gives your family time to ride, take breaks and enjoy the surroundings without making every day a race. The final programme is shaped around your group.",
  },
];

const beyondTrail = [
  {
    title: "Open Countryside Near Marrakech",
    text: "Explore rural landscapes beyond the city, with quiet tracks and changing scenery providing the setting for your family cycling escape. The exact route is agreed during trip planning.",
  },
  {
    title: "Traditional Villages",
    text: "Depending on the selected route, pass through or near traditional settlements and appreciate the architecture and everyday atmosphere of rural communities around Marrakech.",
  },
  {
    title: "Time to Explore Together",
    text: "Three days allow room for scenic stops, photographs and family breaks. The daily schedule is planned to balance riding with time to enjoy the region.",
  },
  {
    title: "A Private Family Experience",
    text: "The programme is discussed around your family's ages, interests and cycling confidence, with route choices and daily pace agreed before departure.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Marrakech to the Countryside – Begin Your Family Ride",
    location: "Marrakech – selected countryside route",
    distance: "≈ 15–29 km",
    elevation: "≈ 170–570 m", riding: "Introductory family countryside ride",
    image: "/images/biking-in-morocco-day.jpeg",
    text: "Meet your guide at the agreed starting point in Marrakech and review the three-day programme. After checking that each rider has a suitable bicycle, helmet and equipment, leave the city and begin your first family ride on a selected countryside route. Follow quiet rural tracks and enjoy the changing landscapes beyond Marrakech, with the route and pace chosen around the ages and experience of your group. Take regular breaks for photographs and refreshments before finishing at the agreed location. Evening and accommodation arrangements will follow the programme confirmed in your proposal.",
    details: [
      "Meet your guide at the agreed starting point in Marrakech",
      "Review the three-day programme and selected route",
      "Check bicycles, helmets and personal equipment",
      "Leave the city and begin your family countryside ride",
      "Explore quiet tracks and rural landscapes",
      "Enjoy scenic stops, photographs and regular breaks",
      "Finish at the agreed point and follow the confirmed overnight arrangements",
    ],
  },
  {
    day: "02",
    title: "Ride Through Rural Villages and Open Landscapes",
    location: "countryside around Marrakech – selected village route",
    distance: "≈ 18–32 km",
    elevation: "≈ 250–650 m", riding: "Family cycling route – selected according to ability",
    image: "/images/morocco-cycling-tour.jpg",
    text: "After breakfast according to your accommodation arrangements, meet your guide and prepare for another day of family cycling. Follow a selected route through the countryside around Marrakech, discovering rural tracks, village surroundings and open landscapes. The route will be chosen with your family's ages, confidence and experience in mind. Enjoy regular breaks and time to appreciate the scenery along the way. The exact riding distance, terrain and finishing point will be confirmed in your personalised itinerary. Settle into the rhythm of the route and use the first climb to find a steady pace. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Prepare for the day's family cycling route",
      "Review the route, terrain and expected riding time",
      "Check bicycles and equipment before setting off",
      "Ride selected countryside tracks and rural roads",
      "Discover village surroundings and open landscapes",
      "Enjoy regular rest stops and photographs",
      "Finish at the agreed point and follow the confirmed overnight plan",
    ],
  },
  {
    day: "03",
    title: "A Final Family Ride Before Returning to Marrakech",
    location: "countryside around Marrakech – Marrakech",
    distance: "≈ 21–35 km",
    elevation: "≈ 330–730 m", riding: "Final family ride, subject to the agreed programme",
    image: "/images/biking-in-morocco-day 2.jpeg",
    text: "Enjoy the final morning of your Marrakech Countryside Family Cycling adventure. Depending on your departure time and the programme agreed in advance, there may be an opportunity for a final relaxed ride through the surrounding countryside. Complete the cycling experience at the confirmed finishing point, then return to Marrakech if transfers are included in your arrangements. Your guide will confirm the day's timing and logistics before the trip. Build toward the final scenic section, then regroup before the planned finish or transfer. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Enjoy breakfast according to your accommodation arrangements",
      "Review the final day's schedule with your guide",
      "Take a final family ride if included in the confirmed programme",
      "Enjoy a last opportunity for photographs and scenic stops",
      "Finish the cycling programme at the agreed point",
      "Return to Marrakech according to confirmed transfer arrangements",
    ],
  },
];

const inclusions = [
  "Three-day family cycling programme planning",
  "Route planning based on family ages and riding experience",
  "Local cycling guide as specified in your proposal",
  "Family-friendly route selection and daily riding arrangements",
  "Accommodation only when specified in your proposal",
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
    title: "Share Every Rider's Experience",
    text: "Before the trip, tell us the ages, cycling experience and confidence level of everyone in your family. This helps us discuss suitable routes and a realistic daily pace for the three days.",
  },
  {
    title: "Choose Suitable Bicycles",
    text: "Bicycles should be correctly sized and in good mechanical condition, with reliable brakes and tyres suitable for the selected routes. Discuss rental options and available sizes before booking.",
  },
  {
    title: "Bring Essential Riding Equipment",
    text: "Bring a correctly fitting helmet for every rider, comfortable cycling clothing, gloves, suitable footwear, water bottles and personal sun protection. Confirm any additional protective equipment before departure.",
  },
  {
    title: "Pack for Three Days of Riding",
    text: "Prepare a practical bag with personal essentials and suitable clothing for changing conditions. Bring an extra layer and comfortable clothes for the evenings if your programme includes overnight stays.",
  },
];

const faqs = [
  {
    q: "How long is the Marrakech Countryside Family Cycling tour?",
    a: "The tour is planned as a three-day family cycling journey in the countryside around Marrakech. Exact meeting times, daily routes, riding duration and finishing arrangements will be confirmed in your proposal.",
  },
  {
    q: "Is this tour suitable for families with children?",
    a: "The programme is designed around family cycling, but suitability depends on the ages, confidence and cycling experience of the children and adults. Share these details with us so suitable route options can be discussed before booking.",
  },
  {
    q: "What age do children need to be to join?",
    a: "A fixed minimum age has not been specified for this tour. Suitability depends on each child's cycling ability, confidence, bicycle size and the terrain selected. Please provide the ages of everyone joining before booking.",
  },
  {
    q: "Do we need previous mountain biking experience?",
    a: "All riders should be confident riding a bicycle. Previous off-road experience may be useful for some routes, but the appropriate terrain will depend on your family's experience and the final route plan.",
  },
  {
    q: "How difficult is the tour?",
    a: "The intended difficulty is adapted to the family and the selected routes. Surfaces, gradients and distances can vary across the countryside around Marrakech, so the final programme should be chosen after reviewing the experience and ability of everyone in your group.",
  },
  {
    q: "Where does the tour start?",
    a: "Marrakech is the proposed starting point. The exact meeting location and any transfer arrangements must be confirmed in your personalised proposal.",
  },
  {
    q: "Which areas will we explore?",
    a: "The tour focuses on selected countryside routes around Marrakech. Exact villages, rural tracks and daily route locations depend on your group's needs, local conditions and the programme agreed before departure.",
  },
  {
    q: "How far will we cycle each day?",
    a: "Daily distances have not been fixed on this page. They will depend on the selected routes, the ages and abilities of the riders and the agreed pace. Distances for all three days will be discussed during trip planning.",
  },
  {
    q: "How much time will we spend cycling each day?",
    a: "Riding duration depends on the route, the group's ability and the number of breaks. Your planned schedule and approximate riding times will be discussed before booking.",
  },
  {
    q: "Is accommodation included?",
    a: "Accommodation arrangements depend on your selected programme and final proposal. The number of nights, accommodation type and whether they are included must be confirmed before booking.",
  },
  {
    q: "Are bicycles available for children?",
    a: "Bicycle availability and children's sizes need to be confirmed before booking. Please provide each rider's height or approximate bicycle size so suitable equipment can be discussed.",
  },
  {
    q: "Are helmets included?",
    a: "Helmet availability and inclusion depend on the equipment arrangements confirmed in your proposal. Every rider should have a correctly fitting helmet suitable for the selected cycling routes.",
  },
  {
    q: "Are transfers from Marrakech included?",
    a: "Transport arrangements depend on your selected programme and final proposal. Mention your accommodation location and transfer needs when enquiring so the available options can be discussed.",
  },
  {
    q: "Are meals included during the tour?",
    a: "Meals and refreshments depend on the arrangements confirmed in your proposal. Check your personalised itinerary for the meals included and any opportunities to arrange additional refreshments.",
  },
  {
    q: "What is the best season for family cycling near Marrakech?",
    a: "Spring and autumn can offer pleasant conditions for cycling in the region. Weather and temperatures vary throughout the year, so routes and departure times should be checked before the trip.",
  },
  {
    q: "Can we organise a private tour just for our family?",
    a: "The programme can be discussed as a private family experience. Share your preferred dates, group size, riders' ages and cycling experience so the route and arrangements can be planned around your group.",
  },
  {
    q: "What should we bring for three days of family cycling?",
    a: "Bring a correctly fitting helmet, comfortable cycling clothing, gloves, suitable footwear, water and sun protection for every rider. Pack personal overnight essentials if your confirmed programme includes accommodation.",
  },
];

const relatedTours = [
  {
    category: "FAMILY CYCLING",
    title: "Family E-Bike & MTB Adventure – 2 Days",
    text: "Enjoy a family cycling escape with selected valley routes and scenic countryside around the Ouirgane area.",
    image: "/images/ouirgane-valley-ebike-tour.jpg",
    href: "/cycling-trips/trip/family-e-bike-mtb-adventure-2-day",
  },
  {
    category: "FAMILY CYCLING",
    title: "Four-Day Family Atlas Explorer",
    text: "Discover more of Morocco on a longer family cycling journey through selected mountain and valley landscapes.",
    image: "/images/atlas-berber-valley-bike.JPG",
    href: "/cycling-trips/trip/four-day-family-atlas-explorer-4-day",
  },
  {
    category: "E-MTB ADVENTURE",
    title: "Marrakech E-MTB Tour",
    text: "Explore selected routes beyond Marrakech on a guided electric mountain-bike adventure.",
    image: "/images/e-mtb-tour-from-marrakech.jpg",
    href: "/cycling-trips/e-mtb",
  },
];

export default function MarrakechCountrysideFamilyCyclingPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Family cycling group ride in the countryside around Marrakech, Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · MARRAKECH COUNTRYSIDE · FAMILY CYCLING · PRIVATE · 3 DAYS</span>
            <h1>Marrakech Countryside Family Cycling</h1>
            <p className="at-landscape-lead">3 days of cycling through Countryside around Marrakech, Morocco.</p>
            <p className="at-hero-description">
            Discover the countryside around Marrakech
            on a relaxed three-day family cycling journey.
            Ride quiet rural tracks, pass traditional villages
            and enjoy open landscapes beyond the city,
            with a programme planned around your family's
            ages, confidence and riding experience.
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
          <h2>Marrakech Countryside Family Cycling</h2>
          <div className="at-trip-proof"><span>Countryside around Marrakech, Morocco</span>
              <span>Family-friendly countryside routes</span>
              <span>Private family adventure</span></div>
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
                <div><span>Destination</span><strong>Countryside around Marrakech, Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>3 days</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Adapted to the family and selected route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Family-friendly countryside routes</strong></div>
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
              Marrakech Countryside Family Cycling is a three-day
              journey for families who want to explore
              the rural landscapes beyond the city together.
              Enjoy selected countryside tracks and village
              surroundings at a pace suited to your group.
            </p>
<p className="at-copy">
              Discover selected rural tracks,
              open landscapes and traditional
              villages while enjoying the quieter
              countryside surrounding Marrakech.
            </p>
<p className="at-copy">
              All three days' routes, distances,
              riding durations, accommodation,
              meeting point and transfer
              arrangements will be discussed
              and confirmed after we
              understand your group's
              experience and needs.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Marrakech Countryside Family Cycling"} destination={"Countryside around Marrakech, Morocco"} cyclingType={"Mixed Cycling Tour"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">THREE DAYS IN THE MARRAKECH COUNTRYSIDE</span>
              <h2 className="at-heading">Marrakech Countryside Family Cycling Itinerary</h2>
            </div>
            <p>
              Three days of family cycling
              through selected
              rural landscapes around Marrakech. Daily
              routes, distances and riding
              durations are confirmed
              during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines the
            proposed structure of the
            three-day family adventure. The exact
            routes, distances, riding times,
            accommodation, meeting point,
            finishing point and transfer
            arrangements depend on the
            final programme agreed with
            your group and the riding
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
              <h2 className="at-heading">What Is Included in Your Marrakech Countryside Family Cycling?</h2>
            </div>
            <p>
              Final inclusions are confirmed
              in your booking proposal.
              Check your personalised itinerary
              for guiding, bicycles, equipment,
              accommodation, transport
              and meals included in your
              three-day experience.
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
              about Marrakech Countryside Family Cycling. Contact
              our team if you need more
              details before planning
              your three-day cycling trip.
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
          <img src={images.final} alt="Family cycling adventure in Morocco's countryside around Marrakech" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR FAMILY COUNTRYSIDE ADVENTURE STARTS HERE</span>
          <h2>Ready to Plan Your Marrakech Countryside Family Cycling?</h2>
          <p>
            Tell us your preferred dates,
            group size, riders' experience
            and cycling experience.
            We can discuss suitable routes,
            daily riding durations,
            equipment, accommodation
            and transfers for your
            three-day family cycling adventure in the countryside around Marrakech.
          </p>
          <a className="at-button" href="/contact">Plan Your Marrakech Countryside Family Cycling <span>→</span></a>
        </div>
      </section>

      {/* CONTACT ENQUIRY FORM */}
      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Village and Mountain Bike Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to explore
              Morocco by bike, from short family
              cycling escapes around Marrakech
              to longer journeys in the Atlas
              and guided mountain-bike adventures.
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
              rural valleys and unforgettable landscapes with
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20marrakech%20countryside%20family%20cycling%203%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}