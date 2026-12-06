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
  title: "Luxury Family Cycling Holiday – 6 Days | Mountain Bike Morocco",
  description:
    "Enjoy a 6-day private luxury family cycling holiday in Morocco. Discover scenic Atlas Mountain routes, traditional villages and relaxed cycling experiences with a programme adapted to your family.",
  alternates: {
    canonical:
      "/cycling-trips/trip/luxury-family-cycling-holiday-6-day",
  },
};

const images = {
  hero: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  overview: "/images/atlas-berber-valley-bike.JPG",
  mountains: "/images/atlas-mountains-cycling-expedition.jpg",
  road: "/images/atlas-mountains-road-cycling-tour.jpg",
  village: "/images/morocco-berber-valley.jpg",
  valley: "/images/adventure-road-cycling-morocco.jpg",
  cycling: "/images/road-cycling-tour-morocco.jpg",
  final: "/images/atlas-cycling-adventure.jpg",
};

const facts = [
  ["Duration", "6 days"],
  ["Destination", "Morocco"],
  ["Region", "Atlas Mountains and selected regions"],
  ["Starting point", "To be confirmed"],
  ["Cycling style", "Family-friendly cycling"],
  ["Difficulty", "Adapted to family members"],
  ["Experience", "Families and mixed abilities"],
  ["Tour format", "Private luxury family holiday"],
  ["Best season", "Spring and autumn, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "A Private Family Cycling Holiday",
    text: "Enjoy six days discovering Morocco together on a private cycling holiday planned around your family's ages, experience, interests and preferred pace.",
  },
  {
    number: "02",
    title: "Scenic Atlas Mountain Landscapes",
    text: "Explore selected routes through beautiful mountain scenery, peaceful valleys and traditional villages, with daily cycling adapted to your family.",
  },
  {
    number: "03",
    title: "Cycling for Different Abilities",
    text: "Create a flexible programme with manageable rides, suitable breaks and route choices that take account of the experience and comfort of each family member.",
  },
  {
    number: "04",
    title: "Comfort and Family Time",
    text: "Discuss boutique or luxury accommodation, private transfers, family room arrangements and additional services to create a comfortable holiday.",
  },
];

