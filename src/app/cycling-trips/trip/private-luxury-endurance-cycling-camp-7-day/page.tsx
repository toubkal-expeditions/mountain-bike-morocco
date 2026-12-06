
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
  title: "Private Luxury Endurance Cycling Camp – 7 Days | Mountain Bike Morocco",
  description:
    "Experience a 7day private luxury endurance cycling camp in Morocco. Enjoy personalised road cycling, High Atlas mountain routes, professional ride planning and tailored accommodation arrangements.",
  alternates: {
    canonical:
      "/cycling-trips/trip/private-luxury-endurance-cycling-camp-7-day",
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
  ["Duration", "7 days"],
  ["Destination", "Morocco"],
  ["Region", "Atlas Mountains and selected cycling regions"],
  ["Starting point", "To be confirmed"],
  ["Cycling style", "Road cycling and endurance training"],
  ["Difficulty", "Adapted to the selected training programme"],
  ["Experience", "Experienced cyclists recommended"],
  ["Tour format", "Private luxury cycling camp"],
  ["Best season", "Spring and autumn, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "A Private Endurance Cycling Camp",
    text: "Spend seven days focused on cycling, endurance and discovery with a programme planned around your fitness, riding experience and personal objectives.",
  },
  {
    number: "02",
    title: "Ride the Atlas Mountains",
    text: "Explore selected mountain roads, highland landscapes and scenic valleys across Morocco, with route choices adapted to your group's training goals.",
  },
  {
    number: "03",
    title: "Personalised Training Programme",
    text: "Build a week of progressive riding with planned cycling days, recovery opportunities and route variations according to your experience and preferred intensity.",
  },
  {
    number: "04",
    title: "A More Comfortable Cycling Experience",
    text: "Discuss boutique or luxury accommodation, private transfers, meals and additional support services as part of your personalised camp proposal.",
  },
];

