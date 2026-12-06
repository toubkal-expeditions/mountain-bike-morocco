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
  title: "Mixed Ability Private Cycling Break in Morocco – 3 to 5 Days | Mountain Bike Morocco",
  description:
    "Enjoy a three-to-five-day private cycling break in Morocco designed for mixed-ability groups. Choose suitable routes, flexible distances and a relaxed pace through Atlas landscapes, villages and valleys.",
  alternates: {
    canonical: "/cycling-trips/trip/mixed-ability-private-cycling-break-3-to-5-days",
  },
};

const images = {
  hero: "/images/cycling-holiday-trip-from-marrakech.jpg",
  overview: "/images/mountain-biking-atlas-mountains-morocco.jpg",
  mountains: "/images/atlas-cycling-adventure.jpg",
  road: "/images/explore-morocco-cycling-holiday.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  valley: "/images/atlas-valley-cycling-morocco.jpg",
  cycling: "/images/group-morocco-cycling.jpg",
  final: "/images/cycling-holiday-morocco.jpg",
};

const facts = [
  ["Duration", "3 to 5 days / flexible itinerary"],
  ["Destination", "Atlas Mountains, valleys and selected countryside routes"],
  ["Starting point", "Marrakech – meeting point to be confirmed"],
  ["Cycling style", "Private guided cycling with adaptable route options"],
  ["Difficulty", "Easy to challenging, depending on the chosen route"],
  ["Experience", "Mixed-ability riders with varied fitness and confidence"],
  ["Tour format", "Private break for couples, families or groups"],
  ["Accommodation", "Selected according to your personalised itinerary"],
  ["Best season", "Spring and autumn, subject to route and weather conditions"],
];

const highlights = [
  {
    number: "01",
    title: "One Private Break, Different Riding Levels",
    text: "Bring friends, partners or family members with different cycling backgrounds together for a private Moroccan cycling escape. The route plan can take account of varied fitness, confidence and experience rather than expecting everyone to ride at the same level.",
  },
  {
    number: "02",
    title: "Choose Routes That Suit the Group",
    text: "Discuss shorter and longer ride options, manageable climbs, terrain preferences and daily distances before departure. The final programme is designed around the group's shared goals and the practical options available on the selected routes.",
  },
  {
    number: "03",
    title: "Discover Atlas Villages and Landscapes",
    text: "Explore mountain scenery, rural tracks, quiet roads and traditional villages on routes selected for your group. Enjoy time for scenic stops, refreshments and discovering the landscapes beyond the ride.",
  },
  {
    number: "04",
    title: "A Flexible Three-to-Five-Day Escape",
    text: "Choose a three-day break or extend your stay to four or five days. The schedule can balance riding with rest, local experiences and time to enjoy Morocco at a comfortable group pace.",
  },
];

