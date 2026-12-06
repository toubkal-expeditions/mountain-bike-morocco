import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";
import type { Metadata } from "next";
import { isValidElement, type ReactNode } from "react";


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
  title: "Sahara Edge Luxury Cycling Expedition – 7 Days | Mountain Bike Morocco",
  description:
    "Experience a seven-day private luxury cycling expedition towards the Sahara edge in Morocco. Discover the Atlas foothills, Agafay landscapes, traditional villages and dramatic desert scenery.",
  alternates: {
    canonical: "/cycling-trips/trip/sahara-edge-luxury-cycling-expedition-7-day",
  },
};

const images = {
  hero: "/images/Desert-Agafay-Morocco.jpg",
  overview: "/images/luxury-cycling-morocco.jpg",
  atlas: "/images/atlas-mountains-cycling-expedition.jpg",
  desert: "/images/atlas-desert-morocco.jpg",
  agafay: "/images/Desert-Agafay-Morocco.jpg",
  village: "/images/morocco-berber-valley.jpg",
  cycling: "/images/luxury-cycling-holiday-trip-morocco.jpg",
  final: "/images/morocco-luxury-bike-tour.jpg",
};

const facts = [
  ["Duration", "7 days"],
  ["Destination", "Morocco"],
  ["Region", "Atlas foothills and Sahara-edge landscapes"],
  ["Starting point", "To be confirmed"],
  ["Cycling style", "Scenic road and mixed-terrain cycling"],
  ["Difficulty", "Adapted to selected routes"],
  ["Experience", "Leisure and experienced cyclists"],
  ["Tour format", "Private luxury expedition"],
  ["Best season", "Spring and autumn, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Ride Towards the Sahara Edge",
    text: "Experience the changing landscapes of southern Morocco, from mountain foothills and open countryside towards the dramatic scenery of the desert regions.",
  },
  {
    number: "02",
    title: "A Private Luxury Expedition",
    text: "Enjoy a seven-day private cycling journey with a programme planned around your preferred dates, riding experience and travel expectations.",
  },
  {
    number: "03",
    title: "Desert and Mountain Landscapes",
    text: "Discover contrasting scenery, from the Atlas foothills and rocky terrain to wide-open landscapes and the distinctive atmosphere of Morocco's desert edge.",
  },
  {
    number: "04",
    title: "Culture Beyond the Bicycle",
    text: "Combine memorable cycling with opportunities to discover traditional villages, local hospitality and the character of southern Morocco.",
  },
];

