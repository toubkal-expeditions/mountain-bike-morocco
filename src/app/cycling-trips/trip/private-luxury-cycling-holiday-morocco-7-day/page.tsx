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
  title: "Private Luxury Cycling Holiday Morocco – 7 Days | Mountain Bike Morocco",
  description:
    "Experience a private 7-day luxury cycling holiday in Morocco. Discover spectacular Atlas Mountain roads, traditional villages, beautiful valleys and carefully planned cycling stages on a personalised journey.",
  alternates: {
    canonical: "/cycling-trips/trip/private-luxury-cycling-holiday-morocco-7-day",
  },
};

const images = {
  hero: "/images/luxury-cycling-morocco.jpg",
  overview: "/images/atlas-valley-cycling-morocco.jpg",
  mountains: "/images/atlas-mountains-cycling-expedition.jpg",
  road: "/images/road-cycling-tour-morocco.jpg",
  village: "/images/morocco-berbre-villages.jpg",
  valley: "/images/adventure-road-cycling-morocco.jpg",
  cycling: "/images/road-cycling-morocco.jpg",
  final: "/images/morocco-luxury-bike-tour.jpg",
};

const facts = [
  ["Duration", "7 days"],
  ["Destination", "Morocco"],
  ["Regions", "Atlas Mountains and selected regions"],
  ["Starting point", "To be confirmed"],
  ["Cycling style", "Private luxury road cycling"],
  ["Difficulty", "Adapted to the selected route"],
  ["Experience", "Suitable experience to be discussed"],
  ["Tour format", "Private luxury cycling holiday"],
  ["Best season", "Spring and autumn, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Discover Morocco by Bike",
    text: "Explore selected cycling roads and landscapes across Morocco, from mountain scenery and beautiful valleys to traditional villages and distinctive rural regions.",
  },
  {
    number: "02",
    title: "A Journey Designed Around You",
    text: "Enjoy a private seven-day cycling holiday with a programme discussed around your preferred dates, group size, riding experience and travel expectations.",
  },
  {
    number: "03",
    title: "Exceptional Mountain Scenery",
    text: "Experience the character of Morocco's mountain regions, with scenic roads, changing landscapes, impressive viewpoints and opportunities to discover local culture.",
  },
  {
    number: "04",
    title: "Comfort Beyond the Ride",
    text: "Discuss boutique accommodation, private transfers, meals and additional comfort arrangements as part of your personalised luxury cycling proposal.",
  },
];

