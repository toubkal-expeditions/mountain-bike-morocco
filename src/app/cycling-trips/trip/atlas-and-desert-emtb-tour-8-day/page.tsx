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
    "Atlas and Desert E-MTB Tour Morocco – 8 Days",
  description:
    "Explore the Atlas Mountains and Moroccan desert on an eight-day private electric mountain bike adventure. Discover mountain trails, valleys, rural villages and desert landscapes.",
  alternates: {
    canonical: "/cycling-trips/trip/atlas-and-desert-emtb-tour-8-day",
  },
};

const images = {
  hero: "/images/atlas-mountains-ebike-tour.jpg",
  overview: "/images/e-bike-tour-atlas-mountains.jpg",
  mountains: "/images/eBike-tour-atlas-mountains-morocco.jpg",
  trails: "/images/singletrack-mtb-atlas-mountains.jpg",
  village: "/images/berber-villages-cycling-expeditions.jpg",
  valley: "/images/ouirgane-valley-ebike-tour.jpg",
  desert: "/images/Desert-Agafay-Morocco.jpg",
  cycling: "/images/group-ebike-tour-morocco.jpg",
  final: "/images/atlas-mountains-cycling-expedition.jpg",
};

const facts = [
  ["Duration", "8 days / 7 nights"],
  ["Destination", "Atlas Mountains and desert, Morocco"],
  ["Starting point", "Marrakech"],
  ["Main areas", "Atlas Mountains and desert landscapes"],
  ["Cycling style", "Electric mountain biking"],
  ["Difficulty", "Moderate to challenging"],
  ["Experience", "Cycling experience recommended"],
  ["Tour format", "Private E-MTB adventure"],
  ["Best season", "Spring and autumn"],
];

const highlights = [
  {
    number: "01",
    title: "Explore the Atlas Mountains",
    text: "Discover Morocco's impressive mountain scenery, riding selected routes through mountain landscapes, rural tracks and traditional settlements across the Atlas region.",
  },
  {
    number: "02",
    title: "Experience Morocco's Desert Landscapes",
    text: "Continue beyond the mountains and discover a different side of Morocco, with open landscapes, dry valleys and desert surroundings along the journey.",
  },
  {
    number: "03",
    title: "Ride with Electric Assistance",
    text: "Enjoy the advantages of an electric mountain bike on suitable climbs and longer riding stages, with daily routes planned around your ability and battery range.",
  },
  {
    number: "04",
    title: "An Eight-Day Private Adventure",
    text: "Combine mountain and desert environments in one extended cycling journey, with a programme discussed around your group's experience and preferred riding style.",
  },
];

