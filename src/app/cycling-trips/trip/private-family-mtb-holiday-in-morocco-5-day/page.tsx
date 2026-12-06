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
  title: "Private Family MTB Holiday in Morocco – 5 Days | Mountain Bike Morocco",
  description:
    "Enjoy a 5-day private family mountain-bike holiday in Morocco’s Atlas Mountains. Explore selected mountain trails, valleys and traditional villages on a guided itinerary planned around your family’s ages and riding experience.",
  alternates: {
    canonical: "/cycling-trips/trip/private-family-mtb-holiday-in-morocco-5-day",
  },
};

const images = {
  hero: "/images/group-cycling-atlas-mountains.jpg",
  overview: "/images/mtb-tour-atlas-mountains.jpg",
  mountains: "/images/atlas-mountains-singletrack.jpg",
  road: "/images/singletrack-biking-morocco.jpg",
  village: "/images/atlas-berber-valley-bike.JPG",
  valley: "/images/morocco-berber-valley.jpg",
  cycling: "/images/group-adventure-cycling-morocco.jpg",
  final: "/images/mountain-biking-atlas-mountains-morocco.jpg",
};

const facts = [
  ["Duration", "5 days"],
  ["Destination", "Atlas Mountains, Morocco"],
  ["Starting point", "Marrakech – exact meeting point to be confirmed"],
  ["Cycling style", "Private family mountain-bike adventure"],
  ["Difficulty", "Adapted to the family's experience and selected trails"],
  ["Experience", "Confident bicycle riders; off-road ability discussed before booking"],
  ["Tour format", "Private family holiday with a local guide"],
  ["Accommodation", "As confirmed in your personalised trip proposal"],
  ["Best season", "Spring and autumn, subject to mountain conditions"],
];

const highlights = [
  {
    number: "01",
    title: "Five Days Exploring the Atlas Mountains of Morocco",
    text: "Spend five days discovering the mountain landscapes of Morocco on a private family mountain-bike holiday. The programme combines selected trails, valley scenery and time to enjoy the journey together.",
  },
  {
    number: "02",
    title: "A Private Itinerary for Your Family",
    text: "Discuss the route plan around the ages, confidence and riding experience of every family member. Trail choice, daily distance and pace are agreed before departure rather than treating every rider the same.",
  },
  {
    number: "03",
    title: "Mountain Trails and Berber Valleys",
    text: "Explore selected mountain paths and valley landscapes, with opportunities to pass traditional villages and pause to appreciate the scenery and local character of the Atlas region.",
  },
  {
    number: "04",
    title: "Ride Together at a Comfortable Pace",
    text: "A private guide-led format allows the riding plan to respond to your family's needs, with time for breaks, photographs and adjustments when the terrain or energy levels call for them.",
  },
];

