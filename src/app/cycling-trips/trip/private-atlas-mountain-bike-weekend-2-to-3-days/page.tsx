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
  title: "Private Atlas Mountain Bike Weekend – 2 to 3 Days | Mountain Bike Morocco",
  description:
    "Ride the Atlas on a private 2 or 3-day mountain-bike weekend in Morocco. Explore selected trails, mountain tracks and valley landscapes with a local guide and a route plan tailored to your group's riding experience.",
  alternates: {
    canonical: "/cycling-trips/trip/private-atlas-mountain-bike-weekend-2-to-3-days",
  },
};

const images = {
  hero: "/images/atlas-mountains-enduro-biking-tour-3-day.jpg",
  overview: "/images/atlas-mountains-singletrack.jpg",
  mountains: "/images/mtb-tour-atlas-mountains.jpg",
  road: "/images/singletrack-biking-morocco.jpg",
  village: "/images/atlas-berber-valley-bike.JPG",
  valley: "/images/atlas-mtb-tour-morocco.jpg",
  cycling: "/images/enduro-cycling-holiday-morocco.jpg",
  final: "/images/atlas-cycling-adventure.jpg",
};

const facts = [
  ["Duration", "2 or 3 days"],
  ["Destination", "High Atlas Mountains, Morocco"],
  ["Starting point", "Marrakech – meeting point to be confirmed"],
  ["Cycling style", "Private mountain biking and trail riding"],
  ["Difficulty", "Selected according to the group's riding level"],
  ["Experience", "Confident off-road riders; technical level discussed before booking"],
  ["Tour format", "Private guided MTB weekend"],
  ["Accommodation", "As confirmed in your personalised trip proposal"],
  ["Best season", "Spring and autumn, subject to mountain conditions"],
];

const highlights = [
  {
    number: "01",
    title: "A Private Atlas MTB Escape",
    text: "Make the most of a short mountain-bike break in Morocco's High Atlas. Ride as your own private group with a local guide and a programme shaped around your dates, preferred riding style and experience.",
  },
  {
    number: "02",
    title: "Choose Two or Three Days on the Trails",
    text: "Choose a focused two-day weekend or add a third day for more time on the mountain. The final programme, daily distances and riding hours are agreed with you before travel.",
  },
  {
    number: "03",
    title: "Singletrack, Mountain Tracks and Big Views",
    text: "Explore selected Atlas trails and mountain routes, with terrain chosen to match the group's ability and local conditions. Exact trails and technical features are confirmed during trip planning.",
  },
  {
    number: "04",
    title: "Ride at Your Own Group's Pace",
    text: "Enjoy the flexibility of a private guided weekend, with time for trail-side breaks, photographs and route adjustments where suitable. Share your riding preferences so the guide can plan accordingly.",
  },
];

const beyondTrail = [
  {
    title: "The High Atlas Mountains",
    text: "Discover the varied mountain landscapes surrounding the Atlas riding areas, from open slopes to dramatic valley views. The precise riding zone is selected according to your dates, experience and local trail conditions.",
  },
  {
    title: "Local Villages and Mountain Culture",
    text: "Depending on the agreed route, your ride may pass through or near traditional mountain villages. Stops are planned respectfully and according to the day's trail and riding schedule.",
  },
  {
    title: "A Weekend Built Around Your Riding",
    text: "Choose two days for a compact escape or three days for a longer MTB break. Route character, distance, climbing and riding time are discussed before your itinerary is confirmed.",
  },
  {
    title: "Private Guiding and Flexible Planning",
    text: "Ride with your own private group and local guide. Tell us about your preferred terrain, technical ability, fitness and dates so we can discuss a suitable weekend programme.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Marrakech to the Atlas – Bike Setup and First Trails",
    location: "Marrakech – selected High Atlas riding area",
    distance: "≈ 25–44 km",
    elevation: "≈ 570–1220 m", riding: "Transfer, bike check and introductory trail ride",
    image: "/images/atlas-mountains-enduro-biking-tour.jpg",
    text: "Meet your guide at the agreed point in Marrakech and travel towards the selected Atlas riding area according to your confirmed arrangements. Check the bikes, suspension, brakes, tyres and protective equipment before heading out. Depending on arrival time and the agreed programme, begin with a warm-up ride to assess the group's pace and preferred terrain. Your guide will review the trail options and conditions for the weekend. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet your guide and review the private weekend plan",
      "Transfer from Marrakech if included in your confirmed arrangements",
      "Check bike setup, brakes, tyres, suspension and protective equipment",
      "Discuss technical preferences and the group's riding level",
      "Ride a suitable warm-up route if timing allows",
      "Settle into the confirmed accommodation arrangements",
    ],
  },
  {
    day: "02",
    title: "Atlas Singletrack and Mountain Trails",
    location: "High Atlas – selected MTB trails",
    distance: "≈ 28–47 km",
    elevation: "≈ 650–1300 m", riding: "Main guided mountain-bike stage",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    text: "After breakfast, set out for a full day of mountain biking on trails selected for the group's ability and preferred riding style. The route may combine singletrack, mountain paths and connecting tracks, depending on the agreed programme and current conditions. Your guide will manage the pace and identify suitable options for the day. For a two-day itinerary, this is the final riding day before the return journey; for a three-day itinerary, continue the adventure with another day on the trails. Settle into the rhythm of the route and use the first climb to find a steady pace. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Review trail conditions and the day's route with your guide",
      "Warm up before moving onto the selected MTB trails",
      "Ride at a pace suited to the private group",
      "Pause for water, photographs and refreshments",
      "Finish the two-day programme or prepare for an optional third day",
    ],
  },
  {
    day: "03",
    title: "Optional Third Day – More Atlas Riding and Return to Marrakech",
    location: "High Atlas Mountains – Marrakech",
    distance: "Optional, 31–50 km",
    elevation: "Optional, 730–1380 m", riding: "Optional additional MTB stage",
    image: "/images/atlas-mountains-cycling-tour.jpg",
    text: "For guests choosing the three-day option, enjoy an additional day of riding on another selected section of the Atlas. Your guide can discuss a different trail character or a variation on the previous day's route, depending on the group's energy and local conditions. After the ride, return bikes and equipment where applicable and travel back to Marrakech if the transfer is included in your arrangements. This third day is not part of the two-day option. Build toward the final scenic section, then regroup before the planned finish or transfer. Combine mountain climbs, village connectors and natural trail sections suited to the group’s riding level. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Choose the three-day option when confirming your booking",
      "Review the group's energy, equipment and local trail conditions",
      "Explore another selected Atlas MTB route",
      "Allow time for breaks and a final mountain stop",
      "Return to Marrakech if included in your confirmed arrangements",
    ],
  },
];

