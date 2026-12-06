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
  title: "Todra and Dades Luxury Road Journey – 6 Days | Mountain Bike Morocco",
  description:
    "Discover the spectacular Todra Gorge and Dades Valley on a six-day luxury road cycling journey through southern Morocco. Experience dramatic mountain roads, traditional villages and a personalised cycling escape.",
  alternates: {
    canonical: "/cycling-trips/trip/todra-and-dades-luxury-road-journey-6-day",
  },
};

const images = {
  hero: "/images/south-morocco-cycling-tour.jpg",
  overview: "/images/atlas-valley-cycling-morocco.jpg",
  mountains: "/images/atlas-mountains-cycling-expedition.jpg",
  road: "/images/road-cycling-tour-morocco.jpg",
  village: "/images/morocco-berbre-villages.jpg",
  valley: "/images/adventure-road-cycling-morocco.jpg",
  cycling: "/images/road-cycling-morocco.jpg",
  final: "/images/luxury-cycling-morocco.jpg",
};

const facts = [
  ["Duration", "6 days"],
  ["Destination", "Southern Morocco"],
  ["Region", "Todra Gorge – Dades Valley"],
  ["Starting point", "To be confirmed"],
  ["Cycling style", "Luxury road cycling"],
  ["Difficulty", "Adapted to the selected route"],
  ["Experience", "Suitable experience to be discussed"],
  ["Tour format", "Private luxury cycling journey"],
  ["Best season", "Spring and autumn, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Discover the Dades Valley",
    text: "Ride through the dramatic landscapes of the Dades region, discovering winding mountain roads, striking rock formations and traditional settlements along your selected route.",
  },
  {
    number: "02",
    title: "Experience Todra Gorge",
    text: "Explore the spectacular landscapes around Todra Gorge, with its impressive limestone cliffs, mountain scenery and distinctive roads through southern Morocco.",
  },
  {
    number: "03",
    title: "A Private Luxury Experience",
    text: "Enjoy a personalised six-day cycling journey, with the route, daily riding programme and travel arrangements discussed around your group's expectations.",
  },
  {
    number: "04",
    title: "Comfort Beyond the Ride",
    text: "Discuss boutique accommodation, meals, transfers and additional comfort arrangements as part of your tailored luxury cycling proposal.",
  },
];