const beyondTrail = [
  {
    title: "The High Atlas Landscape",
    text: "Ride through changing mountain scenery, from open slopes and valley tracks to dramatic views across the Atlas. The exact areas visited depend on the route selected for your family.",
  },
  {
    title: "Traditional Berber Villages",
    text: "Selected routes may pass through or near traditional mountain settlements, offering a glimpse of the architecture and everyday life of the Atlas region. Stops are planned respectfully and according to the day's route.",
  },
  {
    title: "Five Days to Explore at Your Pace",
    text: "The five-day format allows the programme to balance riding with scenic pauses and time together. Daily stages are planned around the group's ability and the final route conditions.",
  },
  {
    title: "A Private Family Mountain-Bike Holiday",
    text: "Travel with your own family group and guide. Share your preferred dates, ages and riding levels so the route, support and practical arrangements can be discussed before booking.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Marrakech to the Atlas Mountains of Morocco – Meet Your Guide",
    location: "Marrakech – Atlas Mountains, exact area to be confirmed",
    distance: "≈ 15–29 km",
    elevation: "≈ 170–570 m", riding: "Arrival, bike setup and introductory ride if scheduled",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    text: "Meet your team at the agreed point in Marrakech and travel towards the Atlas Mountains of Morocco according to the arrangements confirmed in your proposal. Meet your guide, review the five-day programme and check each rider's bicycle, helmet and equipment. Depending on arrival time and the agreed plan, enjoy a short introductory ride to get comfortable with the bikes and local terrain. Your guide will explain the route plan, daily rhythm and practical arrangements for the days ahead. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet your guide and review the five-day family programme",
      "Transfer from Marrakech if included in your confirmed arrangements",
      "Check bicycle sizing, brakes, tyres, helmets and personal equipment",
      "Discuss trail conditions and the family's riding expectations",
      "Enjoy an introductory spin if timing and the agreed programme allow",
      "Settle into the confirmed accommodation arrangements",
    ],
  },
  {
    day: "02",
    title: "First Atlas Trails – Build Confidence Together",
    location: "Atlas Mountains – selected family-friendly trail area",
    distance: "≈ 18–32 km",
    elevation: "≈ 250–650 m", riding: "Introductory mountain-bike stage, adapted to the group",
    image: "/images/singletrack-biking-morocco 2.jpg",
    text: "After breakfast, prepare for your first full day on the trails. Your guide will select a route suited to the family's experience, introducing the local terrain and allowing everyone to settle into the rhythm of mountain biking. Expect a mix of selected tracks and scenic riding, with regular stops and adjustments to the pace as needed. The exact distance, climbing and technical character will be confirmed once the route is agreed. Settle into the rhythm of the route and use the first climb to find a steady pace. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review the day's route and trail conditions with your guide",
      "Warm up on suitable tracks before progressing onto the selected trails",
      "Ride at a pace appropriate to the least experienced rider",
      "Take breaks for water, photographs and refreshments",
      "Discuss the following day's route with your guide",
    ],
  },
  {
    day: "03",
    title: "Berber Valleys and Mountain Scenery",
    location: "Atlas Mountains – selected valley and village routes",
    distance: "≈ 21–35 km",
    elevation: "≈ 330–730 m", riding: "Scenic mountain biking with village and valley sections",
    image: "/images/mtb-holiday-morocco.JPG",
    text: "Continue your family mountain-bike holiday on a route through selected Atlas valley landscapes. Depending on the agreed itinerary, the ride may link mountain tracks with village surroundings and viewpoints across the valleys. Your guide will adapt the stage to the group's confidence and energy, allowing time to enjoy the scenery rather than rushing between sections. Specific villages, trail surfaces and riding distances depend on the final route plan. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Set out on a selected valley and mountain route",
      "Explore scenic tracks and village surroundings where appropriate",
      "Pause at suitable viewpoints and rest locations",
      "Keep the route and pace matched to the family's ability",
      "Return to the confirmed overnight location",
    ],
  },
  {
    day: "04",
    title: "A Further Day on the Atlas Mountain Trails",
    location: "Atlas Mountains – route selected for the family's ability",
    distance: "≈ 15–29 km",
    elevation: "≈ 170–570 m", riding: "A tailored mountain-bike stage with optional trail progression",
    image: "/images/mountain_biking_atlas_mountains-5.jpg",
    text: "Enjoy another day exploring the Atlas by mountain bike. After discussing how everyone is feeling, your guide will choose a suitable route for the group, which may offer a different landscape or trail character from the previous days. Riders who are comfortable with off-road terrain can discuss suitable trail sections with the guide, while the overall plan remains appropriate for the family. The precise route and technical level are confirmed during trip planning and reviewed locally. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Check the group's energy, confidence and equipment before departure",
      "Ride a new selected section of Atlas mountain terrain",
      "Discuss optional trail variations with your guide where suitable",
      "Allow time for breaks and scenic stops",
      "Prepare for the final day's riding and departure logistics",
    ],
  },
  {
    day: "05",
    title: "Final Family Ride and Return to Marrakech",
    location: "Atlas Mountains – Marrakech",
    distance: "≈ 18–32 km",
    elevation: "≈ 250–650 m", riding: "Final ride subject to departure time and agreed programme",
    image: "/images/atlas-cycling-adventure.jpg",
    text: "Enjoy the final morning of your Private Family MTB Holiday in Morocco. If your departure time and the agreed programme allow, finish with a relaxed ride on a suitable local route. Return the bikes and equipment, complete the trip with your guide and travel back to Marrakech if the transfer is included in your arrangements. Your team will confirm the timing, finishing point and transport details in advance. Build toward the final scenic section, then regroup before the planned finish or transfer. Choose accessible tracks and gentler gradients, with regular breaks for water and views. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Enjoy breakfast and review the final day's schedule",
      "Take a final family ride if included in the confirmed programme",
      "Return hired bicycles and equipment where applicable",
      "Finish the guided cycling programme at the agreed point",
      "Transfer to Marrakech if included in your arrangements",
    ],
  },
];

