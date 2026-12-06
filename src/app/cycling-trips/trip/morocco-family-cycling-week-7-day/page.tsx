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
  title: "Morocco Family Cycling Week – 7 Days | Mountain Bike Morocco",
  description:
    "Enjoy a 7-day family cycling holiday in Morocco, combining Atlas mountain scenery, valley tracks, countryside routes and traditional villages. The guided programme is planned around your family's ages and riding experience.",
  alternates: {
    canonical: "/cycling-trips/trip/morocco-family-cycling-week-7-day",
  },
};

const images = {
  hero: "/images/morocco-group-cycling-adventure.jpg",
  overview: "/images/mountain-biking-holiday-morocco.jpeg",
  mountains: "/images/atlas-mountains-cycling-expedition.jpg",
  road: "/images/atlas-valley-cycling-morocco.jpg",
  village: "/images/morocco-berbre-villages.jpg",
  valley: "/images/ouirgane-valley-ebike-tour.jpg",
  cycling: "/images/group-cycling-tour-morocco.jpg",
  final: "/images/cycling-holiday-trip-from-marrakech.jpg",
};

const facts = [
  ["Duration", "7 days / 6 nights, subject to confirmed arrangements"],
  ["Destination", "Atlas Mountains and Marrakech countryside, Morocco"],
  ["Starting point", "Marrakech – exact meeting point to be confirmed"],
  ["Cycling style", "Family mountain biking and scenic countryside riding"],
  ["Difficulty", "Adapted to the family's experience and selected routes"],
  ["Experience", "Confident bicycle riders; off-road ability discussed before booking"],
  ["Tour format", "Guided family cycling holiday"],
  ["Accommodation", "As confirmed in your personalised trip proposal"],
  ["Best season", "Spring and autumn, subject to local conditions"],
];

const highlights = [
  {
    number: "01",
    title: "A Full Week of Family Cycling in Morocco",
    text: "Enjoy seven days to discover Morocco by bike, combining selected Atlas routes, valley scenery and countryside riding. The programme leaves room for family breaks and time to experience the places along the way.",
  },
  {
    number: "02",
    title: "A Journey Planned Around Every Rider",
    text: "Share the ages, heights, confidence and cycling experience of everyone joining. The route choices, daily distances and pace can then be discussed with the team to create a suitable programme for your family.",
  },
  {
    number: "03",
    title: "Atlas Mountains, Valleys and Villages",
    text: "Discover changing landscapes, mountain views and traditional village surroundings on selected routes. Exact riding areas and stops depend on the agreed itinerary and local conditions during your week.",
  },
  {
    number: "04",
    title: "More Time to Explore Together",
    text: "The seven-day format offers more flexibility than a short break, with time for riding, scenic pauses and relaxed moments together. Your guide will discuss suitable options for the group's ability and energy.",
  },
];

