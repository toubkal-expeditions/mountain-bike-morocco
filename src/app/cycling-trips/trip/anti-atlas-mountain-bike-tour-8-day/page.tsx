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
  title:
    "Anti-Atlas Mountain Bike Tour Morocco – 8 Days",
  description:
    "Explore Morocco's Anti-Atlas Mountains on an eight-day mountain bike adventure. Discover rugged mountain terrain, remote villages, rocky valleys and spectacular landscapes.",
  alternates: {
    canonical: "/cycling-trips/trip/anti-atlas-mountain-bike-tour-8-day",
  },
};

const images = {
  hero: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  overview: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  mountains: "/images/singletrack-mtb-atlas-mountains.jpg",
  trails: "/images/e-mtb-tour-morocco.jpg",
  village: "/images/group-cycling-tour-morocco.jpg",
  valley: "/images/gravel-cycling-morocco.jpg",
  cycling: "/images/mountain-bike-morocco-hero.jpg",
  final: "/images/Desert-Agafay-Morocco.jpg",
};

const facts = [
  ["Duration", "8 days / 7 nights"],
  ["Destination", "Anti-Atlas Mountains, Morocco"],
  ["Starting point", "Marrakech"],
  ["Main areas", "Anti-Atlas mountain region"],
  ["Cycling style", "Mountain biking"],
  ["Difficulty", "To be confirmed against the final route"],
  ["Experience", "Mountain biking experience recommended"],
  ["Tour format", "Private cycling adventure"],
  ["Best season", "Spring and autumn"],
];

const highlights = [
  {
    number: "01",
    title: "Explore the Anti-Atlas",
    text: "Discover a distinctive mountain region known for its rugged scenery, rocky formations, remote valleys and traditional Moroccan villages.",
  },
  {
    number: "02",
    title: "Ride Natural Mountain Trails",
    text: "Experience a selection of mountain biking routes through varied terrain, with trails chosen according to your riding ability and experience.",
  },
  {
    number: "03",
    title: "Discover Remote Villages",
    text: "Ride through rural landscapes and traditional settlements, discovering the quieter side of Morocco away from the main tourist routes.",
  },
  {
    number: "04",
    title: "Experience Morocco by Bike",
    text: "Combine rewarding mountain biking with impressive landscapes, local culture and the freedom of exploring the Anti-Atlas on two wheels.",
  },
];