const beyondTrail = [
  {
    title: "Traditional mountain villages",
    text: "Discover the rural character of the Atlas Mountains, with traditional houses, cultivated landscapes and communities spread throughout the mountain valleys.",
  },
  {
    title: "Changing mountain scenery",
    text: "Experience the contrast between mountain slopes, open valleys, rocky terrain and impressive views as the journey moves through different landscapes.",
  },
  {
    title: "Moroccan desert landscapes",
    text: "Explore the distinctive atmosphere of Morocco's dry and desert environments, where open horizons and rugged landscapes create a different riding experience.",
  },
  {
    title: "Local culture and hospitality",
    text: "Enjoy opportunities to discover Moroccan traditions, regional food, local architecture and the hospitality of communities along the journey.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Arrival in Marrakech",
    location: "Marrakech",
    distance: "0 km",
    elevation: "0 m",
    riding: "Arrival and E-MTB preparation",
    image: images.overview,
    text: "Arrive in Marrakech and meet the local team. After settling into your accommodation, discuss the eight-day Atlas and desert E-MTB programme. Review the proposed riding stages, bicycle arrangements and equipment. There will be time to check your electric mountain bike, battery and personal equipment before beginning the journey. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Arrival and welcome in Marrakech",
      "Meet the local cycling team",
      "E-MTB and equipment check",
      "Tour briefing and route preparation",
    ],
  },
  {
    day: "02",
    title: "Marrakech to Imlil and the High Atlas",
    location: "Marrakech – Asni – Imlil",
    distance: "38 km",
    elevation: "650 m",
    riding: "E-MTB foothill roads and valley tracks",
    image: images.mountains,
    text: "Leave Marrakech by e-MTB and follow the road through the Haouz plain towards Asni. Continue into the foothills, passing villages, terraces and walnut groves before climbing to Imlil. Complete the first battery and bike check at the hotel before the next mountain stage. Settle into the rhythm of the route and use the first climb to find a steady pace. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Start riding from Marrakech",
      "Pass Asni and the foothill villages",
      "Climb the valley road to Imlil",
      "Charge the e-MTB for the next stage",
    ],
  },
  {
    day: "03",
    title: "Imlil, Azzaden Valley and Ouirgane",
    location: "Imlil – Azzaden Valley – Ouirgane",
    distance: "48 km",
    elevation: "900 m",
    riding: "E-MTB mountain trails and valley descents",
    image: images.trails,
    text: "Ride out from Imlil into the Azzaden Valley, using pedal assistance on the sustained climbs through terraced slopes and mountain villages. Continue across the valley and descend towards Ouirgane through pine forest and open countryside. Recharge the bike at the overnight accommodation. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Climb from Imlil into the Azzaden Valley",
      "Pass terraced villages and mountain viewpoints",
      "Descend through the Ouirgane forest",
      "Recharge the e-MTB in Ouirgane",
    ],
  },
  {
    day: "04",
    title: "Ouirgane to Amizmiz",
    location: "Ouirgane – Lalla Takerkoust – Amizmiz",
    distance: "55 km",
    elevation: "850 m",
    riding: "E-MTB mountain roads and rural tracks",
    image: images.valley,
    text: "Leave Ouirgane on quiet roads and climb towards Lalla Takerkoust. Follow the lake and continue across the dry foothills to Amizmiz, passing olive groves and rural villages. The support team checks the batteries and bikes at the end of the stage. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Ride beside Lalla Takerkoust lake",
      "Cross the dry Atlas foothills",
      "Pass olive groves and rural villages",
      "Recharge the e-MTB in Amizmiz",
    ],
  },
  {
    day: "05",
    title: "Amizmiz Valley and Transfer to Agafay",
    location: "Amizmiz – Kik Plateau – Agafay",
    distance: "35 km",
    elevation: "450 m",
    riding: "E-MTB foothill ride and supported transfer",
    image: images.desert,
    text: "Complete a morning e-MTB loop through the Amizmiz foothills and across the Kik Plateau. After lunch, transfer with the bicycles towards Agafay. The landscape changes from cultivated mountain valleys to open stone desert before the evening arrival at camp. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Complete the Amizmiz morning loop",
      "Cross the Kik Plateau",
      "Transfer with the bicycles to Agafay",
      "Charge the batteries at camp",
    ],
  },
  {
    day: "06",
    title: "Agafay Desert Circuit",
    location: "Agafay – Lalla Takerkoust – Agafay",
    distance: "42 km",
    elevation: "380 m",
    riding: "E-MTB rocky tracks and desert lanes",
    image: images.desert,
    text: "Set out from the Agafay camp on a circuit through the stony desert. Ride across dry riverbeds, low rocky hills and open plateaus before returning through the rural lanes near Lalla Takerkoust. The evening is spent at camp with the batteries on charge. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Ride the rocky tracks outside the camp",
      "Cross dry riverbeds and desert plateaus",
      "Stop at a rural tea house",
      "Return to camp and recharge the batteries",
    ],
  },
  {
    day: "07",
    title: "Agafay to the Desert Villages",
    location: "Agafay – Tameslohte – Agafay",
    distance: "46 km",
    elevation: "520 m",
    riding: "E-MTB pistes, village roads and rolling climbs",
    image: images.cycling,
    text: "Ride south from Agafay through the dry hills towards Tameslohte. Follow firm desert pistes and quiet village roads across cultivated valleys and open plateaus. Return to Agafay by a different route for the final full e-MTB stage before the transfer to Marrakech. Continue at a steady pace, with regrouping points between the day’s main climbs and descents. Combine valley tracks and mountain climbs, planning battery use around the assistance level and terrain. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Leave Agafay on the southern piste",
      "Pass Tameslohte and rural farms",
      "Cross the open stone plateau",
      "Return to Agafay before sunset",
    ],
  },
  {
    day: "08",
    title: "Departure from Marrakech",
    location: "Marrakech",
    distance: "0 km",
    elevation: "0 m",
    riding: "Departure and onward travel",
    image: images.overview,
    text: "Enjoy breakfast before your onward journey. Depending on your travel arrangements, a transfer can be organised to the airport or another agreed departure point. Your eight-day Atlas and desert electric mountain biking adventure comes to an end. This is a non-riding day for arrival, departure, transfer or rest. Planned cycling distance and climbing are 0 km and 0 m; ask the team in advance if you would like to add an optional ride.",
    details: [
      "Breakfast and check-out",
      "Departure arrangements",
      "Transfer according to your confirmed proposal",
      "End of the eight-day E-MTB adventure",
    ],
  },
];

