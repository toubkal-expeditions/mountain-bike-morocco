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
  title: "Guided Anti-Atlas Gravel Discovery – 4 Days",
  description:
    "Discover the Anti-Atlas on a four-day gravel cycling adventure from Tafraoute through the Ameln Valley, Aït Mansour Gorge and the Painted Rocks of southern…",
  alternates: {
    canonical: "/cycling-trips/trip/anti-atlas-gravel-discovery-4-day",
  },
};

const images = {
  hero: "/images/gravel-atlas-to-sahara-desert-mtb-tour.jpg",
  overview: "/images/gravel-cycling-morocco-expeditions.jpg",
  mountains: "/images/gravel-cycling-atlas-mountains.jpg",
  trails: "/images/gravel-adventure-cycling-morocco.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  valley: "/images/gravel-adventure-morocco.jpg",
  cycling: "/images/gravel-desert-cycling-expedition.jpg",
  final: "/images/gravel-desert-cycling-morocco.JPG",
};

const facts = [
  ["Duration", "4 days"],
  ["Destination", "Anti-Atlas, southern Morocco"],
  ["Starting point", "Tafraoute"],
  ["Main areas", "Ameln Valley, Aït Mansour and Painted Rocks"],
  ["Cycling style", "Gravel cycling"],
  ["Estimated distance", "170–200 km"],
  ["Estimated elevation", "2,600–3,650 m"],
  ["Difficulty", "Intermediate"],
  ["Tour format", "Private multi-day gravel adventure"],
  ["Best season", "Autumn, winter and spring, subject to conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Discover the Anti-Atlas Mountains",
    text: "Explore the distinctive landscapes around Tafraoute, with rugged granite mountains, rocky formations and spectacular views across the Anti-Atlas.",
  },
  {
    number: "02",
    title: "Ride the Aït Mansour Gorge",
    text: "Cycle through remote mountain terrain towards the beautiful Aït Mansour Gorge, where palm groves, traditional villages and dramatic rocky landscapes create a remarkable contrast.",
  },
  {
    number: "03",
    title: "Explore the Ameln Valley",
    text: "Ride through the Ameln Valley and its traditional Berber villages, discovering cultivated terraces, quiet rural roads and the impressive granite mountains surrounding Tafraoute.",
  },
  {
    number: "04",
    title: "Discover the Painted Rocks",
    text: "Finish your gravel adventure with a ride towards the famous Painted Rocks, one of the most unusual granite landscapes in the Tafraoute region.",
  },
];