const beyondTrail = [
  {
    title: "Atlas Mountain Landscapes",
    text: "Discover the changing scenery of Morocco's mountain regions, from green valleys to dramatic mountain views.",
  },
  {
    title: "Traditional Berber Villages",
    text: "Experience the character of rural Atlas communities and discover traditional settlements along selected routes.",
  },
  {
    title: "Local Culture",
    text: "Enjoy opportunities to discover Moroccan hospitality, local traditions and the everyday life of mountain communities.",
  },
  {
    title: "Time Together",
    text: "Balance family cycling with opportunities to relax, explore and enjoy the destinations included in your holiday.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Morocco and Family Welcome",
    location: "Agreed arrival destination – Morocco",
    distance: "≈ 15–29 km",
    elevation: "≈ 170–570 m", riding: "Arrival and optional introductory cycling",
    image: images.overview,
    text: "Arrive in Morocco and begin your private family cycling holiday. Meet the local team, review the programme and discuss the cycling experience and preferences of each family member. Allow time to settle into the confirmed accommodation and prepare bicycles and equipment. If your arrival schedule and local conditions permit, an easy introductory ride can be arranged. The meeting point, transfer arrangements and overnight accommodation will be confirmed in your personalised itinerary. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet the team at the agreed arrival point",
      "Review the six-day family holiday programme",
      "Discuss the ages and cycling experience of participants",
      "Check bicycles and personal equipment",
      "Review the selected routes and local conditions",
      "Arrange an introductory ride if agreed",
      "Settle into the confirmed accommodation",
      "Enjoy your first evening in Morocco",
    ],
  },
  {
    day: "02",
    title: "Family Cycling Through the Atlas Foothills",
    location: "Atlas foothills – selected family route",
    distance: "≈ 18–32 km",
    elevation: "≈ 250–650 m", riding: "Easy to moderate family cycling",
    image: images.road,
    text: "Start your cycling adventure with a selected route through the Atlas foothills. The day's ride is planned around the youngest and least experienced members of the family, with a comfortable pace and suitable opportunities to stop and enjoy the scenery. Discover the surrounding countryside and enjoy your first full day together on the bicycle. The route, distance, surface and elevation will be confirmed according to your family's needs and local conditions. Settle into the rhythm of the route and use the first climb to find a steady pace. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's family cycling route",
      "Prepare bicycles and safety equipment",
      "Begin the selected introductory ride",
      "Discover the scenery of the Atlas foothills",
      "Include suitable rest and refreshment stops",
      "Adjust the pace to the family",
      "Complete the agreed cycling route",
      "Return to the confirmed accommodation",
    ],
  },
  {
    day: "03",
    title: "Discover Mountain Villages and Scenic Valleys",
    location: "Selected Atlas valley – Morocco",
    distance: "≈ 21–35 km",
    elevation: "≈ 330–730 m", riding: "Scenic family cycling",
    image: images.village,
    text: "Continue your family adventure through selected mountain landscapes and traditional villages. This day combines cycling with opportunities to discover the countryside and enjoy the character of the Atlas region. The route can be adapted to the ages and abilities of your family, with time for photographs, refreshments and breaks along the way. Exact locations and cycling arrangements will be confirmed in your holiday itinerary. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Prepare for a scenic family cycling day",
      "Ride through the selected countryside route",
      "Discover traditional mountain settlements",
      "Enjoy the surrounding Atlas landscapes",
      "Include regular family-friendly breaks",
      "Allow time for photographs and exploration",
      "Complete the planned cycling experience",
      "Enjoy a relaxed evening",
    ],
  },
  {
    day: "04",
    title: "A Relaxed Day of Cycling and Discovery",
    location: "Selected mountain and countryside region",
    distance: "≈ 15–29 km",
    elevation: "≈ 170–570 m", riding: "Easy cycling or alternative family activities",
    image: images.valley,
    text: "Enjoy a more flexible day during your family holiday. Depending on your preferences, the programme can include an easier cycling route, additional time to explore the surrounding area or a day with less riding. This is an opportunity to enjoy Morocco at a relaxed pace while keeping the experience suitable for everyone. The final activities and arrangements will depend on your family's interests and the services agreed for your holiday. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Discuss the family's preferred activities",
      "Choose the agreed cycling or rest programme",
      "Enjoy an easier ride if included",
      "Discover the surrounding countryside",
      "Allow time for relaxation",
      "Enjoy family time away from the bicycle",
      "Prepare equipment for the next day",
      "Review the following day's arrangements",
    ],
  },
  {
    day: "05",
    title: "A Memorable Family Cycling Adventure",
    location: "Selected Atlas cycling region – Morocco",
    distance: "≈ 18–32 km",
    elevation: "≈ 250–650 m", riding: "Family cycling adapted to ability",
    image: images.cycling,
    text: "Enjoy another day discovering Morocco together by bicycle. The selected route can include beautiful countryside, mountain scenery and opportunities to experience the local character of the region. The distance and terrain will be chosen with the family's comfort and cycling experience in mind. There will be time for suitable breaks and opportunities to enjoy the surroundings before returning to your accommodation. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the final full-day cycling route",
      "Prepare bicycles and personal equipment",
      "Begin the selected family cycling experience",
      "Discover more of the Atlas countryside",
      "Include suitable breaks and refreshments",
      "Adapt the riding pace to everyone",
      "Complete the agreed route",
      "Enjoy your final full evening together",
    ],
  },
  {
    day: "06",
    title: "Final Morning and Departure from Morocco",
    location: "Agreed departure destination – Morocco",
    distance: "0 km",
    elevation: "0 m", riding: "Departure and transfer arrangements",
    image: images.final,
    text: "Enjoy a relaxed final morning and breakfast according to your departure schedule and confirmed accommodation arrangements. Complete your check-out and meet your agreed transfer if included in your proposal. Your six-day luxury family cycling holiday comes to an end after a memorable experience discovering Morocco's landscapes, villages and cycling routes together. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Enjoy your final morning in Morocco",
      "Complete accommodation check-out",
      "Review departure arrangements",
      "Meet the agreed transfer if included",
      "Travel to the confirmed departure point",
      "Complete your six-day family holiday",
    ],
  },
];

const inclusions = [
  "Six-day private family holiday programme planning",
  "Route planning adapted to family members",
  "Local cycling support as agreed in your itinerary",
  "Luxury or boutique accommodation only when specifically included",
  "Family room arrangements when confirmed",
  "Bicycle rental if specifically included",
  "Transfers specified in your final proposal",
  "Support vehicle if explicitly included",
  "Meals and refreshments only when listed",
  "Additional family activities if agreed",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Bicycles unless included in your proposal",
  "Personal cycling equipment and clothing",
  "Accommodation unless specifically included",
  "Meals and drinks not specified in your itinerary",
  "Personal expenses and tips",
  "Additional accommodation or nights",
  "Optional activities not listed in your proposal",
  "Services not specifically confirmed in your booking",
];