const beyondTrail = [
  {
    title: "Traditional village life",
    text: "Discover the character of rural communities, traditional houses and the everyday life of villages scattered across the mountain region.",
  },
  {
    title: "Rugged mountain landscapes",
    text: "Experience the distinctive scenery of the Anti-Atlas, with rocky slopes, unusual geological formations and wide-open mountain views.",
  },
  {
    title: "Local culture and traditions",
    text: "Discover Moroccan hospitality, local architecture, regional food and the traditions of communities along the journey.",
  },
  {
    title: "A quieter side of Morocco",
    text: "Explore a less-travelled mountain region and enjoy a cycling journey focused on nature, discovery and time outdoors.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Marrakech",
    location: "Marrakech",
    distance: "0 km",
    elevation: "0 m",
    riding: "Arrival and bike preparation",
    image: images.overview,
    text: "Arrive in Marrakech and meet the local team. After settling into your accommodation, discuss the mountain biking programme and the arrangements for the journey. There will be time to check your bicycle and equipment, review the planned route and prepare for the transfer towards the Anti-Atlas region. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Arrival and welcome in Marrakech",
      "Meet the local cycling team",
      "Bicycle and equipment check",
      "Tour briefing and preparation",
    ],
  },
  {
    day: "02",
    title: "Journey Towards the Anti-Atlas",
    location: "Marrakech – Anti-Atlas region",
    distance: "Optional 15–25 km",
    elevation: "Optional 200–450 m",
    riding: "Transfer and possible introductory ride",
    image: images.mountains,
    text: "Leave Marrakech and travel towards the Anti-Atlas Mountains. Along the way, the landscape gradually changes as the journey moves away from the city and towards the rugged mountain scenery of southern Morocco. Depending on the final arrangements, an introductory ride can be planned after arrival. Settle into the rhythm of the route and use the first climb to find a steady pace. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Travel towards the Anti-Atlas region",
      "Discover changing mountain landscapes",
      "Prepare for the mountain biking stages",
      "Overnight in the selected mountain area",
    ],
  },
  {
    day: "03",
    title: "First Mountain Biking Experience",
    location: "Anti-Atlas mountain region",
    distance: "35–45 km",
    elevation: "700–1,000 m",
    riding: "Selected mountain trails",
    image: images.trails,
    text: "Begin exploring the Anti-Atlas by mountain bike. Discover the character of the local terrain, with rocky landscapes, mountain tracks and natural trails selected according to the group's riding level. The first full riding day provides an opportunity to become familiar with the region and its terrain. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Explore selected mountain biking routes",
      "Ride through rugged natural landscapes",
      "Discover the character of the Anti-Atlas",
      "Adjust the route to the group's ability",
    ],
  },
  {
    day: "04",
    title: "Mountain Trails and Rocky Landscapes",
    location: "Anti-Atlas mountain region",
    distance: "45–60 km",
    elevation: "900–1,300 m",
    riding: "Mountain biking and natural terrain",
    image: images.valley,
    text: "Continue riding through the Anti-Atlas, discovering more of its varied mountain scenery. Depending on the confirmed route, the day may include rocky tracks, rural paths and sections of natural terrain. The route is planned around your mountain biking experience, equipment and preferred riding style. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Explore another section of the mountain region",
      "Ride selected natural trails and tracks",
      "Enjoy mountain scenery and viewpoints",
      "Continue the multi-day cycling journey",
    ],
  },
  {
    day: "05",
    title: "Discover Remote Valleys and Villages",
    location: "Anti-Atlas valleys",
    distance: "40–55 km",
    elevation: "700–1,100 m",
    riding: "Mountain trails and rural tracks",
    image: images.village,
    text: "Spend another day discovering the rural landscapes of the Anti-Atlas. Ride through valleys and mountain surroundings, passing traditional settlements and areas of cultivated land. The experience combines mountain biking with opportunities to appreciate the region's distinctive scenery and local character. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Ride through selected mountain valleys",
      "Discover traditional rural settlements",
      "Explore varied natural terrain",
      "Enjoy the landscapes of the Anti-Atlas",
    ],
  },
  {
    day: "06",
    title: "A Full Day Exploring the Anti-Atlas",
    location: "Anti-Atlas mountain region",
    distance: "45–60 km",
    elevation: "900–1,400 m",
    riding: "Selected mountain biking routes",
    image: images.mountains,
    text: "Enjoy another full day of mountain biking in the Anti-Atlas. The route can be selected to provide a different perspective on the region, with a combination of suitable trails, mountain tracks and scenic sections. Daily distance and technical demands depend on the final route and the group's ability. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Explore additional mountain biking terrain",
      "Ride routes selected for your experience",
      "Discover more of the mountain scenery",
      "Enjoy another day on the trails",
    ],
  },
  {
    day: "07",
    title: "Final Mountain Biking Stage",
    location: "Anti-Atlas region",
    distance: "30–45 km",
    elevation: "500–900 m",
    riding: "Final selected mountain biking route",
    image: images.cycling,
    text: "Complete the riding programme with a final mountain biking experience in the Anti-Atlas. The route is chosen according to the time available, your interests and the conditions of the terrain. After the ride, prepare for the return journey towards Marrakech or the agreed overnight location. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Enjoy the final planned riding stage",
      "Explore selected mountain trails",
      "Take in the surrounding landscapes",
      "Prepare for the return journey",
    ],
  },
  {
    day: "08",
    title: "Return to Marrakech and Departure",
    location: "Anti-Atlas region – Marrakech",
    distance: "0 km",
    elevation: "0 m",
    riding: "Return transfer and departure arrangements",
    image: images.final,
    text: "After breakfast, begin the return journey towards Marrakech according to your travel arrangements. Depending on your departure time, there may be an opportunity to enjoy some time in the city before the end of your eight-day Anti-Atlas mountain biking adventure. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Breakfast and check-out",
      "Return journey towards Marrakech",
      "Airport transfer if included in your proposal",
      "End of the mountain biking tour",
    ],
  },
];

const inclusions = [
  "Trip planning and route coordination",
  "Local cycling support as agreed in your itinerary",
  "Accommodation specified in your final proposal",
  "Meals explicitly listed in your confirmed itinerary",
  "Support vehicle and transfers specified in your proposal",
  "Luggage assistance where included in your arrangements",
  "On-trip coordination and practical assistance",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Mountain bike and personal cycling equipment unless agreed",
  "Meals and drinks not specified in the itinerary",
  "Personal expenses and tips",
  "Additional nights and transfers not included in your proposal",
  "Services not specifically listed in your confirmed booking",
];