const beyondTrail = [
  {
    title: "The Dades Valley",
    text: "Discover a remarkable landscape of mountain scenery, cultivated valleys, traditional villages and winding roads through one of southern Morocco's most distinctive regions.",
  },
  {
    title: "Todra Gorge",
    text: "Experience the dramatic scenery around Todra Gorge, where towering rock walls and the surrounding mountain landscapes create a memorable setting for your journey.",
  },
  {
    title: "Southern Moroccan Villages",
    text: "Explore the rural character of the region, passing traditional settlements, cultivated land and communities that reflect the cultural heritage of southern Morocco.",
  },
  {
    title: "A More Personal Journey",
    text: "Combine memorable days in the saddle with a carefully planned travel experience, tailored to your group's preferred pace and comfort expectations.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival and Journey Towards the Dades Region",
    location: "Agreed starting point – Dades region",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Scenic road cycling – selected route",
    image: images.overview,
    text: "Begin your six-day luxury cycling journey with the agreed arrival and transfer arrangements. Meet the team, review the programme and prepare your bicycle before setting out towards the Dades region. Depending on the confirmed route, the first ride introduces the landscapes of southern Morocco, with mountain scenery, valleys and traditional villages. Your meeting point, daily distance, elevation gain and overnight arrangements will be confirmed in your personalised itinerary. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet the team at the agreed starting point",
      "Review the six-day cycling programme",
      "Prepare and check your bicycle",
      "Travel towards the selected Dades route",
      "Begin the first scenic cycling stage",
      "Discover the landscapes of southern Morocco",
      "Enjoy planned breaks and refreshments",
      "Finish at the agreed accommodation",
    ],
  },
  {
    day: "02",
    title: "Discover the Roads of the Dades Valley",
    location: "Dades Valley – surrounding mountain roads",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Mountain road cycling – valley stage",
    image: images.road,
    text: "Continue your journey through the Dades region on selected mountain roads. The day's programme focuses on the spectacular scenery of the valley, its distinctive rock formations and the changing landscapes surrounding the traditional settlements. Depending on the route confirmed for your group, the ride may include extended climbs, winding roads and scenic viewpoints. Daily distance, elevation gain and overnight destination will be confirmed before departure. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's route and local conditions",
      "Prepare your bicycle and personal equipment",
      "Set out along the selected Dades roads",
      "Ride through the valley landscapes",
      "Discover traditional villages and scenery",
      "Take planned breaks and refreshments",
      "Enjoy selected mountain viewpoints",
      "Finish at the agreed overnight destination",
    ],
  },
  {
    day: "03",
    title: "Mountain Roads and the Landscapes of Southern Morocco",
    location: "Dades region – surrounding valleys",
    distance: "≈ 38–60 km",
    elevation: "≈ 580–1180 m", riding: "Scenic road cycling – mountain stage",
    image: images.mountains,
    text: "Experience another day of road cycling through the landscapes surrounding the Dades region. The selected route can be planned around your group's preferred riding pace, with opportunities to discover mountain scenery, rural roads and traditional settlements. The exact route, climbing profile, distance, elevation gain and overnight destination will depend on the programme confirmed for your journey. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the selected mountain route",
      "Check bicycle condition and equipment",
      "Continue along the agreed cycling route",
      "Discover the surrounding mountain landscapes",
      "Pass through selected rural settlements",
      "Enjoy planned viewpoints and stops",
      "Complete the agreed cycling stage",
      "Arrive at the planned accommodation",
    ],
  },
  {
    day: "04",
    title: "Ride Towards the Spectacular Todra Gorge",
    location: "Dades region – Todra area",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Road cycling – connecting mountain route",
    image: images.valley,
    text: "Continue towards the Todra region on a selected road cycling route connecting the landscapes of the Dades area with the surroundings of Todra Gorge. Discover changing scenery as the route travels through valleys, mountain terrain and traditional villages. The exact roads, distance, elevation gain and overnight arrangements will be confirmed according to your group's preferred programme and local conditions. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the connecting route towards Todra",
      "Prepare your bicycle for the day's ride",
      "Set out through the selected valley roads",
      "Discover changing landscapes along the route",
      "Pass through traditional settlements",
      "Enjoy planned breaks and refreshments",
      "Approach the Todra region",
      "Finish at the agreed accommodation",
    ],
  },
  {
    day: "05",
    title: "Discover Todra Gorge and Its Mountain Landscapes",
    location: "Todra Gorge – surrounding region",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Scenic road cycling – Todra region",
    image: images.village,
    text: "Spend another memorable day discovering the landscapes around Todra Gorge. The selected cycling programme can include scenic roads through the surrounding mountain region, with time to appreciate the impressive rock formations and rural character of the area. The route direction, riding distance, elevation gain and overnight destination will be planned according to your group's experience and the final itinerary. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the selected Todra cycling route",
      "Check bicycle condition and equipment",
      "Explore the roads around Todra Gorge",
      "Discover the surrounding mountain scenery",
      "Enjoy suitable viewpoints and planned stops",
      "Experience the local rural landscapes",
      "Complete the agreed cycling stage",
      "Prepare for the final day",
    ],
  },
  {
    day: "06",
    title: "Final Ride and Journey Completion",
    location: "Todra region – agreed finishing point",
    distance: "≈ 38–60 km",
    elevation: "≈ 580–1180 m", riding: "Scenic road cycling – final stage",
    image: images.cycling,
    text: "Complete your six-day luxury cycling journey with a final selected ride through the landscapes of southern Morocco. The programme will be planned according to the agreed finishing point, your group's energy and the overall travel arrangements. After the ride, complete the agreed departure or transfer arrangements. Exact roads, daily distance, elevation gain and finishing details will be confirmed in your final itinerary. Build toward the final scenic section, then regroup before the planned finish or transfer. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the final day's cycling programme",
      "Prepare your bicycle for the last ride",
      "Set out on the selected scenic route",
      "Enjoy the final landscapes of the region",
      "Take planned breaks along the way",
      "Complete the agreed cycling stage",
      "Finish at the confirmed destination",
      "Arrange the agreed departure or transfer",
    ],
  },
];

const inclusions = [
  "Six-day route planning and cycling arrangements",
  "Private journey programme planning for your group",
  "Local cycling support as agreed in your itinerary",
  "Luxury or boutique accommodation only when specifically included",
  "Bicycle rental if specifically included",
  "Transfers specified in your final proposal",
  "Support vehicle if explicitly included in your proposal",
  "Meals and refreshments only when listed in your proposal",
  "Additional comfort services if agreed",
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
  "Services not specifically listed in your proposal",
];