const preparation = [
  {
    title: "Choose Suitable Cycling Equipment",
    text: "Bring bicycles in good mechanical condition and suitable for the confirmed routes. Helmets are essential for all cycling participants. Rental options can be discussed when planning your holiday.",
  },
  {
    title: "Consider Every Family Member",
    text: "Share the ages, cycling experience and confidence levels of everyone travelling. This helps determine suitable routes, daily riding times and the right balance between cycling and other activities.",
  },
  {
    title: "Pack for Mountain Weather",
    text: "Mountain conditions can change during the day. Bring comfortable cycling clothing, layers, a light jacket, sun protection, gloves and appropriate footwear for each family member.",
  },
  {
    title: "Keep the Holiday Flexible",
    text: "A family cycling holiday should be enjoyable for everyone. Allow time for breaks, refreshments and discovering the surroundings rather than focusing only on cycling distance.",
  },
];

const faqs = [
  {
    q: "How long is the Luxury Family Cycling Holiday?",
    a: "The holiday is planned as a six-day private family cycling experience in Morocco, combining selected cycling routes with the travel and accommodation arrangements confirmed for your family.",
  },
  {
    q: "Is this a private family cycling holiday?",
    a: "Yes. The holiday is designed to be arranged privately for your family. Your preferred dates, group size, ages, cycling experience and travel arrangements will be discussed during planning.",
  },
  {
    q: "Where does the family cycling holiday take place?",
    a: "The programme can be planned around selected regions of Morocco, including the Atlas Mountains and surrounding countryside. Exact locations and routes will be confirmed in your personalised itinerary.",
  },
  {
    q: "Is the holiday suitable for children?",
    a: "Suitability depends on the children's ages, cycling ability, confidence and the routes selected. Please share the ages and cycling experience of everyone in your family so an appropriate programme can be discussed.",
  },
  {
    q: "Do all family members need to be experienced cyclists?",
    a: "No. The programme can be discussed around different levels of cycling experience. Route selection, daily riding time and the balance between cycling and other activities will depend on the needs of your family.",
  },
  {
    q: "How far will we cycle each day?",
    a: "Daily distances are not fixed on this page. They will depend on the ages and abilities of your family, selected routes, terrain and local conditions. Exact details will be confirmed in your itinerary.",
  },
  {
    q: "Can the cycling routes be adapted for children?",
    a: "Route planning can take children's ages, confidence and cycling experience into account. The final routes must also be checked for terrain, traffic, weather and suitability before the holiday.",
  },
  {
    q: "Can some family members choose not to cycle?",
    a: "Alternative arrangements can be discussed when planning your holiday. Any activities, transport or additional services for non-cycling family members must be agreed and confirmed in your proposal.",
  },
  {
    q: "Is luxury accommodation included?",
    a: "Accommodation depends on the package agreed for your family. The accommodation category, room arrangements, included nights and meal basis will be specified in your final proposal.",
  },
  {
    q: "Are family rooms available?",
    a: "Family room arrangements can be discussed according to your group size and accommodation preferences. Availability and room configurations must be confirmed before booking.",
  },
  {
    q: "Are bicycles included in the holiday?",
    a: "Bicycle rental is not automatically included. You can discuss bringing your own bicycles or arranging suitable rentals. Availability, specifications and costs will be confirmed separately.",
  },
  {
    q: "Are helmets provided for children?",
    a: "Helmet availability and sizes should be confirmed when arranging bicycle rental. We recommend confirming suitable helmets for every participant before travelling.",
  },
  {
    q: "Are meals included?",
    a: "Meals and refreshments depend on the package agreed for your holiday. Included breakfasts, lunches, dinners and other refreshments will be listed in your final itinerary.",
  },
  {
    q: "Is a support vehicle available?",
    a: "A support vehicle can be discussed as part of your family holiday arrangements. Availability, operating schedule, passenger capacity and costs must be confirmed in your proposal.",
  },
  {
    q: "Where does the holiday start and finish?",
    a: "The meeting point and departure destination will be confirmed in your trip proposal. Transfers from Marrakech or another agreed location can be discussed during planning.",
  },
  {
    q: "What is the best season for a family cycling holiday in Morocco?",
    a: "Spring and autumn can offer suitable conditions for cycling in many parts of Morocco. Temperatures and weather vary by region and altitude, so the final route selection should take local conditions into account.",
  },
  {
    q: "What should we bring?",
    a: "Bring suitable cycling clothing, helmets, comfortable shoes, water bottles, sun protection and light layers. Children should have appropriately sized equipment and clothing for the selected routes and weather.",
  },
];

