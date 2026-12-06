import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Atlas Mountains Cycling Tours in Morocco",
  description:
    "Explore the Atlas Mountains by mountain bike, E-MTB, gravel or road bike. Discover village trails, mountain passes and private cycling holidays with Mountain Bike Morocco.",
};

const tours = [
  {
    number: "01",
    label: "TRAILS & SINGLETRACK",
    title: "Atlas Mountains MTB Tour",
    duration: "Flexible duration",
    destination: "HIGH ATLAS MOUNTAINS",
    discipline: "MTB",
    description:
      "Ride mountain tracks, rocky trails and singletrack routes through the High Atlas. Your itinerary can be shaped around riding confidence, fitness, the type of descent you enjoy and the time you have available. Discuss technical sections, daily elevation, transfers and local conditions before the route is confirmed.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-mountains-cycling-tour-6-day",
  },
  {
    number: "02",
    label: "ELECTRIC-ASSISTED RIDING",
    title: "Atlas Mountains E-MTB Tour",
    duration: "Day rides & multi-day trips",
    destination: "ATLAS MOUNTAINS",
    discipline: "E-MTB",
    description:
      "Explore the Atlas with electric assistance on selected mountain routes and countryside tracks. A suitable plan considers elevation, trail difficulty, battery range, charging opportunities and the experience of everyone riding. Choose a scenic outing or discuss a longer journey connecting valleys and traditional villages.",
    image: "/images/eBike-tour-atlas-mountains-morocco.jpg",
    href: "/cycling-trips/trip/atlas-mountains-emtb-tours-flexible-duration",
  },
  {
    number: "03",
    label: "QUIET ROADS & TRACKS",
    title: "Atlas Mountains Gravel Cycling",
    duration: "Private itineraries",
    destination: "ATLAS MOUNTAIN VALLEYS",
    discipline: "GRAVEL",
    description:
      "Discover rural roads, gravel pistes and mountain valleys at a pace that leaves room to appreciate the landscape. Gravel routes can vary greatly in surface, climbing and remoteness, so discuss tyre choice, daily distance, water stops and support needs when planning your journey.",
    image: "/images/gravel-bike-atlas-mountains.JPG",
    href: "/cycling-trips/trip/atlas-mountains-gravel-ride",
  },
  {
    number: "04",
    label: "CLIMBS & MOUNTAIN PASSES",
    title: "Atlas Road Cycling Holiday",
    duration: "Custom trip lengths",
    destination: "ATLAS MOUNTAIN PASSES",
    discipline: "ROAD",
    description:
      "Take on mountain roads and rewarding climbs through changing scenery, with the route considered around your pace and experience. Elevation, road conditions, traffic, weather and transfer times all influence the daily stages. Build a realistic itinerary that gives you time to enjoy the ride as well as recover between days.",
    image: "/images/road-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/high-atlas-road-cycling-tour-6-day",
  },
  {
    number: "05",
    label: "VILLAGES & VALLEY SCENERY",
    title: "Atlas Villages Cycling Journey",
    duration: "Short breaks & longer trips",
    destination: "ATLAS VILLAGES",
    discipline: "MTB",
    description:
      "Connect mountain scenery with village life and quieter valleys. Depending on your preferred bike and riding level, a journey can combine gentle countryside roads, rougher tracks and time for cultural stops. The final route should be matched to the season, group ability and the logistics between overnight stays.",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-berber-villages-cycling-tour-3-day",
  },
  {
    number: "06",
    label: "PRIVATE MULTI-DAY ADVENTURE",
    title: "High Atlas Traverse",
    duration: "Tailor-made itinerary",
    destination: "HIGH ATLAS MOUNTAINS",
    discipline: "MTB",
    description:
      "For riders who want to see more of the region, a traverse can link selected valleys and riding areas over several days. The itinerary needs to account for the kind of bike, daily distance, elevation, luggage and bike support, overnight arrangements and seasonal access. Share your priorities to start shaping a practical plan.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/cycling-trips/trip/high-atlas-group-mtb-adventure-5-day",
  },
  {
    number: "07",
    label: "TOUBKAL · HIGH ATLAS",
    title: "Toubkal Cycling Expedition",
    duration: "5 days",
    destination: "TOUBKAL · HIGH ATLAS",
    discipline: "MTB",
    description:
      "Explore the mountain landscapes around the Toubkal region on a five-day cycling expedition linking selected Atlas valleys, village tracks and mountain roads. Daily routes should be planned around your riding style, fitness, altitude and the season, with realistic time for transfers and recovery. The final itinerary can be adapted to suit MTB, E-MTB or other appropriate cycling preferences after route conditions are reviewed.",
    image: "/images/toubkal-cycling-expedition.jpg",
    href: "/cycling-trips/trip/toubkal-and-mgoun-mtb-expedition-10-day",
  },
  {
    number: "08",
    label: "MULTI-DAY MOUNTAIN ADVENTURE",
    title: "Atlas Cycling Adventure",
    duration: "6 days",
    destination: "ATLAS MOUNTAINS",
    discipline: "MTB",
    description:
      "Spend six days discovering the variety of the Atlas, from cultivated valleys and traditional villages to rugged mountain scenery and sweeping views. A multi-day adventure gives you time to explore more than one area, while keeping the route balanced with suitable riding stages and time to enjoy the landscape. Discuss your preferred discipline, group ability, accommodation and support needs when planning the journey.",
    image: "/images/mountain-biking-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
  {
    number: "09",
    label: "MOUNTAIN TRACKS & VALLEY TRAILS",
    title: "Atlas Mountains Bike Tour",
    duration: "3 days",
    destination: "HIGH ATLAS MOUNTAINS",
    discipline: "MTB",
    description:
      "A three-day Atlas bike tour is a way to experience mountain scenery and local routes without committing to a longer expedition. Choose from suitable tracks and roads according to your experience, preferred riding surface and daily distance. The plan should allow for the elevation, terrain, seasonal weather and transfer arrangements that make each mountain route different.",
    image: "/images/mtb-tour-atlas-mountains.jpg",
    href: "/cycling-trips/trip/atlas-villages-and-gentle-trails-3-day",
  },
  {
    number: "10",
    label: "SHORT MTB ESCAPE",
    title: "MTB Tour Atlas Mountains",
    duration: "2 days",
    destination: "ATLAS MOUNTAINS",
    discipline: "MTB",
    description:
      "Use two days to discover selected Atlas trails, mountain tracks and villages with a ride planned to fit your confidence and available time. This shorter trip can be shaped around scenic riding or more demanding terrain, depending on your skills and the local conditions. Discuss bike setup, technical difficulty, daily climbing and transfer times before confirming the route.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/cycling-trips/trip/private-atlas-mountain-bike-weekend-2-to-3-days",
  },
  {
    number: "11",
    label: "TECHNICAL TRAILS & DESCENTS",
    title: "Atlas Enduro Cycling Tour",
    duration: "4 days",
    destination: "ATLAS ENDURO TRAILS",
    discipline: "MTB",
    description:
      "This four-day enduro concept is for riders interested in technical trails, mountain descents and challenging terrain across selected Atlas riding areas. Route choice must reflect your handling skills, fitness, bike setup and comfort with rocky or exposed sections. Discuss lift or vehicle support where relevant, daily elevation, transfers and alternative stages so the itinerary is realistic for your group.",
    image: "/images/enduro-morrocco-cycling-tour.jpg",
    href: "/cycling-trips/trip/atlas-enduro-mtb-tour-5-day",
  },
  {
    number: "12",
    label: "IMLIL · VILLAGE TRAILS · ENDURO",
    title: "Imlil Valley Enduro Tour",
    duration: "2 days",
    destination: "IMLIL · TOUBKAL",
    discipline: "MTB",
    description:
      "Discover the rugged trails and mountain scenery around Imlil on a two-day enduro-focused ride. The area offers a dramatic setting, but trail surfaces, gradients and exposure can vary, so the route should be matched to your ability and the conditions on the day. Plan time for bike checks, transfers, recovery and stops to enjoy the valley and surrounding villages.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/cycling-trips/trip/atlas-mountains-enduro-tour-3-day",
  },
];

const regions = [
  {
    title: "Imlil & Toubkal",
    text:
      "Discover dramatic mountain scenery, terraced fields and traditional villages around the Imlil area. Routes differ in gradient and surface, so choose an outing that suits your riding experience and the conditions on the day.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/destinations/imlil",
  },
  {
    title: "Ouirgane & the Western Atlas",
    text:
      "A quieter landscape of valleys, cultivated land and rural tracks. This area can work well for scenic riding and mixed-ability groups when the chosen route, daily effort and support arrangements are considered carefully.",
    image: "/images/ouirgane-valley-ebike-tour.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "High Atlas Mountain Trails",
    text:
      "Explore high viewpoints, rocky tracks and mountain terrain. Altitude, weather and trail conditions can change the character of a ride, particularly on longer routes away from towns and regular services.",
    image: "/images/mountain-biking-atlas-mountains-morocco.jpg",
    href: "/destinations/toubkal",
  },
  {
    title: "Marrakech & the Foothills",
    text:
      "Start near Marrakech and head into the countryside for a shorter ride or as the beginning of a longer Atlas itinerary. Confirm the meeting point, transfer time and route surface before setting out.",
    image: "/images/cycling-tour-from-marrakech.jpg",
    href: "/destinations/marrakech",
  },
];

const faqs = [
  {
    question: "What kind of cycling can I do in the Atlas Mountains?",
    answer:
      "The region offers different possibilities depending on location and route, including mountain biking, E-MTB, gravel cycling and road cycling. Trail surface, gradient, elevation and remoteness vary considerably. Share your preferred discipline and experience so the itinerary can be considered around your group rather than assuming one route suits everyone.",
  },
  {
    question: "When is the best time to ride in the Atlas Mountains?",
    answer:
      "Spring and autumn are often comfortable periods for many lower and mid-altitude routes, but conditions depend on elevation and the specific area. Higher routes can be cold or affected by snow, and lower valleys can be hot in summer. Check conditions for your intended route and travel dates before confirming a trip.",
  },
  {
    question: "Are Atlas Mountain routes suitable for beginners?",
    answer:
      "Some roads and easier tracks may suit recreational riders, while rocky trails, steep gradients and technical descents require more experience. Tell us about your fitness, handling skills and usual riding distance so a suitable route can be discussed. Do not assume every mountain path is appropriate for every rider or bike.",
  },
  {
    question: "Can I combine different cycling styles on one holiday?",
    answer:
      "A private itinerary can be discussed around the bikes and terrain you prefer. Combining disciplines may require different equipment, route surfaces and logistics, so the daily stages should be designed carefully. Share the group's priorities and experience levels when enquiring.",
  },
  {
    question: "Can I start my Atlas cycling trip in Marrakech?",
    answer:
      "Marrakech is a common starting point for journeys towards the Atlas foothills and mountain areas. Transfer distances and start points depend on the route. Confirm driving time, riding time, equipment transport and the planned finish point as part of the itinerary.",
  },
  {
    question: "Can you organise a private Atlas Mountains cycling holiday?",
    answer:
      "You can enquire about a private trip for friends, families or cycling groups. Helpful details include dates, group size, preferred discipline, riding level, desired daily effort and accommodation preferences. These details help guide the discussion about route options and logistics before arrangements are confirmed.",
  },
];

export default function AtlasMountainsDestinationPage() {
  return (
    <>
      <main className="cycling-listing destination-detail-page atlas-mountains-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/mountain-biking-atlas-mountains-morocco.jpg"
            alt="Cycling through the Atlas Mountains of Morocco"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />
          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">HIGH ATLAS · MOUNTAIN TRAILS · MOROCCO</p>
            <h1>Atlas Mountains Cycling Tours</h1>
            <p className="cl-hero__intro">
              Discover the Atlas Mountains by bike, from rocky mountain trails
              and village tracks to quiet roads and scenic gravel routes. Choose
              a cycling style that fits your experience and explore a region
              shaped by dramatic landscapes, traditional communities and
              ever-changing mountain terrain.
            </p>
            <div className="cl-actions">
              <Link className="cl-button cl-button--gold" href="/contact?destination=Atlas%20Mountains">
                Plan Your Atlas Trip
              </Link>
              <Link className="cl-button cl-button--outline" href="#atlas-tours">
                Explore Cycling Tours
              </Link>
            </div>
            <div className="cl-hero__meta">
              <span>MTB · E-MTB · GRAVEL · ROAD</span>
              <span>GUIDED & PRIVATE OPTIONS</span>
              <span>ROUTES TO SUIT YOUR LEVEL</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">RIDE THE HIGH ATLAS</p>
            <h2>A mountain journey shaped by trails, villages and wide-open views.</h2>
          </div>
          <div className="cl-intro__copy">
            <p>
              The Atlas Mountains offer a varied setting for a cycling holiday
              in Morocco. Mountain tracks cross rugged slopes, roads climb
              towards high passes and routes pass through valleys where fields
              and villages follow the shape of the land. Riding gives you time
              to experience these changing landscapes gradually, with stops for
              viewpoints and local discoveries along the way.
            </p>
            <p>
              There is no single route that suits every cyclist. Mountain bikers
              may prefer technical trails and descents; E-MTB riders may want
              assistance on longer climbs; gravel cyclists may enjoy quieter
              tracks and rural roads; and road riders may be drawn to sustained
              climbs and mountain passes. The best plan takes account of your
              experience, the time available, seasonal conditions and how much
              riding you want to do each day.
            </p>
            <p>
              Transfers, altitude, route surface, support and accommodation all
              affect the shape of a multi-day journey. Share your priorities
              before confirming an itinerary so the practical details can be
              considered alongside the experience you want from the mountains.
            </p>
            <Link className="cl-text-link" href="/destinations">
              Explore all destinations <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="atlas-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">CHOOSE YOUR RIDE</p>
                <h2>Ways to explore the Atlas Mountains by bike</h2>
              </div>
              <p>
                Start with the style of riding you enjoy. These trip options are
                a starting point for discussing routes, duration and support.
                The final itinerary should reflect your group's experience,
                preferred terrain and the conditions at your travel dates.
              </p>
            </div>
            <div className="atlas-mountains-page__card-grid">
              {tours.map((tour) => {
                const photo = (
                  <>
                    <img src={tour.image} alt={tour.title} loading="lazy" />
                    <span className="atlas-mountains-page__card-badge">{tour.label}</span>
                  </>
                );

                return (
                  <article className="atlas-mountains-page__card" key={tour.number}>
                    {tour.href ? (
                      <Link className="atlas-mountains-page__card-image" href={tour.href}>
                        {photo}
                      </Link>
                    ) : (
                      <div className="atlas-mountains-page__card-image">{photo}</div>
                    )}
                    <div className="atlas-mountains-page__card-content">
                      <h3>{tour.href ? <Link href={tour.href}>{tour.title}</Link> : tour.title}</h3>
                      <p>{tour.description}</p>
                      <div className="atlas-mountains-page__card-included">
                        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                          <path d="m5 10 3.2 3.2L15 6.8" />
                        </svg>
                        <span>{tour.discipline}</span>
                      </div>
                      <div className="atlas-mountains-page__card-bottom">
                        <div className="atlas-mountains-page__card-info">
                          <span className="atlas-mountains-page__card-info-label">LOCATION</span>
                          <strong>{tour.destination}</strong>
                          <span className="atlas-mountains-page__card-info-duration">{tour.duration}</span>
                        </div>
                        <div className="atlas-mountains-page__card-actions">
                          <Link
                            className="atlas-mountains-page__card-contact"
                            href={`/contact?tour=${encodeURIComponent(tour.title)}&request=booking`}
                            aria-label={`Enquire about ${tour.title}`}
                          >
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                              <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
                            </svg>
                          </Link>
                          {tour.href ? (
                            <Link className="atlas-mountains-page__card-view" href={tour.href}>
                              Explore Tour <span aria-hidden="true">→</span>
                            </Link>
                          ) : (
                            <span className="atlas-mountains-page__card-info-duration">Details on request</span>
                          )}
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
              <p className="cl-eyebrow">YOUR LEVEL. YOUR TERRAIN.</p>
              <h2>Choose the right route for the way you like to ride.</h2>
            </div>
            <div>
              <p>
                A mountain route can feel very different depending on surface,
                elevation, weather and daily distance. Be clear about your
                experience and preferences when planning, and allow enough time
                for transfers, recovery and stops. Thoughtful preparation helps
                make the ride more enjoyable and realistic for everyone in the
                group.
              </p>
              <Link className="cl-button cl-button--gold" href="/contact?destination=Atlas%20Mountains">
                Talk Through Your Route
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">EXPLORE THE REGION</p>
              <h2>Discover different corners of the Atlas</h2>
            </div>
            <p>
              The High Atlas is not one uniform riding area. Valleys, foothills
              and higher mountain routes each have their own character. Explore
              these starting points and choose the landscapes that best fit
              your available time and cycling style.
            </p>
          </div>
          <div className="atlas-mountains-page__card-grid">
            {regions.map((region) => (
              <article className="atlas-mountains-page__card" key={region.title}>
                <Link href={region.href} className="atlas-mountains-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="atlas-mountains-page__region-badge">Cycling destination</span>
                </Link>
                <div className="atlas-mountains-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="atlas-mountains-page__region-link" href={region.href}>
                    Explore Destination <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cl-editorial">
          <div className="cl-editorial__image">
            <img src="/images/group-cycling-atlas-mountains.jpg" alt="Cyclists exploring the Atlas Mountain landscape" loading="lazy" />
          </div>
          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">MORE THAN THE MILES</p>
            <h2>Take time to experience mountain life along the route.</h2>
            <p>
              The experience of cycling in the Atlas goes beyond the route line
              on a map. There are viewpoints worth stopping for, villages set
              into the hillsides and valleys where everyday life follows a
              different rhythm from the city. A thoughtfully paced journey
              leaves room to notice these details instead of rushing from one
              stage to the next.
            </p>
            <p>
              When planning a trip, consider how riding days connect with
              transfers, accommodation, meals and opportunities to explore.
              Choosing an appropriate daily distance can make the journey more
              rewarding, especially when the route includes demanding climbs,
              rough surfaces or longer stretches between services. Seasonal
              weather and current trail access should also be checked before
              the itinerary is finalised.
            </p>
            <Link className="cl-button cl-button--dark" href="/contact?destination=Atlas%20Mountains">Plan a Personalised Journey</Link>
          </div>
        </section>

        <section className="cl-why">
          <div className="cl-wrap">
            <div className="cl-section-heading cl-section-heading--light">
              <div>
                <p className="cl-eyebrow">PLAN WITH CARE</p>
                <h2>Practical details make a difference in the mountains.</h2>
              </div>
              <p>
                The route should fit the riders, the season and the support
                available. Consider these points when you begin planning an
                Atlas Mountains cycling holiday.
              </p>
            </div>
            <div className="cl-why-grid">
              <article><span>01</span><h3>Terrain matched to you</h3><p>Choose surfaces and technical difficulty that fit your handling skills, fitness and preferred riding style.</p></article>
              <article><span>02</span><h3>Realistic daily stages</h3><p>Take elevation, distance, recovery time and the time needed for stops into account when mapping the route.</p></article>
              <article><span>03</span><h3>Seasonal awareness</h3><p>Mountain weather changes with elevation and season, so check route conditions and access before departure.</p></article>
              <article><span>04</span><h3>Clear logistics</h3><p>Discuss transfers, luggage, equipment, accommodation and any support needed between riding areas.</p></article>
            </div>
          </div>
        </section>

        <section className="cl-faq">
          <div className="cl-wrap cl-faq__inner">
            <div className="cl-faq__intro">
              <p className="cl-eyebrow cl-eyebrow--dark">GOOD TO KNOW</p>
              <h2>Atlas Mountains cycling: frequently asked questions</h2>
              <p>Find answers to common questions about routes, seasons and preparing for a ride. For advice about a specific itinerary, contact us with your dates and cycling preferences.</p>
              <Link className="cl-text-link" href="/contact?destination=Atlas%20Mountains">Ask us about your trip <span aria-hidden="true">↗</span></Link>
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
          <img src="/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg" alt="A cycling journey through Morocco's Atlas Mountains" loading="lazy" />
          <div className="cl-final-cta__overlay" />
          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">YOUR ATLAS ADVENTURE</p>
            <h2>Ready to explore the Atlas Mountains by bike?</h2>
            <p>
              Tell us when you would like to travel, which kind of cycling you
              enjoy and what you want to experience in the mountains. Start a
              conversation about route options, trip length and the practical
              details needed for your journey.
            </p>
            <div className="cl-actions">
              <Link className="cl-button cl-button--gold" href="/contact?destination=Atlas%20Mountains">Plan Your Atlas Holiday</Link>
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
            <Link href="/destinations/imlil-toubkal">Imlil &amp; Toubkal</Link>
            <Link href="/destinations/marrakech">Marrakech</Link>
            <Link href="/destinations/agafay-desert">Agafay Desert</Link>
            <Link href="/destinations">All Destinations</Link>
          </div>
          <div>
            <h3>Let's plan</h3>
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
        .atlas-mountains-page {
          --atlas-mountains-ink: #202a23;
          --atlas-mountains-muted: #525d54;
          --atlas-mountains-paper: #fbfaf6;
          --atlas-mountains-sand: #f2eee5;
          --atlas-mountains-green: #19392d;
          --atlas-mountains-gold: #e6bd79;
          --atlas-mountains-line: #e8e3d9;
          --atlas-mountains-display: var(--serif, Georgia, serif);
          background: var(--atlas-mountains-paper);
          color: var(--atlas-mountains-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .atlas-mountains-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .atlas-mountains-page .cl-hero__image {
          object-position: center 48%;
        }

        .atlas-mountains-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .atlas-mountains-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .atlas-mountains-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--atlas-mountains-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .atlas-mountains-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .atlas-mountains-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .atlas-mountains-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--atlas-mountains-gold);
        }

        .atlas-mountains-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .atlas-mountains-page .cl-button--gold {
          background: var(--atlas-mountains-gold);
          border-color: var(--atlas-mountains-gold);
          color: var(--atlas-mountains-ink);
        }

        .atlas-mountains-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--atlas-mountains-ink);
        }

        .atlas-mountains-page .cl-button--dark {
          background: var(--atlas-mountains-green);
          color: #fff;
        }

        .atlas-mountains-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--atlas-mountains-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .atlas-mountains-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .atlas-mountains-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .atlas-mountains-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--atlas-mountains-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .atlas-mountains-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--atlas-mountains-line);
        }

        .atlas-mountains-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--atlas-mountains-sand);
        }

        .atlas-mountains-page .cl-dark-band {
          background: var(--atlas-mountains-green);
        }

        .atlas-mountains-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .atlas-mountains-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .atlas-mountains-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .atlas-mountains-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .atlas-mountains-page .atlas-mountains-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .atlas-mountains-page .cl-hero {
            min-height: 580px;
          }

          .atlas-mountains-page .cl-hero__image {
            object-position: 56% center;
          }

          .atlas-mountains-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .atlas-mountains-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .atlas-mountains-page .cl-hero__meta {
            margin-top: 26px;
          }

          .atlas-mountains-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .atlas-mountains-page #atlas-tours {
          scroll-margin-top: 96px;
        }

        /* TOUR CARDS */

        .atlas-mountains-page .atlas-mountains-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .atlas-mountains-page .atlas-mountains-page__card {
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

        .atlas-mountains-page .atlas-mountains-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .atlas-mountains-page .atlas-mountains-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .atlas-mountains-page .atlas-mountains-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .atlas-mountains-page .atlas-mountains-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .atlas-mountains-page .atlas-mountains-page__card:hover .atlas-mountains-page__card-image img {
          transform: scale(1.055);
        }

        .atlas-mountains-page .atlas-mountains-page__card-badge {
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

        .atlas-mountains-page .atlas-mountains-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .atlas-mountains-page .atlas-mountains-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .atlas-mountains-page .atlas-mountains-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .atlas-mountains-page .atlas-mountains-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .atlas-mountains-page .atlas-mountains-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .atlas-mountains-page .atlas-mountains-page__card-included {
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

        .atlas-mountains-page .atlas-mountains-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .atlas-mountains-page .atlas-mountains-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .atlas-mountains-page .atlas-mountains-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .atlas-mountains-page .atlas-mountains-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .atlas-mountains-page .atlas-mountains-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .atlas-mountains-page .atlas-mountains-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .atlas-mountains-page .atlas-mountains-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .atlas-mountains-page .atlas-mountains-page__card-contact {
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

        .atlas-mountains-page .atlas-mountains-page__card-contact:hover {
          background: #e1eee2;
        }

        .atlas-mountains-page .atlas-mountains-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .atlas-mountains-page .atlas-mountains-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--atlas-mountains-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .atlas-mountains-page .atlas-mountains-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .atlas-mountains-page .atlas-mountains-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .atlas-mountains-page .atlas-mountains-page__card-bottom {
          flex-wrap: wrap;
        }

        .atlas-mountains-page .atlas-mountains-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .atlas-mountains-page .atlas-mountains-page__card-actions {
          flex-wrap: wrap;
        }

        .atlas-mountains-page .atlas-mountains-page__region-badge {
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

        .atlas-mountains-page .atlas-mountains-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .atlas-mountains-page .atlas-mountains-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--atlas-mountains-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .atlas-mountains-page .atlas-mountains-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .atlas-mountains-page .atlas-mountains-page__region-content p {
          margin: 0 0 17px;
          color: var(--atlas-mountains-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .atlas-mountains-page .atlas-mountains-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .atlas-mountains-page :is(.atlas-mountains-page__region-link, .atlas-mountains-page__region-content h3 a):hover {
          color: var(--atlas-mountains-green);
          text-decoration: underline;
        }

        .atlas-mountains-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .atlas-mountains-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .atlas-mountains-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .atlas-mountains-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .atlas-mountains-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .atlas-mountains-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .atlas-mountains-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .atlas-mountains-page :is(.atlas-mountains-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .atlas-mountains-page :is(.atlas-mountains-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .atlas-mountains-page .atlas-mountains-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .atlas-mountains-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .atlas-mountains-page .cl-button,
          .atlas-mountains-page .atlas-mountains-page__card:hover,
          .atlas-mountains-page .atlas-mountains-page__card:hover .atlas-mountains-page__card-image img,
          .atlas-mountains-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