const beyondTrail = [
  {
    title: "The Atlas Mountain Landscape",
    text: "Discover the varied scenery of Morocco's Atlas region, from mountain slopes and open landscapes to quiet valley views. The exact riding areas are selected according to your family's experience and the conditions during your trip.",
  },
  {
    title: "Traditional Village Encounters",
    text: "Selected routes may pass through or near traditional villages, offering a glimpse of local architecture and everyday life. Stops are planned respectfully and according to the route agreed with your guide.",
  },
  {
    title: "Countryside Beyond Marrakech",
    text: "Include selected countryside riding around the Marrakech region where suitable for your programme. The route can be discussed in advance to balance scenic cycling with the group's preferred pace.",
  },
  {
    title: "Seven Days to Enjoy Together",
    text: "A week-long journey creates space for cycling and discovery without making every day feel rushed. Daily stages, distances and riding times are agreed during trip planning rather than fixed before your family's needs are known.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrive in Marrakech – Meet Your Family Cycling Team",
    location: "Marrakech – meeting point and onward arrangements to be confirmed",
    distance: "≈ 15–29 km",
    elevation: "≈ 170–570 m", riding: "Arrival, bicycle setup and introductory ride if scheduled",
    image: "/images/group-cycling-atlas-mountains.jpg",
    text: "Meet your team at the agreed point in Marrakech and review the seven-day family cycling programme. Check each rider's bicycle, equipment and comfort before the journey begins. Depending on your arrival time and the confirmed arrangements, there may be an opportunity for a short introductory ride or time to settle in before the first full cycling day. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet your guide and review the week's programme",
      "Confirm the group's ages, riding experience and expectations",
      "Check bicycle sizing, brakes, tyres, helmets and personal equipment",
      "Review transport and accommodation arrangements",
      "Enjoy a short introductory ride if timing and the programme allow",
    ],
  },
  {
    day: "02",
    title: "Into the Atlas – First Family Cycling Routes",
    location: "Atlas region – selected family-suitable routes",
    distance: "≈ 18–32 km",
    elevation: "≈ 250–650 m", riding: "Scenic introductory cycling stage",
    image: "/images/morocco-cycling-adventure.jpg",
    text: "Begin your riding week on selected routes in the Atlas region. Your guide will choose a suitable stage after reviewing the group's confidence and the local conditions. The aim is to help everyone settle into the rhythm of the holiday, with time for warm-up riding, refreshments and scenic stops. The exact distance and climbing will be confirmed once the route is agreed. Settle into the rhythm of the route and use the first climb to find a steady pace. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's route and conditions with your guide",
      "Start with a relaxed warm-up on suitable terrain",
      "Ride at a pace appropriate to the least experienced family member",
      "Pause for water, photographs and refreshments",
      "Return to the confirmed overnight location",
    ],
  },
  {
    day: "03",
    title: "Valley Tracks and Traditional Villages",
    location: "Atlas valleys – selected village and countryside routes",
    distance: "≈ 21–35 km",
    elevation: "≈ 330–730 m", riding: "Scenic valley and village cycling",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    text: "Continue through selected valley landscapes, with the possibility of riding near traditional village communities depending on the agreed route. Your guide will adapt the stage to the family's ability and energy, allowing time to appreciate the surroundings rather than rushing between sections. Surface, gradient and distance depend on the final route plan. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Set out on a selected valley route",
      "Explore village surroundings where appropriate",
      "Pause at suitable viewpoints and rest locations",
      "Keep the route and pace matched to the family",
      "Review the next day's plan with your guide",
    ],
  },
  {
    day: "04",
    title: "A Further Day Exploring the Atlas Mountains",
    location: "Atlas region – route selected for the family's ability",
    distance: "≈ 15–29 km",
    elevation: "≈ 170–570 m", riding: "Mountain and countryside cycling",
    image: "/images/berber-villages-cycling-expeditions.jpg",
    text: "Enjoy another day discovering the Atlas by bike. Depending on the agreed itinerary, the ride may introduce a different landscape or riding character from the previous stages. Your guide will consider how everyone is feeling and select a suitable route, with options for breaks and adjustments where practical. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Check the group's energy and equipment before departure",
      "Explore another selected section of Atlas terrain",
      "Enjoy scenic pauses and refreshments along the way",
      "Discuss route variations with your guide where suitable",
      "Return to the confirmed overnight location",
    ],
  },
  {
    day: "05",
    title: "Countryside Cycling Around the Marrakech Region",
    location: "Marrakech countryside – exact area to be confirmed",
    distance: "≈ 18–32 km",
    elevation: "≈ 250–650 m", riding: "Family-friendly countryside ride, subject to route selection",
    image: "/images/biking-in-morocco.jpg",
    text: "Continue the week with a change of scenery on selected countryside routes in the Marrakech region, if included in the final programme. Your guide will discuss the terrain and distance in advance so the day remains suitable for the whole family. Enjoy time outdoors, relaxed stops and a different perspective on the landscapes surrounding the city. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Travel to the agreed starting point if required",
      "Ride a selected countryside route at a comfortable pace",
      "Enjoy breaks and opportunities to appreciate the landscape",
      "Adapt the stage to the family's ability and energy",
      "Confirm the following day's arrangements with your guide",
    ],
  },
  {
    day: "06",
    title: "A Final Full Day of Family Cycling and Discovery",
    location: "Selected Atlas or Marrakech countryside route",
    distance: "≈ 21–35 km",
    elevation: "≈ 330–730 m", riding: "Tailored cycling stage with optional route variations",
    image: "/images/atlas-cycling-adventure.jpg",
    text: "Make the most of your final full cycling day with a route selected around the group's experience and preferences. Depending on the agreed programme, this may revisit a favourite riding area or introduce another suitable landscape. Allow time for family photographs, breaks and a relaxed finish to the main riding programme. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the route and local conditions with your guide",
      "Choose a suitable stage for the family's current energy",
      "Enjoy the final full day of guided cycling",
      "Pause for photographs and refreshments",
      "Prepare bicycles and belongings for departure day",
    ],
  },
  {
    day: "07",
    title: "Breakfast and Departure from Marrakech",
    location: "Marrakech – final meeting point to be confirmed",
    distance: "0 km",
    elevation: "0 m", riding: "Departure day",
    image: "/images/cycling-tour-from-marrakech.jpg",
    text: "Enjoy breakfast and complete the final arrangements for your departure. If your travel schedule and the confirmed programme allow, a short optional ride may be discussed in advance. Return any hired bicycles and equipment, then use the transport arrangements confirmed in your proposal for your onward journey. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Enjoy breakfast and review departure timing",
      "Return hired bicycles and equipment where applicable",
      "Check personal belongings before leaving",
      "Transfer to the agreed departure point if included",
      "Complete your Morocco Family Cycling Week",
    ],
  },
];