const beyondTrail = [
  {
    title: "Atlas Mountain Landscapes",
    text: "Discover the changing scenery of Morocco's mountain regions, from rural valleys to dramatic mountain roads.",
  },
  {
    title: "Traditional Communities",
    text: "Experience the character of the High Atlas and its traditional settlements along selected cycling routes.",
  },
  {
    title: "Scenic Mountain Roads",
    text: "Enjoy a selection of roads through the Atlas region, with route planning based on your endurance goals and cycling ability.",
  },
  {
    title: "Recovery and Relaxation",
    text: "Balance your riding programme with time to rest and enjoy the accommodation and additional services confirmed for your camp.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Morocco and Cycling Camp Welcome",
    location: "Agreed arrival destination – Morocco",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Arrival, bicycle preparation and introductory ride if agreed",
    image: images.overview,
    text: "Arrive at the agreed meeting point and begin your private endurance cycling camp. Meet the local team, review the seven-day programme and discuss your cycling objectives, experience and preferred riding pace. Allow time for bicycle preparation and equipment checks. If arrival time and conditions permit, an introductory ride can be arranged to familiarise yourself with the local roads. The meeting point, transfer arrangements, overnight accommodation and any introductory riding will be confirmed in your personalised itinerary. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet the team at the agreed arrival point",
      "Review your personal cycling objectives",
      "Discuss the seven-day training programme",
      "Check bicycle condition and equipment",
      "Review the planned routes and local conditions",
      "Complete an introductory ride if agreed",
      "Settle into the confirmed accommodation",
      "Prepare for the first full cycling day",
    ],
  },
  {
    day: "02",
    title: "Endurance Ride Through the Atlas Foothills",
    location: "Atlas foothills – selected cycling route",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Endurance road cycling",
    image: images.road,
    text: "Begin the riding programme with a selected endurance route through the Atlas foothills. The day is planned around your group's fitness, experience and training objectives, allowing time to settle into the rhythm of the camp. Enjoy changing mountain scenery and countryside roads while building consistency over the first full day. Exact distance, elevation gain, climbing profile and support arrangements will be confirmed once the route has been selected. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's route and riding objectives",
      "Prepare bicycles and personal equipment",
      "Begin the selected endurance ride",
      "Ride through the Atlas foothills",
      "Include planned hydration and refreshment stops",
      "Adjust pace according to the agreed programme",
      "Complete the planned route",
      "Allow time for recovery after the ride",
    ],
  },
  {
    day: "03",
    title: "Mountain Climbing and Endurance Development",
    location: "High Atlas region – selected mountain roads",
    distance: "≈ 38–60 km",
    elevation: "≈ 700–1300 m", riding: "Climbing and endurance cycling",
    image: images.mountains,
    text: "Continue the camp with a route selected for mountain riding and sustained climbing opportunities. The day's profile will be adapted to your cycling background and the objectives discussed before the trip. Enjoy the scenery of the High Atlas while developing your endurance over the selected roads. The exact climb, distance, elevation gain and intensity will depend on the confirmed route and local conditions. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the selected climbing route",
      "Prepare for the day's mountain ride",
      "Begin the planned road cycling programme",
      "Ride selected mountain roads",
      "Include suitable recovery and refreshment breaks",
      "Manage effort according to your training goals",
      "Finish at the agreed destination",
      "Review the following day's programme",
    ],
  },
  {
    day: "04",
    title: "Active Recovery and Scenic Cycling",
    location: "Selected Atlas valley – Morocco",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Recovery-oriented cycling or rest day",
    image: images.valley,
    text: "The fourth day offers an opportunity to balance the training programme with recovery. Depending on your fitness, previous riding days and preferences, the programme can include an easier scenic ride or additional time away from the bicycle. Enjoy the surrounding landscapes and use the day to recover before the next endurance sessions. The final choice between recovery riding and rest will be discussed during camp planning. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review fatigue and recovery needs",
      "Choose the agreed recovery programme",
      "Enjoy an easier ride if included",
      "Explore the surrounding countryside",
      "Allow time for rest and relaxation",
      "Discuss progress with the cycling team",
      "Prepare equipment for the next ride",
      "Confirm the following day's route",
    ],
  },
  {
    day: "05",
    title: "A Full Day of Endurance Road Cycling",
    location: "Atlas Mountains – selected endurance route",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Longer endurance cycling session",
    image: images.cycling,
    text: "Return to the endurance programme with a longer selected cycling route. The day's ride will be designed around your objectives, fitness and the progression of the week. Enjoy extended time on the bicycle and explore more of the mountain landscapes and roads selected for your camp. Daily distance, elevation gain, route profile, refreshment stops and any support vehicle arrangements will be confirmed before departure. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the longer endurance route",
      "Prepare hydration, nutrition and equipment",
      "Start the selected cycling programme",
      "Ride through the agreed mountain region",
      "Include planned stops and refreshments",
      "Manage effort according to your objectives",
      "Complete the planned endurance session",
      "Allow time for post-ride recovery",
    ],
  },
  {
    day: "06",
    title: "Final Mountain Ride and Cycling Camp Highlights",
    location: "Selected Atlas cycling region – Morocco",
    distance: "≈ 38–60 km",
    elevation: "≈ 580–1180 m", riding: "Final endurance or scenic cycling session",
    image: images.road,
    text: "Enjoy the final full cycling day of your private camp. Depending on your progress and recovery, the route can focus on another endurance session, selected climbs or a more relaxed scenic ride. The programme will be adapted to your group's condition after the previous days, allowing you to finish the riding week at an appropriate pace. The final route and riding objectives will be agreed before the camp. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the final full-day cycling objectives",
      "Prepare bicycles and equipment",
      "Set out on the selected mountain route",
      "Enjoy the final planned cycling session",
      "Discover more of the surrounding landscapes",
      "Take suitable breaks and refreshments",
      "Return to the agreed accommodation",
      "Review the week's cycling experience",
    ],
  },
  {
    day: "07",
    title: "Departure from Morocco",
    location: "Agreed departure destination – Morocco",
    distance: "0 km",
    elevation: "0 m", riding: "Departure and transfer arrangements",
    image: images.final,
    text: "Enjoy breakfast and a relaxed final morning according to your departure schedule and confirmed accommodation arrangements. Complete any final travel arrangements and meet your agreed transfer if included in your proposal. Your private luxury endurance cycling camp comes to an end after seven days of cycling, mountain scenery and time spent discovering Morocco. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Enjoy your final morning in Morocco",
      "Complete accommodation check-out",
      "Review departure arrangements",
      "Meet the agreed transfer if included",
      "Travel to the confirmed departure point",
      "Complete your seven-day cycling camp",
    ],
  },
];

const inclusions = [
  "Seven-day private cycling camp programme planning",
  "Route planning based on your cycling objectives",
  "Local cycling support as agreed in your itinerary",
  "Luxury or boutique accommodation only when specifically included",
  "Bicycle rental if specifically included",
  "Transfers specified in your final proposal",
  "Support vehicle if explicitly included in your proposal",
  "Meals and refreshments only when listed in your proposal",
  "Additional comfort and recovery services if agreed",
  "Any coaching or training services only when explicitly confirmed",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Bicycle unless included in your proposal",
  "Personal cycling equipment and clothing",
  "Accommodation unless specifically included",
  "Meals and drinks not specified in your itinerary",
  "Personal expenses and tips",
  "Additional accommodation or nights",
  "Professional coaching unless specifically agreed",
  "Services not specifically listed in your proposal",
];

