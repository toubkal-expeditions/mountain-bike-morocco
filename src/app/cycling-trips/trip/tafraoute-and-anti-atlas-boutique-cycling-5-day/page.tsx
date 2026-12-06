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
  title:
    "Tafraoute and Anti-Atlas Boutique Cycling – 5 Days | Mountain Bike Morocco",
  description:
    "Discover Tafraoute and the Anti-Atlas on a five-day boutique cycling journey through dramatic granite mountains, Berber villages, palm-filled valleys and traditional southern Moroccan landscapes.",
  alternates: {
    canonical:
      "/cycling-trips/trip/tafraoute-and-anti-atlas-boutique-cycling-5-day",
  },
};

const images = {
  hero: "/images/anti-atlas-morocco-cycling-tour.jpg",
  overview: "/images/anti-atlas-cycling-tour.jpg",
  mountains: "/images/anti-atlamountain-biking.jpg",
  road: "/images/adventure-road-cycling-morocco.jpg",
  village: "/images/morocco-berber-valley.jpg",
  valley: "/images/south-morocco-cycling-tour.jpg",
  cycling: "/images/great-south-morocco-bike-tour.jpg",
  final: "/images/south-morocco-cycling-expedition.jpg",
};

const facts = [
  ["Duration", "5 days"],
  ["Destination", "Tafraoute, Morocco"],
  ["Region", "Anti-Atlas Mountains"],
  ["Starting point", "Tafraoute, subject to arrangements"],
  ["Cycling style", "Scenic road and countryside cycling"],
  ["Difficulty", "Moderate, subject to final route"],
  ["Experience", "Leisure and experienced cyclists"],
  ["Tour format", "Private boutique cycling tour"],
  ["Best season", "Spring and autumn, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Discover the Granite Landscapes of Tafraoute",
    text: "Ride through the striking mountain scenery surrounding Tafraoute, where dramatic granite formations, rocky hillsides and wide-open landscapes create one of southern Morocco's most distinctive cycling settings.",
  },
  {
    number: "02",
    title: "Explore the Anti-Atlas Mountains",
    text: "Discover the character of the Anti-Atlas through scenic mountain roads, quiet countryside routes and changing landscapes shaped by rugged terrain and traditional rural life.",
  },
  {
    number: "03",
    title: "Traditional Berber Villages",
    text: "Cycle through the landscapes surrounding traditional Amazigh communities, with opportunities to discover local architecture, cultivated land and the everyday character of the region.",
  },
  {
    number: "04",
    title: "A Boutique Cycling Experience",
    text: "Enjoy a private five-day journey with a flexible programme, carefully planned routes and time to appreciate the scenery, local culture and distinctive atmosphere of the Anti-Atlas.",
  },
];