const beyondTrail = [
  {
    title: "Desert Landscapes",
    text: "Discover the open spaces, rugged terrain and distinctive colours of Morocco's desert-edge regions.",
  },
  {
    title: "Atlas Foothills",
    text: "Experience the transition from mountain landscapes to the drier countryside and wide-open scenery of southern Morocco.",
  },
  {
    title: "Traditional Communities",
    text: "Explore the character of rural settlements and discover local traditions along selected routes.",
  },
  {
    title: "Time to Unwind",
    text: "Balance the cycling programme with time to relax, enjoy your accommodation and appreciate the landscapes around you.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Marrakech and Expedition Welcome",
    location: "Marrakech – Morocco",
    distance: "0 km",
    elevation: "0 m", riding: "Arrival and preparation",
    image: images.overview,
    text: "Arrive in Marrakech and begin your private Sahara Edge Luxury Cycling Expedition. Meet the local team and review the proposed seven-day programme, cycling routes and travel arrangements. There will be time to discuss your cycling experience, check equipment and prepare for the journey towards southern Morocco. Your accommodation, meeting point and any agreed transfers will be confirmed in your personalised itinerary. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Arrive at the agreed meeting point in Marrakech",
      "Meet the local team",
      "Review the proposed expedition programme",
      "Discuss cycling experience and route preferences",
      "Check bicycles and personal equipment",
      "Review the journey towards the Sahara edge",
      "Settle into the confirmed accommodation",
    ],
  },
  {
    day: "02",
    title: "From Marrakech Towards the Atlas Foothills",
    location: "Marrakech and surrounding countryside",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Scenic cycling",
    image: images.atlas,
    text: "Begin the cycling journey by leaving the surroundings of Marrakech and heading towards the landscapes of the Atlas foothills. Enjoy the changing scenery as the city gives way to countryside, open roads and mountain views. The selected route and daily distance will depend on your group's experience, the agreed itinerary and local conditions. Enjoy suitable stops along the way before reaching your confirmed overnight location. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Prepare bicycles and safety equipment",
      "Review the day's selected cycling route",
      "Leave the Marrakech surroundings",
      "Explore the Atlas foothill landscapes",
      "Enjoy scenic stops and refreshment breaks",
      "Adapt the riding pace to the group",
      "Complete the agreed route",
      "Arrive at the confirmed accommodation",
    ],
  },
  {
    day: "03",
    title: "Cycling Through the Southern Atlas Landscapes",
    location: "Atlas foothills – selected route",
    distance: "≈ 38–60 km",
    elevation: "≈ 580–1180 m", riding: "Scenic mountain and countryside cycling",
    image: images.desert,
    text: "Continue towards the landscapes of southern Morocco, discovering the transition between mountain foothills and drier countryside. This stage is planned around selected roads and scenic routes that suit your group's cycling experience. Enjoy the changing colours of the landscape and the distinctive atmosphere of the region. Exact terrain, elevation and daily distance will be confirmed before departure. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the selected route and conditions",
      "Prepare for the day's cycling",
      "Ride through selected southern Atlas landscapes",
      "Discover changing countryside and mountain scenery",
      "Enjoy suitable stops along the route",
      "Include food and refreshment breaks as agreed",
      "Complete the planned ride",
    ],
  },
  {
    day: "04",
    title: "Discover the Landscapes of the Sahara Edge",
    location: "Southern Morocco – selected desert-edge region",
    distance: "≈ 32–54 km",
    elevation: "≈ 170–670 m", riding: "Scenic cycling through open landscapes",
    image: images.agafay,
    text: "Experience the atmosphere of Morocco's desert-edge landscapes. The scenery becomes more open and rugged, with striking colours, wide horizons and a distinctive sense of space. The day's route will be selected according to the agreed itinerary and the suitability of the terrain for your bicycles. Enjoy a memorable day of cycling with time to appreciate the surroundings and take suitable breaks. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Prepare for the selected desert-edge route",
      "Review the terrain and local conditions",
      "Begin the planned cycling experience",
      "Explore open landscapes and rugged scenery",
      "Enjoy suitable photography stops",
      "Take refreshment breaks during the ride",
      "Reach the confirmed overnight location",
    ],
  },
  {
    day: "05",
    title: "Remote Countryside and Traditional Villages",
    location: "Southern Morocco – selected rural route",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Scenic cycling and cultural discovery",
    image: images.village,
    text: "Continue your expedition through selected rural landscapes and traditional settlements. This stage combines cycling with opportunities to discover the character of southern Morocco and its communities. The route can be adapted to your group's interests, cycling experience and preferred pace. Enjoy the changing scenery and time for local discovery along the way. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's cycling programme",
      "Ride through selected rural landscapes",
      "Discover traditional settlements along the route",
      "Enjoy views of the surrounding countryside",
      "Allow time for suitable local stops",
      "Include refreshment breaks",
      "Complete the agreed cycling route",
    ],
  },
  {
    day: "06",
    title: "Final Sahara-Edge Cycling Experience",
    location: "Selected southern Morocco cycling region",
    distance: "≈ 38–60 km",
    elevation: "≈ 330–830 m", riding: "Final private cycling day",
    image: images.cycling,
    text: "Enjoy the final full day of your private cycling expedition. The route will be selected to complement the journey and suit your group's preferences, offering another opportunity to experience the landscapes of southern Morocco. Depending on the agreed programme, the day can include open countryside, desert-edge scenery or selected mountain routes. Return to your confirmed accommodation and enjoy a relaxed final evening. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the final cycling route",
      "Prepare bicycles and equipment",
      "Begin the final planned ride",
      "Enjoy the selected landscapes of southern Morocco",
      "Include suitable stops and refreshments",
      "Complete the agreed cycling experience",
      "Return to the confirmed accommodation",
      "Enjoy your final evening of the expedition",
    ],
  },
  {
    day: "07",
    title: "Return Arrangements and Departure",
    location: "Agreed departure destination",
    distance: "0 km",
    elevation: "0 m", riding: "Departure and transfer arrangements",
    image: images.final,
    text: "Enjoy breakfast and a relaxed final morning according to your departure schedule. Complete your check-out and meet your agreed transfer if included in your proposal. Your seven-day Sahara Edge Luxury Cycling Expedition comes to an end after a journey through Morocco's mountain foothills, rural landscapes and desert-edge scenery. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Enjoy your final breakfast",
      "Complete accommodation check-out",
      "Review departure arrangements",
      "Meet the agreed transfer if included",
      "Travel to the confirmed departure point",
      "Complete your seven-day expedition",
    ],
  },
];