const preparation = [
  {
    title: "Prepare for Endurance Riding",
    text: "Build a consistent cycling base before travelling. Your fitness and training background should be discussed so the seven-day programme can be planned at an appropriate level.",
  },
  {
    title: "Bring a Suitable Bicycle",
    text: "Use a bicycle in good mechanical condition, with suitable gearing, reliable brakes and tyres appropriate for the confirmed road surfaces and routes.",
  },
  {
    title: "Plan Your Cycling Nutrition",
    text: "Bring your preferred riding nutrition and hydration equipment. Any meals, refreshments and additional nutrition support included in the camp will be specified in your proposal.",
  },
  {
    title: "Pack for Mountain Conditions",
    text: "Mountain weather can change during the day. Bring suitable cycling layers, a windproof jacket, sun protection, gloves, glasses and appropriate footwear.",
  },
];

const faqs = [
  {
    q: "How long is the Private Luxury Endurance Cycling Camp?",
    a: "The camp is planned as a seven-day private cycling experience in Morocco. The programme combines selected cycling routes with the accommodation and travel arrangements confirmed for your group.",
  },
  {
    q: "Who is this endurance cycling camp designed for?",
    a: "The camp is intended for cyclists interested in a dedicated week of endurance riding and mountain road cycling. Your experience, fitness, usual riding distances and objectives should be discussed before the route programme is confirmed.",
  },
  {
    q: "Is this a private cycling camp?",
    a: "The experience is designed to be planned as a private camp. Your dates, group size, cycling programme and travel arrangements will be confirmed during the booking process.",
  },
  {
    q: "Where does the cycling camp take place?",
    a: "The programme is planned around selected cycling regions in Morocco, including the Atlas Mountains. The exact locations and routes will depend on your objectives and the itinerary agreed for your camp.",
  },
  {
    q: "Where does the camp start and finish?",
    a: "The meeting point and departure destination will be confirmed in your trip proposal. Transfers from Marrakech or another agreed location can be discussed during planning.",
  },
  {
    q: "How many kilometres will we cycle each day?",
    a: "Daily distances have not been fixed on this page. They will depend on the selected routes, elevation gain, your group's fitness and the agreed training programme. Exact figures will be confirmed in your itinerary.",
  },
  {
    q: "How much climbing should we expect?",
    a: "The elevation gain depends on the selected mountain roads and daily route profiles. Your training objectives and climbing experience will help determine the programme. Exact figures will be confirmed before the trip.",
  },
  {
    q: "Is the camp suitable for beginner cyclists?",
    a: "This camp is intended for riders interested in endurance cycling. Suitability depends on your current fitness, cycling experience and the selected routes. Share your usual riding distances and climbing experience so an appropriate programme can be discussed.",
  },
  {
    q: "Does the camp include professional cycling coaching?",
    a: "Coaching and structured training services are not automatically included. If you require a coaching-led programme, this should be discussed and specifically confirmed in your proposal.",
  },
  {
    q: "Is luxury accommodation included?",
    a: "Accommodation arrangements depend on the package agreed for your camp. The accommodation category, included nights, room arrangements and meal basis will be clearly specified in your final proposal.",
  },
  {
    q: "Are meals included during the camp?",
    a: "Meals and refreshments depend on the package agreed for your trip. Any included breakfasts, lunches, dinners, snacks and refreshments will be listed in your final itinerary.",
  },
  {
    q: "Is a support vehicle available?",
    a: "A support vehicle can be discussed as part of your camp arrangements. Its availability, operating schedule, services and costs must be confirmed in your final proposal.",
  },
  {
    q: "Can I bring my own bicycle?",
    a: "You can discuss bringing your own bicycle or arranging a rental. Bicycle transport, availability, specifications and rental costs should be confirmed before booking.",
  },
  {
    q: "Can the programme be adapted to my fitness level?",
    a: "The programme can be discussed around your cycling background, fitness, preferred riding pace and objectives. The final routes and daily riding schedule will depend on those details and local conditions.",
  },
  {
    q: "What is the best season for an endurance cycling camp in Morocco?",
    a: "Spring and autumn can offer suitable conditions for cycling in many parts of Morocco. Weather and temperatures vary by region and altitude, so the final route selection should take local conditions into account.",
  },
  {
    q: "What should I bring for the cycling camp?",
    a: "Bring a helmet, cycling clothing, gloves, shoes, hydration equipment, sun protection, a windproof layer and personal bicycle repair supplies. Bring any personal items and nutrition products you prefer for endurance riding.",
  },
];

