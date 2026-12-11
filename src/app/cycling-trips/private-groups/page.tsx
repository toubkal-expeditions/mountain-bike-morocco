import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Private Group Cycling Tours in Morocco",
  description: "Plan a private Morocco cycling trip for your club, friends or team, with MTB, E-MTB, gravel and road options for your group.",
  alternates: { canonical: "/cycling-trips/private-groups" },
};


const groupTours = [
  {
    number: "01",
    duration: "2–3 days",
    label: "A SHARED ATLAS ESCAPE",
    destination: "ATLAS FOOTHILLS",
    title: "Private Atlas Mountain Bike Weekend",
    slug: "private-atlas-mountain-bike-weekend-2-to-3-days",
    description:
      "Bring your friends together for a private cycling escape in the Atlas foothills. Ride selected mountain tracks and rural trails, pause at viewpoints and leave room to enjoy the villages and valleys along the way. The route, technical difficulty, transfers and overnight arrangements can be discussed around your group's available time and riding experience.",
    image: "/images/group-cycling-atlas-mountains.jpg",
  },
  {
    number: "02",
    duration: "4 days",
    label: "CLUBS & RIDING COMMUNITIES",
    destination: "ATLAS MOUNTAINS",
    title: "Atlas Cycling Club Tour",
    slug: "atlas-cycling-club-tour-4-day",
    description:
      "Plan a multi-day riding trip for a cycling club or an established group of friends. A private itinerary gives you the opportunity to discuss daily distances, climbing, trail difficulty and the balance between riding and recovery. Share the range of abilities in your group so route options and support arrangements can be considered realistically before you travel.",
    image: "/images/group-cycling-tour-morocco.jpg",
  },
  {
    number: "03",
    duration: "5 days",
    label: "MOUNTAIN TRAILS & VILLAGES",
    destination: "HIGH ATLAS MOUNTAINS",
    title: "High Atlas Group MTB Adventure",
    slug: "high-atlas-group-mtb-adventure-5-day",
    description:
      "Explore the High Atlas as a group, following a route concept that connects mountain landscapes, village tracks and memorable viewpoints. The final itinerary should account for rider confidence, elevation, terrain and seasonal conditions rather than assuming every rider wants the same level of challenge. We can discuss the pace, support and stages that make sense for your group.",
    image: "/images/mountain-biking-atlas-mountains-morocco.jpg",
  },
  {
    number: "04",
    duration: "6 days",
    label: "MOUNTAINS TO SOUTHERN LANDSCAPES",
    destination: "ATLAS TO SOUTHERN MOROCCO",
    title: "Atlas to Desert Group Expedition",
    slug: "atlas-to-desert-group-expedition-6-day",
    description:
      "Bring your group together for a journey concept that links the High Atlas with the changing landscapes of southern Morocco. The experience can combine selected riding stages, regional transfers and time to discover villages and dramatic terrain. Distance between regions, daily mileage, luggage logistics, accommodation and the season all need to be considered before the final plan is confirmed.",
    image: "/images/atlas-to-desert-biking-tour.jpg",
  },
  {
    number: "05",
    duration: "3–5 days",
    label: "ELECTRIC-ASSISTED RIDING",
    destination: "ATLAS MOUNTAINS",
    title: "Private E-MTB Group Holiday",
    slug: "private-emtb-group-holiday-3-to-5-days",
    description:
      "An electric mountain bike trip can be a good option for a group that wants to explore together while discussing different climbing preferences and riding goals. Battery capacity, charging opportunities, bike requirements, elevation and assistance settings should all be part of the planning conversation. We can help you consider suitable route options based on the group's experience and the conditions expected for your dates.",
    image: "/images/group-emtb-tour-morocco.jpg",
  },
  {
    number: "06",
    duration: "4–6 days",
    label: "GRAVEL ROADS & OPEN COUNTRY",
    destination: "MOROCCO · RURAL ROUTES",
    title: "Morocco Gravel Group Journey",
    slug: "morocco-gravel-group-journey-4-to-6-days",
    description:
      "Discover Morocco by gravel bike with a private group itinerary built around quiet roads, rural tracks and changing landscapes. Discuss preferred surfaces, daily distances, luggage support and the amount of climbing your group enjoys. The best route should reflect the experience of the riders taking part and leave realistic time for transfers, stops and changes in terrain.",
    image: "/images/gravel-adventure-bike-morocco.jpg",
  },
  {
    number: "07",
    duration: "4–7 days",
    label: "ROAD RIDING & MOUNTAIN PASSES",
    destination: "ATLAS MOUNTAIN PASSES",
    title: "Private Road Cycling Tour",
    slug: "private-road-cycling-tour-4-to-7-days",
    description:
      "Plan a road cycling holiday for a group that enjoys long rides, mountain climbs and scenic open roads. Routes can be discussed around fitness, preferred daily mileage, climbing goals and the amount of support required. Traffic, road surfaces, elevation, transfers and seasonal temperatures should be reviewed when deciding the daily stages and the regions to connect.",
    image: "/images/road-cycling-tour-morocco.jpg",
  },
  {
    number: "08",
    duration: "3–5 days",
    label: "FAMILY & FRIENDS",
    destination: "MOROCCO · FLEXIBLE ROUTES",
    title: "Mixed-Ability Private Cycling Break",
    slug: "mixed-ability-private-cycling-break-3-to-5-days",
    description:
      "A private group trip can be planned for friends or family members who have different cycling backgrounds. The most important starting point is an honest conversation about experience, confidence, age range, bike type and the amount of riding everyone wants to do. With those details, route choices, rest stops and alternative options can be considered to make the itinerary more comfortable for the whole group.",
    image: "/images/group-adventure-cycling-morocco.jpg",
  },
  {
    number: "09",
    duration: "2–4 days",
    label: "START FROM MARRAKECH",
    destination: "MARRAKECH & SURROUNDINGS",
    title: "Marrakech Group Cycling Escape",
    slug: "marrakech-group-cycling-escape-2-to-4-days",
    description:
      "Use Marrakech as the meeting point for a group ride in the surrounding countryside or as the start of a longer journey into the Atlas. A shorter itinerary can fit around a city stay, while a longer trip needs more thought about transfer times and daily riding. Tell us your group size, dates and preferred cycling style so the possible options can be discussed.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
  },
  {
    number: "10",
    duration: "4–6 days",
    label: "CULTURE & COUNTRY RIDING",
    destination: "HIGH ATLAS VILLAGES",
    title: "Berber Villages Group Tour",
    slug: "berber-villages-group-tour-4-to-6-days",
    description:
      "Experience the landscapes around Morocco's mountain villages with an itinerary that makes time for both cycling and cultural discovery. Route options can be considered around your group's confidence, daily distance and preferred terrain, with stops for viewpoints and local experiences where appropriate. Accommodation, transfers and support should be agreed as part of the overall plan.",
    image: "/images/berber-villages-cycling-expeditions.jpg",
  },
  {
    number: "11",
    duration: "3–5 days",
    label: "GROUP ADVENTURE & TEAM TIME",
    destination: "MOROCCO · GROUP ROUTES",
    title: "Corporate and Team Cycling Trip",
    slug: "corporate-and-team-cycling-trip-3-to-5-days",
    description:
      "Create an active group experience for colleagues, an organisation or a team looking to spend time together outdoors. The programme can be discussed around participant fitness, bike experience, available dates and the balance between riding and shared activities. Group size, transport, equipment, safety considerations and accommodation should be clarified before a final itinerary is agreed.",
    image: "/images/cycling-group-events-morocco.jpg",
  },
  {
    number: "12",
    duration: "Custom itinerary",
    label: "YOUR ROUTE, YOUR GROUP",
    destination: "PRIVATE · CUSTOM ROUTE",
    title: "Bespoke Private Cycling Expedition",
    slug: "bespoke-private-cycling-expedition-custom-itinerary",
    description:
      "If your group has a particular idea in mind, start with the experience you want rather than a fixed itinerary. Combine MTB, E-MTB, gravel or road stages where practical, and discuss the regions, trip length, accommodation style and level of support you prefer. Route feasibility, transport between areas, current conditions and the needs of every rider should guide the final plan.",
    image: "/images/morocco-group-cycling-adventure.jpg",
  },
];