const inclusions = [
  "Seven-day family cycling programme planning",
  "Route planning based on family ages and riding experience",
  "Local cycling guide as specified in your proposal",
  "Selected Atlas and countryside routes as agreed",
  "Accommodation only when specified in your proposal",
  "Bicycle rental if specifically included",
  "Helmets and protective equipment only when confirmed",
  "Transfers from Marrakech if specified in your proposal",
  "Meals and refreshments only when listed in your proposal",
  "On-route support only as detailed in your confirmed arrangements",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Bicycles unless included in your proposal",
  "Personal cycling clothing, shoes and equipment",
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
    text: "Tell us the ages, heights, cycling experience and confidence level of everyone joining. Mention previous off-road riding and any concerns so the route plan can be discussed realistically for the whole family.",
  },
  {
    title: "Choose Suitable Bicycles",
    text: "Bicycles should be correctly sized and mechanically sound, with reliable brakes, suitable tyres and gearing for the selected terrain. Discuss rental options, children's sizes and any e-bike requirements before booking.",
  },
  {
    title: "Bring Essential Riding Equipment",
    text: "Bring a correctly fitting helmet for every rider, gloves, comfortable cycling clothing, suitable footwear, water bottles and personal sun protection. Confirm any additional protective equipment with your guide before departure.",
  },
  {
    title: "Pack for a Seven-Day Holiday",
    text: "Prepare practical riding and evening clothing for changing conditions, along with a light extra layer, personal essentials and any items your family needs during the week. Confirm luggage arrangements and what is provided before travelling.",
  },
];

const faqs = [
  {
    q: "How long is the Morocco Family Cycling Week?",
    a: "The holiday is planned as a seven-day family cycling programme. The number of nights, daily routes, riding duration, meeting arrangements and finishing logistics will be confirmed in your personalised proposal.",
  },
  {
    q: "Is this cycling week suitable for children?",
    a: "Suitability depends on each child's age, height, bicycle skills, off-road confidence and the routes selected. Share the details of every rider so the team can discuss appropriate terrain and support before confirming the trip.",
  },
  {
    q: "What age do children need to be to join?",
    a: "A fixed minimum age has not been specified for this tour. The appropriate age depends on a child's cycling ability, confidence, bicycle fit and the character of the agreed routes. Please provide the ages of everyone joining.",
  },
  {
    q: "Do we need previous mountain-biking experience?",
    a: "All participants should be confident bicycle riders. Previous off-road experience is useful if the agreed programme includes unpaved mountain tracks. The required level depends on the final route, so discuss each rider's experience before booking.",
  },
  {
    q: "How difficult are the routes?",
    a: "Difficulty is planned around the family's ability and the selected routes. The week may include different surfaces and gradients, so route choices and daily distances must be agreed after reviewing the group's experience.",
  },
  {
    q: "Where does the tour start and finish?",
    a: "Marrakech is the proposed meeting and departure point. The exact meeting location, start time, finishing point and transfer arrangements must be confirmed in your personalised proposal.",
  },
  {
    q: "Which areas of Morocco will we explore?",
    a: "The programme focuses on selected Atlas mountain, valley and Marrakech countryside routes. Exact areas, villages and tracks depend on your family's needs, local conditions and the programme agreed before departure.",
  },
  {
    q: "How far will we cycle each day?",
    a: "Daily distances are not fixed on this page. They depend on the selected routes, climbing, trail conditions and the abilities of the riders. Approximate distance and riding time for each day will be discussed during trip planning.",
  },
  {
    q: "Can we book the cycling week for our family only?",
    a: "Share your preferred dates, group size, riders' ages and cycling experience so the team can discuss a private programme and arrangements around your family.",
  },
  {
    q: "Are accommodation, meals and bicycle hire included?",
    a: "These services depend on the package confirmed for your dates. Your personalised proposal will list exactly what is included, such as accommodation, meals, bicycle hire, equipment and transfers.",
  },
];