const inclusions = [
  "Five-day private family mountain-bike programme planning",
  "Route planning based on family ages and riding experience",
  "Local cycling guide as specified in your proposal",
  "Selected mountain-bike routes and daily riding arrangements",
  "Accommodation only when specified in your proposal",
  "Bicycle rental if specifically included",
  "Helmets and protective equipment only when confirmed",
  "Transfers from Marrakech if specified in your proposal",
  "Meals and refreshments only when listed in your proposal",
  "On-route support only as detailed in your confirmed arrangements",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Bicycles unless included in your proposal",
  "Personal cycling clothing, shoes and equipment",
  "Helmets and protective equipment unless confirmed",
  "Transfers unless specifically included",
  "Accommodation unless listed in your proposal",
  "Meals and drinks not specified in your itinerary",
  "Personal expenses and tips",
  "Additional activities not listed in your proposal",
  "Services not specifically listed in your proposal",
];

const preparation = [
  {
    title: "Share Every Rider's Experience",
    text: "Tell us the ages, height, mountain-bike experience and confidence level of everyone joining. Be clear about previous off-road riding and any concerns so the route plan can be discussed realistically for the whole family.",
  },
  {
    title: "Choose the Right Mountain Bikes",
    text: "Bicycles should be correctly sized and mechanically sound, with reliable brakes, suitable tyres and gearing for the selected terrain. Discuss bike rental, children's sizes and any e-bike requirements before booking.",
  },
  {
    title: "Bring Essential Riding Equipment",
    text: "Bring a correctly fitting helmet for every rider, gloves, comfortable cycling clothing, suitable footwear, water bottles and personal sun protection. Confirm any additional protective equipment with your guide before departure.",
  },
  {
    title: "Pack for Five Days in the Mountains",
    text: "Prepare practical riding and evening clothing for changing mountain conditions. Bring a light extra layer, personal essentials and any medication or items your family needs during the five-day trip.",
  },
];