const inclusions = [
  "Trip planning and route coordination",
  "Local cycling support as agreed in your itinerary",
  "Accommodation specified in your final proposal",
  "Meals explicitly listed in your confirmed itinerary",
  "Electric mountain bike rental if specifically included",
  "Battery and charging arrangements as agreed",
  "Support vehicle and transfers specified in your proposal",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Electric mountain bike unless agreed in your proposal",
  "Personal cycling equipment and clothing",
  "Meals and drinks not specified in the itinerary",
  "Personal expenses and tips",
  "Additional nights and transfers not included in your proposal",
];

const preparation = [
  {
    title: "Choose the Right E-MTB",
    text: "Your electric mountain bike should be suitable for both the mountain and desert terrain included in the confirmed route. Discuss the bicycle type, suspension, brakes and recommended setup with the team before travelling.",
  },
  {
    title: "Battery Range and Charging",
    text: "Battery range depends on the bicycle, battery capacity, assistance mode, rider weight, elevation and terrain. Mountain and desert stages may have different energy requirements. Charging arrangements should be confirmed before the tour.",
  },
  {
    title: "Fitness and Riding Experience",
    text: "Electric assistance can help on climbs, but mountain biking still requires balance, bike control and confidence on varied terrain. Share your riding experience and fitness level so the selected routes can be discussed appropriately.",
  },
  {
    title: "Cycling Equipment and Protection",
    text: "Bring a suitable helmet, gloves, cycling glasses, comfortable riding clothing and appropriate footwear. Sun protection, hydration equipment and basic personal repair supplies are particularly important for longer rides and desert conditions.",
  },
];