const relatedTours = [
  {
    category: "FAMILY CYCLING",
    title: "Four-Day Family Atlas Explorer",
    text: "Explore the Atlas together on a shorter family mountain and valley cycling journey.",
    image: "/images/atlas-berber-valley-bike.JPG",
    href: "/cycling-trips/trip/four-day-family-atlas-explorer-4-day",
  },
  {
    category: "FAMILY CYCLING",
    title: "Marrakech Countryside Family Cycling – 3 Days",
    text: "Discover countryside routes and family-friendly cycling landscapes beyond Marrakech.",
    image: "/images/morocco-berber-valley.jpg",
    href: "/cycling-trips/trip/marrakech-countryside-family-cycling-3-day",
  },
  {
    category: "FAMILY CYCLING",
    title: "High Atlas Family Adventure – 5 Days",
    text: "Spend five days exploring selected Atlas mountain routes, valleys and traditional villages.",
    image: "/images/Explore-Atlas-Mountains-by-bike.jpg",
    href: "/cycling-trips/trip/high-atlas-family-adventure-5-day",
  },
];

export default function MoroccoFamilyCyclingWeekPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Family cycling adventure in Morocco’s Atlas Mountains and countryside" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · ATLAS MOUNTAINS · FAMILY CYCLING · 7 DAYS</span>
            <h1>Morocco Family Cycling Week</h1>
            <p className="at-landscape-lead">7 days of cycling through Atlas Mountains and Marrakech countryside, Morocco.</p>
            <p className="at-hero-description">
            Discover Morocco’s Atlas Mountains on a seven-day family cycling adventure.
            Explore mountain scenery, valley tracks and traditional villages
            with a guided programme planned around your family’s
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
        <div className="at-trip-duration" aria-label="7 Days">
          <strong>7</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Morocco Family Cycling Week</h2>
          <div className="at-trip-proof"><span>Atlas Mountains and Marrakech countryside, Morocco</span>
              <span>Family mountain biking and scenic countryside riding</span>
              <span>Guided family cycling holiday</span></div>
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
                <div><span>Destination</span><strong>Atlas Mountains and Marrakech countryside, Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>7 days / 6 nights, subject to confirmed arrangements</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Family mountain biking and scenic countryside riding</strong></div>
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
              Morocco Family Cycling Week is a seven-day
              journey for families who want to explore
              the mountain landscapes beyond the city together.
              Ride selected mountain trails and explore valley and village landscapes at a pace suited to your group.
            </p>
<p className="at-copy">
              Discover selected mountain trails, open landscapes and traditional villages while enjoying the varied scenery of the Atlas region.
            </p>
<p className="at-copy">
              All seven days’ routes, distances, riding durations, accommodation, meeting point and transfer arrangements will be discussed and confirmed after we understand your group’s experience and needs.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Morocco Family Cycling Week"} destination={"Atlas Mountains and Marrakech countryside, Morocco"} cyclingType={"Mountain Bike"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">SEVEN DAYS IN MOROCCO</span>
              <h2 className="at-heading">Morocco Family Cycling Week Itinerary</h2>
            </div>
            <p>
              Seven days of family cycling through selected Atlas mountain and countryside landscapes. Daily routes, distances and riding durations are confirmed during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines the proposed structure of the seven-day family cycling holiday. Exact routes, distances, riding times, accommodation, meeting point, finishing point and transfer arrangements depend on the final programme agreed with your group and the riding experience of everyone joining.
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
              <h2 className="at-heading">What Is Included in Your Morocco Family Cycling Week?</h2>
            </div>
            <p>
              Final inclusions are confirmed
              in your booking proposal.
              Check your personalised itinerary
              for guiding, bicycles, equipment,
              accommodation, transport
              and meals included in your
              seven-day experience.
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
              about Morocco Family Cycling Week. Contact
              our team if you need more
              details before planning
              your seven-day family cycling holiday.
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
          <img src={images.final} alt="Family cycling adventure in Morocco's Atlas Mountains" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR MOROCCO FAMILY CYCLING WEEK STARTS HERE</span>
          <h2>Ready to Plan Your Morocco Family Cycling Week?</h2>
          <p>
            Tell us your preferred dates,
            group size, riders' experience
            and cycling experience.
            We can discuss suitable routes,
            daily riding durations,
            equipment, accommodation
            and transfers for your
            seven-day family cycling holiday in the Atlas Mountains and Marrakech countryside.
          </p>
          <a className="at-button" href="/contact">Plan Your Morocco Family Cycling Week <span>→</span></a>
        </div>
      </section>

      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Village and Mountain Bike Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to explore
              Morocco by bike, from shorter family cycling escapes to longer private mountain-bike journeys in the Atlas and other regions of Morocco.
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
              Discover Morocco by bike. Explore the Atlas Mountains and Marrakech countryside,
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20morocco%20family%20cycling%20week%207%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}