const faqs = [
  {
    q: "How long is the Private Family MTB Holiday in Morocco?",
    a: "The tour is planned as a five-day private family mountain-bike holiday in Morocco's Atlas Mountains. Daily routes, riding duration, meeting arrangements and finishing logistics will be confirmed in your personalised proposal.",
  },
  {
    q: "Is this mountain-bike holiday suitable for children?",
    a: "Suitability depends on each child's age, height, bicycle skills, off-road confidence and the routes selected. Share the details of every rider so the team can discuss appropriate terrain and support before confirming the trip.",
  },
  {
    q: "What age do children need to be to join?",
    a: "A fixed minimum age has not been specified for this tour. The appropriate age depends on a child's cycling ability, confidence, bicycle fit and the technical nature of the agreed routes. Please provide the ages of everyone joining.",
  },
  {
    q: "Do we need previous mountain-biking experience?",
    a: "All participants should be confident bicycle riders. Previous off-road experience is useful for mountain-bike trails, but the required level depends on the final route. Discuss each rider's experience honestly before booking.",
  },
  {
    q: "How difficult are the trails?",
    a: "Difficulty is planned around the family's ability and the selected routes. Atlas terrain can include different surfaces, gradients and technical features, so the final trail choices and daily distances must be agreed after reviewing the group's experience.",
  },
  {
    q: "Where does the tour start?",
    a: "Marrakech is the proposed meeting and transfer point. The exact meeting location, departure time and transfer arrangements must be confirmed in your personalised proposal.",
  },
  {
    q: "Which parts of the Atlas Mountains of Morocco will we explore?",
    a: "The holiday focuses on selected mountain and valley routes in the Atlas region. Exact areas, villages and trails depend on your family's needs, local conditions and the programme agreed before departure.",
  },
  {
    q: "How far will we cycle each day?",
    a: "Daily distances are not fixed on this page. They depend on the selected routes, climbing, trail conditions and the abilities of the riders. The approximate distance and riding time for each day will be discussed during trip planning.",
  },
  {
    q: "Can the route be adapted for different riding levels within one family?",
    a: "The private format allows the route plan and pace to be discussed around the group. Any separate trail options or variations depend on guide availability, local conditions and the safety of the group, and must be agreed in advance.",
  },
  {
    q: "Is accommodation included?",
    a: "Accommodation depends on the selected programme and final proposal. The number of nights, accommodation type and whether they are included must be confirmed before booking.",
  },
  {
    q: "Can you provide mountain bikes for children and adults?",
    a: "Bicycle availability and sizes need to be confirmed before booking. Please provide each rider's height and preferred bike type so suitable equipment and rental options can be discussed.",
  },
  {
    q: "Are helmets and protective equipment included?",
    a: "Equipment availability and inclusion depend on the arrangements confirmed in your proposal. Every rider should have a correctly fitting helmet, and any additional protection should be agreed before departure.",
  },
  {
    q: "Are transfers from Marrakech included?",
    a: "Transport arrangements depend on your selected programme and final proposal. Mention your accommodation location and transfer needs when enquiring so the available options can be discussed.",
  },
  {
    q: "Are meals included during the holiday?",
    a: "Meals and refreshments depend on the arrangements confirmed in your proposal. Check your personalised itinerary for the meals included and any opportunities to arrange additional refreshments.",
  },
  {
    q: "What is the best season for mountain biking in the Atlas?",
    a: "Spring and autumn are often considered for riding in the Atlas, but conditions vary with altitude and weather. The suitable route and departure dates should be checked locally before confirming the trip.",
  },
  {
    q: "What should we bring for five days of family mountain biking?",
    a: "Bring a correctly fitting helmet, gloves, suitable cycling clothing and footwear, water and sun protection for every rider. Pack extra layers and personal overnight essentials according to the confirmed accommodation and season.",
  },
  {
    q: "Can we book the holiday for our family only?",
    a: "This tour is planned as a private family experience. Share your preferred dates, group size, riders' ages and mountain-bike experience so the route and arrangements can be discussed around your group.",
  },
];