const faqs = [
  {
    q: "How long is the Atlas and Desert E-MTB Tour?",
    a: "The tour is planned over eight days and seven nights, starting and finishing in Marrakech. The programme combines selected mountain and desert riding experiences with the transfers and overnight arrangements agreed in your final itinerary.",
  },
  {
    q: "Where does the tour start?",
    a: "The tour starts in Marrakech, where you meet the local team and prepare your electric mountain bike. The journey then continues towards the Atlas Mountains before moving into the selected desert region.",
  },
  {
    q: "What landscapes will we explore?",
    a: "The journey is designed to combine Atlas mountain scenery, rural valleys, traditional village landscapes and selected desert environments. The exact locations and riding routes depend on the final itinerary.",
  },
  {
    q: "What type of bicycle is used?",
    a: "The experience is designed around electric mountain bikes. The exact bicycle model, battery capacity, rental arrangements and equipment should be confirmed in your trip proposal.",
  },
  {
    q: "Do I need experience riding an electric mountain bike?",
    a: "Previous cycling experience is recommended. Electric assistance can help with climbing, but riders still need confidence with braking, balance, handling and changing trail conditions. The selected route should match your experience.",
  },
  {
    q: "Are the daily distances and elevations fixed?",
    a: "No fixed distances or elevation figures are promised on this page. They depend on the final route, selected trails, terrain and riding conditions. These details will be confirmed in your personalised trip proposal.",
  },
  {
    q: "Is the tour suitable for beginners?",
    a: "Suitability depends on the final route and your cycling experience. Mountain and desert terrain can present different riding conditions. Share your experience so the itinerary and technical demands can be discussed before booking.",
  },
  {
    q: "How is the E-MTB battery managed during the tour?",
    a: "Battery range varies according to battery capacity, assistance mode, rider weight, elevation, terrain and riding conditions. Daily distances, charging opportunities and battery arrangements should be planned around the specific bicycle and confirmed route.",
  },
  {
    q: "Will a support vehicle be available?",
    a: "Support arrangements can be discussed when planning your private tour. The availability of a support vehicle, luggage assistance and transfers will be specified in your final trip proposal.",
  },
  {
    q: "What is the best time for this E-MTB tour?",
    a: "Spring and autumn are generally suitable periods for cycling in Morocco. Weather conditions can vary between mountain and desert areas, so travel dates should be selected with the planned locations and riding stages in mind.",
  },
  {
    q: "Can I customise the eight-day itinerary?",
    a: "The private tour can be discussed around your travel dates, group size, cycling experience and preferred riding style. The final route, bicycle arrangements, accommodation and support services are agreed before booking.",
  },
];