const inclusions = [
  "Seven-day private expedition programme planning",
  "Route planning according to your group's experience",
  "Local cycling support as agreed in your itinerary",
  "Accommodation only when specifically included",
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
    title: "Choose Suitable Cycling Equipment",
    text: "The appropriate bicycle depends on the confirmed routes and terrain. Discuss road surfaces, tyre requirements and bicycle rental options before your departure.",
  },
  {
    title: "Prepare for Changing Conditions",
    text: "Pack comfortable cycling clothing, gloves, suitable footwear and light layers. Temperatures can vary between mountain areas and warmer southern landscapes.",
  },
  {
    title: "Bring Essential Equipment",
    text: "A helmet, sunglasses, water bottles, sun protection and basic personal cycling accessories are recommended. Confirm any additional equipment requirements before travelling.",
  },
  {
    title: "Be Ready for the Route",
    text: "Daily distances and terrain will depend on the selected itinerary. Share your usual riding distances and experience so that suitable routes can be discussed.",
  },
];

const faqs = [
  {
    q: "How long is the Sahara Edge Luxury Cycling Expedition?",
    a: "The expedition is planned as a seven-day private cycling holiday in Morocco. The programme combines selected cycling routes with the accommodation and travel arrangements agreed in your proposal.",
  },
  {
    q: "Is this a private cycling expedition?",
    a: "Yes. The tour is designed as a private experience. Your dates, group size, cycling experience, route preferences and travel arrangements can be discussed during planning.",
  },
  {
    q: "Where does the Sahara Edge expedition take place?",
    a: "The programme is designed around selected landscapes towards the Sahara edge, potentially including the Atlas foothills and southern Moroccan countryside. Exact regions and routes will be confirmed in your personalised itinerary.",
  },
  {
    q: "Will we cycle in the Sahara Desert itself?",
    a: "The tour focuses on landscapes towards the Sahara edge. Whether any specific desert or off-road sections are suitable depends on the final route, terrain, bicycle choice and local conditions. The confirmed itinerary will explain the actual riding areas.",
  },
  {
    q: "What type of bicycle is suitable?",
    a: "The suitable bicycle depends on the confirmed routes and surfaces. Road bicycles may be appropriate for paved roads, while other sections may require a bicycle suited to mixed terrain. Equipment requirements should be agreed before booking.",
  },
  {
    q: "How difficult is the expedition?",
    a: "Difficulty depends on the selected routes, road surfaces, elevation, daily distances, weather and your cycling experience. Share your usual riding distances and experience so that suitable routes can be discussed.",
  },
  {
    q: "How far will we cycle each day?",
    a: "Daily distances are not fixed on this page. They will depend on the selected route, terrain, elevation, group experience and local conditions. Exact details will be confirmed in your itinerary.",
  },
  {
    q: "Can the itinerary be customised?",
    a: "Yes. The private programme can be discussed around your preferred dates, group size, cycling experience, route interests and accommodation preferences. Final arrangements will be confirmed in your proposal.",
  },
  {
    q: "Is luxury accommodation included?",
    a: "Accommodation depends on the package agreed for your expedition. The accommodation category, room arrangements, included nights and meal basis will be specified in your final proposal.",
  },
  {
    q: "Are bicycles included?",
    a: "Bicycle rental is not automatically included. You can discuss bringing your own bicycle or arranging a suitable rental. Availability, specifications and costs will be confirmed separately.",
  },
  {
    q: "Is a support vehicle available?",
    a: "A support vehicle can be discussed as part of your expedition arrangements. Availability, operating schedule, passenger capacity and costs must be confirmed in your proposal.",
  },
  {
    q: "Are meals included?",
    a: "Meals and refreshments depend on the package agreed for your expedition. Included breakfasts, lunches, dinners and other refreshments will be listed in your final itinerary.",
  },
  {
    q: "Where does the tour start and finish?",
    a: "The meeting point and departure destination will be confirmed in your trip proposal. Transfers from Marrakech or another agreed location can be discussed during planning.",
  },
  {
    q: "What is the best season for cycling towards the Sahara?",
    a: "Spring and autumn can offer suitable cycling conditions in many parts of Morocco. Conditions vary between mountain and desert-edge regions, so the final route should take local temperatures and weather into account.",
  },
  {
    q: "What should I bring for a desert-edge cycling trip?",
    a: "Bring suitable cycling clothing, a helmet, comfortable cycling shoes, water bottles, sun protection, sunglasses and light layers. Additional equipment requirements will depend on the confirmed routes and bicycle type.",
  },
];