const destinations = [
  {
    title: "High Atlas Mountains",
    text:
      "Mountain valleys, rural tracks and high viewpoints provide a varied setting for private cycling trips. Route selection should match the group's experience, preferred bike type, available time and seasonal conditions.",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Imlil and Toubkal Region",
    text:
      "Explore village landscapes and mountain scenery around the Imlil area. Discuss trail difficulty, elevation, daily distances and the amount of time your group wants to spend riding versus exploring.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/destinations/imlil-toubkal",
  },
  {
    title: "Marrakech and the Foothills",
    text:
      "Marrakech makes a practical meeting point for day rides and longer group journeys. Nearby countryside and foothill routes can provide a short escape or a starting point for travelling further into Morocco.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/destinations/marrakech",
  },
  {
    title: "Southern Morocco and the Desert Edge",
    text:
      "Southern landscapes offer a different setting for a group adventure, with broad horizons and remote-feeling routes. Transfers, water, temperature, surface conditions and daily distance need careful consideration.",
    image: "/images/atlas-to-desert-biking-tour.jpg",
    href: "/destinations/agafay-desert",
  },
];

const faqs = [
  {
    question: "Can we organise a private cycling tour just for our group?",
    answer:
      "You can enquire about a private itinerary for friends, a cycling club, family members or colleagues. Share your proposed dates, group size, preferred cycling discipline, experience levels and accommodation preferences. Those details help start a conversation about suitable routes and practical arrangements.",
  },
  {
    question: "Can a private group include riders with different abilities?",
    answer:
      "Potentially, depending on the route and the group. It is important to discuss the range of cycling experience, fitness, confidence and preferred daily effort in advance. Suitable routes, rest stops or alternative stages can then be considered, without assuming a challenging trail or long day will work for everyone.",
  },
  {
    question: "Which cycling styles can a group choose?",
    answer:
      "Group trips can be discussed around mountain biking, E-MTB, gravel cycling or road cycling. A mixed-discipline itinerary may be possible in some circumstances, but transport, equipment, route suitability and the group's interests need to be reviewed before deciding on the plan.",
  },
  {
    question: "How far in advance should we enquire?",
    answer:
      "It is useful to enquire as early as you can, especially when coordinating multiple riders, accommodation, bike requirements and transport. Availability cannot be assumed until the details are checked. Include your approximate dates and group size in the first enquiry so the practical options can be discussed.",
  },
  {
    question: "Can we start our trip in Marrakech?",
    answer:
      "Marrakech can be a convenient meeting point for some rides and longer cycling itineraries. The right starting location depends on your chosen region, trip duration and route. Confirm meeting arrangements, transfer times, riding stages and inclusions before finalising travel plans.",
  },
  {
    question: "Can you help with bikes, transfers and accommodation?",
    answer:
      "These are important parts of planning a private group trip and should be raised at the enquiry stage. Tell us what equipment your group needs, whether riders will bring their own bikes, your accommodation preferences and any luggage or vehicle support requirements. The arrangements need to be reviewed for your specific itinerary.",
  },
  {
    question: "How do we get a quote for our group?",
    answer:
      "Use the booking or enquiry button on a tour card or contact page and include your preferred dates, group size, cycling style, rider experience and estimated trip length. The programme, availability, inclusions and costs should be confirmed for your actual requirements before you make a booking decision.",
  },
];