const beyondTrail = [
  {
    title: "The Atlas Mountains",
    text: "Discover the impressive mountain landscapes of Morocco, with traditional settlements, cultivated valleys and scenic roads connecting different regions.",
  },
  {
    title: "Traditional Villages",
    text: "Experience the rural character of Morocco, passing traditional villages and communities that reflect the country's diverse landscapes and cultural heritage.",
  },
  {
    title: "Moroccan Landscapes",
    text: "Enjoy the changing scenery along your selected route, from mountain roads and green valleys to open countryside and dramatic natural viewpoints.",
  },
  {
    title: "A Personal Travel Experience",
    text: "Combine memorable days in the saddle with a carefully planned private journey, tailored to your group's preferred pace, comfort and interests.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Morocco and Journey Preparation",
    location: "Agreed arrival point – first destination",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Arrival day – cycling arrangements",
    image: images.overview,
    text: "Begin your private luxury cycling holiday with the agreed arrival and transfer arrangements. Meet the team, review the seven-day programme and discuss the selected cycling routes, equipment and daily arrangements. Depending on your arrival time and confirmed itinerary, there may be an opportunity for a short introductory ride. Your meeting point, accommodation and first overnight arrangements will be confirmed in your personalised proposal. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet the team at the agreed arrival point",
      "Review the seven-day cycling programme",
      "Discuss the selected routes and riding conditions",
      "Prepare and check your bicycle",
      "Review personal equipment and support arrangements",
      "Enjoy an introductory exploration if time allows",
      "Discuss the following day's cycling stage",
      "Settle into the agreed accommodation",
    ],
  },
  {
    day: "02",
    title: "Discover the Scenic Roads of Morocco",
    location: "Selected cycling region – first full stage",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Scenic road cycling – selected route",
    image: images.road,
    text: "Start the cycling programme with a selected route through the landscapes of your chosen region. Discover the character of Morocco's countryside, with scenic roads, mountain views and traditional settlements along the way. The route will be planned around your group's riding experience and preferred pace. Daily distance, elevation gain, road conditions and overnight arrangements will be confirmed before departure. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's route and local conditions",
      "Prepare your bicycle and personal equipment",
      "Set out along the selected scenic roads",
      "Discover the landscapes of the region",
      "Pass through selected rural settlements",
      "Enjoy planned breaks and refreshments",
      "Stop at suitable viewpoints along the route",
      "Finish at the agreed accommodation",
    ],
  },
  {
    day: "03",
    title: "Mountain Roads and Traditional Villages",
    location: "Selected mountain region",
    distance: "≈ 38–60 km",
    elevation: "≈ 580–1180 m", riding: "Road cycling – mountain stage",
    image: images.mountains,
    text: "Continue your journey through selected mountain roads and traditional landscapes. The day's programme can be adapted to include scenic climbs, winding descents and routes through rural communities. Enjoy the changing scenery and discover another side of Morocco beyond its main cities. The exact route, climbing profile, distance, elevation gain and overnight destination will depend on the programme confirmed for your group. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the selected mountain route",
      "Check bicycle condition and equipment",
      "Continue along the agreed cycling roads",
      "Experience the surrounding mountain scenery",
      "Discover traditional villages along the route",
      "Enjoy planned viewpoints and stops",
      "Complete the agreed cycling stage",
      "Arrive at the planned accommodation",
    ],
  },
  {
    day: "04",
    title: "Explore the Valleys and Countryside",
    location: "Selected valley region",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Scenic road cycling – valley stage",
    image: images.valley,
    text: "Spend the day exploring the valleys and countryside along your selected cycling route. Discover cultivated landscapes, traditional settlements and the distinctive scenery of Morocco's rural regions. The route can be planned around your group's preferred riding distance and pace, with time for suitable stops and local discoveries. Daily distance, elevation gain and overnight arrangements will be confirmed in your final itinerary. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the selected valley route",
      "Prepare your bicycle for the day's ride",
      "Set out through the surrounding countryside",
      "Discover cultivated valleys and rural landscapes",
      "Pass through traditional settlements",
      "Enjoy planned breaks and refreshments",
      "Take time for selected scenic viewpoints",
      "Finish at the agreed overnight destination",
    ],
  },
  {
    day: "05",
    title: "A Memorable Day of Mountain Cycling",
    location: "Selected mountain roads and surrounding region",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Road cycling – mountain and valley stage",
    image: images.road,
    text: "Continue your private cycling holiday with another selected mountain and valley route. Depending on the confirmed programme, the day may include longer climbs, scenic descents and quiet roads through the surrounding countryside. The route will reflect your group's cycling experience and the overall rhythm of the journey. Exact distance, elevation gain, road conditions and overnight destination will be confirmed during planning. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's cycling programme",
      "Check bicycle condition and equipment",
      "Set out along the selected mountain roads",
      "Discover changing scenery throughout the stage",
      "Pass through selected villages and valleys",
      "Enjoy planned refreshments and rest stops",
      "Complete the agreed cycling route",
      "Arrive at the planned accommodation",
    ],
  },
  {
    day: "06",
    title: "Discover More of Morocco by Bike",
    location: "Selected region – final full cycling stage",
    distance: "≈ 38–60 km",
    elevation: "≈ 580–1180 m", riding: "Scenic road cycling – final full stage",
    image: images.village,
    text: "Enjoy another day of cycling through the landscapes selected for your private holiday. The programme can combine scenic mountain roads, rural routes and opportunities to experience the local character of the region. The daily riding distance and climbing will be adapted to the agreed itinerary and your group's preferences. After the ride, enjoy the agreed accommodation and prepare for the final day. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the selected cycling route",
      "Prepare your bicycle and riding equipment",
      "Set out on the agreed scenic roads",
      "Explore the landscapes of the region",
      "Discover traditional settlements and local scenery",
      "Enjoy planned breaks along the way",
      "Complete the final full cycling stage",
      "Prepare for the journey's last day",
    ],
  },
  {
    day: "07",
    title: "Final Ride and Departure",
    location: "Agreed finishing point",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Final cycling stage or departure arrangements",
    image: images.cycling,
    text: "Complete your seven-day private luxury cycling holiday with the final agreed programme. Depending on your departure arrangements and available time, the day may include a short scenic ride or a relaxed transfer towards the confirmed finishing point. After the journey, complete the agreed departure arrangements. The final route, departure point and any return transfer will be confirmed in your personalised itinerary. Build toward the final scenic section, then regroup before the planned finish or transfer. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the final day's programme",
      "Prepare your bicycle if a ride is planned",
      "Enjoy the final selected cycling route",
      "Take time for the last scenic stops",
      "Complete the agreed cycling stage",
      "Return equipment as arranged",
      "Finish at the confirmed destination",
      "Arrange the agreed departure or transfer",
    ],
  },
];