const beyondTrail = [
  {
    title: "A Group with Different Abilities",
    text: "A mixed-ability holiday works best when expectations are discussed openly. Share the group's recent riding experience, preferred terrain and any concerns so the route can be planned with realistic options for everyone.",
  },
  {
    title: "Flexible Routes and Regrouping Points",
    text: "Where the selected route allows, the day can include shorter alternatives, optional extensions or agreed regrouping points. The exact arrangements depend on the terrain, group size, guide plan and local conditions.",
  },
  {
    title: "More Than Just Time on the Bike",
    text: "Build in time for village stops, mountain views, local food and relaxed moments between rides. The itinerary can balance cycling with the wider experience of travelling through Morocco.",
  },
  {
    title: "Extend Your Break to Five Days",
    text: "The three-day programme forms the core escape. Optional fourth and fifth days can add another riding area, a more relaxed schedule or extra time to explore, depending on the route agreed with your group.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Meet in Marrakech and Set the Group's Riding Plan",
    location: "Marrakech – selected Atlas riding area",
    distance: "≈ 32–54 km",
    elevation: "≈ 420–1020 m", riding: "Welcome, equipment check and adaptable introductory ride",
    image: "/images/cycling-holiday-trip-from-marrakech.jpg",
    text: "Meet your guide at the agreed point and talk through the group's experience, expectations and preferred cycling style. Travel to the selected riding area if a transfer is included, then check bicycles, helmets and essential equipment. Begin with a suitable introductory route where timing and conditions allow. This first ride helps establish a comfortable rhythm and identify any adjustments needed for the following days. The exact route, distance and overnight arrangements are confirmed in your personalised itinerary. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet your guide and review the private programme",
      "Discuss the group's different riding levels and preferences",
      "Transfer to the agreed starting area if included",
      "Check bicycles, helmets and personal equipment",
      "Enjoy an introductory ride suited to the agreed group plan",
      "Review the next day's route and overnight arrangements",
    ],
  },
  {
    day: "02",
    title: "Explore Atlas Trails and Countryside at a Comfortable Pace",
    location: "Selected Atlas valleys and villages",
    distance: "≈ 35–57 km",
    elevation: "≈ 500–1100 m", riding: "Guided ride with route options where practical",
    image: "/images/mountain-biking-atlas-mountains-morocco.jpg",
    text: "After breakfast, set out on a route selected for the group's overall ability and interests. Depending on the area, the ride may combine quiet roads, rural tracks or gentle mountain trails. Where the route and guiding arrangements allow, shorter alternatives or agreed regrouping points can help the day work for riders with different levels of confidence and fitness. Enjoy regular breaks and time to appreciate the scenery before reaching the agreed finish and overnight stop. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the route, weather and riding conditions",
      "Choose the agreed route option for the group",
      "Ride at a sustainable pace with suitable breaks",
      "Use agreed regrouping points where the route allows",
      "Enjoy village and landscape stops along the way",
      "Finish at the overnight location in your confirmed plan",
    ],
  },
  {
    day: "03",
    title: "A Final Day of Cycling for the Three-Day Break",
    location: "Selected Atlas route – agreed finish point",
    distance: "Optional, 38–60 km",
    elevation: "Optional, 580–1180 m", riding: "Flexible final ride and return arrangements",
    image: "/images/atlas-cycling-adventure.jpg",
    text: "Enjoy the final ride of the three-day private break. The route can be chosen to suit the group's energy after the first two days, with a shorter scenic option or a more active stage where appropriate. Take time for photographs, refreshments and a final look at the landscapes before completing the core itinerary. Guests extending to four or five days continue with the optional stages below. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the group's preferred pace for the final core day",
      "Ride the agreed route through the selected landscape",
      "Include scenic stops and breaks as appropriate",
      "Finish the three-day option or continue with an extension",
      "Return transfer arrangements follow your confirmed itinerary",
    ],
  },
  {
    day: "04",
    title: "Optional Extension – Discover More of the Atlas",
    location: "Additional Atlas area – to be confirmed",
    distance: "Optional, 32–54 km",
    elevation: "Optional, 420–1020 m", riding: "Optional additional ride with adaptable route choices",
    image: "/images/explore-morocco-cycling-holiday.jpg",
    text: "For the four-day option, add another day to explore a different section of the chosen region or enjoy a more relaxed schedule. The route may offer a new valley, village scenery or an additional trail or road stage, depending on the group's preferences and the conditions. The day's distance, terrain and finish point are agreed in advance so the ride remains appropriate for the group. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Add the fourth day to your private itinerary",
      "Choose the additional route with your guide",
      "Agree the terrain and distance for the group",
      "Allow time for refreshments and scenic stops",
      "Stay overnight according to the confirmed programme",
    ],
  },
  {
    day: "05",
    title: "Optional Fifth Day – A Relaxed Final Ride and Return",
    location: "Selected final route – Marrakech or agreed finish point",
    distance: "Optional, 35–57 km",
    elevation: "Optional, 500–1100 m", riding: "Optional final ride and departure",
    image: "/images/group-morocco-cycling.jpg",
    text: "Choose a fifth day for one more ride or a gentler finish to your cycling break. Depending on the group's energy and departure schedule, this may be a shorter morning route, a final scenic loop or additional time to enjoy the area. Prepare bicycles and luggage for the return journey, with the finishing location and any transfers confirmed in your personalised proposal. Build toward the final scenic section, then regroup before the planned finish or transfer. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Enjoy breakfast and review the final day's schedule",
      "Complete the agreed final ride if timing allows",
      "Adapt the route to the group's energy and preferences",
      "Prepare bicycles and luggage for the return journey",
      "Transfer to Marrakech or the agreed finish point if included",
    ],
  },
];