const beyondTrail = [
  {
    title: "Tafraoute's Granite Country",
    text: "Discover the distinctive granite formations, rocky hills and open landscapes that make the Tafraoute area so recognisable.",
  },
  {
    title: "Amazigh Heritage",
    text: "Experience the cultural character of the Anti-Atlas, with traditional villages, local architecture and the heritage of Amazigh communities.",
  },
  {
    title: "Oasis and Mountain Landscapes",
    text: "Explore the contrasts between rocky mountain scenery, cultivated valleys, palm-filled areas and the drier landscapes of southern Morocco.",
  },
  {
    title: "Time to Enjoy the Journey",
    text: "Balance the cycling programme with time to relax, appreciate the scenery and enjoy the atmosphere of your chosen accommodation.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Tafraoute and First Ride in the Anti-Atlas",
    location: "Tafraoute – Anti-Atlas Mountains",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Scenic mountain and countryside cycling",
    image: images.overview,
    text: "Arrive in Tafraoute and meet your local cycling team. After reviewing the proposed programme and preparing your bicycle, begin with an introductory ride through the landscapes surrounding the town. Discover the rocky scenery and mountain character of the Anti-Atlas while becoming familiar with the terrain and riding conditions. The route and riding time will be adapted to your group's experience and the conditions on the day. Return to your confirmed accommodation after the ride. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Arrive at the agreed meeting point",
      "Meet your local cycling guide",
      "Review the five-day cycling programme",
      "Check bicycles and personal equipment",
      "Begin an introductory ride around Tafraoute",
      "Discover the surrounding granite landscapes",
      "Enjoy suitable stops for photographs and refreshments",
      "Return to your confirmed accommodation",
    ],
  },
  {
    day: "02",
    title: "Granite Mountains and the Landscapes Around Tafraoute",
    location: "Tafraoute – Surrounding Mountain Roads",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Mountain scenery and quiet road cycling",
    image: images.mountains,
    text: "Spend the day exploring selected routes through the granite landscapes surrounding Tafraoute. Ride along scenic roads and countryside tracks, discovering the distinctive rock formations, mountain scenery and open valleys of the Anti-Atlas. The route will be planned according to your group's cycling experience, preferred pace and local conditions. Allow time for scenic stops and opportunities to appreciate the remarkable landscape. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Prepare bicycles and review the day's route",
      "Leave Tafraoute for the selected cycling area",
      "Ride through the granite mountain scenery",
      "Discover open landscapes and rocky formations",
      "Enjoy suitable scenic and refreshment stops",
      "Explore selected countryside roads and tracks",
      "Continue at a comfortable group pace",
      "Return to your accommodation",
    ],
  },
  {
    day: "03",
    title: "Berber Villages and the Valleys of the Anti-Atlas",
    location: "Tafraoute Region – Rural Villages and Valleys",
    distance: "≈ 38–60 km",
    elevation: "≈ 580–1180 m", riding: "Countryside cycling and cultural discovery",
    image: images.village,
    text: "Discover another side of the Anti-Atlas through a cycling route connecting selected rural landscapes and traditional villages. Follow quiet roads and countryside tracks through the mountain foothills, cultivated areas and settlements that reflect the region's Amazigh heritage. Take time to appreciate the architecture and scenery along the way. The exact route and cultural stops will be agreed according to local conditions and your group's interests. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's cycling route",
      "Ride into the rural landscapes around Tafraoute",
      "Discover traditional Amazigh villages",
      "Follow selected countryside roads and tracks",
      "Explore cultivated areas and mountain scenery",
      "Enjoy appropriate cultural and refreshment stops",
      "Take time for photographs and local discovery",
      "Return to your accommodation",
    ],
  },
  {
    day: "04",
    title: "A Deeper Journey Through the Anti-Atlas",
    location: "Anti-Atlas Mountains – Selected Cycling Route",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Full-day scenic cycling experience",
    image: images.road,
    text: "Enjoy a full day of cycling through selected landscapes of the Anti-Atlas. The proposed route offers further opportunities to experience the region's rugged mountain scenery, quiet roads and traditional countryside. Depending on the final programme, the day can focus on a longer scenic ride or a more relaxed route with additional time for exploration. Daily distance, elevation and support arrangements will be confirmed in your personalised itinerary. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Enjoy breakfast and prepare for the ride",
      "Review the selected route and conditions",
      "Set out through the Anti-Atlas countryside",
      "Discover further mountain and valley landscapes",
      "Enjoy planned stops along the route",
      "Take time to appreciate the scenery",
      "Complete the agreed cycling programme",
      "Return to your confirmed accommodation",
    ],
  },
  {
    day: "05",
    title: "Final Tafraoute Ride and Departure",
    location: "Tafraoute – Southern Morocco",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Final scenic cycling experience",
    image: images.valley,
    text: "Enjoy a final cycling experience around Tafraoute, following a selected route that reflects your group's interests and available time. Take in the last views of the Anti-Atlas landscapes and enjoy suitable stops before returning to town. After completing the agreed ride, finish your five-day boutique cycling experience. Onward travel and transfer arrangements can be discussed when planning your tour. Build toward the final scenic section, then regroup before the planned finish or transfer. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Enjoy breakfast at your accommodation",
      "Review the final cycling route",
      "Prepare bicycles and personal equipment",
      "Begin the final ride around Tafraoute",
      "Discover additional mountain or countryside scenery",
      "Enjoy suitable stops and photographs",
      "Complete the agreed cycling experience",
      "Arrange onward travel from Tafraoute",
    ],
  },
];

const inclusions = [
  "Five-day private cycling holiday programme planning",
  "Local cycling guide as agreed in your itinerary",
  "Route planning according to your group's experience",
  "Accommodation for four nights only when included in your proposal",
  "Bicycle rental if specifically included",
  "Support vehicle if explicitly included",
  "Transfers specified in your final proposal",
  "Meals and refreshments only when listed",
  "Cultural visits or activities if agreed",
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
  "Transfers not listed in your proposal",
  "Optional activities not included in your booking",
  "Services not specifically confirmed in your booking",
];