const inclusions = [
  "Seven-day route planning and cycling arrangements",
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
    text: "Use a bicycle in excellent mechanical condition, with suitable gearing, reliable brakes and tyres appropriate for the confirmed roads and terrain selected for your holiday.",
  },
  {
    title: "Prepare for Mountain Climbs",
    text: "Depending on the selected regions, your holiday may include mountain terrain and changing road profiles. Your fitness and climbing experience should match the route and daily programme.",
  },
  {
    title: "Bring Your Cycling Equipment",
    text: "Bring a suitable helmet, cycling clothing, gloves, glasses, footwear, hydration equipment, sun protection and basic personal repair supplies.",
  },
  {
    title: "Be Ready for Changing Conditions",
    text: "Temperatures and weather can vary between regions and mountain areas. Carry suitable layers and protection against sun, wind and cooler conditions.",
  },
];

const faqs = [
  {
    q: "How long is the Private Luxury Cycling Holiday in Morocco?",
    a: "The experience is planned as a seven-day private cycling holiday in Morocco. The final programme, including the selected regions, daily routes and travel arrangements, will be confirmed in your personalised proposal.",
  },
  {
    q: "Which regions will we visit during the journey?",
    a: "The regions depend on your preferred experience and the final route. The Atlas Mountains and selected Moroccan valleys and countryside can be discussed when planning your private holiday.",
  },
  {
    q: "Is this a private luxury cycling holiday?",
    a: "Yes. The journey is designed as a private, tailored experience. Your dates, cycling programme, group size, accommodation expectations and travel arrangements can be discussed around your preferences.",
  },
  {
    q: "Where does the cycling holiday start?",
    a: "The exact meeting point and starting arrangements will be confirmed in your trip proposal. Transfers from Marrakech or another agreed location can be discussed during planning.",
  },
  {
    q: "Where does the journey finish?",
    a: "The finishing point depends on the selected route and your agreed programme. The final destination and any return transfer will be confirmed in your itinerary.",
  },
  {
    q: "What kind of cycling can we expect?",
    a: "The holiday focuses on road cycling through selected Moroccan regions. Depending on the route, the programme may include mountain roads, valley landscapes, scenic climbs and traditional villages.",
  },
  {
    q: "How far will we cycle each day?",
    a: "Daily distances have not been fixed on this page. They depend on the selected routes, your group's experience, road conditions and the agreed programme. Exact distances will be confirmed during trip planning.",
  },
  {
    q: "How much climbing should we expect?",
    a: "The amount of climbing depends on the selected regions and routes. Morocco offers a variety of mountain and valley roads, but exact daily elevation figures will be confirmed once the itinerary has been planned.",
  },
  {
    q: "Is this holiday suitable for beginner cyclists?",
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
    q: "What is the best season for a cycling holiday in Morocco?",
    a: "Spring and autumn can offer suitable conditions for cycling in many Moroccan regions. Weather varies by season and location, so local road and weather conditions should be checked before departure.",
  },
  {
    q: "Can the holiday be customised for our group?",
    a: "The journey is planned as a private experience. You can discuss your preferred dates, group size, riding ability, route interests, accommodation expectations and travel arrangements when requesting your proposal.",
  },
  {
    q: "What should we bring for the journey?",
    a: "Bring a helmet, suitable cycling clothing, gloves, shoes, hydration, sun protection, a windproof layer and personal bicycle repair supplies. Include warmer clothing for changing mountain conditions.",
  },
];

