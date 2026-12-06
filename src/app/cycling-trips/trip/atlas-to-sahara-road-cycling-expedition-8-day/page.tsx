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
  title: "Atlas to Sahara Road Cycling Expedition – 8 Days | Mountain Bike Morocco",
  description:
    "Ride from the Atlas Mountains towards the Sahara on an eight-day road cycling expedition in Morocco. Discover mountain roads, remote valleys, desert landscapes and the gateway to the Sahara.",
  alternates: { canonical: "/cycling-trips/trip/atlas-to-sahara-road-cycling-expedition-8-day" },
}

const images = {
  hero: "/images/road-cycling-holiday-tour-morocco.jpg",
  overview: "/images/atlas-mountains-cycling-expedition.jpg",
  atlas: "/images/atlas-mountains-road-cycling-tour.jpg",
  valley: "/images/road-cycling-tour-morocco.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  cycling: "/images/7-days-cycling-road-from-marrakech.jpg",
  trail: "/images/atlas-valley-cycling-morocco.jpg",
  coast: "/images/road-cycling-morocco.jpg",
  final: "/images/road-cycling-morocco.jpg",
}

const facts = [
  ["Tour format", "Private eight-day road cycling expedition"],
  ["Destination", "High Atlas to the Sahara region"],
  ["Starting point", "Marrakesh – meeting point to be confirmed"],
  ["Main areas", "Ait Benhaddou, Skoura, Dades, N’Kob and Sahara"],
  ["Cycling style", "Road cycling on mountain and desert roads"],
  ["Difficulty", "Moderate to challenging – route dependent"],
  ["Experience", "Previous road cycling experience recommended"],
  ["Duration", "8 days / 7 nights"],
  ["Best season", "Spring and autumn"],
];

const highlights = [
  { number: "01", title: "From the Atlas to the Sahara", text: "Experience a memorable road cycling journey connecting the mountain landscapes of the Atlas with the changing scenery of southern Morocco and the Sahara region." },
  { number: "02", title: "Spectacular Mountain Roads", text: "Discover Morocco’s mountain landscapes by road bike, with winding roads, challenging climbs, panoramic views and changing terrain." },
  { number: "03", title: "Valleys and Traditional Villages", text: "Explore rural landscapes and traditional Amazigh communities while travelling through the different regions of southern Morocco." },
  { number: "04", title: "Eight Days of Cycling Adventure", text: "Enjoy a multi-day road cycling expedition combining mountain riding, remote valleys, desert scenery and the atmosphere of Morocco’s southern regions." },
];

const beyondTrail = [
  { title: "The High Atlas Mountains", text: "Discover impressive mountain landscapes with winding roads, high valleys and spectacular views as the journey leaves Marrakesh." },
  { title: "Southern Morocco", text: "Experience the changing scenery as the road moves from the Atlas towards the drier landscapes of the Draa Valley and the Sahara gateway." },
  { title: "Traditional Amazigh Communities", text: "Pass through rural villages and traditional settlements, with opportunities to appreciate local architecture, food and hospitality." },
  { title: "The Sahara Desert Camp", text: "Spend an evening under the desert sky, with the camp location, transfers, meals and riding approach confirmed in your final route plan." },
];

