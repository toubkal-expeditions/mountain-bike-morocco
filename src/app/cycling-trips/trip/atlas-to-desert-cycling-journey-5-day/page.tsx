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
  title: "Atlas to Desert Cycling Journey – 5 Days | Mountain Bike Morocco",
  description:
    "Ride from Marrakech across the High Atlas and into Morocco’s southern valleys on a detailed five-day cycling journey through Ait Benhaddou, Skoura, the Roses Valley, Dades Gorge and N’Kob.",
  alternates: { canonical: "/cycling-trips/trip/atlas-to-desert-cycling-journey-5-day" },
}

const images = {
  hero: "/images/atlas-to-desert-biking-tour.jpg",
  overview: "/images/atlas-desert-cycling-tour.jpg",
  atlas: "/images/atlas-mountains-cycling-expedition.jpg",
  valley: "/images/atlas-desert-mtb-tour-morocco.JPG",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  cycling: "/images/mtb-morocco-valley-of-the-draa-8.JPG",
  trail: "/images/south-morocco-cycling-expedition.jpg",
  coast: "/images/sahara-morocco-cycling-holiday.jpg",
  final: "/images/south-morocco-cycling-expedition.jpg",
}

const facts = [
  ["Tour format", "Private five-day guided cycling journey"],
  ["Destination", "High Atlas to the Draa and pre-Saharan valleys"],
  ["Starting point", "Marrakech – agreed meeting point"],
  ["Main areas", "Ait Benhaddou, Skoura, Dades Gorge and N’Kob"],
  ["Cycling style", "Mountain roads, rural tracks and desert-edge riding"],
  ["Difficulty", "Moderate to challenging, adapted to the route"],
  ["Experience", "Cycling experience recommended"],
  ["Duration", "5 days / 4 nights"],
  ["Travel dates", "On request"],
];

const highlights = [
  { number: "01", title: "High Atlas to Ait Benhaddou", text: "Leave Marrakech for the mountain passes and dramatic valleys of the High Atlas before reaching the UNESCO-listed ksar of Ait Benhaddou." },
  { number: "02", title: "Kasbahs and the Draa Valley", text: "Ride through Ghassate and Skoura, where palm groves, kasbahs and wide desert landscapes mark the transition into southern Morocco." },
  { number: "03", title: "Roses Valley to Dades Gorge", text: "Follow quiet roads through the Valley of Roses and climb into the colourful rock walls and winding landscapes of the Dades Gorge." },
  { number: "04", title: "Jbel Saghro and N’Kob", text: "Cross the rugged Jbel Saghro massif on the journey’s most remote stage, finishing among the kasbahs and palm groves of N’Kob." },
];

const beyondTrail = [
  { title: "Kasbah country", text: "Visit Ait Benhaddou and pass through the fortified villages, palm groves and mud-brick architecture of the southern valleys." },
  { title: "Skoura’s palm oasis", text: "Ride through one of Morocco’s most atmospheric palm oases, with ancient kasbahs and cultivated gardens beside the route." },
  { title: "Dades and Jbel Saghro", text: "Experience changing rock formations, high passes and remote landscapes as the road leaves the main tourist route." },
  { title: "Local hospitality", text: "Share regional meals, stay in carefully selected guesthouses and discover southern Morocco beyond the riding itself." },
];