const beyondTrail = [
  {
    title: "The character of the Anti-Atlas",
    text: "Discover a distinctive mountain region shaped by rugged granite formations, rocky ridges, open valleys and the changing colours of southern Morocco.",
  },
  {
    title: "Traditional mountain villages",
    text: "Explore the Ameln Valley and its rural communities, where traditional architecture and cultivated terraces reflect the history and character of the region.",
  },
  {
    title: "The Aït Mansour oasis",
    text: "Experience the contrast between the dry mountain landscape and the palm-filled gorge, with its traditional settlements and green cultivated areas.",
  },
  {
    title: "Remote gravel landscapes",
    text: "Leave the busiest routes behind and explore selected gravel pistes, mountain roads and quieter countryside tracks around Tafraoute.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Tafraoute and Ameln Valley Warm-up",
    location: "Tafraoute – Ameln Valley – Tafraoute",
    distance: "30–35 km",
    elevation: "400–600 m",
    riding: "Gravel warm-up ride",
    image: images.overview,
    text: "Arrive in Tafraoute and settle into the mountain surroundings of the Anti-Atlas. After meeting the local team and checking your gravel bicycle and equipment, enjoy an introductory ride through the beautiful Ameln Valley. Follow selected gravel tracks and quiet roads past traditional Berber villages, cultivated terraces and impressive granite formations. This first stage offers a relaxed introduction to the region and its riding conditions before returning to Tafraoute for the evening. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Arrive in Tafraoute and meet the local team",
      "Review the four-day cycling programme",
      "Check your gravel bicycle and personal equipment",
      "Ride through the Ameln Valley and surrounding villages",
      "Enjoy views of the granite mountains and rural landscapes",
      "Return to Tafraoute for overnight accommodation",
    ],
  },
  {
    day: "02",
    title: "Tafraoute to Aït Mansour Gorge",
    location: "Tafraoute – Anti-Atlas Mountain Tracks – Aït Mansour",
    distance: "55–65 km",
    elevation: "900–1,200 m",
    riding: "Mountain gravel and rural tracks",
    image: images.mountains,
    text: "Today's stage takes you deeper into the Anti-Atlas on a longer gravel cycling adventure. Leave Tafraoute and follow selected mountain tracks and rural roads through rugged landscapes and traditional settlements. The route gradually leads towards the spectacular Aït Mansour Gorge, where the dry rocky mountains give way to palm groves, small gardens and traditional villages. Enjoy the changing scenery throughout the ride before reaching the Aït Mansour area for your overnight stay. Settle into the rhythm of the route and use the first climb to find a steady pace. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast and preparation for the longer cycling stage",
      "Leave Tafraoute and enter the surrounding mountain landscapes",
      "Ride selected gravel pistes and rural mountain roads",
      "Discover remote settlements and changing scenery",
      "Approach the palm-filled Aït Mansour Gorge",
      "Arrive in the Aït Mansour area for overnight accommodation",
    ],
  },
  {
    day: "03",
    title: "Aït Mansour Gorge to Tafraoute via the Anti-Atlas",
    location: "Aït Mansour – Palm Oasis – Mountain Pistes – Tafraoute",
    distance: "45–55 km",
    elevation: "800–1,100 m",
    riding: "Gravel climbs and mountain descents",
    image: images.village,
    text: "After breakfast, begin the ride through the palm-lined landscapes of Aït Mansour before climbing away from the oasis towards the open mountain scenery of the Anti-Atlas. Follow selected gravel routes through rocky hillsides, remote countryside and traditional settlements. The landscape changes throughout the stage, creating a rewarding day of climbing, scenic riding and mountain descents. Continue towards Tafraoute and return to the town for the evening. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast and preparation for the return ride",
      "Ride through the palm groves of Aït Mansour",
      "Climb away from the oasis towards the mountain landscape",
      "Follow selected gravel pistes and rural tracks",
      "Enjoy panoramic views across the Anti-Atlas",
      "Descend towards Tafraoute and return to your accommodation",
    ],
  },
  {
    day: "04",
    title: "Tafraoute and Painted Rocks Gravel Loop",
    location: "Tafraoute – Painted Rocks – Ameln Valley – Tafraoute",
    distance: "40–45 km",
    elevation: "500–750 m",
    riding: "Gravel loop and scenic mountain roads",
    image: images.trails,
    text: "Complete your four-day gravel adventure with a final ride through the remarkable landscapes surrounding Tafraoute. Follow selected gravel tracks and quiet roads towards the famous Painted Rocks, where enormous granite boulders create one of the region's most unusual natural landscapes. Continue through the surrounding countryside and the Ameln Valley before returning to Tafraoute. Celebrate the end of your Anti-Atlas gravel adventure before your onward journey or departure. Build toward the final scenic section, then regroup before the planned finish or transfer. Link gravel pistes with quiet paved connectors, adapting the pace to changing surfaces and rolling climbs. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Breakfast and final equipment check",
      "Begin the final gravel cycling stage from Tafraoute",
      "Ride towards the famous Painted Rocks",
      "Explore the surrounding granite formations and countryside",
      "Continue through selected Ameln Valley routes",
      "Return to Tafraoute and finish the four-day adventure",
    ],
  },
];

const inclusions = [
  "Trip planning and route coordination",
  "Local cycling support as agreed in your itinerary",
  "Accommodation specified in your confirmed itinerary",
  "Meals explicitly listed in your confirmed itinerary",
  "Bicycle rental if specifically included",
  "Luggage or equipment transfers if agreed",
  "Transfers specified in your final proposal",
  "Support vehicle if explicitly included in your proposal",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Gravel bicycle unless included in your proposal",
  "Personal cycling equipment and clothing",
  "Meals and drinks not specified in the itinerary",
  "Personal expenses and tips",
  "Additional accommodation before or after the tour",
  "Additional activities and services not included in your proposal",
];

const preparation = [
  {
    title: "Choose a Suitable Gravel Bike",
    text: "Bring a gravel bicycle suitable for the selected mountain roads and surfaces. Tyre width, gearing, brakes and overall setup should match the gravel pistes, climbs and descents around Tafraoute and Aït Mansour.",
  },
  {
    title: "Prepare for Mountain Terrain",
    text: "The Anti-Atlas includes rocky landscapes, gravel tracks and changing road conditions. Your bicycle setup should be checked against the selected route, including longer climbs and rougher sections.",
  },
  {
    title: "Build Your Cycling Endurance",
    text: "This four-day experience includes approximately 170–200 km of riding, with consecutive days in the saddle. Previous cycling experience and preparation for mountain gravel stages are recommended.",
  },
  {
    title: "Pack for Four Days of Cycling",
    text: "Bring a suitable helmet, gloves, cycling glasses, comfortable clothing, footwear, sun protection, hydration equipment and personal repair supplies. Pack appropriate clothing for changing mountain temperatures.",
  },
];