const preparation = [
  {
    title: "Prepare Your Bicycle",
    text: "Bring a suitable road, gravel or mountain bicycle in good mechanical condition for the confirmed routes. The most appropriate bicycle will depend on the selected roads, surfaces and terrain. Rental options can be discussed during planning.",
  },
  {
    title: "Choose Suitable Cycling Clothing",
    text: "Pack comfortable cycling clothing, gloves, suitable footwear and light layers. Conditions can change throughout the day, particularly between exposed mountain roads and sheltered valleys.",
  },
  {
    title: "Bring Essential Equipment",
    text: "A helmet, sunglasses, water bottles, sun protection and basic personal cycling accessories are recommended. Confirm any additional equipment requirements before departure.",
  },
  {
    title: "Plan for Your Riding Level",
    text: "The daily routes will depend on your experience, preferred riding pace and the selected terrain. Share your usual cycling distances and climbing experience when discussing your itinerary.",
  },
];

const faqs = [
  {
    q: "How long is the Tafraoute and Anti-Atlas Boutique Cycling tour?",
    a: "The tour is planned as a five-day private cycling experience based around Tafraoute and the Anti-Atlas Mountains in southern Morocco. The programme combines scenic cycling with opportunities to discover mountain landscapes and traditional villages.",
  },
  {
    q: "Where does the cycling tour start?",
    a: "The proposed starting point is Tafraoute. The exact meeting location, arrival arrangements and any transfers will be confirmed in your personalised itinerary.",
  },
  {
    q: "Is this a private cycling tour?",
    a: "Yes. The tour is designed as a private boutique experience. Your dates, group size, cycling experience, route preferences and travel arrangements can be discussed during planning.",
  },
  {
    q: "What type of bicycle is suitable?",
    a: "The most suitable bicycle depends on the final route. A road bicycle may suit paved mountain roads, while a gravel or mountain bicycle may be more appropriate for routes that include unpaved surfaces. The recommended setup will be confirmed during planning.",
  },
  {
    q: "How difficult is the Tafraoute cycling tour?",
    a: "Difficulty depends on the selected routes, daily distances, elevation gain, road surfaces and cycling experience of your group. The itinerary can be discussed and adapted to your preferred pace and ability.",
  },
  {
    q: "How far will we cycle each day?",
    a: "Daily distances are not fixed on this page. They will depend on the final route, group experience, terrain and local conditions. Exact distances and elevation details will be confirmed in your itinerary.",
  },
  {
    q: "Will we visit traditional Berber villages?",
    a: "The programme is designed to offer opportunities to discover selected traditional Amazigh villages and rural landscapes around Tafraoute. Specific stops and access arrangements will be confirmed during planning.",
  },
  {
    q: "What makes cycling around Tafraoute special?",
    a: "The area is known for its distinctive granite formations, rugged mountain scenery and traditional villages. Cycling offers a way to experience these landscapes at a relaxed pace, with opportunities to stop and appreciate the surroundings.",
  },
  {
    q: "Is the tour suitable for beginners?",
    a: "The experience may suit leisure cyclists with a reasonable level of fitness, depending on the final route. The Anti-Atlas includes hilly terrain, so share your group's experience and usual cycling distances when planning.",
  },
  {
    q: "Can I bring my own bicycle?",
    a: "Yes. You can discuss bringing your own bicycle. Please share the type of bike you plan to use so that the team can consider its suitability for the selected routes.",
  },
  {
    q: "Are bicycles included in the tour?",
    a: "Bicycle rental is not automatically included. You can discuss bringing your own bicycle or arranging a suitable rental. Availability, specifications and costs will be confirmed separately.",
  },
  {
    q: "Is accommodation included?",
    a: "Accommodation depends on the package agreed for your tour. The accommodation category, room arrangements, included nights and meal basis will be specified in your final proposal.",
  },
  {
    q: "Can the tour start or finish in Marrakech?",
    a: "Transfers from or to Marrakech can be discussed as part of your travel arrangements. The transfer schedule, availability and costs will be confirmed in your proposal.",
  },
  {
    q: "What is the best season for cycling in the Anti-Atlas?",
    a: "Spring and autumn can offer comfortable conditions for cycling in the region. Temperatures vary throughout the year, so route timing and daily riding schedules should take local weather into account.",
  },
  {
    q: "What should I bring?",
    a: "Bring suitable cycling clothing, a helmet, comfortable cycling shoes, water bottles, sun protection, sunglasses and light layers. Additional equipment requirements will depend on the confirmed routes.",
  },
];