const itinerary = [
  { day: "1", title: "Marrakech – High Atlas Mountains – Ait Benhaddou", location: "Marrakech · High Atlas · Ait Benhaddou", distance: "≈ 68 km", elevation: "≈ 1,250 m gain · high point Tizi n’Tichka 2,260 m", riding: "5–6 hours · mountain pass and long southern descent", image: images.atlas, text: "Leave Marrakech by vehicle for the High Atlas, then begin riding among high mountain villages and open pass scenery. Cross the Tizi n’Tichka at approximately 2,260 metres before descending through the Ounila landscapes towards Ait Benhaddou. The final approach follows quiet lanes and dry valleys to the famous mud-brick ksar. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Transfer from Marrakech to the agreed riding start", "Climb through High Atlas villages and mountain scenery", "Cross the Tizi n’Tichka pass", "Descend through the Ounila Valley towards Ait Benhaddou", "Dinner · Guesthouse or riad near Ait Benhaddou"] },
  { day: "2", title: "Ait Benhaddou – Ghassate – Skoura", location: "Ait Benhaddou · Ghassate · Skoura", distance: "≈ 84 km", elevation: "≈ 900 m gain", riding: "5–6 hours · quiet roads, plateaus and palm-oasis approach", image: images.overview, text: "Ride east from Ait Benhaddou through the wide landscapes around Ghassate. The road alternates between open plateaus, dry river valleys and small settlements before reaching Skoura, where palm groves and kasbahs create a striking green oasis in the desert. A support vehicle remains available for luggage and agreed transfers. Settle into the rhythm of the route and use the first climb to find a steady pace. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Morning visit or photo stop at Ait Benhaddou", "Ride across the Ghassate plateaus", "Stop for lunch in a rural village", "Enter the Skoura palm oasis", "Breakfast, lunch and dinner · Guesthouse or kasbah in Skoura"] },
  { day: "3", title: "Skoura – Roses Valley – Dades Gorge", location: "Skoura · Valley of Roses · Dades Gorge", distance: "≈ 88 km", elevation: "≈ 1,250 m gain", riding: "5–6 hours · oasis roads, valley climbs and gorge riding", image: images.valley, text: "Leave Skoura through the eastern oasis roads and continue towards the Valley of Roses. The route passes cultivated villages and rose-growing settlements before following the Dades Valley into increasingly dramatic red rock scenery. Finish inside the Dades Gorge, with time to walk, photograph the cliffs and enjoy the evening light. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Ride out of Skoura’s palm groves", "Follow the Valley of Roses and its village lanes", "Climb gradually into the Dades Valley", "Ride through the gorge’s sculpted rock walls", "Breakfast, lunch and dinner · Guesthouse in the Dades Gorge"] },
  { day: "4", title: "Dades Gorge – Jbel Saghro – N’Kob", location: "Dades Gorge · Jbel Saghro · N’Kob", distance: "≈ 95 km", elevation: "≈ 1,550 m gain · high point approximately 1,900 m", riding: "6–7 hours · remote massif crossing and technical desert-edge roads", image: images.cycling, text: "This is the most remote stage of the journey. Leave the Dades Gorge and climb towards the rugged Jbel Saghro, where volcanic ridges, open plateaus and long empty horizons replace the cultivated valleys. Descend towards N’Kob, a town known for its kasbahs and palm groves, with a support transfer available on the steepest or roughest sections if agreed. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Climb from the Dades valley towards Jbel Saghro", "Cross remote highland terrain and rocky plateaus", "Take planned water and support stops", "Descend towards the palm groves of N’Kob", "Breakfast, lunch and dinner · Kasbah guesthouse in N’Kob"] },
  { day: "5", title: "N’Kob – Marrakesh", location: "N’Kob · Draa Valley · Marrakesh", distance: "≈ 75 km", elevation: "≈ 900 m gain", riding: "4–5 hours · final desert-edge ride and return transfer", image: images.final, text: "Enjoy a final morning ride from N’Kob through the Draa Valley, following palm groves, villages and broad desert-edge roads before the return journey to Marrakesh. Depending on the group and transfer timing, the ride finishes around Agdz or Ouarzazate, then the support vehicle continues to Marrakesh for the final evening. Build toward the final scenic section, then regroup before the planned finish or transfer. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.", details: ["Ride the final section through the Draa Valley", "Pass palm groves, kasbahs and southern villages", "Lunch and pack bikes for the return transfer", "Transfer back to Marrakesh with scenic stops", "Breakfast and dinner · Riad in Marrakesh"] },
];