const inclusions = [
  "Three-to-five-day private cycling programme planning",
  "Route planning around the group's varied fitness, confidence and experience",
  "Private cycling guide or ride support as specified in your proposal",
  "Selected cycling stages and route options agreed for the group",
  "Accommodation only when specified in your proposal",
  "Bicycle rental if specifically included and confirmed",
  "Luggage handling and bicycle transfers only when confirmed",
  "Transfers from Marrakech if specified in your proposal",
  "Meals and refreshments only when listed in your proposal",
  "Support vehicle or additional guiding only as detailed in your confirmed arrangements",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Bicycles unless included in your proposal",
  "Personal cycling clothing, shoes, helmet and equipment",
  "Transfers unless specifically included",
  "Accommodation unless listed in your proposal",
  "Meals and drinks not specified in your itinerary",
  "Personal expenses and tips",
  "Additional activities or extra nights not listed in your proposal",
  "Services not specifically listed in your proposal",
];

const preparation = [
  {
    title: "Share Everyone's Riding Experience",
    text: "Before booking, describe the group's recent cycling experience, confidence on different surfaces, typical ride duration and preferred pace. Honest information helps shape a programme that is enjoyable and realistic for the whole group.",
  },
  {
    title: "Choose Suitable Bikes and Equipment",
    text: "The best bicycle depends on the selected route, which may include paved roads, gravel tracks or mountain-bike terrain. Discuss the route before choosing your bike. Bring a well-maintained bicycle, helmet, gloves, suitable shoes, water bottles and personal repair essentials, or confirm rental arrangements in advance.",
  },
  {
    title: "Prepare at Your Own Level",
    text: "Build a comfortable base of fitness before travelling, but do not assume every rider needs the same training target. Share any limits on distance, climbing or technical terrain so the itinerary can take account of the group's range of abilities.",
  },
  {
    title: "Pack for Changing Mountain Conditions",
    text: "Weather can vary with altitude, season and time of day. Bring sun protection, a light waterproof or windproof layer, warmer clothing for cooler mornings and evenings, personal medication and comfortable off-bike clothes. Confirm luggage limits and resupply arrangements in advance.",
  },
];

const faqs = [
  {
    q: "Is this private cycling break suitable for mixed-ability groups?",
    a: "The trip is designed to be planned around riders with different levels of fitness and confidence. Share each person's experience and preferences before booking so the routes, distances and daily rhythm can be discussed realistically.",
  },
  {
    q: "Can stronger and less experienced riders enjoy the same trip?",
    a: "The itinerary can be planned with a shared group experience in mind. Depending on the route and guiding arrangements, shorter alternatives, optional extensions or regrouping points may be possible. Separate groups or guides should only be assumed if specifically confirmed in your proposal.",
  },
  {
    q: "Can we choose a three-, four- or five-day break?",
    a: "Yes. Day 3 completes the core three-day option, while Days 4 and 5 are optional extensions. The final route, overnight arrangements and services are confirmed in your personalised proposal.",
  },
  {
    q: "What type of cycling will we do?",
    a: "The cycling style depends on the group's preferences and the selected area. Routes may be planned around suitable paved roads, gravel tracks or mountain-bike trails. Discuss the terrain you enjoy and the bicycles available before confirming the itinerary.",
  },
  {
    q: "Do all riders need the same fitness level?",
    a: "No, but the organiser should share the range of abilities in the group. The daily plan can then be discussed around realistic distances, climbing, surfaces and rest stops. The exact options depend on the route and local conditions.",
  },
  {
    q: "Can the daily distances and difficulty be customised?",
    a: "The route can be discussed around the group's preferred distance, climbing, technical confidence and available time. Exact distances, elevation gain and riding times are confirmed once the route has been selected.",
  },
  {
    q: "Where does the tour start and finish?",
    a: "Marrakech is the proposed meeting point. The actual starting area, route direction, finishing point and transfer arrangements depend on the selected itinerary and will be confirmed in your personalised proposal.",
  },
  {
    q: "What is the best time of year for this trip?",
    a: "Spring and autumn are often suitable periods for multi-day cycling in Morocco, but the best dates depend on the route, altitude and weather. Confirm seasonal conditions for your selected travel dates before booking.",
  },
];