function GroupTourCard({ tour }: { tour: (typeof groupTours)[number] }) {
  const href = `/cycling-trips/trip/${tour.slug}`;
  const enquiryHref = {
    pathname: "/contact",
    query: { tour: tour.title, request: "booking" },
  };
  return (
    <article className="private-groups-page__card english-tour-card">
      <Link href={href} className="private-groups-page__card-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />

        <span className="private-groups-page__card-badge">
          {tour.label}
        </span>
      </Link>

      <div className="private-groups-page__card-content">
        <h3>
          <Link href={href}>{tour.title}</Link>
        </h3>

        <p>{tour.description}</p>

        <div className="private-groups-page__card-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>Private group cycling · {tour.destination}</span>
        </div>

        <div className="private-groups-page__card-bottom">
          <div className="private-groups-page__card-info">
            <span className="private-groups-page__card-info-label">
              LOCATION
            </span>
            <strong>{tour.destination}</strong>
            {tour.duration && (
              <span className="private-groups-page__card-info-duration">{tour.duration}</span>
            )}
          </div>

          <div className="private-groups-page__card-actions">
            <Link
              className="private-groups-page__card-contact"
              href={enquiryHref}
              aria-label={`Book ${tour.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>

            <Link className="private-groups-page__card-view" href={href}>
              <span>More Details</span>
              <span className="private-groups-page__card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function PrivateGroupCyclingPage() {
  return (
    <>
      <main className="cycling-listing private-groups-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/group-cycling-tour-morocco.jpg"
            alt="A group cycling together in Morocco's mountain landscapes"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />
          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">PRIVATE GROUPS · LOCAL GUIDES · MOROCCO</p>
            <h1>Private Group Cycling Tours in Morocco</h1>
            <p className="cl-hero__intro">
              Bring your friends, family, cycling club or colleagues together for a journey through Morocco. Explore MTB trails, E-MTB routes, gravel roads or scenic road cycling with a private itinerary planned around your group's interests, experience and available time.
            </p>
            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{ pathname: "/contact", query: { request: "booking", tour: "Private Group Cycling Tour" } }}
              >
                Plan Your Group Trip
              </Link>
              <Link className="cl-button cl-button--outline" href="#group-options">
                Explore Group Tours
              </Link>
            </div>
            <div className="cl-hero__meta">
              <span>PRIVATE ITINERARIES</span>
              <span>FRIENDS · CLUBS · TEAMS</span>
              <span>MTB · E-MTB · GRAVEL · ROAD</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">RIDE TOGETHER</p>
            <h2>A Morocco cycling experience built around your group.</h2>
          </div>
          <div className="cl-intro__copy">
            <p>
              Travelling with a group creates space to share the challenge of a climb, stop together at a mountain viewpoint and discover the landscapes and communities along the route. Morocco offers a wide variety of cycling settings, from the valleys and mountain tracks of the High Atlas to open countryside, desert-edge terrain and long roads between regions.
            </p>
            <p>
              A successful group itinerary begins with the people taking part. Riding ability, fitness, preferred bike type, daily distance and the amount of time available can vary widely. Sharing those details early helps identify route options and a sensible pace, while transfers, accommodation, equipment and support can be considered before plans are finalised.
            </p>
            <p>
              Whether you are organising a weekend with friends, a cycling club trip, a family adventure or a company activity, start with your priorities. The final programme should reflect the group's interests, practical requirements and the conditions expected for your travel dates.
            </p>
            <Link className="cl-text-link" href="/cycling-trips">
              Explore all cycling tours <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="group-options">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">CHOOSE YOUR GROUP EXPERIENCE</p>
                <h2>Private cycling trips for friends, clubs and teams</h2>
              </div>
              <p>
                Choose a starting point for your trip, from a short Atlas escape to a multi-day cross-region expedition. Every programme should be reviewed against your group size, riding experience, travel dates and the practical details needed for your chosen route.
              </p>
            </div>
            <div className="private-groups-page__card-grid">
              {groupTours.map((tour) => (
                <GroupTourCard key={tour.number} tour={tour} />
              ))}
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">YOUR GROUP. YOUR PACE. YOUR ROUTE.</p>
              <h2>Plan a ride that works for everyone taking part.</h2>
            </div>
            <div>
              <p>
                The best group adventure is not necessarily the longest or most demanding one. Discuss the range of rider experience, the terrain everyone enjoys, the time available and the pace you would like to keep. These conversations help identify a realistic starting point for route planning, logistics and support.
              </p>
              <Link
                className="cl-button cl-button--gold"
                href={{ pathname: "/contact", query: { request: "booking", tour: "Private Group Cycling Tour" } }}
              >
                Tell Us About Your Group
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">WHERE TO RIDE TOGETHER</p>
              <h2>Explore group cycling destinations across Morocco</h2>
            </div>
            <p>
              The region you choose shapes the character of your trip. Consider mountain trails, village roads, open terrain or a multi-region route, then match your choice to the group's riding style, schedule and expected conditions.
            </p>
          </div>
          <div className="private-groups-page__card-grid">
            {destinations.map((region) => (
              <article className="private-groups-page__card" key={region.title}>
                <Link href={region.href} className="private-groups-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="private-groups-page__region-badge">Group cycling destination</span>
                </Link>
                <div className="private-groups-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="private-groups-page__region-link" href={region.href}>
                    Explore Region <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cl-editorial">
          <div className="cl-editorial__image">
            <img src="/images/group-cycling-morocco.JPG" alt="Cyclists sharing a guided cycling journey in Morocco" loading="lazy" />
          </div>
          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">MORE THAN A ROUTE</p>
            <h2>Make room for shared moments off the bike, too.</h2>
            <p>
              A group cycling holiday is about more than the miles covered. It is the shared experience of discovering a new landscape, pausing at a viewpoint, enjoying a meal after a ride and seeing how the scenery changes from one region to another. Leaving enough time for these moments often makes the journey more enjoyable than trying to fit too much into every day.
            </p>
            <p>
              Thoughtful planning also helps keep a group together. Consider differences in fitness, bike handling, daily effort and preferred pace alongside transfers, accommodation and the season. When these details are discussed early, the group can compare realistic options before committing to an itinerary.
            </p>
            <Link className="cl-button cl-button--dark" href="/about">Learn About Our Approach</Link>
          </div>
        </section>

        <section className="cl-why">
          <div className="cl-wrap">
            <div className="cl-section-heading cl-section-heading--light">
              <div>
                <p className="cl-eyebrow">WHY PLAN A PRIVATE GROUP TRIP</p>
                <h2>Flexible planning with the whole group in mind.</h2>
              </div>
              <p>
                A private trip gives you a starting point for discussing the experience you want together. Clear expectations around route difficulty, time, equipment and support help establish a programme that is practical for the riders taking part.
              </p>
            </div>
            <div className="cl-why-grid">
              <article><span>01</span><h3>Your group, your priorities</h3><p>Discuss destinations, travel dates, daily distances and the balance between riding and exploring as a group.</p></article>
              <article><span>02</span><h3>Riding matched to experience</h3><p>Share everyone's riding background and preferences so route options can be considered realistically.</p></article>
              <article><span>03</span><h3>Practical arrangements</h3><p>Review transport, equipment, accommodation, luggage support and any other requirements for your group.</p></article>
              <article><span>04</span><h3>Time to discover Morocco</h3><p>Build in space for mountain scenery, villages, local food and the moments that make a journey memorable.</p></article>
            </div>
          </div>
        </section>

        <section className="cl-faq">
          <div className="cl-wrap cl-faq__inner">
            <div className="cl-faq__intro">
              <p className="cl-eyebrow cl-eyebrow--dark">GOOD TO KNOW</p>
              <h2>Private group cycling in Morocco: FAQs</h2>
              <p>Find answers to common questions about group size, cycling ability, route choice and arranging a private trip. For advice about your group, contact us with your dates and preferences.</p>
              <Link className="cl-text-link" href="/contact">Ask about your group trip <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="cl-faq-list">
              {faqs.map((faq, index) => (
                <details className="cl-faq-item" key={faq.question} open={index === 0}>
                  <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="cl-final-cta">
          <img src="/images/group-cycling-atlas-mountains.jpg" alt="A private cycling group exploring Morocco's Atlas Mountains" loading="lazy" />
          <div className="cl-final-cta__overlay" />
          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">YOUR NEXT GROUP ADVENTURE</p>
            <h2>Ready to plan a cycling trip together?</h2>
            <p>Tell us your dates, group size and the kind of riding your group enjoys. We can start a conversation about suitable routes, destinations and the practical arrangements for a private cycling adventure in Morocco.</p>
            <div className="cl-actions">
              <Link className="cl-button cl-button--gold" href={{ pathname: "/contact", query: { request: "booking", tour: "Private Group Cycling Tour" } }}>Plan Your Group Trip</Link>
              <Link className="cl-button cl-button--outline" href="/cycling-trips">View All Cycling Tours</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer cycling-listing__footer">
        <div className="page-width footer-grid">
          <div className="footer-brand">
            <Link className="brand" href="/">
              <img className="brand__logo" src="/images/mountain-bike-morocco-logo.png" alt="Mountain Bike Morocco" />
              <span>MOUNTAIN BIKE <em>MOROCCO</em></span>
            </Link>
            <p>Guided mountain biking, E-MTB, gravel and road cycling experiences across Morocco. Discover the landscapes, trails and local culture at your own pace.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/cycling-trips">All Cycling Tours</Link>
            <Link href="/cycling-trips/mtb">Mountain Bike Tours</Link>
            <Link href="/cycling-trips/e-mtb">E-MTB Tours</Link>
            <Link href="/cycling-trips/gravel">Gravel Cycling</Link>
            <Link href="/cycling-trips/road">Road Cycling</Link>
          </div>
          <div>
            <h3>Destinations</h3>
            <Link href="/destinations/atlas-mountains">Atlas Mountains</Link>
            <Link href="/destinations/imlil-toubkal">Imlil &amp; Toubkal</Link>
            <Link href="/destinations/marrakech">Marrakech</Link>
            <Link href="/destinations/agafay-desert">Agafay Desert</Link>
            <Link href="/destinations">All Destinations</Link>
          </div>
          <div>
            <h3>Let's Plan</h3>
            <Link href="/about">About Us</Link>
            <Link href="/journal">Journal</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/contact">Plan Your Trip</Link>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2026 Mountain Bike Morocco</span>
          <span>Morocco cycling adventures, thoughtfully planned.</span>
        </div>
      </footer>

      <style>{`
        .private-groups-page {
          --groups-ink: #202a23;
          --groups-muted: #525d54;
          --groups-paper: #fbfaf6;
          --groups-sand: #f2eee5;
          --groups-green: #19392d;
          --groups-gold: #e6bd79;
          --groups-line: #e8e3d9;
          --groups-display: var(--serif, Georgia, serif);
          background: var(--groups-paper);
          color: var(--groups-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .private-groups-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .private-groups-page .cl-hero__image {
          object-position: center 48%;
        }

        .private-groups-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .private-groups-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .private-groups-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--groups-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .private-groups-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .private-groups-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .private-groups-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--groups-gold);
        }

        .private-groups-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .private-groups-page .cl-button--gold {
          background: var(--groups-gold);
          border-color: var(--groups-gold);
          color: var(--groups-ink);
        }

        .private-groups-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--groups-ink);
        }

        .private-groups-page .cl-button--dark {
          background: var(--groups-green);
          color: #fff;
        }

        .private-groups-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--groups-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .private-groups-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .private-groups-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .private-groups-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--groups-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .private-groups-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--groups-line);
        }

        .private-groups-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--groups-sand);
        }

        .private-groups-page .cl-dark-band {
          background: var(--groups-green);
        }

        .private-groups-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .private-groups-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .private-groups-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .private-groups-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .private-groups-page .private-groups-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .private-groups-page .cl-hero {
            min-height: 580px;
          }

          .private-groups-page .cl-hero__image {
            object-position: 56% center;
          }

          .private-groups-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .private-groups-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .private-groups-page .cl-hero__meta {
            margin-top: 26px;
          }

          .private-groups-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .private-groups-page #group-options {
          scroll-margin-top: 96px;
        }

        /* TOUR CARDS */

        .private-groups-page .private-groups-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .private-groups-page .private-groups-page__card {
          display: flex;
          min-width: 0;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid #e9e4da;
          border-radius: 16px;
          background: #fff;
          box-shadow: 0 3px 12px rgba(34, 39, 31, .045);
          transition: transform .25s ease, box-shadow .25s ease;
        }

        .private-groups-page .private-groups-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .private-groups-page .private-groups-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .private-groups-page .private-groups-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .private-groups-page .private-groups-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .private-groups-page .private-groups-page__card:hover .private-groups-page__card-image img {
          transform: scale(1.055);
        }

        .private-groups-page .private-groups-page__card-badge {
          position: absolute;
          z-index: 2;
          top: 14px;
          left: 14px;
          max-width: calc(100% - 28px);
          padding: 8px 12px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.65);
          border-radius: 4px;
          background: #fff;
          color: #29382d;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .06em;
          line-height: 1.3;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .private-groups-page .private-groups-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .private-groups-page .private-groups-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .private-groups-page .private-groups-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .private-groups-page .private-groups-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .private-groups-page .private-groups-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .private-groups-page .private-groups-page__card-included {
          display: flex;
          min-height: 36px;
          align-items: center;
          gap: 9px;
          margin: 0 0 17px;
          padding: 8px 11px;
          border: 1px solid #dce9df;
          border-radius: 5px;
          background: #f3f8f2;
          color: #315c3e;
          font-size: 12px;
          font-weight: 700;
          line-height: 1.4;
        }

        .private-groups-page .private-groups-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .private-groups-page .private-groups-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .private-groups-page .private-groups-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .private-groups-page .private-groups-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .private-groups-page .private-groups-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .private-groups-page .private-groups-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .private-groups-page .private-groups-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .private-groups-page .private-groups-page__card-contact {
          display: flex;
          width: 42px;
          height: 44px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border: 1px solid #dce9df;
          border-radius: 7px;
          background: #f3f8f2;
          color: #39744d;
          text-decoration: none;
          transition: background .2s ease;
        }

        .private-groups-page .private-groups-page__card-contact:hover {
          background: #e1eee2;
        }

        .private-groups-page .private-groups-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .private-groups-page .private-groups-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--groups-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .private-groups-page .private-groups-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .private-groups-page .private-groups-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .private-groups-page .private-groups-page__card-bottom {
          flex-wrap: wrap;
        }

        .private-groups-page .private-groups-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .private-groups-page .private-groups-page__card-actions {
          flex-wrap: wrap;
        }

        .private-groups-page .private-groups-page__region-badge {
          position: absolute;
          z-index: 2;
          bottom: 15px;
          left: 15px;
          padding: 8px 12px;
          border: 1px solid rgba(255, 255, 255, .25);
          border-radius: 4px;
          background: rgba(35, 57, 43, .92);
          color: #fff;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
          text-transform: uppercase;
        }

        .private-groups-page .private-groups-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .private-groups-page .private-groups-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--groups-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .private-groups-page .private-groups-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .private-groups-page .private-groups-page__region-content p {
          margin: 0 0 17px;
          color: var(--groups-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .private-groups-page .private-groups-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .private-groups-page :is(.private-groups-page__region-link, .private-groups-page__region-content h3 a):hover {
          color: var(--groups-green);
          text-decoration: underline;
        }

        .private-groups-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .private-groups-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .private-groups-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .private-groups-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .private-groups-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .private-groups-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .private-groups-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .private-groups-page :is(.private-groups-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .private-groups-page :is(.private-groups-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .private-groups-page .private-groups-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .private-groups-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .private-groups-page .cl-button,
          .private-groups-page .private-groups-page__card:hover,
          .private-groups-page .private-groups-page__card:hover .private-groups-page__card-image img,
          .private-groups-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
