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
  title: "Morocco Luxury Cycling Week – 7 Days | Mountain Bike Morocco",
  description:
    "Discover Morocco on a 7-day private luxury cycling holiday. Explore spectacular Atlas Mountain roads, traditional Berber villages and beautiful valleys with a personalised cycling itinerary.",
  alternates: {
    canonical: "/cycling-trips/trip/morocco-luxury-cycling-week-7-day",
  },
};

const images = {
  hero: "/images/luxury-cycling-holiday-trip-morocco.jpg",
  overview: "/images/morocco-luxury-bike-tour.jpg",
  mountains: "/images/atlas-mountains-cycling-expedition.jpg",
  road: "/images/atlas-mountains-road-cycling-tour.jpg",
  village: "/images/morocco-berbre-villages.jpg",
  valley: "/images/atlas-valley-cycling-morocco.jpg",
  cycling: "/images/luxury-cycling-morocco.jpg",
  final: "/images/luxury-biking-ebike-tours-morocco.jpg",
};

const facts = [
  ["Duration", "7 days"],
  ["Destination", "Morocco"],
  ["Region", "Atlas Mountains and selected regions"],
  ["Starting point", "To be confirmed"],
  ["Cycling style", "Road and scenic cycling"],
  ["Difficulty", "Moderate, subject to route selection"],
  ["Experience", "Leisure and experienced cyclists"],
  ["Tour format", "Private luxury cycling holiday"],
  ["Best season", "Spring and autumn, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "A Private Luxury Cycling Week",
    text: "Discover Morocco on a seven-day private cycling holiday, with a programme planned around your preferred dates, cycling experience and travel style.",
  },
  {
    number: "02",
    title: "Spectacular Atlas Mountain Roads",
    text: "Ride through selected mountain landscapes, beautiful valleys and traditional villages, discovering the changing scenery of Morocco.",
  },
  {
    number: "03",
    title: "Personalised Cycling Routes",
    text: "Enjoy a cycling programme planned around your group, with route choices, daily distances and riding conditions discussed before your departure.",
  },
  {
    number: "04",
    title: "Comfort and Local Discovery",
    text: "Combine memorable cycling with opportunities to experience Moroccan hospitality, local culture and accommodation selected for your holiday.",
  },
];

