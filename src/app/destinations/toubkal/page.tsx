import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mount Toubkal Cycling Tours in Morocco | MTB, E-MTB, Gravel & Road",
  description:
    "Explore the Mount Toubkal region by MTB, E-MTB, gravel or road bike. Discover High Atlas trails, mountain roads and mixed cycling holidays planned around your riding style.",
};

const tours = [
  {
    number: "01",
    discipline: "MTB",
    label: "MOUNTAIN TRAILS & VILLAGE TRACKS",
    title: "Toubkal Foothills MTB Adventure",
    duration: "3 days",
    destination: "TOUBKAL FOOTHILLS",
    description:
      "Explore selected mountain bike trails and tracks in the foothills of Mount Toubkal on a three-day journey through striking High Atlas scenery. The ride can combine rural tracks, rocky terrain and views across traditional villages, with difficulty matched to your experience. Trail access, gradients and conditions should be checked for your travel dates before the route is confirmed.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  },
  {
    number: "02",
    discipline: "MTB · EXPEDITION",
    label: "MULTI-DAY MOUNTAIN RIDING",
    title: "Toubkal Cycling Expedition",
    duration: "5 days",
    destination: "TOUBKAL & HIGH ATLAS",
    description:
      "Spend five days exploring the Toubkal region and surrounding Atlas landscapes by mountain bike. An expedition-style itinerary can connect suitable trails and valley tracks while leaving room for transfers, recovery and village stops. The exact route should reflect your fitness, bike handling skills, daily-distance preferences and the terrain conditions expected during your trip.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
  },
  {
    number: "03",
    discipline: "MTB · ENDURO",
    label: "TECHNICAL TRAILS & DESCENTS",
    title: "Atlas Enduro Cycling Tour",
    duration: "4 days",
    destination: "ATLAS MOUNTAINS",
    description:
      "For confident riders who enjoy technical terrain, this four-day enduro concept focuses on selected mountain descents, rugged tracks and climbing between ride zones. Difficulty depends on trail surface, exposure and current access, so honest information about experience and bike setup is essential. Discuss support, transfers and easier alternatives before the itinerary is finalised.",
    image: "/images/enduro-morrocco-cycling-tour.jpg",
  },
  {
    number: "04",
    discipline: "E-MTB",
    label: "ELECTRIC-ASSISTED MOUNTAIN ROUTES",
    title: "Toubkal E-MTB Adventure",
    duration: "3 days",
    destination: "TOUBKAL REGION",
    description:
      "Discover suitable mountain routes around the Toubkal region with electric assistance on the climbs. A three-day ride can balance time on the bike with views, village stops and recovery, but still needs careful planning around gradients, rocky surfaces, battery capacity and charging. Route choice should suit every rider's handling skills and the expected conditions.",
    image: "/images/eBike-tour-atlas-mountains-morocco.jpg",
  },
  {
    number: "05",
    discipline: "E-MTB",
    label: "HIGH ATLAS CLIMBS & VALLEYS",
    title: "High Atlas E-MTB Tour",
    duration: "4 days",
    destination: "HIGH ATLAS MOUNTAINS",
    description:
      "Use four days to explore selected tracks, valleys and mountain scenery in the High Atlas on an electric mountain bike. Electric assistance can help manage climbing effort, while route planning must still consider elevation, surface, battery range and possible charging stops. Daily stages should be realistic for your group and confirmed after the routes and logistics have been reviewed.",
    image: "/images/e-mtb-tour-morocco.jpg",
  },
  {
    number: "06",
    discipline: "E-MTB · PRIVATE",
    label: "VILLAGES & PANORAMIC RIDING",
    title: "Toubkal and Atlas Valleys E-MTB Journey",
    duration: "5 days",
    destination: "TOUBKAL & ATLAS VALLEYS",
    description:
      "A five-day electric mountain bike journey can connect selected valleys and mountain villages around the Toubkal region, depending on route access and conditions. Plan the ride around battery needs, daily elevation, charging opportunities, transfers and accommodation. The balance of riding and time to explore can be tailored to the experience and pace of your group.",
    image: "/images/group-ebike-tour-morocco.jpg",
  },
  {
    number: "07",
    discipline: "GRAVEL",
    label: "RURAL ROADS & GRAVEL PISTES",
    title: "Toubkal and Atlas Gravel Tour",
    duration: "3 days",
    destination: "TOUBKAL & ATLAS",
    description:
      "Explore suitable rural roads and gravel tracks near the Toubkal region on a three-day cycling break. Surface quality and gradients vary, so the route should be chosen around your tyres, riding confidence, daily distance and the conditions on the ground. Allow time for water stops, route checks and transfers between riding areas where needed.",
    image: "/images/gravel-bike-atlas-mountains.JPG",
  },
  {
    number: "08",
    discipline: "GRAVEL",
    label: "VILLAGES & OPEN MOUNTAIN TRACKS",
    title: "High Atlas Villages Gravel Adventure",
    duration: "4 days",
    destination: "HIGH ATLAS VILLAGES",
    description:
      "Ride through selected Atlas foothill landscapes on a four-day gravel trip that combines quieter roads, rougher tracks and village scenery where practical. The itinerary should account for climbing, surface changes, water availability, navigation and the distance between services. Share your preferred pace and gravel experience so suitable stages can be considered.",
    image: "/images/gravel-cycling-morocco.jpg",
  },
  {
    number: "09",
    discipline: "GRAVEL · MULTI-REGION",
    label: "MOUNTAINS TOWARDS THE SOUTH",
    title: "Atlas to Desert Gravel Journey",
    duration: "6 days",
    destination: "ATLAS TO DESERT",
    description:
      "Discuss a six-day gravel journey linking suitable Atlas foothill routes with changing landscapes farther south. Connecting regions requires realistic transfer times and careful choices about road surfaces, daily distance and support. The final itinerary should be built around your dates and preferences, with route conditions and logistical details checked before travel.",
    image: "/images/atlas-to-desert-biking-tour.jpg",
  },
  {
    number: "10",
    discipline: "ROAD",
    label: "PAVED ROADS & MOUNTAIN SCENERY",
    title: "Toubkal Region Road Cycling Tour",
    duration: "3 days",
    destination: "TOUBKAL REGION",
    description:
      "Discover suitable paved roads around the Toubkal region and Atlas foothills on a three-day road cycling break. The route should fit your climbing experience, preferred daily distance and comfort riding on shared roads. Traffic, weather, road surface and transfers must be considered when choosing each stage, with recovery time built into the plan.",
    image: "/images/road-cycling-tour-morocco.jpg",
  },
  {
    number: "11",
    discipline: "ROAD · CLIMBING",
    label: "MOUNTAIN PASSES & PANORAMIC RIDES",
    title: "Atlas Mountain Passes Road Tour",
    duration: "4 days",
    destination: "ATLAS MOUNTAIN PASSES",
    description:
      "Spend four days riding selected paved climbs and mountain roads in the wider Toubkal and High Atlas region. A good itinerary balances elevation and distance with the group's fitness, road conditions, traffic and opportunities to recover. Specific passes and stages should only be selected after checking current access and the conditions for your travel dates.",
    image: "/images/road-cycling-morocco.jpg",
  },
  {
    number: "12",
    discipline: "ROAD · PRIVATE TOUR",
    label: "A LONGER ATLAS CYCLING HOLIDAY",
    title: "Toubkal to Marrakech Road Cycling Journey",
    duration: "5 days",
    destination: "TOUBKAL TO MARRAKECH",
    description:
      "Combine selected Atlas road routes with a journey towards Marrakech over five days, subject to suitable roads and confirmed logistics. Daily climbs, traffic, transfer requirements and the group's preferred pace should shape the route. Discuss your cycling level, travel dates and accommodation preferences before choosing the final stages.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
  },
];

const regions = [
  {
    title: "Imlil Valley",
    text:
      "Explore terraced fields, mountain villages and rugged scenery in the valley below Toubkal. Routes can be considered for MTB, E-MTB, gravel or road cycling depending on the specific terrain, conditions and the experience of your group.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/destinations/imlil",
  },
  {
    title: "High Atlas Mountains",
    text:
      "The wider High Atlas offers mountain tracks, climbing roads and changing landscapes. Choose appropriate routes based on bike type, elevation, surface conditions, season and the amount of riding time available.",
    image: "/images/mountain-biking-atlas-mountains-morocco.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Ouirgane Valley",
    text:
      "A quieter landscape of cultivated valleys, village roads and rural tracks to consider as part of a broader Atlas cycling trip. Route suitability depends on the chosen discipline, track surface and current conditions.",
    image: "/images/ouirgane-valley-ebike-tour.jpg",
    href: "/destinations/ouirgane",
  },
  {
    title: "Marrakech & the Foothills",
    text:
      "Marrakech can be a starting or finishing point for cycling trips into the Atlas. Confirm meeting points, traffic considerations, transfers and the route surface for the chosen riding style.",
    image: "/images/cycling-tour-from-marrakech.jpg",
    href: "/destinations/marrakech",
  },
];

const faqs = [
  {
    question: "Which cycling styles can I enjoy around Mount Toubkal?",
    answer:
      "You can enquire about MTB, E-MTB, gravel and road cycling options, depending on the specific route and conditions. Technical trails, rough tracks and paved roads each call for different equipment and skills. The itinerary should be matched to your preferred discipline, experience and travel dates.",
  },
  {
    question: "Is the Toubkal region suitable for beginner cyclists?",
    answer:
      "Some easier road or track options may suit recreational cyclists, while technical trails, steep climbs and rough surfaces require more experience. Share your usual riding distance, fitness and handling confidence so an appropriate route can be discussed. Not every mountain route is suitable for every rider or bicycle.",
  },
  {
    question: "When is the best time to cycle around Mount Toubkal?",
    answer:
      "Spring and autumn are often comfortable periods for many lower and mid-altitude routes, but conditions depend on elevation and the specific itinerary. Higher areas can be cold or affected by snow, while lower valleys can become hot. Check the conditions for your planned route and travel dates before confirming a trip.",
  },
  {
    question: "Can I combine MTB, E-MTB, gravel and road cycling in one holiday?",
    answer:
      "A mixed cycling holiday may be possible if route locations, bike availability, transfers and group preferences are compatible. Each discipline needs suitable surfaces and equipment, so discuss the order of activities, bike logistics and daily distances before settling on an itinerary.",
  },
  {
    question: "What should I consider for an E-MTB ride in the Toubkal region?",
    answer:
      "Battery range depends on capacity, elevation, assistance settings, terrain, temperature and riding style. Longer or remote rides need a realistic battery margin and a plan for charging or support where available. Confirm route conditions and the bike arrangements before departure.",
  },
  {
    question: "Can I arrange a private cycling holiday around Toubkal?",
    answer:
      "You can enquire about a private trip for friends, couples or a group travelling together. Share your dates, group size, preferred cycling discipline, experience and accommodation preferences. These details help identify suitable route options and practical arrangements to confirm before travel.",
  },
];

export default function ToubkalDestinationPage() {
  return (
    <>
      <main className="cycling-listing toubkal-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/toubkal-imlil-enduro-mtb-expedition.jpg"
            alt="Mountain cycling scenery around Toubkal in Morocco's High Atlas"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />
          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">MOUNT TOUBKAL · HIGH ATLAS · MOROCCO</p>
            <h1>Mount Toubkal Cycling Tours in Morocco</h1>
            <p className="cl-hero__intro">
              Discover the Mount Toubkal region and surrounding Atlas Mountains through
              a choice of MTB trails, E-MTB adventures, gravel routes and road
              cycling. From shorter rides to multi-day journeys, explore route
              options shaped around your experience, preferred bike and the
              landscapes you want to see.
            </p>
            <div className="cl-actions">
              <Link className="cl-button cl-button--gold" href={{ pathname: "/contact", query: { destination: "Mount Toubkal", request: "planning" } }}>
                Plan Your Mount Toubkal Trip
              </Link>
              <Link className="cl-button cl-button--outline" href="#toubkal-tours">
                Explore Cycling Tours
              </Link>
            </div>
            <div className="cl-hero__meta">
              <span>MTB · E-MTB · GRAVEL · ROAD</span>
              <span>PRIVATE OPTIONS</span>
              <span>ROUTES TO SUIT YOUR LEVEL</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">RIDE THE MOUNT TOUBKAL REGION</p>
            <h2>One iconic mountain region. Four ways to explore it by bike.</h2>
          </div>
          <div className="cl-intro__copy">
            <p>
              Toubkal sits in a striking mountain landscape of terraced fields,
              traditional settlements and rugged slopes below the High Atlas.
              The area can be a starting point for different cycling
              experiences, from technical mountain bike trails and electric-
              assisted climbs to gravel outings and road rides on suitable
              paved routes. The best choice depends on the route, the season
              and the kind of riding you enjoy.
            </p>
            <p>
              A good itinerary begins with an honest conversation about fitness,
              handling skills, bike type, daily distance and available time.
              MTB and enduro routes may involve rough or technical surfaces;
              E-MTB plans need to account for battery use; gravel journeys
              depend on the condition of tracks; and road cycling stages should
              reflect elevation, traffic and the condition of paved roads.
              Checking these details helps keep the plan practical for your
              group.
            </p>
            <p>
              You can start with a short local ride or discuss a longer journey
              connecting selected valleys and riding areas. Time for transfers,
              recovery, village stops and changing mountain conditions should
              be built into the plan rather than added at the last minute.
            </p>
            <Link className="cl-text-link" href="/destinations/atlas-mountains">
              Explore the Atlas Mountains <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="toubkal-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">CHOOSE YOUR CYCLING STYLE</p>
                <h2>MTB, E-MTB, gravel and road tours around Mount Toubkal</h2>
              </div>
              <p>
                Explore a mixed collection of cycling trip ideas for the Toubkal
                Valley and nearby Atlas routes. Durations are starting points
                for planning; the final route, inclusions, availability and
                daily stages should be confirmed for your dates and group.
              </p>
            </div>
            <div className="toubkal-page__card-grid">
              {tours.map((tour) => {
                const detailsHref = {
                  pathname: "/contact",
                  query: {
                    tour: tour.title,
                    request: "details",
                  },
                };

                const bookingHref = {
                  pathname: "/contact",
                  query: {
                    tour: tour.title,
                    request: "booking",
                  },
                };

                const photo = (
                  <>
                    <img src={tour.image} alt={tour.title} loading="lazy" />
                    <span className="toubkal-page__card-badge">{tour.label}</span>
                  </>
                );

                return (
                  <article className="toubkal-page__card" key={tour.number}>
                    <Link className="toubkal-page__card-image" href={detailsHref}>
                      {photo}
                    </Link>
                    <div className="toubkal-page__card-content">
                      <h3><Link href={detailsHref}>{tour.title}</Link></h3>
                      <p>{tour.description}</p>
                      <div className="toubkal-page__card-included">
                        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                          <path d="m5 10 3.2 3.2L15 6.8" />
                        </svg>
                        <span>{tour.discipline}</span>
                      </div>
                      <div className="toubkal-page__card-bottom">
                        <div className="toubkal-page__card-info">
                          <span className="toubkal-page__card-info-label">LOCATION</span>
                          <strong>{tour.destination}</strong>
                          <span className="toubkal-page__card-info-duration">{tour.duration}</span>
                        </div>
                        <div className="toubkal-page__card-actions">
                          <Link
                            className="toubkal-page__card-contact"
                            href={bookingHref}
                            aria-label={`Enquire about ${tour.title}`}
                          >
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                              <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
                            </svg>
                          </Link>
                          <Link className="toubkal-page__card-view" href={detailsHref}>
                            Explore Tour <span aria-hidden="true">→</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">YOUR BIKE. YOUR ROUTE. YOUR PACE.</p>
              <h2>Choose a cycling experience that fits the mountain terrain.</h2>
            </div>
            <div>
              <p>
                The right ride depends on more than distance alone. Technical
                trails need suitable handling skills, electric bikes need a
                realistic battery plan, gravel routes require the right tyres
                and road stages depend on climbing, traffic and conditions.
                Share your preferences and we can discuss which options may fit
                your group before an itinerary is confirmed.
              </p>
              <Link className="cl-button cl-button--gold" href={{ pathname: "/contact", query: { destination: "Mount Toubkal", request: "planning" } }}>
                Discuss Your Cycling Plans
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">EXPLORE NEARBY AREAS</p>
              <h2>Discover more of the High Atlas</h2>
            </div>
            <p>
              Toubkal can be one part of a wider cycling holiday. Depending on
              your chosen bike and the route conditions, explore nearby valleys
              or connect the area with a journey starting from Marrakech.
            </p>
          </div>
          <div className="toubkal-page__card-grid">
            {regions.map((region) => (
              <article className="toubkal-page__card" key={region.title}>
                <Link href={region.href} className="toubkal-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="toubkal-page__region-badge">Cycling destination</span>
                </Link>
                <div className="toubkal-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="toubkal-page__region-link" href={region.href}>
                    Explore Destination <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cl-editorial">
          <div className="cl-editorial__image">
            <img src="/images/toubkal-imlil-enduro-mtb-expedition.jpg" alt="Cycling terrain in the Mount Toubkal region of Morocco" loading="lazy" />
          </div>
          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">BEYOND THE RIDE</p>
            <h2>Make time for the villages, valleys and mountain views.</h2>
            <p>
              The experience of cycling around Toubkal is not measured only in
              kilometres. A ride may bring you through cultivated valleys,
              mountain settlements and landscapes that change with every
              turn. Leaving room for pauses and local experiences can make the
              journey feel more rewarding than rushing through a list of
              stages.
            </p>
            <p>
              Good planning helps make those moments possible. Consider the
              cycling discipline, daily effort, transfers, accommodation,
              equipment, seasonal conditions and the preferences of everyone
              in the group. Whether you choose MTB, E-MTB, gravel or road
              cycling, the itinerary should be grounded in suitable routes and
              realistic travel times.
            </p>
            <Link className="cl-button cl-button--dark" href="/about">Learn About Our Approach</Link>
          </div>
        </section>

        <section className="cl-why">
          <div className="cl-wrap">
            <div className="cl-section-heading cl-section-heading--light">
              <div>
                <p className="cl-eyebrow">PLAN WITH LOCAL KNOWLEDGE</p>
                <h2>A practical plan for your preferred style of cycling.</h2>
              </div>
              <p>
                Routes vary across the mountain region, so the itinerary should
                take account of your preferred cycling style, abilities and
                the conditions at your travel dates. Discuss the practical
                details before final arrangements are made.
              </p>
            </div>
            <div className="cl-why-grid">
              <article><span>01</span><h3>Choice of disciplines</h3><p>Compare MTB, E-MTB, gravel and road options according to the surfaces and experience you want.</p></article>
              <article><span>02</span><h3>Routes matched to you</h3><p>Discuss fitness, handling skills, daily distance and the amount of climbing that feels right for your group.</p></article>
              <article><span>03</span><h3>Realistic logistics</h3><p>Consider transfers, bike setup, accommodation, luggage and battery needs where relevant.</p></article>
              <article><span>04</span><h3>Time to explore</h3><p>Allow space for mountain scenery, village stops, rest and changing conditions along the route.</p></article>
            </div>
          </div>
        </section>

        <section className="cl-faq">
          <div className="cl-wrap cl-faq__inner">
            <div className="cl-faq__intro">
              <p className="cl-eyebrow cl-eyebrow--dark">GOOD TO KNOW</p>
              <h2>Mount Toubkal region cycling: frequently asked questions</h2>
              <p>Find answers to common questions about cycling disciplines, routes and planning a ride around Toubkal. Contact us with your dates and preferences to discuss a more specific itinerary.</p>
              <Link className="cl-text-link" href={{ pathname: "/contact", query: { destination: "Mount Toubkal", request: "details" } }}>Ask us about your trip <span aria-hidden="true">↗</span></Link>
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
          <img src="/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg" alt="Cycling through mountain scenery in Morocco's Atlas region" loading="lazy" />
          <div className="cl-final-cta__overlay" />
          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">YOUR NEXT MOUNT TOUBKAL ADVENTURE</p>
            <h2>Ready to explore the High Atlas by bike?</h2>
            <p>
              Tell us when you would like to travel, which cycling style you
              prefer and how much time you have. We can start discussing
              suitable route options around Toubkal, nearby valleys and the wider
              Atlas region.
            </p>
            <div className="cl-actions">
              <Link className="cl-button cl-button--gold" href={{ pathname: "/contact", query: { destination: "Mount Toubkal", request: "planning" } }}>Plan Your Toubkal Holiday</Link>
              <Link className="cl-button cl-button--outline" href="/destinations">Explore All Destinations</Link>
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
            <Link href="/destinations/imlil">Mount Toubkal region</Link>
            <Link href="/destinations/toubkal">Mount Toubkal</Link>
            <Link href="/destinations/marrakech">Marrakech</Link>
            <Link href="/destinations">All Destinations</Link>
          </div>
          <div>
            <h3>Let's plan</h3>
            <Link href="/about">About Us</Link>
            <Link href="/journal">Journal</Link>
            <Link href="/contact">Contact</Link>
            <Link href={{ pathname: "/contact", query: { destination: "Mount Toubkal", request: "planning" } }}>Plan Your Trip</Link>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2026 Mountain Bike Morocco</span>
          <span>Morocco cycling adventures, thoughtfully planned.</span>
        </div>
      </footer>

      <style>{`
        .toubkal-page {
          --toubkal-ink: #202a23;
          --toubkal-muted: #525d54;
          --toubkal-paper: #fbfaf6;
          --toubkal-sand: #f2eee5;
          --toubkal-green: #19392d;
          --toubkal-gold: #e6bd79;
          --toubkal-line: #e8e3d9;
          --toubkal-display: var(--serif, Georgia, serif);
          background: var(--toubkal-paper);
          color: var(--toubkal-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .toubkal-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .toubkal-page .cl-hero__image {
          object-position: center 48%;
        }

        .toubkal-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .toubkal-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .toubkal-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--toubkal-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .toubkal-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .toubkal-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .toubkal-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--toubkal-gold);
        }

        .toubkal-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .toubkal-page .cl-button--gold {
          background: var(--toubkal-gold);
          border-color: var(--toubkal-gold);
          color: var(--toubkal-ink);
        }

        .toubkal-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--toubkal-ink);
        }

        .toubkal-page .cl-button--dark {
          background: var(--toubkal-green);
          color: #fff;
        }

        .toubkal-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--toubkal-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .toubkal-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .toubkal-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .toubkal-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--toubkal-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .toubkal-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--toubkal-line);
        }

        .toubkal-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--toubkal-sand);
        }

        .toubkal-page .cl-dark-band {
          background: var(--toubkal-green);
        }

        .toubkal-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .toubkal-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .toubkal-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .toubkal-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .toubkal-page .toubkal-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .toubkal-page .cl-hero {
            min-height: 580px;
          }

          .toubkal-page .cl-hero__image {
            object-position: 56% center;
          }

          .toubkal-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .toubkal-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .toubkal-page .cl-hero__meta {
            margin-top: 26px;
          }

          .toubkal-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .toubkal-page #toubkal-tours {
          scroll-margin-top: 96px;
        }

        /* TOUR CARDS */

        .toubkal-page .toubkal-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .toubkal-page .toubkal-page__card {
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

        .toubkal-page .toubkal-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .toubkal-page .toubkal-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .toubkal-page .toubkal-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .toubkal-page .toubkal-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .toubkal-page .toubkal-page__card:hover .toubkal-page__card-image img {
          transform: scale(1.055);
        }

        .toubkal-page .toubkal-page__card-badge {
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

        .toubkal-page .toubkal-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .toubkal-page .toubkal-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .toubkal-page .toubkal-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .toubkal-page .toubkal-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .toubkal-page .toubkal-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .toubkal-page .toubkal-page__card-included {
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

        .toubkal-page .toubkal-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .toubkal-page .toubkal-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .toubkal-page .toubkal-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .toubkal-page .toubkal-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .toubkal-page .toubkal-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .toubkal-page .toubkal-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .toubkal-page .toubkal-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .toubkal-page .toubkal-page__card-contact {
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

        .toubkal-page .toubkal-page__card-contact:hover {
          background: #e1eee2;
        }

        .toubkal-page .toubkal-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .toubkal-page .toubkal-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--toubkal-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .toubkal-page .toubkal-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .toubkal-page .toubkal-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .toubkal-page .toubkal-page__card-bottom {
          flex-wrap: wrap;
        }

        .toubkal-page .toubkal-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .toubkal-page .toubkal-page__card-actions {
          flex-wrap: wrap;
        }

        .toubkal-page .toubkal-page__region-badge {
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

        .toubkal-page .toubkal-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .toubkal-page .toubkal-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--toubkal-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .toubkal-page .toubkal-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .toubkal-page .toubkal-page__region-content p {
          margin: 0 0 17px;
          color: var(--toubkal-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .toubkal-page .toubkal-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .toubkal-page :is(.toubkal-page__region-link, .toubkal-page__region-content h3 a):hover {
          color: var(--toubkal-green);
          text-decoration: underline;
        }

        .toubkal-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .toubkal-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .toubkal-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .toubkal-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .toubkal-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .toubkal-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .toubkal-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .toubkal-page :is(.toubkal-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .toubkal-page :is(.toubkal-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .toubkal-page .toubkal-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .toubkal-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .toubkal-page .cl-button,
          .toubkal-page .toubkal-page__card:hover,
          .toubkal-page .toubkal-page__card:hover .toubkal-page__card-image img,
          .toubkal-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