const inclusions = [
  "Two- or three-day private MTB programme planning",
  "Route planning based on the group's riding experience and preferences",
  "Local mountain-bike guide as specified in your proposal",
  "Selected Atlas trails and daily riding arrangements",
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
    title: "Share Your Riding Level and Preferences",
    text: "Tell us about each rider's off-road experience, technical confidence, fitness and preferred terrain. Mention whether you enjoy flowing singletrack, technical trails, mountain paths or a mix so the guide can discuss suitable route options.",
  },
  {
    title: "Bring a Suitable Mountain Bike",
    text: "Use a well-maintained mountain bike with reliable brakes, suitable tyres and gearing for the selected terrain. Discuss rental options, bike sizes and any setup requirements before booking. Check suspension and drivetrain condition before the first ride.",
  },
  {
    title: "Prepare Protective Riding Equipment",
    text: "Bring a correctly fitting helmet, gloves, suitable riding clothing, sturdy cycling shoes, water and personal sun protection. Knee and elbow protection may be appropriate depending on the terrain and your riding style; confirm equipment needs with your guide.",
  },
  {
    title: "Pack for a Mountain Weekend",
    text: "Mountain weather can change during the day. Pack a light waterproof or windproof layer, an additional warm layer, personal essentials and suitable clothing for the evenings. Confirm overnight arrangements before departure.",
  },
];

const faqs = [
  {
    q: "Is this tour available for two or three days?",
    a: "Yes. You can request a two-day weekend or extend the programme to three days. The third itinerary day shown on this page applies only to the three-day option. Confirm your preferred duration when enquiring.",
  },
  {
    q: "Is the Private Atlas Mountain Bike Weekend suitable for beginners?",
    a: "This is a mountain-bike weekend intended for riders who are confident on a bicycle and have relevant off-road experience for the routes selected. Share your group's experience so the team can discuss suitable terrain before confirming the trip.",
  },
  {
    q: "What type of trails will we ride?",
    a: "The route may include selected Atlas singletrack, mountain paths and connecting tracks. The exact trail character, technical level and daily distances depend on your preferences, the guide's assessment and local conditions.",
  },
  {
    q: "Where does the weekend start?",
    a: "Marrakech is the proposed meeting and transfer point. The exact meeting location, departure time and transfer arrangements will be confirmed in your personalised proposal.",
  },
  {
    q: "How difficult are the Atlas trails?",
    a: "Difficulty varies by route and conditions. Tell us about your technical ability, fitness and preferred riding style so the guide can discuss suitable trails. Final route choices are reviewed locally before riding.",
  },
  {
    q: "How much riding will we do each day?",
    a: "Daily distances, climbing and riding times are not fixed on this page. They depend on the selected routes, terrain, weather and group ability, and will be discussed during trip planning.",
  },
  {
    q: "Can we bring our own mountain bikes?",
    a: "Yes, you can discuss bringing your own bikes. Share the bike type and setup when enquiring. Rental may be possible if specifically arranged and confirmed in your proposal.",
  },
  {
    q: "Are accommodation and transfers included?",
    a: "Accommodation and transfers are included only when listed in your confirmed proposal. The team will clarify meeting arrangements, overnight stays and transport for your selected two- or three-day option.",
  },
  {
    q: "Can we book the weekend as a private group?",
    a: "This tour is planned for a private group. Share your preferred dates, group size and riding experience so the team can discuss availability and a suitable programme.",
  },
];