const preparation = [
  {
    title: "Choose the Right Road Bicycle",
    text: "Use a bicycle in excellent mechanical condition, with suitable gearing, reliable brakes and tyres appropriate for the confirmed roads through the Dades and Todra regions.",
  },
  {
    title: "Prepare for Mountain Climbs",
    text: "The Dades and Todra regions include mountain terrain and changing road profiles. Your fitness and climbing experience should match the route and daily riding programme selected for your group.",
  },
  {
    title: "Bring Your Cycling Equipment",
    text: "Bring a suitable helmet, cycling clothing, gloves, glasses, footwear, hydration equipment, sun protection and basic personal repair supplies.",
  },
  {
    title: "Be Ready for Changing Conditions",
    text: "Temperatures and weather can vary between valleys and mountain areas. Carry suitable layers and protection against sun, wind and cooler conditions.",
  },
];

const faqs = [
  {
    q: "How long is the Todra and Dades Luxury Road Journey?",
    a: "The experience is planned as a six-day cycling journey through the Dades Valley and Todra region of southern Morocco. The final programme, including daily routes and travel arrangements, will be confirmed in your personalised proposal.",
  },
  {
    q: "Where are the Dades Valley and Todra Gorge?",
    a: "The Dades Valley and Todra Gorge are located in southeastern Morocco, in a region known for its dramatic mountain landscapes, rock formations, traditional settlements and scenic roads.",
  },
  {
    q: "Is this a private luxury cycling tour?",
    a: "The journey is designed to be discussed as a private, tailored experience. Your dates, cycling programme, accommodation expectations and travel arrangements can be planned around your group.",
  },
  {
    q: "Where does the cycling journey start?",
    a: "The exact meeting point and starting arrangements will be confirmed in your trip proposal. Transfers from Marrakech or another agreed location can be discussed during planning.",
  },
  {
    q: "Where does the journey finish?",
    a: "The finishing point depends on the selected route and your agreed programme. The final destination and any return transfer will be confirmed in your itinerary.",
  },
  {
    q: "What kind of cycling can we expect?",
    a: "The journey focuses on road cycling through the Dades and Todra regions. The selected routes may include mountain roads, valley landscapes and scenic connecting stages. The exact route profile and riding conditions depend on the final programme.",
  },
  {
    q: "How far will we cycle each day?",
    a: "Daily distances have not been fixed on this page. They depend on the selected routes, your group's experience, road conditions and the agreed programme. Exact distances will be confirmed during trip planning.",
  },
  {
    q: "How much climbing should we expect?",
    a: "The amount of climbing depends on the selected route and direction of travel. The region includes mountain terrain, but exact daily elevation figures will be confirmed once the itinerary has been planned.",
  },
  {
    q: "Is this journey suitable for beginner cyclists?",
    a: "Suitability depends on the selected route, climbing, daily distance and your group's experience. Tell us about your usual riding distances and climbing background so we can discuss an appropriate programme.",
  },
  {
    q: "Is luxury accommodation included?",
    a: "Accommodation arrangements depend on your selected programme. The accommodation category, included nights and meal arrangements will be clearly specified in your final proposal.",
  },
  {
    q: "Are meals included?",
    a: "Meals and refreshments depend on the package agreed for your journey. Any included breakfasts, lunches, dinners and refreshments will be listed in your final itinerary.",
  },
  {
    q: "Are transfers from Marrakech included?",
    a: "Transfers depend on your selected starting point and final proposal. Any included pick-up, drop-off or other transport arrangements will be confirmed before booking.",
  },
  {
    q: "Can we bring our own bicycles?",
    a: "You can discuss bringing your own bicycles or arranging rentals. Bicycle transport, availability, specifications and rental costs should be confirmed before booking.",
  },
  {
    q: "What is the best season for cycling in the Dades and Todra regions?",
    a: "Spring and autumn can offer suitable conditions for cycling in southern Morocco. Weather varies by season and location, so local road and weather conditions should be checked before departure.",
  },
  {
    q: "What should we bring for the journey?",
    a: "Bring a helmet, suitable cycling clothing, gloves, shoes, hydration, sun protection, a windproof layer and personal bicycle repair supplies. Include warmer clothing for changing mountain conditions.",
  },
];