const faqs = [
  {
    q: "How long is the Anti-Atlas Gravel Discovery tour?",
    a: "The tour is planned as a four-day gravel cycling experience, with approximately 170–200 km of total riding across the four stages. Daily distances are estimated and depend on the final route selection.",
  },
  {
    q: "Where does the tour start?",
    a: "The proposed starting and finishing point is Tafraoute, in the Anti-Atlas region of southern Morocco. The final meeting and transfer arrangements will be confirmed in your trip proposal.",
  },
  {
    q: "Which places will we discover during the tour?",
    a: "The proposed itinerary explores Tafraoute, the Ameln Valley, Aït Mansour Gorge and the famous Painted Rocks. These locations showcase the region's granite mountains, traditional villages and palm-filled landscapes.",
  },
  {
    q: "How far do we cycle each day?",
    a: "The estimated daily distances are 30–35 km on Day 1, 55–65 km on Day 2, 45–55 km on Day 3 and 40–45 km on Day 4. The final distances depend on the selected tracks and confirmed route.",
  },
  {
    q: "How much elevation gain is included?",
    a: "The estimated climbing is approximately 400–600 m on Day 1, 900–1,200 m on Day 2, 800–1,100 m on Day 3 and 500–750 m on Day 4. These are planning estimates rather than verified GPX figures.",
  },
  {
    q: "What type of terrain can we expect?",
    a: "The programme is designed around gravel cycling and may include mountain pistes, rocky gravel sections, quiet rural roads and paved connections. Exact road surfaces depend on the confirmed route.",
  },
  {
    q: "How difficult is the Anti-Atlas Gravel Discovery?",
    a: "The proposed programme is best suited to intermediate gravel cyclists with previous multi-day riding experience. The longer mountain stages include significant climbing. Difficulty should be checked against the final GPX route and your riding experience.",
  },
  {
    q: "Are the daily distances and elevation fixed?",
    a: "The distances and elevation gains shown on this page are estimates for planning purposes. The exact figures must be checked against the final GPX tracks and may change according to route conditions.",
  },
  {
    q: "Do we need our own gravel bicycles?",
    a: "You can discuss bringing your own bicycle or arranging a rental. Bicycle availability, specifications, rental costs and equipment arrangements must be confirmed in your trip proposal.",
  },
  {
    q: "Is accommodation included?",
    a: "Accommodation arrangements will be specified in your final proposal. The proposed itinerary includes overnight stays in Tafraoute and the Aït Mansour area. Check your confirmed itinerary for the accommodation standard and included services.",
  },
  {
    q: "Is a support vehicle available?",
    a: "Support vehicle arrangements can be discussed when planning your tour. Any included vehicle support, luggage transfers or assistance will be specified in your final proposal.",
  },
  {
    q: "What is the best time for gravel cycling in the Anti-Atlas?",
    a: "Autumn, winter and spring can offer suitable conditions for cycling in southern Morocco, depending on the route and weather. Your travel dates should be considered when selecting the programme.",
  },
  {
    q: "Can the route be customised?",
    a: "This private experience can be discussed around your riding level, preferred terrain, travel dates and available services. The final route and arrangements should be agreed before booking.",
  },
  {
    q: "What should I bring for the tour?",
    a: "Bring a helmet, cycling clothing, gloves, suitable footwear, hydration equipment, sun protection and personal bicycle tools. You should also pack clothing for changing temperatures and the four-day programme.",
  },
];

const relatedTours = [
  {
    category: "GRAVEL CYCLING",
    title: "Atlas Mountains Gravel Ride",
    text: "Discover mountain roads, rural valleys and traditional villages on a multi-day gravel cycling adventure.",
    image: "/images/gravel-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-mountains-gravel-ride-4-day",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Atlas to Desert Gravel Adventure",
    text: "Explore changing landscapes on a longer gravel journey connecting the Atlas region with southern Morocco.",
    image: "/images/gravel-atlas-to-sahara-desert-mtb-tour.jpg",
    href: "/cycling-trips/trip/atlas-to-desert-gravel-adventure-ride-5-day",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Gravel Cycling from Marrakech",
    text: "Enjoy a private one-day gravel ride through selected countryside routes around Marrakech.",
    image: "/images/gravel-desert-cycling-morocco.JPG",
    href: "/cycling-trips/trip/gravel-cycling-from-marrakech-1-day",
  },
];