const relatedTours = [
  {
    category: "MTB ADVENTURE",
    title: "Atlas Singletrack MTB Adventure",
    text: "Explore selected singletrack and mountain routes on a guided Atlas mountain-bike journey.",
    image: "/images/atlas-mountains-singletrack.jpg",
    href: "/cycling-trips/trip/atlas-singletrack-mtb-adventure",
  },
  {
    category: "MTB ADVENTURE",
    title: "High Atlas Enduro MTB Tour",
    text: "Discover a longer enduro-focused ride through the mountain landscapes of the High Atlas.",
    image: "/images/atlas-mountains-enduro-biking-tour.jpg",
    href: "/cycling-trips/trip/high-atlas-enduro-mtb-tour",
  },
  {
    category: "PRIVATE MTB",
    title: "Private Family MTB Holiday in Morocco – 5 Days",
    text: "Plan a private mountain-bike holiday with selected Atlas trails and a tailored riding pace.",
    image: "/images/group-emtb-tour-morocco.jpg",
    href: "/cycling-trips/trip/private-family-mtb-holiday-morocco-5-day",
  },
];

export default function PrivateAtlasMountainBikeWeekendPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="High Atlas private mountain biking ride in the Atlas Mountains of Morocco" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">MOROCCO · HIGH ATLAS · PRIVATE MTB · 2 OR 3 DAYS</span>
            <h1>Private Atlas Mountain Bike Weekend</h1>
            <p className="at-landscape-lead">2 or 3 days of cycling through High Atlas Mountains, Morocco.</p>
            <p className="at-hero-description">
            Discover Morocco’s High Atlas on a private two- or three-day mountain-bike escape.
            Explore selected singletrack, mountain trails and valley scenery
            with a local guide and a route plan shaped around your group’s
            technical ability and riding preferences.
          </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="3 Days">
          <strong>3</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Private Atlas Mountain Bike Weekend</h2>
          <div className="at-trip-proof"><span>High Atlas Mountains, Morocco</span>
              <span>Private mountain biking and trail riding</span>
              <span>Private guided MTB weekend</span></div>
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
                <div><span>Duration</span><strong>2 or 3 days</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Private mountain biking and trail riding</strong></div>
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
              Private Atlas Mountain Bike Weekend is a 2–3-day
              weekend for mountain bikers who want to explore
              the mountain landscapes beyond Marrakech.
              Ride selected trails with your own group and a local guide.
            </p>
<p className="at-copy">
              Discover selected Atlas singletrack, mountain tracks and open landscapes. The exact trails and technical character are chosen according to your group’s experience and local conditions.
            </p>
<p className="at-copy">
              The two- or three-day route, distances, riding times, accommodation, meeting point and transfer arrangements will be discussed and confirmed after we understand your group’s experience and preferences.
            </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Private Atlas Mountain Bike Weekend"} destination={"High Atlas Mountains, Morocco"} cyclingType={"Mountain Bike"} />
          </aside>
        </div>
      </section>

      

      

      

      

      

      

      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">TWO OR THREE DAYS IN THE ATLAS MOUNTAINS</span>
              <h2 className="at-heading">Private Atlas Mountain Bike Weekend Itinerary</h2>
            </div>
            <p>
              Two or three days of private mountain biking on selected Atlas mountain trails. Daily routes, distances and riding times are confirmed during planning.
            </p>
          </div>
          <p className="at-itinerary-intro">
            This itinerary outlines the proposed structure of the 2–3-day private MTB holiday. Exact routes, distances, riding times, accommodation, meeting point, finishing point and transfer arrangements depend on the final programme agreed with your group and the riding experience of everyone joining.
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
              <h2 className="at-heading">What Is Included in Your Private Atlas Mountain Bike Weekend?</h2>
            </div>
            <p>
              Final inclusions are confirmed
              in your booking proposal.
              Check your personalised itinerary
              for guiding, bicycles, equipment,
              accommodation, transport
              and meals included in your
              2–3-day experience.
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
              about Private Atlas Mountain Bike Weekend. Contact
              our team if you need more
              details before planning
              your 2–3-day mountain-bike holiday.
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
          <img src={images.final} alt="Private mountain-bike adventure in Morocco's Atlas Mountains" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR PRIVATE ATLAS MTB WEEKEND STARTS HERE</span>
          <h2>Ready to Plan Your Private Atlas MTB Weekend?</h2>
          <p>
            Tell us your preferred dates,
            group size, riders' experience
            and cycling experience.
            We can discuss suitable routes,
            daily riding durations,
            equipment, accommodation
            and transfers for your
            2–3-day private mountain biking holiday in the Atlas Mountains of Morocco.
          </p>
          <a className="at-button" href="/contact">Plan Your Private Atlas MTB Weekend <span>→</span></a>
        </div>
      </section>

      

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">More Atlas Mountain Bike Adventures in Morocco</h2>
            </div>
            <p>
              Discover more ways to explore
              Morocco by bike, from shorter private mountain biking escapes to longer private mountain-bike journeys in the Atlas and other regions of Morocco.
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
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20private%20atlas%20mountain%20bike%20weekend%202%20to%203%20days%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}