const relatedTours = [
  {
    category: "ROAD CYCLING",
    title: "South Morocco Road Cycling Journey",
    text: "Explore southern Morocco on a multi-day cycling journey through changing landscapes and traditional regions.",
    image: "/images/south-morocco-cycling-tour.jpg",
    href: "/cycling-trips/trip/south-morocco-road-cycling-journey-6-day",
  },
  {
    category: "ROAD CYCLING",
    title: "Private Morocco Road Cycling Holiday",
    text: "Discover Morocco on a private multi-day road cycling holiday planned around your group and preferred routes.",
    image: "/images/road-cycling-holiday-morocco.jpg",
    href: "/cycling-trips/trip/private-morocco-road-cycling-holiday-7-day",
  },
  {
    category: "ROAD CYCLING",
    title: "High Atlas Luxury Cycling Escape",
    text: "Enjoy a private cycling escape through selected mountain roads and landscapes of the High Atlas.",
    image: "/images/atlas-mountains-road-cycling-tour.jpg",
    href: "/cycling-trips/trip/high-atlas-luxury-cycling-escape-5-day",
  },
];

export default function TodraDadesLuxuryRoadJourney6DaysPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Road cycling through the dramatic landscapes of southern Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · TODRA · DADES · LUXURY ROAD CYCLING · 6 DAYS</span>
            <h1>Todra and Dades Luxury Road Journey</h1>
            <p className="at-landscape-lead">6 days of cycling through Southern Morocco.</p>
            <p className="at-hero-description">
            Discover southern Morocco on a
            six-day luxury road cycling journey.
            Ride through the spectacular Dades
            Valley, explore the dramatic scenery
            of Todra Gorge and experience
            traditional villages and mountain
            landscapes, with a private programme
            planned around your group.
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
          <h2>Todra and Dades Luxury Road Journey</h2>
          <div className="at-trip-proof"><span>Southern Morocco</span>
              <span>Luxury road cycling</span>
              <span>Private luxury cycling journey</span></div>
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
                <div><span>Destination</span><strong>Southern Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>6 days</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Adapted to the selected route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Luxury road cycling</strong></div>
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
              The Todra and Dades Luxury Road
              Journey is a six-day cycling
              experience for riders who want
              to discover the spectacular
              landscapes of southern Morocco.
            </p>
<p className="at-copy">
              Ride selected mountain roads,
              explore the scenery around
              Todra Gorge and discover the
              dramatic valleys, rock formations
              and traditional villages of
              the Dades region.
            </p>
<p className="at-copy">
              Daily routes, distances, elevation
              gain, starting point, overnight
              arrangements, accommodation
              standards and transfers will be
              discussed and confirmed in
              your personalised proposal.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Todra and Dades Luxury Road Journey"} destination={"Southern Morocco"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">SIX DAYS IN SOUTHERN MOROCCO</span>
              <h2 className="at-heading">Todra and Dades Luxury Road Journey Itinerary</h2>
            </div>
            <p>
              Six days of road cycling
              through selected landscapes
              of the Dades Valley and Todra
              region. Daily routes, distances,
              elevation, overnight arrangements
              and transfers are confirmed
              during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines the proposed
            structure of the six-day journey.
            Exact route selection, daily distance,
            elevation gain, meeting point,
            accommodation, finishing point,
            road conditions and transfer
            arrangements depend on the final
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
              <h2 className="at-heading">What Is Included in Your Todra and Dades Cycling Journey?</h2>
            </div>
            <p>
              Final inclusions are confirmed
              in your booking proposal.
              Check your personalised itinerary
              for accommodation, transport,
              meals and services included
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
              about the Todra and Dades Luxury
              Road Journey. Contact our team
              if you need more details before
              planning your six days.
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
          <img src={images.final} alt="Mountain landscape in southern Morocco for a luxury cycling journey" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR TODRA &amp; DADES JOURNEY STARTS HERE</span>
          <h2>Ready to Plan Your Luxury Cycling Journey?</h2>
          <p>
            Tell us your preferred dates,
            group size, cycling experience
            and accommodation preferences.
            We can discuss the daily routes,
            mountain stages, meeting point,
            overnight arrangements, finishing
            point and services for your
            six-day cycling journey.
          </p>
          <a className="at-button" href="/contact">Plan Your Todra &amp; Dades Journey <span>→</span></a>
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
              road cycling journeys.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20todra%20and%20dades%20luxury%20road%20journey%206%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}