const relatedTours = [
  {
    category: "GROUP CYCLING",
    title: "Atlas Cycling Club Tour",
    text: "Join a guided cycling journey through scenic Atlas roads and valleys with an organised cycling group.",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-cycling-club-tour-4-day",
  },
  {
    category: "FAMILY CYCLING",
    title: "Four-Day Family Atlas Explorer",
    text: "Explore Atlas landscapes on a private family cycling journey with a flexible pace and selected routes.",
    image: "/images/atlas-mountains-cycling-expedition.jpg",
    href: "/cycling-trips/trip/four-day-family-atlas-explorer",
  },
  {
    category: "PRIVATE E-MTB",
    title: "Private E-MTB Group Holiday",
    text: "Enjoy a private electric mountain-bike escape with a flexible itinerary through Morocco's mountain landscapes.",
    image: "/images/e-mtb-tour-holiday-morocco.jpg",
    href: "/cycling-trips/trip/private-e-mtb-group-holiday-3-to-5-day",
  },
];

export default function MixedAbilityPrivateCyclingBreakPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Private group cycling journey through Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · MIXED-ABILITY CYCLING · PRIVATE TOUR · 3–5 DAYS</span>
            <h1>Mixed Ability Private Cycling Break</h1>
            <p className="at-landscape-lead">3 to 5 days of cycling through Atlas Mountains, valleys and selected countryside routes.</p>
            <p className="at-hero-description">
            Bring riders with different levels of fitness and experience together for a flexible
            three-to-five-day private cycling break. Explore selected Atlas roads, rural tracks
            and trails with a route plan shaped around your group's interests, confidence
            and preferred pace.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="Flexible Trip">
          <strong>Flexible</strong><span>Trip</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Mixed Ability Private Cycling Break</h2>
          <div className="at-trip-proof"><span>Atlas Mountains, valleys and selected countryside routes</span>
              <span>Private guided cycling with adaptable route options</span>
              <span>Private break for couples, families or groups</span></div>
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
                <div><span>Destination</span><strong>Atlas Mountains, valleys and selected countryside routes</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>3 to 5 days / flexible itinerary</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Easy to challenging, depending on the chosen route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private guided cycling with adaptable route options</strong></div>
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
              This private cycling break brings together riders with different levels of fitness, confidence and experience. Explore selected Atlas roads, rural tracks and trails with a programme discussed around your group's preferences, pace and available time.
            </p>
<p className="at-copy">
              Discover selected paved Atlas roads, valley routes and rural landscapes. The exact stages, daily distances and climbing are chosen according to your riding style and local conditions.
            </p>
<p className="at-copy">
              The route, distances, terrain, riding times, accommodation, meeting point and transfer arrangements will be discussed and confirmed after we understand your group's experience and preferences. Day 3 completes the core option; Days 4 and 5 can extend the journey.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Mixed Ability Private Cycling Break"} destination={"Atlas Mountains, valleys and selected countryside routes"} cyclingType={"Mixed Cycling Tour"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">THREE TO FIVE DAYS OF PRIVATE GROUP CYCLING</span>
              <h2 className="at-heading">Mixed-Ability Private Cycling Break Itinerary</h2>
            </div>
            <p>
              Choose three, four or five days of private cycling through selected Moroccan landscapes. Routes, distances, terrain and riding times are discussed around the group's different abilities and confirmed during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines a flexible three-to-five-day private cycling break. Day 3 completes the core three-day option, while Days 4 and 5 are optional extensions. Exact routes, terrain, distances, riding times, accommodation, meeting point, finishing point and transfers depend on the programme agreed with you.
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
              <h2 className="at-heading">What Is Included in Your Private Cycling Break?</h2>
            </div>
            <p>
              Final inclusions are confirmed in your booking proposal. Check your personalised itinerary for guiding, bicycles, equipment, accommodation, transport and meals included in your private cycling break.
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
              about your Mixed-Ability Private Cycling Break. Contact
              our team if you need more
              details before planning
              your private cycling holiday.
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
          <img src={images.final} alt="Private group cycling journey through Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR PRIVATE MOROCCO CYCLING BREAK STARTS HERE</span>
          <h2>Ready to Plan Your Private Cycling Break?</h2>
          <p>
            Tell us your preferred dates, group size, each rider’s experience and the type of cycling you enjoy. We can discuss suitable routes, daily distances, terrain, equipment, accommodation and transfers for your three-to-five-day private cycling break.
          </p>
          <a className="at-button" href="/contact">Plan Your Private Cycling Break <span>→</span></a>
        </div>
      </section>

      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Private Cycling Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to explore Morocco by bike, from Atlas mountain routes to family-friendly and group cycling journeys through the country's varied landscapes.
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
              <a href="/cycling-trips/road">Cycling</a>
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20mixed%20ability%20private%20cycling%20break%203%20to%205%20days%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}