const inclusions = ["Five-day route planning and trip coordination", "Local cycling guide and route support as specified in your proposal", "Four nights of accommodation according to your confirmed package", "Meals explicitly listed in your confirmed itinerary", "Mountain-bike or e-bike rental if specifically included", "Support vehicle and luggage assistance where confirmed", "Water, refreshments and agreed inter-stage transfers", "Bike fit, route briefing and on-trip coordination"];
const exclusions = ["International flights and airport services", "Travel insurance and emergency assistance cover", "Bicycle and personal cycling equipment unless agreed", "Meals and drinks not specified in the itinerary", "Personal expenses and tips", "Additional nights and transfers not included", "Services not specifically listed in your confirmed booking"];
const preparation = [
  { title: "Fitness and Riding Experience", text: "Prepare for five consecutive days with long climbs, changing surfaces and remote stretches. Share your recent riding experience so the stages and support can be planned well." },
  { title: "Bike and Equipment", text: "Bring or request a suitable mountain bike or e-bike with reliable brakes, tyres and gears. Pack a helmet, gloves, glasses, repair kit and protective layers." },
  { title: "Hydration and Sun Protection", text: "Southern Morocco can be hot and exposed, while the High Atlas is cooler. Carry enough water capacity, sun protection and warm layers for the high passes." },
  { title: "Luggage and Transfers", text: "Pack light for guesthouse stays and confirm luggage limits. The support vehicle can connect the riding stages and carry bags where included in your proposal." },
];
const faqs = [
  { q: "How long is the Atlas to Desert Cycling Journey?", a: "The journey is planned over five days and four nights, starting in Marrakech and travelling through Ait Benhaddou, Skoura, the Roses Valley, Dades Gorge, Jbel Saghro and N’Kob." },
  { q: "How much riding is planned each day?", a: "The planned stages are approximately 68 km, 84 km, 88 km, 95 km and 75 km, with approximately 5,850 m of total elevation gain. Final figures are confirmed with the route and support plan." },
  { q: "What type of bicycle is used?", a: "The journey can be planned around a suitable mountain bike or e-bike, depending on the group and final route. Bicycle, rental, battery and support arrangements are confirmed in your proposal." },
  { q: "Is the route suitable for beginners?", a: "Previous cycling experience and the ability to ride on consecutive days are recommended. The route includes long climbs, remote sections and changing surfaces, but the guide can adapt pacing and support." },
  { q: "Are the daily distances fixed?", a: "The figures shown are planned route targets. Final distances and elevation can change slightly with weather, road conditions, access, transfers and group pace." },
  { q: "Are accommodation, meals and transfers included?", a: "The programme includes the accommodation and meals listed in the itinerary when confirmed in your proposal. Transfers, luggage support and bicycle arrangements are also detailed before booking." },
  { q: "Can the five-day itinerary be customised?", a: "Yes. Travel dates, riding level, bike choice, accommodation preferences, support services and optional transfer sections can be discussed before booking." },
];
const relatedTours = [
  { category: "ATLAS TO DESERT", title: "Atlas and Desert Cycling Tour – 9 Days", text: "Travel deeper into Morocco’s mountain valleys, kasbah country and desert landscapes on a longer guided cycling journey.", image: "/images/atlas-desert-cycling-tour.jpg", href: "/cycling-trips/trip/atlas-and-desert-cycling-tour-9-day" },
  { category: "SOUTHERN MOROCCO", title: "South Morocco E-Bike Tour – 8 Days", text: "Discover palm oases, kasbahs and wide southern horizons with the support of an electric mountain bike.", image: "/images/south-morocco-cycling-expedition.jpg", href: "/cycling-trips/trip/south-morocco-e-bike-tour-8-day" },
  { category: "HIGH ATLAS ADVENTURE", title: "Atlas Mountains Cycling Tour – 6 Days", text: "Ride mountain roads, village tracks and scenic passes in the heart of the High Atlas.", image: "/images/mountain-biking-atlas-mountains-morocco.jpg", href: "/cycling-trips/trip/atlas-mountains-cycling-tour-6-day" },
];

export default function AtlasToDesertCyclingJourneyPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Cyclists travelling from Morocco’s High Atlas towards the southern desert valleys" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">PRIVATE GUIDED CYCLING · ATLAS TO DESERT · MOROCCO</span>
            <h1>Atlas to Desert Cycling Journey</h1>
            <p className="at-landscape-lead">Five days from Marrakech through the High Atlas, kasbah country and the Draa Valley.</p>
            <p className="at-hero-description">
              Travel from Marrakech across the High Atlas to Ait Benhaddou, Skoura,
              the Dades Gorge, Jbel Saghro and N’Kob on a private five-day cycling
              journey with local support.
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
          <h2>Atlas to Desert Cycling Journey</h2>
          <div className="at-trip-proof"><span>High Atlas to the Draa and pre-Saharan valleys</span>
              <span>Mountain roads, rural tracks and desert-edge riding</span>
              <span>Private five-day guided cycling journey</span></div>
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
                <div><span>Destination</span><strong>High Atlas to the Draa and pre-Saharan valleys</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>5 days / 4 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Moderate to challenging, adapted to the route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private five-day guided cycling journey</strong></div>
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
                    This five-day cycling journey connects Marrakech with the High Atlas,
                    Ait Benhaddou, Skoura, the Roses Valley, Dades Gorge and N’Kob.
                  </p>
<p className="at-copy">
                    Follow selected mountain roads, rural tracks and desert-edge lanes with
                    support built into the route. Each stage reveals a different landscape,
                    from high passes and kasbahs to palm oases and volcanic ridges.
                  </p>
<p className="at-copy">
                    The itinerary includes approximately 410 km of riding and 5,850 m of
                    elevation gain across five riding stages.
                  </p>
<p className="at-copy">
                    Begin in Marrakech, cross the High Atlas and continue south-east through
                    Ait Benhaddou, Skoura, the Dades Gorge and Jbel Saghro to N’Kob.
                  </p>
<p className="at-copy">
                    Share your cycling experience, preferred pace and equipment needs.
                    Your confirmed plan sets out the daily routes, accommodation, meals,
                    transfers and support services agreed for your group.
                  </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Atlas to Desert Cycling Journey"} destination={"High Atlas to the Draa and pre-Saharan valleys"} cyclingType={"Mixed Cycling Tour"} />
          </aside>
        </div>
      </section>











      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">FIVE DAYS IN MOROCCO</span>
              <h2 className="at-heading">Atlas to Desert Cycling Itinerary</h2>
            </div>
            <p>
              Five days connecting Marrakech,
              Ait Benhaddou, Skoura, Dades Gorge
              and N’Kob.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary below gives the planned route, approximate riding distance and elevation
            gain for each day. The five cycling stages total approximately 410 km with 5,850 m
            of elevation gain, including the High Atlas and Jbel Saghro crossings.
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
              <h2 className="at-heading">What Is Included in Your Atlas to Desert Cycling Journey?</h2>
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
              the Atlas to Desert Cycling Journey. Contact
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
          <span className="at-eyebrow">YOUR ATLAS TO DESERT CYCLING ADVENTURE STARTS HERE</span>
          <h2>Ready to Ride from the High Atlas into the Desert?</h2>
          <p>
            Tell us your preferred dates, group size,
            cycling experience and bicycle requirements.
            We can organise this five-day guided cycling
            adventure around your group, riding level and
            preferred equipment.
          </p>
          <a className="at-button" href="/contact">Plan Your Atlas to Desert Journey <span>→</span></a>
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

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20to%20desert%20cycling%20journey%205%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">Close <span aria-hidden="true">×</span></button>
        </div>
        <ContactEnquiryForm
          tourName="Atlas to Desert Cycling Journey – 5 Days"
          destination="High Atlas, Ait Benhaddou, Dades Gorge and N’Kob, Morocco"
          cyclingType="Mountain Bike"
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20to%20desert%20cycling%20journey%205%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}