const beyondTrail = [
  {
    title: "Atlas Mountain Landscapes",
    text: "Discover the impressive scenery of the High Atlas, with mountain roads, valleys and changing landscapes throughout the journey.",
  },
  {
    title: "Traditional Villages",
    text: "Explore the character of rural mountain communities and traditional settlements along selected cycling routes.",
  },
  {
    title: "Moroccan Hospitality",
    text: "Enjoy opportunities to experience local traditions, regional cuisine and the welcoming character of Morocco.",
  },
  {
    title: "Time to Relax",
    text: "Balance the cycling programme with time to enjoy your accommodation, discover the surroundings and relax between rides.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Marrakech and Welcome to Morocco",
    location: "Marrakech – Morocco",
    distance: "0 km",
    elevation: "0 m", riding: "Arrival and preparation",
    image: images.overview,
    text: "Arrive in Marrakech and begin your private luxury cycling week in Morocco. Meet the local team and review the proposed programme, cycling routes and travel arrangements. There will be time to discuss your cycling experience, check equipment and prepare for the days ahead. Your accommodation and any agreed transfers will be confirmed in your personalised itinerary. Depending on your arrival time, you can enjoy an introduction to Marrakech before the cycling journey begins.",
    details: [
      "Arrive at the agreed meeting point in Marrakech",
      "Meet the local team",
      "Review the seven-day cycling programme",
      "Discuss route preferences and cycling experience",
      "Check bicycles and personal equipment",
      "Review the arrangements for the following day",
      "Settle into the confirmed accommodation",
    ],
  },
  {
    day: "02",
    title: "Cycling into the Atlas Mountain Foothills",
    location: "Atlas foothills – selected route",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Scenic road cycling",
    image: images.road,
    text: "Begin your cycling week with a ride through the countryside towards the Atlas foothills. Enjoy changing scenery as the route leaves the city surroundings and enters a landscape of open countryside and mountain views. The route and daily distance will be selected according to your group's cycling experience, preferred pace and local conditions. Take time to enjoy the scenery and suitable stops along the way before reaching your confirmed accommodation. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Prepare bicycles and safety equipment",
      "Review the selected cycling route",
      "Begin the ride towards the Atlas foothills",
      "Discover the surrounding countryside",
      "Enjoy suitable refreshment stops",
      "Adjust the pace to the group",
      "Complete the agreed route",
      "Arrive at the confirmed accommodation",
    ],
  },
  {
    day: "03",
    title: "Discover the Scenic Roads of the High Atlas",
    location: "High Atlas – selected mountain roads",
    distance: "≈ 38–60 km",
    elevation: "≈ 580–1180 m", riding: "Moderate mountain road cycling",
    image: images.mountains,
    text: "Continue into the spectacular landscapes of the High Atlas. This day is planned around selected mountain roads and scenic routes, offering opportunities to experience the scale and character of Morocco's mountain region. The terrain, climbing and daily distance will be confirmed during the planning process. Enjoy the journey at a suitable pace, with time for photographs and breaks along the route. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the mountain route and conditions",
      "Prepare for the day's ride",
      "Cycle through selected Atlas landscapes",
      "Enjoy mountain views and scenic stops",
      "Include suitable food and refreshment breaks",
      "Follow the agreed route and riding pace",
      "Arrive at the confirmed overnight location",
    ],
  },
  {
    day: "04",
    title: "Mountain Valleys and Traditional Berber Villages",
    location: "Selected Atlas valley – Morocco",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Scenic cycling and local discovery",
    image: images.village,
    text: "Discover the rural character of the Atlas region as you cycle through selected valleys and traditional mountain settlements. This stage combines scenic riding with opportunities to experience the landscapes and communities that make the region distinctive. The route can be adapted to your group's interests and cycling level, with time for suitable stops and local discovery. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Prepare for a day of scenic cycling",
      "Ride through the selected Atlas valley",
      "Discover traditional mountain settlements",
      "Enjoy views of the surrounding landscapes",
      "Allow time for photographs and exploration",
      "Include suitable breaks during the ride",
      "Complete the agreed cycling route",
    ],
  },
  {
    day: "05",
    title: "A Memorable Cycling Journey Through Morocco",
    location: "Selected mountain and countryside region",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Road cycling adapted to the group",
    image: images.valley,
    text: "Enjoy another day on the bicycle, exploring a different part of the Moroccan countryside. The selected route can combine mountain scenery, open landscapes and quieter roads, depending on the agreed itinerary. Daily distance, elevation and terrain will be confirmed according to your group's experience and the conditions along the route. Enjoy the opportunity to discover more of Morocco while maintaining a comfortable and enjoyable pace. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the selected route for the day",
      "Prepare bicycles and personal equipment",
      "Begin the planned cycling experience",
      "Explore more of the Moroccan countryside",
      "Enjoy scenic stops along the route",
      "Include suitable refreshment breaks",
      "Complete the agreed day's ride",
    ],
  },
  {
    day: "06",
    title: "Final Scenic Ride and Luxury Holiday Experience",
    location: "Selected cycling region – Morocco",
    distance: "≈ 38–60 km",
    elevation: "≈ 580–1180 m", riding: "Final private cycling day",
    image: images.cycling,
    text: "Enjoy the final full day of your luxury cycling week. The route will be selected to suit your group's preferences and the overall journey, offering one more opportunity to experience Morocco by bicycle. Depending on the agreed programme, the day can include scenic roads, countryside and time to enjoy the surroundings. Return to your confirmed accommodation and enjoy a relaxed final evening in Morocco. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the final cycling route",
      "Prepare bicycles and equipment",
      "Begin the final planned ride",
      "Enjoy the selected Moroccan landscapes",
      "Include suitable stops and refreshments",
      "Complete the agreed cycling experience",
      "Return to the confirmed accommodation",
      "Enjoy your final evening in Morocco",
    ],
  },
  {
    day: "07",
    title: "Breakfast and Departure from Morocco",
    location: "Agreed departure destination",
    distance: "0 km",
    elevation: "0 m", riding: "Departure and transfer arrangements",
    image: images.final,
    text: "Enjoy breakfast and a relaxed final morning according to your departure schedule. Complete your check-out and meet your agreed transfer if included in your proposal. Your seven-day Morocco Luxury Cycling Week comes to an end after a memorable journey through mountain landscapes, valleys and traditional villages. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Enjoy your final breakfast in Morocco",
      "Complete accommodation check-out",
      "Review departure arrangements",
      "Meet the agreed transfer if included",
      "Travel to the confirmed departure point",
      "Complete your seven-day cycling holiday",
    ],
  },
];