const itinerary = [
  { day: "1", title: "Marrakech to Ait Benhaddou via Tizi n’Tichka", location: "Marrakesh · Tizi n’Tichka · Ait Benhaddou", distance: "≈ 70 km", elevation: "≈ 1,250 m gain · high point Tizi n’Tichka 2,260 m", riding: "5–6 hours · major mountain pass and southern descent", image: images.atlas, text: "Leave Marrakesh and climb into the High Atlas on one of Morocco’s great mountain roads. Cross Tizi n’Tichka at approximately 2,260 metres, then descend through dry valleys and the Ounila landscapes towards Ait Benhaddou. The support vehicle handles luggage and connects the riding start where necessary. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Meet the guide and review the eight-day programme", "Climb steadily towards Tizi n’Tichka", "Cross the pass at 2,260 metres", "Descend through the Ounila Valley", "Dinner · Guesthouse or riad near Ait Benhaddou"] },
  { day: "2", title: "Ait Benhaddou to Skoura Oasis", location: "Ait Benhaddou · Ouarzazate · Skoura", distance: "≈ 84 km", elevation: "≈ 900 m gain", riding: "5–6 hours · quiet road stage and palm-oasis approach", image: images.overview, text: "Ride east from Ait Benhaddou through the Ouarzazate landscapes and open plateaus. Quiet roads lead towards Skoura, where palm groves, kasbahs and cultivated gardens create a green oasis in the middle of the southern landscape. Regrouping stops keep the group together through the warmer sections. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Morning visit or photo stop at Ait Benhaddou", "Ride across the Ouarzazate plateaus", "Stop for lunch and refreshments", "Enter the Skoura palm oasis", "Breakfast, lunch and dinner · Guesthouse or kasbah in Skoura"] },
  { day: "3", title: "Skoura to Dades Gorges", location: "Skoura · Valley of Roses · Dades Gorges", distance: "≈ 88 km", elevation: "≈ 1,250 m gain", riding: "5–6 hours · valley roads and gorge approach", image: images.valley, text: "Leave Skoura and follow the road towards the Valley of Roses, passing cultivated villages and traditional settlements before continuing into the Dades Valley. The road narrows and the red rock walls rise as the group approaches the Dades Gorges, one of the most memorable landscapes of the expedition. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Ride out of Skoura’s palm groves", "Follow the Valley of Roses", "Regroup through villages and valley sections", "Climb gradually towards the Dades Gorges", "Breakfast, lunch and dinner · Guesthouse in the Dades Gorges"] },
  { day: "4", title: "Dades Gorges to N’Kob", location: "Dades Gorges · Jbel Saghro · N’Kob", distance: "≈ 95 km", elevation: "≈ 1,550 m gain · high point approximately 1,900 m", riding: "6–7 hours · remote massif crossing and long southern descent", image: images.cycling, text: "Leave the Dades Gorges and climb towards the rugged Jbel Saghro landscapes. Volcanic ridges, open plateaus and wide horizons replace the cultivated valley before the route descends to N’Kob, a town surrounded by palm groves and earthen kasbahs. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Climb from the Dades Valley towards Jbel Saghro", "Cross remote mountain roads and open plateaus", "Take planned water and regrouping stops", "Descend towards the palm groves of N’Kob", "Breakfast, lunch and dinner · Kasbah guesthouse in N’Kob"] },
  { day: "5", title: "N’Kob to Sahara Desert Camp", location: "N’Kob · Draa Valley · Sahara gateway · desert camp", distance: "≈ 110 km", elevation: "≈ 900 m gain", riding: "6–7 hours · long desert-edge road stage and camp transfer", image: images.trail, text: "Continue south-east from N’Kob through the Draa Valley and across increasingly arid landscapes. Palm groves and kasbah villages give way to broad desert-edge roads before the final approach to the Sahara camp. The support vehicle carries luggage and can connect the longest exposed sections according to the confirmed route. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Ride through the Draa Valley palm groves", "Pass kasbah villages and open desert-edge terrain", "Take regular water and regrouping breaks", "Transfer the final section to the desert camp if required", "Breakfast, lunch and dinner · Sahara desert camp"] },
  { day: "6", title: "Sahara Desert to Ouarzazate", location: "Sahara desert camp · desert roads · Ouarzazate", distance: "≈ 85 km", elevation: "≈ 700 m gain", riding: "5–6 hours · desert-edge riding and return towards the Atlas", image: images.coast, text: "Leave the desert camp after sunrise and ride a final section through the dry southern landscapes. The route gradually returns towards the Ouarzazate region, with the support vehicle connecting longer distances where needed. Finish among the kasbahs and wide plateaus around Ouarzazate. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Sunrise and breakfast at the desert camp", "Ride the agreed desert-edge road section", "Regroup for water and lunch", "Continue towards Ouarzazate", "Breakfast, lunch and dinner · Hotel or guesthouse in Ouarzazate"] },
  { day: "7", title: "Ouarzazate – High Atlas – Marrakech", location: "Ouarzazate · Tizi n’Tichka · Marrakesh", distance: "≈ 100 km", elevation: "≈ 1,450 m gain · high point Tizi n’Tichka 2,260 m", riding: "5–6 hours · final mountain-road stage and descent to Marrakesh", image: images.final, text: "Complete the return crossing of the High Atlas. Ride the selected mountain-road sections around Tizi n’Tichka, taking in the final high views before descending towards Marrakesh. The evening is free for the medina and a final dinner together. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow paved country and mountain roads, holding a sustainable climbing rhythm and taking controlled descents. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Leave Ouarzazate after breakfast", "Climb towards the High Atlas pass", "Regroup at the highest viewpoints", "Descend towards Marrakesh", "Breakfast and dinner · Riad in the Marrakesh medina"] },
  { day: "8", title: "Marrakech Departure", location: "Marrakesh · airport", distance: "0 km", elevation: "0 m", riding: "Departure day · no planned cycling", image: images.final, text: "Enjoy breakfast and a relaxed final morning in Marrakesh before the airport transfer. The expedition ends at the agreed drop-off point and time to suit your flight. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.", details: ["Breakfast at the riad", "Pack bicycles and luggage", "Airport transfer according to your flight", "Expedition concludes in Marrakesh"] },
];