const relatedTours = [
  {
    category: "LUXURY CYCLING",
    title: "Morocco Luxury Cycling Week",
    text: "Enjoy a seven-day private cycling holiday through selected Atlas Mountain landscapes and beautiful Moroccan valleys.",
    image: "/images/luxury-cycling-holiday-trip-morocco.jpg",
    href: "/cycling-trips/trip/morocco-luxury-cycling-week-7-day",
  },
  {
    category: "ROAD CYCLING",
    title: "Atlas to Sahara Road Cycling Expedition",
    text: "Discover a longer cycling journey through Morocco's mountain regions and dramatic desert landscapes.",
    image: "/images/atlas-mountains-cycling-expedition.jpg",
    href: "/cycling-trips/trip/atlas-to-sahara-road-cycling-expedition-8-day",
  },
  {
    category: "ROAD CYCLING",
    title: "South Morocco Road Cycling Journey",
    text: "Explore the landscapes and changing scenery of southern Morocco on a private road cycling journey.",
    image: "/images/road-cycling-holiday-morocco.jpg",
    href: "/cycling-trips/trip/south-morocco-road-cycling-journey-6-day",
  },
];

export default function SaharaEdgeLuxuryCyclingExpeditionPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Dramatic desert-edge landscape in Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · SAHARA EDGE · PRIVATE LUXURY CYCLING · 7 DAYS</span>
            <h1>Sahara Edge Luxury Cycling Expedition</h1>
            <p className="at-landscape-lead">7 days of cycling through Morocco.</p>
            <p className="at-hero-description">
            Seven days of private cycling
            and discovery through the
            dramatic landscapes of southern
            Morocco. Ride towards the Sahara
            edge, explore the Atlas foothills
            and experience the beauty and
            culture of Morocco along the way.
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
          <h2>Sahara Edge Luxury Cycling Expedition</h2>
          <div className="at-trip-proof"><span>Morocco</span>
              <span>Scenic road and mixed-terrain cycling</span>
              <span>Private luxury expedition</span></div>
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
                <div><span>Difficulty</span><strong>Adapted to selected routes</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Scenic road and mixed-terrain cycling</strong></div>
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
              Sahara Edge Luxury Cycling
              Expedition is a seven-day
              private journey for cyclists
              who want to explore the
              dramatic landscapes of
              southern Morocco.
            </p>
<p className="at-copy">
              Travel through selected
              countryside and mountain
              foothill routes towards the
              Sahara edge, discovering
              open landscapes, rugged
              scenery and traditional
              communities along the way.
            </p>
<p className="at-copy">
              The cycling programme is
              planned around your group's
              experience and preferred
              riding style. Exact routes,
              daily distances, accommodation,
              meals, transfers and support
              arrangements will be confirmed
              in your personalised proposal.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Sahara Edge Luxury Cycling Expedition"} destination={"Morocco"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">SEVEN DAYS IN SOUTHERN MOROCCO</span>
              <h2 className="at-heading">Sahara Edge Luxury Cycling Expedition Itinerary</h2>
            </div>
            <p>
              Seven days combining
              private cycling, mountain
              foothills, desert-edge scenery,
              rural discovery and opportunities
              to enjoy Morocco at your
              own pace.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines a proposed
            structure for the seven-day
            expedition. Exact route selection,
            daily distances, elevation,
            accommodation, meals, meeting
            points, support services and
            transfer arrangements depend
            on the programme agreed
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
              <h2 className="at-heading">What Is Included in Your Luxury Expedition?</h2>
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
              Find answers to common
              questions about the Sahara
              Edge Luxury Cycling Expedition.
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
          <img src={images.final} alt="Luxury cycling journey through Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR SAHARA-EDGE JOURNEY STARTS HERE</span>
          <h2>Ready to Plan Your Sahara Edge Luxury Cycling Expedition?</h2>
          <p>
            Tell us your preferred dates,
            group size, cycling experience
            and travel preferences. We can
            discuss suitable routes,
            accommodation, bicycle
            arrangements, transfers,
            support services and the
            details of your seven-day journey.
          </p>
          <a className="at-button" href="/contact">Plan Your Expedition <span>→</span></a>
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
              from luxury cycling escapes
              in the Atlas Mountains to
              longer road cycling journeys
              through the country's
              mountain and desert regions.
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
              southern landscapes and unforgettable cycling routes
              with Mountain Bike Morocco.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20sahara%20edge%20luxury%20cycling%20expedition%207%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}