const relatedTours = [
  {
    category: "FAMILY CYCLING",
    title: "Cycling Tour from Marrakech",
    text: "Discover the countryside around Marrakech on a cycling experience planned around your preferred pace.",
    image: "/images/cycling-tour-from-marrakech.jpg",
    href: "/cycling-trips/trip/cycling-tour-from-marrakech",
  },
  {
    category: "ROAD CYCLING",
    title: "High Atlas Luxury Cycling Escape",
    text: "Enjoy a private cycling escape through selected mountain roads and landscapes of the High Atlas.",
    image: "/images/atlas-mountains-road-cycling-tour.jpg",
    href: "/cycling-trips/trip/high-atlas-luxury-cycling-escape-5-day",
  },
  {
    category: "ROAD CYCLING",
    title: "Private Morocco Road Cycling Holiday",
    text: "Discover Morocco on a private road cycling holiday planned around your group and preferred routes.",
    image: "/images/road-cycling-holiday-morocco.jpg",
    href: "/cycling-trips/trip/private-morocco-road-cycling-holiday-7-day",
  },
];

export default function LuxuryFamilyCyclingHoliday6DaysPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Family cycling holiday in the Atlas Mountains of Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · ATLAS MOUNTAINS · PRIVATE FAMILY HOLIDAY · 6 DAYS</span>
            <h1>Luxury Family Cycling Holiday</h1>
            <p className="at-landscape-lead">6 days of cycling through Morocco.</p>
            <p className="at-hero-description">
            Six days of cycling, discovery
            and family time in Morocco.
            Explore scenic Atlas routes,
            discover traditional villages
            and enjoy a private holiday
            planned around the ages,
            interests and abilities of
            your family.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="6 Days">
          <strong>6</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Luxury Family Cycling Holiday</h2>
          <div className="at-trip-proof"><span>Morocco</span>
              <span>Family-friendly cycling</span>
              <span>Private luxury family holiday</span></div>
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
                <div><span>Destination</span><strong>Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>6 days</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Adapted to family members</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Family-friendly cycling</strong></div>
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
              The Luxury Family Cycling
              Holiday is a six-day private
              experience for families who
              want to discover Morocco
              through cycling, nature and
              local culture.
            </p>
<p className="at-copy">
              Explore selected routes through
              the Atlas region and surrounding
              countryside, with a programme
              planned around the ages,
              experience and interests
              of your family.
            </p>
<p className="at-copy">
              Daily cycling distances, route
              difficulty, accommodation,
              family room arrangements,
              meals, transfers and additional
              activities will be discussed
              and confirmed in your
              personalised holiday proposal.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Luxury Family Cycling Holiday"} destination={"Morocco"} cyclingType={"Mixed Cycling Tour"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">SIX DAYS IN MOROCCO</span>
              <h2 className="at-heading">Luxury Family Cycling Holiday Itinerary</h2>
            </div>
            <p>
              Six days combining
              family-friendly cycling,
              mountain scenery,
              cultural discovery and
              opportunities to relax
              and enjoy Morocco together.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines a proposed
            structure for the six-day family
            holiday. Exact route selection,
            daily distances, terrain, activities,
            meeting point, accommodation,
            meals, support services and transfer
            arrangements depend on the
            programme agreed with your family.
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
              <h2 className="at-heading">What Is Included in Your Family Cycling Holiday?</h2>
            </div>
            <p>
              Final inclusions are confirmed
              in your booking proposal.
              Check your personalised itinerary
              for accommodation, family rooms,
              transport, meals, bicycle support
              and additional services included
              in your six-day experience.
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
              about the Luxury Family Cycling
              Holiday. Contact our team if you
              need more details before planning
              your six days in Morocco.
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
          <img src={images.final} alt="Mountain landscape in Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR FAMILY ADVENTURE STARTS HERE</span>
          <h2>Ready to Plan Your Luxury Family Cycling Holiday?</h2>
          <p>
            Tell us your preferred dates,
            family size, children's ages,
            cycling experience and travel
            preferences. We can discuss
            suitable routes, accommodation,
            family room arrangements,
            activities, transfers and the
            details of your six-day holiday.
          </p>
          <a className="at-button" href="/contact">Plan Your Family Holiday <span>→</span></a>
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
              Discover more ways to
              experience Morocco by bike,
              from family-friendly cycling
              experiences to private luxury
              escapes in the Atlas Mountains
              and longer road cycling journeys.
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
          <span>Ride the Atlas. Feel the Freedom.</span>
        </div>
      </footer>
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20luxury%20family%20cycling%20holiday%206%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}