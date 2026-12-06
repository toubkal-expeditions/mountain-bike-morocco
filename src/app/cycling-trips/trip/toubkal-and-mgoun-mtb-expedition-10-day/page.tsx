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
    "Toubkal & M'Goun MTB Expedition Morocco – 10 Days | Mountain Bike Morocco",
  description:
    "Explore Morocco's High Atlas on a 10-day mountain biking expedition from the Toubkal region towards the M'Goun area. Discover remote valleys, mountain trails and traditional Amazigh villages.",
  alternates: {
    canonical: "/cycling-trips/trip/toubkal-and-mgoun-mtb-expedition-10-day",
  },
};

const images = {
  hero: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  overview: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  toubkal: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  imlil: "/images/singletrack-mtb-atlas-mountains.jpg",
  valley: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  mountains: "/images/mountain-bike-morocco-hero.jpg",
  village: "/images/group-cycling-tour-morocco.jpg",
  mgoun: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  cycling: "/images/singletrack-mtb-atlas-mountains.jpg",
  final: "/images/atlas-mountains-cycling-tour-morocco.jpg",
};

const facts = [
  ["Duration", "10 days / 9 nights"],
  ["Destination", "High Atlas Mountains, Morocco"],
  ["Starting point", "Marrakech"],
  ["Main areas", "Toubkal and M'Goun regions"],
  ["Cycling style", "Mountain biking and mountain trails"],
  ["Difficulty", "To be confirmed against the final route"],
  ["Experience", "Mountain biking experience recommended"],
  ["Tour format", "Private supported MTB expedition"],
  ["Best season", "Spring and autumn"],
];

const highlights = [
  {
    number: "01",
    title: "Explore the Toubkal Region",
    text: "Discover the dramatic mountain landscapes around Imlil and the Toubkal area, riding through traditional settlements, rugged slopes and natural mountain terrain.",
  },
  {
    number: "02",
    title: "Ride Across the High Atlas",
    text: "Experience a longer mountain biking journey through changing landscapes, remote valleys and high mountain scenery across Morocco's Atlas range.",
  },
  {
    number: "03",
    title: "Discover the M'Goun Region",
    text: "Explore the distinctive landscapes and rural communities of the M'Goun area, with mountain biking routes selected according to conditions and riding ability.",
  },
  {
    number: "04",
    title: "Experience a Multi-Day Expedition",
    text: "Enjoy ten days of discovery, combining mountain biking, changing terrain, local culture and the atmosphere of Morocco's spectacular High Atlas.",
  },
];