const relatedTours = [
  {
    category: "LUXURY CYCLING",
    title: "Tizi n’Test Luxury Cycling Journey",
    text: "Discover spectacular High Atlas roads on a private luxury cycling journey through one of Morocco's memorable mountain regions.",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/tizi-n-test-luxury-cycling-journey-4-day",
  },
  {
    category: "ROAD CYCLING",
    title: "Todra and Dades Luxury Road Journey",
    text: "Explore the dramatic landscapes of Todra Gorge and the Dades Valley on a private southern Morocco cycling journey.",
    image: "/images/south-morocco-cycling-tour.jpg",
    href: "/cycling-trips/trip/todra-and-dades-luxury-road-journey-6-day",
  },
  {
    category: "ROAD CYCLING",
    title: "South Morocco Road Cycling Journey",
    text: "Experience southern Morocco by bike, discovering changing landscapes, traditional regions and scenic roads.",
    image: "/images/south-morocco-cycling-expedition.jpg",
    href: "/cycling-trips/trip/south-morocco-road-cycling-journey-6-day",
  },
];

export default function PrivateLuxuryCyclingHolidayMorocco7DaysPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Luxury road cycling holiday through the mountain landscapes of Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · ATLAS MOUNTAINS · PRIVATE · LUXURY CYCLING · 7 DAYS</span>
            <h1>Private Luxury Cycling Holiday Morocco</h1>
            <p className="at-landscape-lead">7 days of cycling through Morocco.</p>
            <p className="at-hero-description">
            Discover Morocco on a seven-day
            private luxury cycling holiday.
            Ride selected mountain roads,
            explore beautiful valleys and
            traditional villages, and experience
            the country's remarkable landscapes
            with a personalised programme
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
        <div className="at-trip-duration" aria-label="7 Days">
          <strong>7</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Private Luxury Cycling Holiday Morocco</h2>
          <div className="at-trip-proof"><span>Morocco</span>
              <span>Private luxury road cycling</span>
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
                <div><span>Difficulty</span><strong>Adapted to the selected route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private luxury road cycling</strong></div>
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
              The Private Luxury Cycling Holiday
              Morocco is a seven-day experience
              for riders who want to discover
              the country's remarkable landscapes
              through a carefully planned
              cycling journey.
            </p>
<p className="at-copy">
              Ride selected mountain roads,
              explore beautiful valleys and
              discover traditional villages
              along routes chosen around
              your group's interests and
              cycling experience.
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
            <ContactEnquiryForm tourName={"Private Luxury Cycling Holiday Morocco"} destination={"Morocco"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">SEVEN DAYS IN MOROCCO</span>
              <h2 className="at-heading">Private Luxury Cycling Holiday Morocco Itinerary</h2>
            </div>
            <p>
              Seven days of road cycling
              through selected Moroccan
              landscapes. Daily routes,
              distances, elevation, overnight
              arrangements and transfers
              are confirmed during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines the proposed
            structure of the seven-day holiday.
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
              <h2 className="at-heading">What Is Included in Your Private Luxury Cycling Holiday?</h2>
            </div>
            <p>
              Final inclusions are confirmed
              in your booking proposal.
              Check your personalised itinerary
              for accommodation, transport,
              meals and services included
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
              about the Private Luxury Cycling
              Holiday Morocco. Contact our team
              if you need more details before
              planning your seven days.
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
          <img src={images.final} alt="Luxury cycling journey through the mountain landscapes of Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR PRIVATE MOROCCO JOURNEY STARTS HERE</span>
          <h2>Ready to Plan Your Luxury Cycling Holiday?</h2>
          <p>
            Tell us your preferred dates,
            group size, cycling experience
            and accommodation preferences.
            We can discuss the daily routes,
            selected regions, meeting point,
            overnight arrangements, finishing
            point and services for your
            seven-day cycling holiday.
          </p>
          <a className="at-button" href="/contact">Plan Your Private Cycling Holiday <span>→</span></a>
        </div>
      </section>

      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Luxury Cycling Adventures in Morocco</h2>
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20private%20luxury%20cycling%20holiday%20morocco%207%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}