const relatedTours = [
  {
    category: "LUXURY CYCLING",
    title: "Morocco Luxury Cycling Week",
    text: "Discover selected mountain roads, traditional villages and beautiful valleys on a private cycling holiday.",
    image: "/images/luxury-cycling-holiday-trip-morocco.jpg",
    href: "/cycling-trips/trip/morocco-luxury-cycling-week-7-day",
  },
  {
    category: "ROAD CYCLING",
    title: "Atlas to Sahara Road Cycling Expedition",
    text: "Experience a longer cycling journey through Morocco's mountain landscapes, valleys and southern regions.",
    image: "/images/atlas-mountains-road-cycling-tour.jpg",
    href: "/cycling-trips/trip/atlas-to-sahara-road-cycling-expedition-8-day",
  },
  {
    category: "CYCLING ADVENTURE",
    title: "Skoura Palm Groves and Kasbahs Ride",
    text: "Explore the oasis landscapes of southern Morocco, with palm groves, traditional villages and historic kasbah areas.",
    image: "/images/atlas-valley-cycling-morocco.jpg",
    href: "/cycling-trips/trip/skoura-palm-groves-and-kasbahs-ride-3-day",
  },
];

export default function TafraouteAntiAtlasBoutiqueCycling5DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Cycling through the dramatic mountain landscapes of the Anti-Atlas in Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · TAFRAOUTE · ANTI-ATLAS · PRIVATE CYCLING · 5 DAYS</span>
            <h1>Tafraoute and Anti-Atlas Boutique Cycling</h1>
            <p className="at-landscape-lead">5 days of cycling through Tafraoute, Morocco.</p>
            <p className="at-hero-description">
            Five days of private cycling
            through the striking landscapes
            of southern Morocco. Discover
            Tafraoute's granite mountains,
            traditional Amazigh villages
            and the quiet roads and valleys
            of the beautiful Anti-Atlas.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="5 Days">
          <strong>5</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Tafraoute and Anti-Atlas Boutique Cycling</h2>
          <div className="at-trip-proof"><span>Tafraoute, Morocco</span>
              <span>Scenic road and countryside cycling</span>
              <span>Private boutique cycling tour</span></div>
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
                <div><span>Destination</span><strong>Tafraoute, Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>5 days</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Moderate, subject to final route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Scenic road and countryside cycling</strong></div>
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
              Set in the heart of southern
              Morocco, Tafraoute is surrounded
              by a remarkable landscape
              of granite mountains, rocky
              formations and traditional
              villages. It is a distinctive
              setting for a cycling journey
              away from the busier routes.
            </p>
<p className="at-copy">
              This five-day boutique cycling
              experience explores selected
              roads and countryside routes
              around Tafraoute and the
              Anti-Atlas. Discover the
              changing mountain scenery,
              rural landscapes and cultural
              character of the region.
            </p>
<p className="at-copy">
              The programme combines
              scenic cycling with time
              for local discovery and
              relaxation. Daily routes,
              distances, accommodation
              and support arrangements
              will be discussed and confirmed
              in your personalised proposal.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Tafraoute and Anti-Atlas Boutique Cycling"} destination={"Tafraoute, Morocco"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">FIVE DAYS IN THE ANTI-ATLAS</span>
              <h2 className="at-heading">
                Tafraoute and Anti-Atlas Boutique Cycling Itinerary
              </h2>
            </div>
            <p>
              Five days combining
              scenic mountain cycling,
              granite landscapes,
              traditional villages
              and opportunities to
              discover the character
              of southern Morocco.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines a proposed
            structure for the five-day
            cycling experience. Exact route
            selection, daily distances,
            elevation, riding conditions,
            accommodation, meals, meeting
            points and support arrangements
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
              <h2 className="at-heading">What Is Included in Your Anti-Atlas Cycling Tour?</h2>
            </div>
            <p>
              Final inclusions are confirmed
              in your booking proposal.
              Check your personalised itinerary
              for accommodation, transport,
              meals, bicycle arrangements,
              guide services and any
              additional experiences included.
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
              questions about Tafraoute
              and Anti-Atlas Boutique Cycling.
              Contact our team if you need
              more information before
              planning your five days
              in southern Morocco.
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
          <img
            src={images.final}
            alt="Mountain and countryside scenery in southern Morocco"
          />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR ANTI-ATLAS CYCLING JOURNEY STARTS HERE</span>
          <h2>Ready to Discover Tafraoute and the Anti-Atlas by Bike?</h2>
          <p>
            Tell us your preferred dates,
            group size, cycling experience
            and travel preferences. We can
            discuss suitable routes,
            accommodation, bicycle
            arrangements, transfers,
            support services and the
            details of your five-day journey.
          </p>
          <a className="at-button" href="/contact">
            Plan Your Anti-Atlas Ride <span>→</span>
          </a>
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
              from southern mountain
              landscapes to private luxury
              cycling holidays and longer
              journeys through the Atlas.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20tafraoute%20and%20anti%20atlas%20boutique%20cycling%205%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}