const beyondTrail = [
  {
    title: "Amazigh village life",
    text: "Discover traditional mountain communities, stone-built houses, terraced fields and the hospitality that makes the High Atlas such a distinctive destination.",
  },
  {
    title: "Remote mountain landscapes",
    text: "Experience the changing scenery of the Atlas, from rugged high mountain terrain to green valleys and quieter rural landscapes.",
  },
  {
    title: "Local traditions",
    text: "Discover the cultural heritage of the mountain communities and experience local food, traditional architecture and everyday life.",
  },
  {
    title: "A journey beyond cycling",
    text: "A longer expedition offers time to experience the landscapes and communities that make the High Atlas more than a mountain biking destination.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Marrakech",
    location: "Marrakech",
    distance: "0 km",
    elevation: "0 m", riding: "Arrival and expedition preparation",
    image: images.overview,
    text: "Arrive in Marrakech and meet the local team. After settling into your accommodation, discuss the expedition programme, your mountain biking experience and the type of terrain you enjoy. Check your bicycle and equipment, review the arrangements and prepare for the journey into the High Atlas. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Arrival and welcome in Marrakech",
      "Meet the local mountain biking team",
      "Bicycle and equipment check",
      "Expedition briefing and preparation",
    ],
  },
  {
    day: "02",
    title: "Marrakech to Imlil – Enter the Toubkal Region",
    location: "Marrakech – Imlil",
    distance: "≈ 31–52 km",
    elevation: "≈ 700–1400 m", riding: "First mountain trails",
    image: images.toubkal,
    text: "Leave Marrakech and travel towards the High Atlas. The scenery changes as the road climbs towards the Toubkal region, passing mountain villages and terraced landscapes. Settle into the mountain environment and begin exploring suitable trails around Imlil, according to the agreed riding programme. Settle into the rhythm of the route and use the first climb to find a steady pace. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Transfer from Marrakech towards Imlil",
      "Discover the Toubkal mountain landscape",
      "Initial ride on selected mountain trails",
      "Overnight in the mountain region",
    ],
  },
  {
    day: "03",
    title: "Mountain Biking Around Imlil",
    location: "Imlil and surrounding valleys",
    distance: "≈ 34–55 km",
    elevation: "≈ 780–1480 m", riding: "Natural trails and mountain descents",
    image: images.imlil,
    text: "Spend the day exploring the mountain terrain around Imlil. Ride through traditional settlements, rocky landscapes and natural trail sections. The route is selected according to your experience, fitness and the conditions of the trails, allowing time to become familiar with the riding environment. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Explore trails around the Imlil area",
      "Ride selected natural mountain routes",
      "Discover traditional Amazigh settlements",
      "Enjoy views across the Toubkal region",
    ],
  },
  {
    day: "04",
    title: "Toubkal Region – High Atlas Trail Adventure",
    location: "Toubkal region",
    distance: "≈ 28–49 km",
    elevation: "≈ 620–1320 m", riding: "Mountain tracks and selected descents",
    image: images.mountains,
    text: "Continue your expedition through the Toubkal region. Discover different sections of the mountain landscape, with a riding programme that can combine natural trails, mountain tracks and selected descents. The exact route and daily riding objectives are agreed according to the group's ability and local conditions. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Explore further mountain terrain",
      "Ride selected trails and descents",
      "Discover changing Atlas landscapes",
      "Continue the journey through the Toubkal area",
    ],
  },
  {
    day: "05",
    title: "Crossing the High Atlas Landscapes",
    location: "High Atlas mountain region",
    distance: "≈ 31–52 km",
    elevation: "≈ 700–1400 m", riding: "Mountain biking and route transfer as planned",
    image: images.valley,
    text: "Continue the journey through the High Atlas, connecting the Toubkal area with the next part of the expedition. Depending on the confirmed route, the day may combine riding with a transfer between mountain areas. Enjoy the changing scenery and discover a different character of the Atlas landscape. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Continue the expedition across the Atlas",
      "Discover new mountain scenery",
      "Ride or transfer according to the confirmed route",
      "Prepare for the next mountain region",
    ],
  },
  {
    day: "06",
    title: "Explore the Mountain Valleys",
    location: "High Atlas valleys",
    distance: "≈ 34–55 km",
    elevation: "≈ 780–1480 m", riding: "Natural trails and mountain tracks",
    image: images.village,
    text: "Explore the mountain valleys and rural landscapes along the expedition route. Discover traditional settlements, cultivated terraces and natural mountain terrain. The selected riding stages depend on the confirmed route, local access and the group's riding experience. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Explore a different section of the High Atlas",
      "Ride selected natural trails",
      "Discover rural mountain communities",
      "Enjoy the landscapes along the expedition route",
    ],
  },
  {
    day: "07",
    title: "Discover the M'Goun Region",
    location: "M'Goun area",
    distance: "≈ 28–49 km",
    elevation: "≈ 620–1320 m", riding: "Mountain trails and valley terrain",
    image: images.mgoun,
    text: "Continue towards the M'Goun region and discover its distinctive mountain scenery. This part of the expedition offers an opportunity to experience a different landscape and rural atmosphere within the High Atlas. The riding route and any connecting transfers are confirmed during trip planning. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Explore the M'Goun mountain region",
      "Discover remote valley landscapes",
      "Ride selected trails where planned",
      "Experience local mountain life",
    ],
  },
  {
    day: "08",
    title: "M'Goun – Mountain Biking and Exploration",
    location: "M'Goun region",
    distance: "≈ 31–52 km",
    elevation: "≈ 700–1400 m", riding: "Selected mountain trails",
    image: images.cycling,
    text: "Spend another day discovering the M'Goun area and its surrounding landscapes. The programme can include selected mountain biking routes and time to experience the region's rural communities. Trail choice, riding distance and elevation depend on the final route and local conditions. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Explore further in the M'Goun area",
      "Ride selected mountain routes",
      "Discover local villages and landscapes",
      "Enjoy the final full exploration day",
    ],
  },
  {
    day: "09",
    title: "Final Mountain Stage",
    location: "M'Goun region and surrounding valleys",
    distance: "≈ 34–55 km",
    elevation: "≈ 780–1480 m", riding: "Final selected riding stage",
    image: images.mountains,
    text: "Enjoy the final planned mountain biking stage of the expedition. Take in the landscapes and trails selected for your group before preparing for the return journey. The day's riding programme is adapted to the confirmed route, trail conditions and your preferred level of challenge. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Final planned mountain biking stage",
      "Explore selected trails and mountain scenery",
      "Complete the riding programme",
      "Prepare for the return to Marrakech",
    ],
  },
  {
    day: "10",
    title: "Return to Marrakech",
    location: "High Atlas – Marrakech",
    distance: "0 km",
    elevation: "0 m", riding: "Supported return journey",
    image: images.final,
    text: "After breakfast, enjoy your final views of the High Atlas before returning to Marrakech. Transfer arrangements and any additional riding can be discussed during trip planning. Your ten-day mountain biking expedition concludes in the city. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Breakfast in the mountain region",
      "Final equipment arrangements",
      "Return transfer to Marrakech",
      "End of the expedition",
    ],
  },
];