const inclusions = ["Eight-day route planning and trip coordination", "Local road cycling guide and route support as specified in your proposal", "Seven nights of accommodation according to your confirmed package", "Meals explicitly listed in your confirmed itinerary", "Road-bike rental if specifically included", "Support vehicle and luggage assistance where confirmed", "Desert camp and agreed inter-stage transfers", "Bike fit, route briefing and on-trip coordination"];
const exclusions = ["International flights and airport services", "Travel insurance and emergency assistance cover", "Bicycle and personal cycling equipment unless agreed", "Meals and drinks not specified in the itinerary", "Personal expenses and tips", "Additional nights and transfers not included", "Services not specifically listed in your confirmed booking"];
const preparation = [
  { title: "Fitness and Riding Experience", text: "Prepare for seven riding stages with long climbs, exposed roads and consecutive days in the saddle. Previous road cycling experience is recommended." },
  { title: "Road Bike and Equipment", text: "Bring or request a suitable road bike with reliable brakes, tyres and gearing for mountain and desert roads. Pack a helmet, gloves, glasses and repair kit." },
  { title: "Hydration and Sun Protection", text: "Southern Morocco can be hot and exposed, while the High Atlas is cooler. Carry enough water capacity, sun protection and warm layers for the high passes." },
  { title: "Luggage and Transfers", text: "Pack light for riads, hotels and the desert camp. The support vehicle connects the riding stages and carries bags where included in your proposal." },
];
const faqs = [
  { q: "How long is the Atlas to Sahara Road Cycling Expedition?", a: "The expedition is planned over eight days and seven nights, starting in Marrakesh and travelling through Ait Benhaddou, Skoura, Dades, N’Kob, the Sahara and Ouarzazate." },
  { q: "How much riding is planned each day?", a: "The planned riding stages are approximately 70 km, 84 km, 88 km, 95 km, 110 km, 85 km, 100 km and 0 km on departure day, with approximately 8,000 m of total elevation gain." },
  { q: "What type of bicycle is used?", a: "The expedition is designed around a suitable road bike for mountain roads, valley routes and desert-edge riding. Bicycle and rental arrangements are confirmed in your proposal." },
  { q: "Is the route suitable for beginners?", a: "Previous road cycling experience and the ability to ride on consecutive days are recommended. The route includes long climbs, exposed sections and full days in the saddle, with support planned around the group." },
  { q: "Are the daily distances fixed?", a: "The figures shown are planned route targets. Final distances and elevation can change slightly with weather, road conditions, access, transfers and group pace." },
  { q: "Are accommodation, meals and transfers included?", a: "The programme includes the accommodation and meals listed in the itinerary when confirmed in your proposal. Transfers, luggage support and bicycle arrangements are also detailed before booking." },
  { q: "Can the eight-day itinerary be customised?", a: "Yes. Travel dates, riding level, road-bike setup, accommodation preferences, desert-camp arrangements, support services and transfer sections can be discussed before booking." },
];
const relatedTours = [
  { category: "ROAD CYCLING", title: "Atlantic Coast Road Cycling Tour – 4 Days", text: "Ride quiet coastal roads, fishing villages and Atlantic landscapes on a focused road cycling journey.", image: "/images/road-cycling-tour-morocco.jpg", href: "/cycling-trips/trip/atlantic-coast-road-cycling-tour-4-day" },
  { category: "ATLAS TO DESERT", title: "Atlas and Desert Cycling Tour – 9 Days", text: "Travel deeper into Morocco’s mountain valleys, kasbah country and desert landscapes on a longer guided expedition.", image: "/images/atlas-desert-cycling-tour.jpg", href: "/cycling-trips/trip/atlas-and-desert-cycling-tour-9-day" },
  { category: "SOUTHERN MOROCCO", title: "Sahara Cycling Expedition – 7 Days", text: "Discover palm oases, desert-edge roads and Sahara landscapes on a supported cycling expedition.", image: "/images/sahara-desert-cycling-expeditions.jpg", href: "/cycling-trips/trip/sahara-cycling-expedition-7-day" },
];