const preparation = [
  {
    title: "Choose a Suitable Mountain Bike",
    text: "The bicycle should be suitable for the terrain included in the confirmed route. Discuss the trail conditions, technical sections and recommended bicycle setup with the team before travelling.",
  },
  {
    title: "Mountain Biking Equipment",
    text: "Bring a suitable helmet, gloves, cycling glasses, comfortable riding clothing and appropriate footwear. Protective equipment and basic repair supplies are recommended for multi-day mountain biking.",
  },
  {
    title: "Fitness and Trail Experience",
    text: "Prepare for consecutive days of riding on potentially varied terrain. Share your mountain biking experience, fitness level and preferred technical difficulty before confirming the route.",
  },
  {
    title: "Sun Protection and Hydration",
    text: "Bring sun protection, sufficient hydration equipment and clothing suitable for changing temperatures. Mountain conditions can vary throughout the day and between different elevations.",
  },
];

const faqs = [
  {
    q: "How long is the Anti-Atlas Mountain Bike Tour?",
    a: "The tour is planned over eight days and seven nights, with arrival and departure arrangements based around Marrakech. The programme includes several days of mountain biking in the Anti-Atlas region.",
  },
  {
    q: "Where does the tour start?",
    a: "The tour starts in Marrakech before travelling towards the Anti-Atlas Mountains. The return journey is planned according to your departure arrangements and the confirmed itinerary.",
  },
  {
    q: "What makes the Anti-Atlas good for mountain biking?",
    a: "The Anti-Atlas is known for its rugged mountain scenery, rocky landscapes, valleys and rural tracks. The actual riding experience depends on the selected routes and the terrain available for the agreed itinerary.",
  },
  {
    q: "What type of mountain bike do I need?",
    a: "A suitable mountain bike is recommended. The exact bicycle setup depends on the confirmed trails, terrain and technical demands. Discuss your bicycle and equipment with the team before booking.",
  },
  {
    q: "Is this tour suitable for beginners?",
    a: "Suitability depends on the final route, daily distances, elevation gain and technical difficulty. Mountain biking experience is recommended. Share your riding background so the route can be discussed at an appropriate level.",
  },
  {
    q: "Will there be a support vehicle?",
    a: "Support arrangements can be discussed when planning your private tour. The availability of a support vehicle, luggage assistance and transfers will be specified in your final trip proposal.",
  },
  {
    q: "What is the best time to visit the Anti-Atlas?",
    a: "Spring and autumn are generally suitable periods for cycling in Morocco. Weather conditions can vary depending on the exact location and elevation, so travel dates should be chosen with the planned route in mind.",
  },
  {
    q: "Are the daily distances and elevations fixed?",
    a: "No fixed distances or elevation figures are promised on this page. They depend on the final route, selected trails and overnight locations, and will be confirmed in your trip proposal.",
  },
  {
    q: "Can I customise the itinerary?",
    a: "The private tour can be discussed around your travel dates, group size, mountain biking experience and preferred riding style. The final route and arrangements are agreed before booking.",
  },
];