const inclusions = [
  "Expedition planning and route coordination",
  "Local mountain biking support as agreed in your itinerary",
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
    title: "Choose a suitable mountain bike",
    text: "A well-maintained mountain bike suitable for natural trails and mountain terrain is recommended. A full-suspension bike may be appropriate depending on the selected routes. Discuss bicycle rental and equipment options with the team before travelling.",
  },
  {
    title: "Protective equipment",
    text: "Bring a suitable helmet, gloves, knee protection where appropriate, cycling glasses and comfortable riding clothing. Additional protection may be recommended depending on the technical character of the final route.",
  },
  {
    title: "Fitness for a multi-day expedition",
    text: "Prepare for several consecutive days of mountain biking and travel between mountain areas. Riding may involve climbing, uneven surfaces and technical descents. Share your experience and fitness level before the itinerary is confirmed.",
  },
  {
    title: "Personal essentials",
    text: "Bring sun protection, hydration equipment, personal medication and preferred cycling nutrition. A small repair kit, basic spare parts and suitable clothing for changing mountain weather are also useful.",
  },
];

const faqs = [
  {
    q: "How long is the Toubkal and M'Goun MTB Expedition?",
    a: "The expedition is planned over ten days and nine nights, starting in Marrakech and exploring mountain biking areas in the High Atlas, including the Toubkal and M'Goun regions.",
  },
  {
    q: "Where does the expedition start?",
    a: "The expedition starts in Marrakech before travelling towards the High Atlas. The route then explores the Toubkal and M'Goun areas according to the confirmed programme.",
  },
  {
    q: "Will we ride every day?",
    a: "The programme includes planned mountain biking stages, but some days may involve transfers or a combination of riding and travel between mountain areas. The exact riding schedule is confirmed in the final itinerary.",
  },
  {
    q: "What type of terrain can I expect?",
    a: "The expedition focuses on natural mountain trails, mountain tracks and varied High Atlas terrain. Exact trail conditions and technical sections depend on the selected routes and local conditions.",
  },
  {
    q: "Is this expedition suitable for beginners?",
    a: "Mountain biking experience is recommended. Riders should share their technical ability, fitness and previous trail experience before booking so that the suitability of the route can be discussed.",
  },
  {
    q: "What type of mountain bike should I bring?",
    a: "A suitable mountain bike in good mechanical condition is recommended. A full-suspension bike may be appropriate depending on the selected routes. Discuss bicycle rental and equipment options before travelling.",
  },
  {
    q: "Is a support vehicle available?",
    a: "Support arrangements can be discussed when planning your private expedition. The availability of a support vehicle, luggage assistance and transfers will be specified in your final trip proposal.",
  },
  {
    q: "When is the best time for this expedition?",
    a: "Spring and autumn are generally suitable periods for mountain biking in the High Atlas. Weather and trail conditions vary with altitude and season, so the best dates depend on the confirmed route.",
  },
  {
    q: "Are the Toubkal and M'Goun routes fixed?",
    a: "The final route depends on trail access, weather, local conditions and your group's riding experience. The specific stages, transfers and overnight locations should be confirmed before booking.",
  },
  {
    q: "Can the expedition be customised?",
    a: "The private expedition can be discussed around your travel dates, riding experience, preferred trail style and group requirements. Share your preferences with the team when making an enquiry.",
  },
];