const inclusions = [
  "Seven-day private cycling holiday programme planning",
  "Route planning according to your group's experience",
  "Local cycling support as agreed in your itinerary",
  "Luxury or boutique accommodation only when specifically included",
  "Bicycle rental if specifically included",
  "Transfers specified in your final proposal",
  "Support vehicle if explicitly included",
  "Meals and refreshments only when listed",
  "Additional activities if agreed",
  "Services confirmed in your booking proposal",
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
    title: "Prepare Your Bicycle",
    text: "Bring a road bicycle or suitable cycling equipment in good mechanical condition for the confirmed routes. Rental options and bicycle specifications can be discussed during planning.",
  },
  {
    title: "Choose Suitable Cycling Clothing",
    text: "Pack comfortable cycling clothing, gloves, suitable footwear and layers. Mountain weather can change throughout the day, so a light jacket is useful.",
  },
  {
    title: "Bring Essential Equipment",
    text: "A helmet, sunglasses, water bottles, sun protection and basic personal cycling accessories are recommended. Confirm any equipment requirements before departure.",
  },
  {
    title: "Build Your Cycling Comfort",
    text: "Your daily routes will depend on your group's experience and the selected terrain. Share your usual riding distances and preferences when discussing the holiday.",
  },
];

const faqs = [
  {
    q: "How long is the Morocco Luxury Cycling Week?",
    a: "The tour is planned as a seven-day private cycling holiday in Morocco. The programme combines selected cycling routes with the accommodation and travel arrangements agreed in your proposal.",
  },
  {
    q: "Is this a private cycling holiday?",
    a: "Yes. The tour is designed as a private experience. Your dates, group size, cycling experience, route preferences and travel arrangements can be discussed during planning.",
  },
  {
    q: "Where does the cycling tour take place?",
    a: "The programme can include selected regions of Morocco, including the Atlas Mountains, surrounding valleys and countryside. Exact locations and routes will be confirmed in your personalised itinerary.",
  },
  {
    q: "What type of bicycle is suitable?",
    a: "The suitable bicycle depends on the confirmed routes and terrain. Road bicycles may be appropriate for paved mountain roads, while other routes may require different equipment. Bicycle specifications should be agreed before booking.",
  },
  {
    q: "How difficult is the cycling week?",
    a: "Difficulty depends on the selected routes, road surfaces, elevation, daily distances and your cycling experience. Share your usual riding distances and experience so that suitable routes can be discussed.",
  },
  {
    q: "How far will we cycle each day?",
    a: "Daily distances are not fixed on this page. They will depend on the route selected, terrain, elevation, group experience and local conditions. Exact details will be confirmed in your itinerary.",
  },
  {
    q: "Is the tour suitable for experienced cyclists?",
    a: "The programme can be discussed with experienced cyclists and groups with different riding preferences. Share your experience, usual distances and preferred riding style when requesting your itinerary.",
  },
  {
    q: "Can the itinerary be customised?",
    a: "Yes. The private programme can be discussed around your preferred dates, group size, cycling experience, route interests and accommodation preferences. Final arrangements will be confirmed in your proposal.",
  },
  {
    q: "Is luxury accommodation included?",
    a: "Accommodation depends on the package agreed for your holiday. The accommodation category, room arrangements, included nights and meal basis will be specified in your final proposal.",
  },
  {
    q: "Are bicycles included?",
    a: "Bicycle rental is not automatically included. You can discuss bringing your own bicycle or arranging a suitable rental. Availability, specifications and costs will be confirmed separately.",
  },
  {
    q: "Is a support vehicle available?",
    a: "A support vehicle can be discussed as part of your holiday arrangements. Availability, operating schedule, passenger capacity and costs must be confirmed in your proposal.",
  },
  {
    q: "Are meals included?",
    a: "Meals and refreshments depend on the package agreed for your holiday. Included breakfasts, lunches, dinners and other refreshments will be listed in your final itinerary.",
  },
  {
    q: "Where does the tour start and finish?",
    a: "The meeting point and departure destination will be confirmed in your trip proposal. Transfers from Marrakech or another agreed location can be discussed during planning.",
  },
  {
    q: "What is the best season for cycling in Morocco?",
    a: "Spring and autumn can offer suitable cycling conditions in many parts of Morocco. Weather and temperatures vary by region and altitude, so the final route selection should take local conditions into account.",
  },
  {
    q: "What should I bring?",
    a: "Bring suitable cycling clothing, a helmet, comfortable cycling shoes, water bottles, sun protection, sunglasses and light layers. Any additional equipment requirements will depend on the confirmed routes.",
  },
];