const relatedTours = [
  {
    category: "MOUNTAIN BIKE ADVENTURE",
    title: "Atlas Singletrack Mountain Bike Tour",
    text: "Discover natural singletrack, mountain trails and traditional villages in the High Atlas.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
  {
    category: "ATLAS CYCLING",
    title: "Atlas and Desert Cycling Tour",
    text: "Combine the mountain scenery of the High Atlas with the contrasting landscapes around Agafay.",
    image: "/images/Desert-Agafay-Morocco.jpg",
    href: "/cycling-trips/trip/atlas-and-desert-cycling-tour-9-day",
  },
  {
    category: "E-MTB EXPERIENCE",
    title: "Atlas Mountains E-Bike Tour",
    text: "Experience the Atlas landscapes with an electric mountain bike and a route planned around your group.",
    image: "/images/e-mtb-tour-morocco.jpg",
    href: "/cycling-trips/trip/atlas-mountains-e-bike-tour-4-day",
  },
];

export default function AntiAtlasMountainBikeTour8DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Mountain biking through the Anti-Atlas mountains in southern Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">PRIVATE GUIDED MOUNTAIN BIKING · ANTI-ATLAS</span>
            <h1>Anti-Atlas Mountain Bike Tour</h1>
            <p className="at-landscape-lead">Eight days across the rugged Anti-Atlas mountains, valleys and traditional villages.</p>
            <p className="at-hero-description">
              Ride the mountain roads and remote mountain-bike routes of southern Morocco,
              with an eight-day programme through the Anti-Atlas valleys and mountain trails
              and the granite landscapes around Marrakech.
            </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="8 Days">
          <strong>8</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Anti-Atlas Mountain Bike Tour</h2>
          <div className="at-trip-proof"><span>Anti-Atlas Mountains, Morocco</span>
              <span>Mountain biking</span>
              <span>Private cycling adventure</span></div>
        </div>
        <div className="at-trip-actions">
          <span className="at-trip-save" aria-hidden="true">♡</span>
          <a className="at-trip-action" href="#itinerary">Customise Trip</a>
          <a className="at-trip-action at-trip-action-primary" href="#overview-form">Reserve Now <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <div className="at-container at-tour-body">
        <div className="at-tour-detail">

          <section className="at-section at-summary-section at-overview-v2" id="overview">
        <div className="at-container at-overview-v2-grid">
          <div className="at-overview-v2-main">
            <section className="at-tour-information-card" aria-labelledby="tour-information-heading">
              <h2 id="tour-information-heading">Tour Information</h2>
              <div className="at-tour-information-grid"><div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">⌖</span>
                <div><span>Destination</span><strong>Anti-Atlas Mountains, Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>8 days / 7 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>To be confirmed against the final route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Mountain biking</strong></div>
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
                    The Anti-Atlas Mountain Bike Tour is an eight-day cycling experience
                    based around Marrakech, one of southern Morocco’s most distinctive
                    mountain destinations. Ride through rugged granite landscapes,
                    remote valleys and traditional rural communities.
                  </p>
<p className="at-copy">
                    Follow routes through the Ameln Valley, explore the palm-filled
                    Aït Mansour Gorge and visit the remarkable Painted Rocks. Each
                    stage reveals a different landscape and character of the Anti-Atlas.
                  </p>
<p className="at-copy">
                    The proposed itinerary covers approximately Route-dependent, with an
                    estimated total elevation gain of Route-dependent. These are planning
                    estimates and should be checked against the final GPX routes.
                  </p>
<p className="at-copy">
                    Begin and finish in Marrakech, surrounded by the granite mountains
                    of the Anti-Atlas. The programme combines a warm-up ride, two
                    mountain stages and a final scenic loop towards the Painted Rocks.
                  </p>
<p className="at-copy">
                    Share your cycling experience, preferred pace and equipment needs.
                    Your confirmed plan should set out the daily routes, accommodation,
                    meals, transfers and support services agreed for your group.
                  </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Anti-Atlas Mountain Bike Tour"} destination={"Anti-Atlas Mountains, Morocco"} cyclingType={"Mountain Bike"} />
          </aside>
        </div>
      </section>











      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EIGHT DAYS IN MOROCCO</span>
              <h2 className="at-heading">Anti-Atlas Mountain Bike Tour Itinerary</h2>
            </div>
            <p>
              Eight mountain-bike stages based around Marrakech,
              exploring the Ameln Valley, Aït Mansour Gorge
              and Painted Rocks through the landscapes
              of the Anti-Atlas.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The proposed itinerary covers approximately
            Route-dependent of mountain biking, with an estimated
            total elevation gain of Route-dependent.
            Daily distances and climbing are approximate
            planning figures, not verified GPX measurements.
            The final tracks, road surfaces and riding
            conditions should be checked before departure.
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
              <h2 className="at-heading">What Is Included in Your Mountain Bike Tour?</h2>
            </div>
            <p>
              Final inclusions are confirmed in your
              booking proposal. Review the services
              listed below and check your personalised
              itinerary before confirming your trip.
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
              Find answers to common questions about
              the Anti-Atlas Mountain Bike Tour. Contact
              our team if you need more details before
              planning your journey.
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



        </div>
      </div>



<section className="at-final-cta">
        <div className="at-final-image">
          <img src={images.final} alt="Mountain-bike landscape in southern Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR MOUNTAIN BIKE ADVENTURE STARTS HERE</span>
          <h2>Ready to Discover the Anti-Atlas by Mountain Bike?</h2>
          <p>
            Tell us your preferred dates, group size,
            cycling experience and bicycle requirements.
            We can discuss this eight-day mountain-bike adventure
            around Marrakech, the Ameln Valley and
            Aït Mansour Gorge, and help plan an
            experience suited to your riding style.
          </p>
          <a className="at-button" href="/contact">Plan Your Mountain Bike Adventure <span>→</span></a>
        </div>
      </section>

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <h2 className="at-heading">More Cycling Adventures in Morocco</h2>
            </div>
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

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20anti%20atlas%20mountain%20bike%20tour%208%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">Close <span aria-hidden="true">×</span></button>
        </div>
        <ContactEnquiryForm
          tourName="Anti-Atlas Mountain Bike Tour – 8 Days"
          destination="Anti-Atlas, southern Morocco"
          cyclingType="Mountain Biking"
        />
      </div>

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
              <a href="/cycling-trips/mountain-bike">Mountain Biking</a>
            </div>
          </div>
          <div>
            <h3>Destinations</h3>
            <div className="at-footer-links">
              <a href="/destinations">All Destinations</a>
              <a href="/destinations/atlas-mountains">Atlas Mountains</a>
              <a href="/destinations/imlil">Imlil</a>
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20anti%20atlas%20mountain%20bike%20tour%208%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}