const relatedTours = [
  {
    category: "SINGLETRACK MTB ADVENTURE",
    title: "Atlas Singletrack Mountain Bike Tour",
    text: "Discover natural singletrack, mountain trails and traditional villages in the High Atlas.",
    image: images.imlil,
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
  {
    category: "ENDURO MTB ADVENTURE",
    title: "Atlas Enduro MTB Tour",
    text: "Explore a trail-focused mountain biking experience in Morocco's Atlas Mountains.",
    image: images.toubkal,
    href: "/cycling-trips/trip/atlas-enduro-mtb-tour-5-day",
  },
  {
    category: "CYCLING ADVENTURE",
    title: "Atlas Mountains Cycling Tour",
    text: "Discover the High Atlas, traditional mountain villages and beautiful valleys.",
    image: images.overview,
    href: "/cycling-trips/trip/atlas-mountains-cycling-tour-6-day",
  },
];

export default function ToubkalAndMgounMtbExpedition10DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Mountain biking in Morocco's High Atlas near the Toubkal region" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · HIGH ATLAS · 10 DAYS</span>
            <h1>Toubkal &amp; M&apos;Goun MTB Expedition</h1>
            <p className="at-landscape-lead">10 days of cycling through Toubkal and M&#x27;Goun regions.</p>
            <p className="at-hero-description">
            Discover the High Atlas on a ten-day mountain biking expedition.
            Explore the Toubkal and M&apos;Goun regions, ride natural mountain
            trails and experience remote valleys and traditional Amazigh villages.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="10 Days">
          <strong>10</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Toubkal &amp; M&apos;Goun MTB Expedition</h2>
          <div className="at-trip-proof"><span>High Atlas Mountains, Morocco</span>
              <span>Mountain biking and mountain trails</span>
              <span>Private supported MTB expedition</span></div>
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
                <div><span>Destination</span><strong>High Atlas Mountains, Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>10 days / 9 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>To be confirmed against the final route</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Mountain biking and mountain trails</strong></div>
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
              The Toubkal and M&apos;Goun MTB Expedition is a ten-day journey
              through the spectacular landscapes of Morocco&apos;s High Atlas.
              Starting in Marrakech, travel into the mountains and discover
              the changing scenery of two distinctive Atlas regions.
            </p>
<p className="at-copy">
              The experience combines mountain biking, natural trails and
              time to explore remote valleys and traditional Amazigh
              settlements. The journey is designed as a longer expedition
              rather than a single base-area riding holiday.
            </p>
<p className="at-copy">
              This private MTB experience can be discussed around your
              technical ability, preferred riding style and travel dates.
              The final route, daily stages, transfers and support
              arrangements are agreed before your trip.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Toubkal &amp; M&apos;Goun MTB Expedition"} destination={"High Atlas Mountains, Morocco"} cyclingType={"Mountain Bike"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">TEN DAYS IN THE HIGH ATLAS</span>
              <h2 className="at-heading">Toubkal &amp; M&apos;Goun MTB Expedition Itinerary</h2>
            </div>
            <p>
              A suggested ten-day structure connecting Marrakech with
              the Toubkal and M&apos;Goun mountain regions. Final trail
              selections, transfers, daily stages and overnight
              arrangements are confirmed during trip planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary below provides an overview of the expedition.
            Daily distances, elevation gain, exact trail routes and
            connecting transfers depend on the final programme agreed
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
              <h2 className="at-heading">What Is Included in Your MTB Expedition?</h2>
            </div>
            <p>
              The final inclusions are confirmed in your booking proposal.
              Review the services listed below and check your personalised
              itinerary before confirming your expedition.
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
              Find answers to common questions about this High Atlas
              mountain biking expedition. Contact our team if you need
              more details before planning your trip.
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
          <img src={images.final} alt="High Atlas mountain scenery in Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR MTB EXPEDITION STARTS HERE</span>
          <h2>Ready to Explore Toubkal and M&apos;Goun by Bike?</h2>
          <p>
            Tell us your preferred dates, group size and mountain biking
            experience. We will discuss a private ten-day expedition
            and help you plan your journey through the High Atlas.
          </p>
          <a className="at-button" href="/contact">Plan Your MTB Expedition <span>→</span></a>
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
              Discover more ways to experience Morocco, from Atlas
              singletrack and enduro riding to scenic mountain cycling journeys.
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
              remote valleys and unforgettable trails with Mountain Bike Morocco.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20toubkal%20and%20mgoun%20mtb%20expedition%2010%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}