const relatedTours = [
  {
    category: "E-MTB ADVENTURE",
    title: "Atlas Mountains E-Bike Tour – 4 Days",
    text: "Explore selected mountain routes, traditional villages and spectacular landscapes on a private eight-day electric mountain bike experience.",
    image: "/images/atlas-mountains-ebike-tour.jpg",
    href: "/cycling-trips/trip/atlas-mountains-e-bike-tour-4-day",
  },
  {
    category: "MOUNTAIN BIKE ADVENTURE",
    title: "Anti-Atlas Mountain Bike Tour – 8 Days",
    text: "Discover rugged mountain scenery, remote valleys and natural mountain biking terrain in southern Morocco.",
    image: "/images/anti-atlas-cycling-tour.jpg",
    href: "/cycling-trips/trip/anti-atlas-mountain-bike-tour-8-day",
  },
  {
    category: "ATLAS MTB ADVENTURE",
    title: "Atlas Singletrack Mountain Bike Tour",
    text: "Explore selected natural singletrack, mountain trails and rural landscapes in the High Atlas.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
];

export default function AtlasAndDesertEMTBTour8DayPage() {
  return (
    <main className="atlas-tour at-editorial-tour">

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="E-MTB riding through Morocco’s High Atlas Mountains" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">PRIVATE GUIDED E-MTB · HIGH ATLAS & AGAFAY DESERT</span>
            <h1>Atlas and Desert E-MTB Tour</h1>
            <p className="at-landscape-lead">Eight days from the High Atlas to the Agafay desert region.</p>
            <p className="at-hero-description">
              Ride from Marrakech into the High Atlas, across rural valleys and
              through the rocky Agafay desert on a fully supported eight-day e-MTB journey.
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
          <h2>Atlas and Desert E-MTB Tour</h2>
          <div className="at-trip-proof"><span>Atlas Mountains and desert, Morocco</span>
              <span>Electric mountain biking</span>
              <span>Private E-MTB adventure</span></div>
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
                <div><span>Destination</span><strong>Atlas Mountains and desert, Morocco</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>8 days / 7 nights</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">△</span>
                <div><span>Difficulty</span><strong>Moderate to challenging</strong></div>
              </div>
              <div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◇</span>
                <div><span>Tour Type</span><strong>Electric mountain biking</strong></div>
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
                    The Atlas and Desert E-MTB Tour is an eight-day e-MTB experience
                    connecting Marrakech, the High Atlas and the Agafay desert region.
                    Ride through mountain valleys, traditional communities and open rocky
                    landscapes with local support throughout the journey.
                  </p>
<p className="at-copy">
                    Follow the planned route through Imlil, Azzaden, Ouirgane, Amizmiz
                    and Agafay. Each stage reveals a different landscape and riding
                    character, from sustained mountain climbs to open desert pistes.
                  </p>
<p className="at-copy">
                    The itinerary includes 264 km of planned riding and 3,750 m of planned
                    elevation gain across six riding stages. Arrival and departure days
                    have no scheduled riding.
                  </p>
<p className="at-copy">
                    Begin in Marrakech and finish in the city after riding through the High
                    Atlas and Agafay. The programme combines six defined riding stages
                    with planned transfers and overnight stays.
                  </p>
<p className="at-copy">
                    Share your e-MTB experience, preferred pace and equipment needs.
                    Your confirmed plan should set out the daily routes, accommodation,
                    meals, transfers and support services agreed for your group.
                  </p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Atlas and Desert E-MTB Tour"} destination={"Atlas Mountains and desert, Morocco"} cyclingType={"E-MTB Tour"} />
          </aside>
        </div>
      </section>











      <section className="at-section at-itinerary-section" id="itinerary">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EIGHT DAYS IN MOROCCO</span>
              <h2 className="at-heading">Atlas and Desert E-MTB Tour Itinerary</h2>
            </div>
            <p>
              Six riding stages connecting Marrakech,
              the High Atlas, rural valleys and the Agafay
              desert region through planned road and track
              sections.
            </p>
          </div>
          <p className="at-itinerary-intro">
            The itinerary below gives the planned route,
            riding distance and elevation gain for each day.
            Days 1 and 9 are arrival and departure days;
            Days 2 to 8 are defined e-MTB stages.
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
              <h2 className="at-heading">What Is Included in Your Atlas and Desert E-MTB Tour?</h2>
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
              the Atlas and Desert E-MTB Tour. Contact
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
          <img src={images.final} alt="Agafay desert e-MTB landscape in Morocco" />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">YOUR ATLAS AND DESERT E-MTB ADVENTURE STARTS HERE</span>
          <h2>Ready to Ride from the High Atlas to the Agafay Desert by e-MTB?</h2>
          <p>
            Tell us your preferred dates, group size,
            e-MTB experience and bicycle requirements.
            We can organise this eight-day Atlas and desert
            adventure around your group, riding level and
            preferred equipment.
          </p>
          <a className="at-button" href="/contact">Plan Your Atlas and Desert E-MTB Adventure <span>→</span></a>
        </div>
      </section>

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <h2 className="at-heading">More E-MTB Adventures in Morocco</h2>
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

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20and%20desert%20emtb%20tour%208%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">Close <span aria-hidden="true">×</span></button>
        </div>
        <ContactEnquiryForm
          tourName="Atlas and Desert E-MTB Tour – 4 Days"
          destination="Atlas Mountains, southern Morocco"
          e-MTBType="Atlas & Desert E-MTB"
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
              <a href="/e-MTB-trips">All E-MTB Tours</a>
              <a href="/e-MTB-trips/mtb">Mountain Bike Tours</a>
              <a href="/e-MTB-trips/e-mtb">E-MTB Tours</a>
              <a href="/cycling-trips/e-mtb">Atlas & Desert E-MTB</a>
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
              <a href="/e-MTB-trips">Explore E-MTB Tours</a>
            </div>
          </div>
        </div>
        <div className="at-container at-footer-bottom">
          <span>© {2026} Mountain Bike Morocco. All rights reserved.</span>
          <span>Ride the Atlas. Feel the Freedom.</span>
        </div>
      </footer>
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20atlas%20and%20desert%20emtb%20tour%208%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}