export default function AtlasToSaharaRoadCyclingExpeditionPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Gravel cyclists travelling through Morocco’s Atlas and desert landscapes" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">PRIVATE ROAD CYCLING · ATLAS TO SAHARA · MOROCCO</span>
            <h1>Atlas to Sahara Road Cycling Expedition</h1>
            <p className="at-landscape-lead">Eight days from Marrakesh through the High Atlas, kasbah country and the Sahara gateway.</p>
            <p className="at-hero-description">
              Ride from the Atlas Mountains towards the Sahara on a private road cycling
              expedition through Ait Benhaddou, Skoura, Dades, N’Kob, the desert camp
              and Ouarzazate with local support.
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
          <h2>Atlas to Sahara Road Cycling Expedition</h2>
          <div className="at-trip-proof"><span>High Atlas to the Sahara region</span>
              <span>Road cycling on mountain and desert roads</span>
              <span>Private eight-day road cycling expedition</span></div>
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
                <div><span>Destination</span><strong>High Atlas to the Sahara region</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>8 days / 7 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Moderate to challenging – route dependent</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private eight-day road cycling expedition</strong></div>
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
                    This eight-day road cycling journey connects Marrakesh with Ait Benhaddou,
                    Skoura, Dades, N’Kob, the Sahara and Ouarzazate.
                  </p>
<p className="at-copy">
                    Follow winding mountain roads, rural valley routes and desert-edge lanes
                    with a local team managing support, water, luggage and transfers. Each
                    stage reveals a different landscape, from high passes to desert horizons.
                  </p>
<p className="at-copy">
                    The itinerary includes approximately 632 km of riding and 8,000 m of
                    elevation gain across seven riding stages plus a departure day.
                  </p>
<p className="at-copy">
                    Begin in Marrakesh, cross the High Atlas and continue through Ait Benhaddou,
                    Skoura, Dades, N’Kob and the Sahara before returning via Ouarzazate.
                  </p>
<p className="at-copy">
                    Share your cycling experience, preferred pace and equipment needs.
                    Your confirmed plan sets out the daily routes, accommodation, meals,
                    desert-camp arrangements, transfers and support services for your group.
                  </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Atlas to Sahara Road Cycling Expedition"} destination={"High Atlas to the Sahara region"} cyclingType={"Road Cycling"} />
          </aside>
        </div>
      </section>











      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EIGHT DAYS IN MOROCCO</span>
              <h2 className="at-heading">Atlas to Sahara Road Cycling Itinerary</h2>
            </div>
            <p>
              Eight days connecting Marrakesh,
              Ait Benhaddou, Skoura, Dades, N’Kob,
              the Sahara and Ouarzazate.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary below gives the planned route, approximate riding distance and elevation
            gain for each day. The seven riding stages total approximately 632 km with 8,000 m
            of elevation gain, including the Tizi n’Tichka crossing and the desert approach.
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
              <h2 className="at-heading">What Is Included in Your Atlas to Sahara Road Expedition?</h2>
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
              the Atlas to Sahara Road Cycling Expedition. Contact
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
          <img src={images.final} alt="Atlas High Atlas village cycling landscape in Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR ATLAS TO SAHARA ROAD ADVENTURE STARTS HERE</span>
          <h2>Ready to Ride from the Atlas to the Sahara?</h2>
          <p>
            Tell us your preferred dates, group size,
            cycling experience and bicycle requirements.
            We can organise this eight-day road cycling
            adventure around your group, riding level and
            preferred equipment.
          </p>
          <a className="at-button" href="/contact">Plan Your Atlas to Sahara Expedition <span>→</span></a>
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

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20to%20sahara%20road%20cycling%20expedition%208%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">Close <span aria-hidden="true">×</span></button>
        </div>
        <ContactEnquiryForm
          tourName="Atlas to Sahara Road Cycling Expedition – 8 Days"
          destination="High Atlas, Ait Benhaddou, Dades, Sahara and Ouarzazate, Morocco"
          cyclingType="Road Cycling"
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
              <a href="/cycling-trips/e-mtb">Cycling Tours</a>
              <a href="/cycling-trips/e-mtb">Guided Cycling</a>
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20to%20sahara%20road%20cycling%20expedition%208%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}