export default function AntiAtlasGravelDiscovery4DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Gravel cycling through the Anti-Atlas mountains in southern Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">PRIVATE GUIDED GRAVEL CYCLING · TAFRAOUTE</span>
            <h1>Anti-Atlas Gravel Discovery</h1>
            <p className="at-landscape-lead">Four days through Tafraoute, Aït Mansour and the Painted Rocks.</p>
            <p className="at-hero-description">
              Ride the mountain roads and remote gravel routes of southern Morocco,
              with a four-day programme through the Ameln Valley, Aït Mansour Gorge
              and the granite landscapes around Tafraoute.
            </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="4 Days">
          <strong>4</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Anti-Atlas Gravel Discovery</h2>
          <div className="at-trip-proof"><span>Anti-Atlas, southern Morocco</span>
              <span>Gravel cycling</span>
              <span>Private multi-day gravel adventure</span></div>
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
                <div><span>Destination</span><strong>Anti-Atlas, southern Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>4 days</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Intermediate</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Gravel cycling</strong></div>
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
                    The Anti-Atlas Gravel Discovery is a four-day cycling experience
                    based around Tafraoute, one of southern Morocco’s most distinctive
                    mountain destinations. Ride through rugged granite landscapes,
                    remote valleys and traditional rural communities.
                  </p>
<p className="at-copy">
                    Follow routes through the Ameln Valley, explore the palm-filled
                    Aït Mansour Gorge and visit the remarkable Painted Rocks. Each
                    stage reveals a different landscape and character of the Anti-Atlas.
                  </p>
<p className="at-copy">
                    The proposed itinerary covers approximately 170–200 km, with an
                    estimated total elevation gain of 2,600–3,650 m. These are planning
                    estimates and should be checked against the final GPX routes.
                  </p>
<p className="at-copy">
                    Begin and finish in Tafraoute, surrounded by the granite mountains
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
            <ContactEnquiryForm tourName={"Anti-Atlas Gravel Discovery"} destination={"Anti-Atlas, southern Morocco"} cyclingType={"Gravel Cycling"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">FOUR DAYS IN MOROCCO</span>
              <h2 className="at-heading">Anti-Atlas Gravel Discovery Itinerary</h2>
            </div>
            <p>
              Four gravel stages based around Tafraoute,
              exploring the Ameln Valley, Aït Mansour Gorge
              and Painted Rocks through the landscapes
              of the Anti-Atlas.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The proposed itinerary covers approximately
            170–200 km of gravel cycling, with an estimated
            total elevation gain of 2,600–3,650 m.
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
              <h2 className="at-heading">What Is Included in Your Gravel Tour?</h2>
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
              the Anti-Atlas Gravel Discovery. Contact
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

      <section className="at-final-cta">
        <div className="at-final-image">
          <img src={images.final} alt="Gravel cycling landscape in southern Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR GRAVEL ADVENTURE STARTS HERE</span>
          <h2>Ready to Discover the Anti-Atlas by Gravel Bike?</h2>
          <p>
            Tell us your preferred dates, group size,
            cycling experience and bicycle requirements.
            We can discuss this four-day gravel adventure
            around Tafraoute, the Ameln Valley and
            Aït Mansour Gorge, and help plan an
            experience suited to your riding style.
          </p>
          <button className="at-button" type="button" popoverTarget="enquiry">Plan Your Gravel Adventure <span>→</span></button>
        </div>
      </section>

        </div>
      </div>

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Gravel Cycling Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to experience Morocco,
              from mountain gravel rides in the Atlas
              to remote journeys through southern
              landscapes and the Anti-Atlas region.
            </p>
          </div>
          <div className="cycling-home__tour-grid cycling-home__tour-grid--related">
        {relatedTours.map((tour) => (
          <article className="cycling-home__tour-card english-tour-card" key={tour.title}>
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

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20anti%20atlas%20gravel%20discovery%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">Close <span aria-hidden="true">×</span></button>
        </div>
        <ContactEnquiryForm
          tourName="Anti-Atlas Gravel Discovery – 4 Days"
          destination="Anti-Atlas, southern Morocco"
          cyclingType="Gravel Cycling"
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
              <a href="/cycling-trips/gravel">Gravel Cycling</a>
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20anti%20atlas%20gravel%20discovery%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}