const relatedTours = [
  {
    category: "ROAD CYCLING",
    title: "High Atlas Luxury Cycling Escape",
    text: "Enjoy a five-day private cycling escape through selected mountain roads and landscapes of the High Atlas.",
    image: "/images/atlas-mountains-road-cycling-tour.jpg",
    href: "/cycling-trips/trip/high-atlas-luxury-cycling-escape-5-day",
  },
  {
    category: "ROAD CYCLING",
    title: "Private Morocco Road Cycling Holiday",
    text: "Discover Morocco on a private seven-day road cycling holiday planned around your group and preferred routes.",
    image: "/images/road-cycling-holiday-morocco.jpg",
    href: "/cycling-trips/trip/private-morocco-road-cycling-holiday-7-day",
  },
  {
    category: "ROAD CYCLING",
    title: "South Morocco Road Cycling Journey",
    text: "Explore southern Morocco on a multi-day road cycling journey through changing landscapes.",
    image: "/images/road-cycling-morocco.jpg",
    href: "/cycling-trips/trip/south-morocco-road-cycling-journey-6-day",
  },
];

export default function PrivateLuxuryEnduranceCyclingCamp7DaysPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Road cycling through the Atlas Mountains in Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · ATLAS MOUNTAINS · PRIVATE ENDURANCE CAMP · 7 DAYS</span>
            <h1>Private Luxury Endurance Cycling Camp</h1>
            <p className="at-landscape-lead">7 days of cycling through Morocco.</p>
            <p className="at-hero-description">
            Seven days dedicated to cycling,
            endurance and discovery in Morocco.
            Ride selected Atlas mountain roads,
            develop your endurance and enjoy
            a private cycling programme planned
            around your experience, fitness
            and personal objectives.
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
          <h2>Private Luxury Endurance Cycling Camp</h2>
          <div className="at-trip-proof"><span>Morocco</span>
              <span>Road cycling and endurance training</span>
              <span>Private luxury cycling camp</span></div>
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
                <div><span>Difficulty</span><strong>Adapted to the selected training programme</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Road cycling and endurance training</strong></div>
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
              The Private Luxury Endurance
              Cycling Camp is a seven-day
              experience for cyclists who want
              to dedicate a week to riding,
              endurance and mountain scenery
              in Morocco.
            </p>
<p className="at-copy">
              Explore selected roads through
              the Atlas region with a programme
              planned around your fitness,
              cycling background, preferred
              pace and personal objectives.
            </p>
<p className="at-copy">
              Daily routes, distances, elevation
              gain, accommodation standards,
              support services, meals and
              transfers will be discussed and
              confirmed in your personalised
              camp proposal.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Private Luxury Endurance Cycling Camp"} destination={"Morocco"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">SEVEN DAYS IN MOROCCO</span>
              <h2 className="at-heading">Private Luxury Endurance Cycling Camp Itinerary</h2>
            </div>
            <p>
              Seven days combining
              selected cycling routes,
              endurance sessions,
              mountain scenery and
              recovery opportunities.
              The final programme is
              tailored to your group.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines a proposed
            structure for the seven-day camp.
            Exact route selection, daily distance,
            elevation gain, training intensity,
            meeting point, accommodation,
            support services and transfer
            arrangements depend on the
            programme agreed with your group.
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
              <h2 className="at-heading">What Is Included in Your Private Cycling Camp?</h2>
            </div>
            <p>
              Final inclusions are confirmed
              in your booking proposal.
              Check your personalised itinerary
              for accommodation, transport,
              meals, bicycle support and
              additional services included
              in your seven-day experience.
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
              about the Private Luxury Endurance
              Cycling Camp. Contact our team
              if you need more details before
              planning your seven days in Morocco.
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
          <span className="at-eyebrow">YOUR PRIVATE CYCLING CAMP STARTS HERE</span>
          <h2>Ready to Plan Your Luxury Endurance Cycling Camp?</h2>
          <p>
            Tell us your preferred dates,
            group size, cycling experience,
            fitness level and endurance
            objectives. We can discuss
            the daily routes, accommodation,
            support services, transfers
            and arrangements for your
            seven-day cycling experience.
          </p>
          <a className="at-button" href="/contact">Plan Your Cycling Camp <span>→</span></a>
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
              Morocco by bike, from private
              luxury cycling escapes in the
              Atlas Mountains to longer
              road cycling journeys across
              the country.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20private%20luxury%20endurance%20cycling%20camp%207%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}