const relatedTours = [
  {
    category: "FAMILY CYCLING",
    title: "Four-Day Family Atlas Explorer",
    text: "Explore the Atlas together on a shorter family mountain and valley cycling journey.",
    image: "/images/atlas-berber-valley-bike.JPG",
    href: "/cycling-trips/trip/four-day-family-atlas-explorer-4-day",
  },
  {
    category: "FAMILY CYCLING",
    title: "Family E-Bike & MTB Adventure – 2 Days",
    text: "Enjoy a shorter family mountain biking escape with selected valley routes and scenic countryside.",
    image: "/images/ouirgane-valley-ebike-tour.jpg",
    href: "/cycling-trips/trip/family-e-bike-and-mtb-adventure-2-day",
  },
  {
    category: "MTB ADVENTURE",
    title: "Atlas Singletrack Mountain Bike Tour",
    text: "Discover selected singletrack and mountain trails on a guided Atlas mountain-bike adventure.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
];

export default function PrivateFamilyMtbHolidayMoroccoPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Private family mountain-bike ride in the Atlas Mountains of Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · ATLAS MOUNTAINS · PRIVATE FAMILY MTB · 5 DAYS</span>
            <h1>Private Family MTB Holiday in Morocco</h1>
            <p className="at-landscape-lead">5 days of cycling through Atlas Mountains, Morocco.</p>
            <p className="at-hero-description">
            Discover the Atlas Mountains of Morocco
            on a relaxed five-day family mountain biking journey.
            Ride quiet mountain trails, pass traditional villages
            and enjoy open landscapes beyond the city,
            with a programme planned around your family's
            ages, confidence and riding experience.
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
          <h2>Private Family MTB Holiday in Morocco</h2>
          <div className="at-trip-proof"><span>Atlas Mountains, Morocco</span>
              <span>Private family mountain-bike adventure</span>
              <span>Private family holiday with a local guide</span></div>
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
                <div><span>Destination</span><strong>Atlas Mountains, Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>5 days</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private family mountain-bike adventure</strong></div>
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
              Private Family MTB Holiday in Morocco is a five-day
              journey for families who want to explore
              the mountain landscapes beyond the city together.
              Ride selected mountain trails and explore valley and village landscapes at a pace suited to your group.
            </p>
<p className="at-copy">
              Discover selected mountain trails, open landscapes and traditional villages while enjoying the varied scenery of the Atlas region.
            </p>
<p className="at-copy">
              All five days’ routes, distances, riding durations, accommodation, meeting point and transfer arrangements will be discussed and confirmed after we understand your group’s experience and needs.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Private Family MTB Holiday in Morocco"} destination={"Atlas Mountains, Morocco"} cyclingType={"Mountain Bike"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">FIVE DAYS IN THE ATLAS MOUNTAINS</span>
              <h2 className="at-heading">Private Family MTB Holiday in Morocco Itinerary</h2>
            </div>
            <p>
              Five days of private family mountain biking through selected Atlas mountain and valley landscapes. Daily routes, distances and riding durations are confirmed during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines the proposed structure of the five-day family MTB holiday. Exact routes, distances, riding times, accommodation, meeting point, finishing point and transfer arrangements depend on the final programme agreed with your group and the riding experience of everyone joining.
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
              <h2 className="at-heading">What Is Included in Your Private Family MTB Holiday in Morocco?</h2>
            </div>
            <p>
              Final inclusions are confirmed
              in your booking proposal.
              Check your personalised itinerary
              for guiding, bicycles, equipment,
              accommodation, transport
              and meals included in your
              five-day experience.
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
              about Private Family MTB Holiday in Morocco. Contact
              our team if you need more
              details before planning
              your five-day mountain-bike holiday.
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
          <img src={images.final} alt="Family cycling adventure in Morocco's Atlas Mountains" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR FAMILY ATLAS MTB ADVENTURE STARTS HERE</span>
          <h2>Ready to Plan Your Private Family MTB Holiday in Morocco?</h2>
          <p>
            Tell us your preferred dates,
            group size, riders' experience
            and cycling experience.
            We can discuss suitable routes,
            daily riding durations,
            equipment, accommodation
            and transfers for your
            five-day private family MTB holiday in the Atlas Mountains of Morocco.
          </p>
          <a className="at-button" href="/contact">Plan Your Private Family MTB Holiday in Morocco <span>→</span></a>
        </div>
      </section>

      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Village and Mountain Bike Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to explore
              Morocco by bike, from shorter family cycling escapes to longer private mountain-bike journeys in the Atlas and other regions of Morocco.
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
              Discover Morocco by bike. Explore the Atlas Mountains of Morocco,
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
          <span> Ride the Atlas. Feel the Freedom.</span>
        </div>
      </footer>
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20private%20family%20mtb%20holiday%20in%20morocco%205%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}