const relatedTours = [
  {
    category: "LUXURY CYCLING",
    title: "High Atlas Luxury Cycling Escape",
    text: "Discover selected mountain roads and landscapes on a private luxury cycling escape in the High Atlas.",
    image: "/images/atlas-mountains-road-cycling-tour.jpg",
    href: "/cycling-trips/trip/high-atlas-luxury-cycling-escape-5-day",
  },
  {
    category: "ROAD CYCLING",
    title: "Atlas to Sahara Road Cycling Expedition",
    text: "Experience a longer cycling journey through Morocco's mountain and desert landscapes.",
    image: "/images/atlas-sahara-desert-cycling-expedition.jpg",
    href: "/cycling-trips/trip/atlas-to-sahara-road-cycling-expedition-8-day",
  },
  {
    category: "ROAD CYCLING",
    title: "Private Morocco Road Cycling Holiday",
    text: "Explore Morocco on a private road cycling holiday planned around your group and preferred routes.",
    image: "/images/road-cycling-holiday-morocco.jpg",
    href: "/cycling-trips/trip/private-morocco-road-cycling-holiday-7-day",
  },
];

export default function MoroccoLuxuryCyclingWeek7DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Luxury cycling holiday through the mountains of Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · ATLAS MOUNTAINS · PRIVATE LUXURY CYCLING · 7 DAYS</span>
            <h1>Morocco Luxury Cycling Week</h1>
            <p className="at-landscape-lead">7 days of cycling through Morocco.</p>
            <p className="at-hero-description">
            Seven days of exceptional
            cycling and discovery in Morocco.
            Explore spectacular Atlas Mountain
            roads, traditional villages and
            beautiful valleys on a private
            cycling holiday planned around
            your preferred pace and experience.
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
          <h2>Morocco Luxury Cycling Week</h2>
          <div className="at-trip-proof"><span>Morocco</span>
              <span>Road and scenic cycling</span>
              <span>Private luxury cycling holiday</span></div>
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
                <div><span>Duration</span><strong>7 days</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Moderate, subject to route selection</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Road and scenic cycling</strong></div>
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
              Morocco Luxury Cycling Week
              is a seven-day private holiday
              for cyclists who want to discover
              the country's spectacular
              landscapes by bicycle.
            </p>
<p className="at-copy">
              Explore selected routes through
              the Atlas Mountains and
              surrounding countryside,
              discovering mountain roads,
              beautiful valleys and traditional
              villages along the journey.
            </p>
<p className="at-copy">
              Daily distances, route difficulty,
              accommodation, meals, transfers,
              bicycle arrangements and support
              services will be discussed and
              confirmed in your personalised
              holiday proposal.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Morocco Luxury Cycling Week"} destination={"Morocco"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">SEVEN DAYS IN MOROCCO</span>
              <h2 className="at-heading">Morocco Luxury Cycling Week Itinerary</h2>
            </div>
            <p>
              Seven days combining
              private cycling, mountain
              scenery, cultural discovery
              and opportunities to enjoy
              Morocco at your own pace.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines a proposed
            structure for the seven-day
            cycling holiday. Exact route
            selection, daily distances,
            elevation, accommodation,
            meals, meeting points, support
            services and transfer arrangements
            depend on the programme agreed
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
              <h2 className="at-heading">What Is Included in Your Luxury Cycling Week?</h2>
            </div>
            <p>
              Final inclusions are confirmed
              in your booking proposal.
              Check your personalised itinerary
              for accommodation, transport,
              meals, bicycle arrangements,
              support services and additional
              experiences included in your tour.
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
              about Morocco Luxury Cycling Week.
              Contact our team if you need
              more information before planning
              your seven days in Morocco.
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
          <img src={images.final} alt="Mountain scenery on a luxury cycling holiday in Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR MOROCCAN CYCLING JOURNEY STARTS HERE</span>
          <h2>Ready to Plan Your Morocco Luxury Cycling Week?</h2>
          <p>
            Tell us your preferred dates,
            group size, cycling experience
            and travel preferences. We can
            discuss suitable routes,
            accommodation, bicycle
            arrangements, transfers,
            support services and the
            details of your seven-day holiday.
          </p>
          <a className="at-button" href="/contact">Plan Your Cycling Week <span>→</span></a>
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
              Discover more ways to
              experience Morocco by bike,
              from private luxury escapes
              in the Atlas Mountains to
              longer road cycling journeys
              through the country's landscapes.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20morocco%20luxury%20cycling%20week%207%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}