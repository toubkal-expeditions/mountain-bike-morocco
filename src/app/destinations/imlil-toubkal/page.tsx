
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Imlil & Toubkal Cycling Tours in Morocco | MTB, E-MTB, Gravel & Road",
  description:
    "Explore Imlil and the Mount Toubkal region by MTB, E-MTB, gravel or road bike. Discover High Atlas trails, village routes and cycling holidays planned around your riding style.",
  alternates: { canonical: "/destinations/imlil-toubkal" },
};

const tours = [
  {
    number: "01",
    discipline: "MTB",
    label: "TRAILS & VILLAGE TRACKS",
    title: "Imlil Valley MTB Tour",
    duration: "2 days",
    destination: "IMLIL VALLEY",
    description:
      "Discover the trails and mountain tracks around Imlil and Toubkal on a two-day mountain bike escape. Ride through changing valley scenery, pass traditional settlements and enjoy views of the surrounding High Atlas. The route should be matched to your handling skills, fitness and preferred level of challenge, with time for bike checks, transfers and stops along the way.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/cycling-trips/trip/mtb-tour-atlas-mountains-2-day",
  },
  {
    number: "02",
    discipline: "MTB",
    label: "HIGH ATLAS SINGLETRACK",
    title: "Toubkal Foothills MTB Adventure",
    duration: "3 days",
    destination: "TOUBKAL FOOTHILLS",
    description:
      "Spend three days exploring selected mountain bike routes in the foothills around the Toubkal region. A multi-day itinerary can balance trail riding, mountain scenery and village stops, with distances and technical difficulty adjusted to the group. Trail access and current conditions should be checked before the route is confirmed, especially on steep or rocky sections.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
  },
  {
    number: "03",
    discipline: "MTB · ENDURO",
    label: "TECHNICAL TRAILS & DESCENTS",
    title: "Imlil Valley Enduro Tour",
    duration: "2 days",
    destination: "IMLIL · TOUBKAL",
    description:
      "For riders looking for a more technical experience, this two-day enduro concept focuses on selected descents and rugged mountain trails around Imlil and Toubkal. Route choice depends on experience, bike setup, fitness and comfort with loose or exposed terrain. Discuss trail difficulty, transfer or vehicle support where available, and alternative stages before deciding on the itinerary.",
    image: "/images/enduro-morrocco-cycling-tour.jpg",
  },
  {
    number: "04",
    discipline: "E-MTB",
    label: "ELECTRIC-ASSISTED VALLEY RIDING",
    title: "Imlil to Ouirgane E-MTB Tour",
    duration: "3 days",
    destination: "IMLIL TO OUIRGANE",
    description:
      "Explore the Atlas by electric mountain bike on a journey connecting selected valley routes around Imlil, the Toubkal foothills and Ouirgane. Electric assistance can help with climbing, but the plan still needs to account for surface, elevation, battery range, charging and the abilities of everyone riding. Daily stages should be chosen after checking route options and conditions.",
    image: "/images/ouirgane-valley-ebike-tour.jpg",
  },
  {
    number: "05",
    discipline: "E-MTB",
    label: "MOUNTAIN SCENERY & BIG CLIMBS",
    title: "High Atlas E-MTB Adventure",
    duration: "4 days",
    destination: "HIGH ATLAS MOUNTAINS",
    description:
      "Use four days to explore the mountain scenery and rural tracks of the High Atlas with electric assistance. The itinerary can include selected climbs, village routes and varied landscapes, with daily distances planned around battery capacity, elevation, charging opportunities and the group's confidence on technical terrain. Confirm the bike and support arrangements before travel.",
    image: "/images/eBike-tour-atlas-mountains-morocco.jpg",
  },
  {
    number: "06",
    discipline: "E-MTB",
    label: "VILLAGES & QUIETER ROUTES",
    title: "Imlil Village E-Bike Escape",
    duration: "2 days",
    destination: "IMLIL VILLAGES",
    description:
      "Enjoy a shorter electric-assisted cycling break around the Imlil area, combining manageable stages with time to appreciate mountain views and village life. A suitable route depends on the bike, rider experience, gradients and track surface. Discuss battery range and charging needs in advance so the riding plan remains comfortable and realistic.",
    image: "/images/group-ebike-tour-morocco.jpg",
  },
  {
    number: "07",
    discipline: "GRAVEL",
    label: "QUIET ROADS & GRAVEL PISTES",
    title: "Imlil to Ouirgane Gravel Escape",
    duration: "3 days",
    destination: "IMLIL TO OUIRGANE",
    description:
      "Explore rural roads and suitable gravel tracks through the Atlas foothills on a three-day journey between selected valley areas. Gravel surfaces and gradients can vary, so route planning should account for tyre choice, braking confidence, climbing, water stops and the distance between services. The final route should reflect your experience and the current condition of the tracks.",
    image: "/images/gravel-bike-atlas-mountains.JPG",
  },
  {
    number: "08",
    discipline: "GRAVEL",
    label: "MOUNTAIN VILLAGES & OPEN TRACKS",
    title: "High Atlas Villages Gravel Tour",
    duration: "4 days",
    destination: "HIGH ATLAS VILLAGES",
    description:
      "Ride a selection of quiet roads and gravel routes around the High Atlas, linking rural landscapes and traditional villages where practical. This four-day concept can be adapted to your preferred daily distance and amount of climbing. Discuss surface conditions, navigation, luggage, water and support before the itinerary is finalised.",
    image: "/images/gravel-cycling-morocco.jpg",
    href: "/cycling-trips/trip/atlas-mountains-gravel-ride-4-day",
  },
  {
    number: "09",
    discipline: "GRAVEL",
    label: "FROM MARRAKECH INTO THE ATLAS",
    title: "Marrakech to Imlil Gravel Journey",
    duration: "2 days",
    destination: "MARRAKECH TO IMLIL",
    description:
      "Combine a Marrakech start with a short gravel-focused journey towards the Atlas, using suitable roads and tracks selected for your group. A route should take account of traffic near the city, surface changes, elevation and the transition into mountain terrain. Confirm meeting points, transfers and safe, suitable riding sections before departure.",
    image: "/images/cycling-tour-from-marrakech.jpg",
  },
  {
    number: "10",
    discipline: "ROAD",
    label: "CLIMBS & MOUNTAIN ROADS",
    title: "Imlil and Atlas Road Cycling Tour",
    duration: "3 days",
    destination: "IMLIL & ATLAS MOUNTAINS",
    description:
      "Explore paved mountain roads and the countryside around Imlil and Toubkal on a road cycling break planned around your pace and climbing experience. Daily elevation, road conditions, traffic, weather and recovery time all influence the route. The itinerary should identify suitable road sections and allow enough time for transfers and stops between riding stages.",
    image: "/images/road-cycling-tour-morocco.jpg",
  },
  {
    number: "11",
    discipline: "ROAD",
    label: "LONGER CLIMBS & PANORAMIC VIEWS",
    title: "High Atlas Mountain Passes Ride",
    duration: "4 days",
    destination: "HIGH ATLAS PASSES",
    description:
      "Plan a four-day road cycling trip focused on selected mountain roads and climbs in the Atlas region. The route can be shaped around your fitness, preferred daily distance and appetite for elevation, with realistic stages and recovery time. Road condition, traffic, seasonal weather and transfer distances should be reviewed before the route is confirmed.",
    image: "/images/road-cycling-morocco.jpg",
  },
  {
    number: "12",
    discipline: "ROAD · PRIVATE TOUR",
    label: "TAILOR-MADE ROAD CYCLING",
    title: "Atlas Villages Road Cycling Holiday",
    duration: "5 days",
    destination: "ATLAS VILLAGES",
    description:
      "Take more time to explore the Atlas by road bike with an itinerary linking selected villages, mountain scenery and quieter paved routes. A private journey gives you room to discuss travel dates, support, accommodation, luggage handling and daily effort. Choose roads and stages based on current conditions and the experience of your group, rather than committing to unrealistic distances.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/cycling-trips/trip/private-road-cycling-tour-4-to-7-days",
  },
];

const regions = [
  {
    title: "Toubkal Foothills",
    text:
      "Discover the mountain village setting, terraced fields and dramatic views around Imlil and the Toubkal region. Choose trails, electric-assisted routes or suitable roads according to your experience and the conditions on the ground.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/destinations/toubkal",
  },
  {
    title: "Ouirgane Valley",
    text:
      "A quieter Atlas landscape of cultivated valleys, villages and rural tracks. Depending on route conditions, it can be considered for MTB, E-MTB and gravel outings, or as part of a wider multi-day journey.",
    image: "/images/ouirgane-valley-ebike-tour.jpg",
    href: "/destinations/ouirgane",
  },
  {
    title: "High Atlas Foothills",
    text:
      "Explore selected mountain tracks and paved roads with changing elevation and broad views. Route difficulty varies, so plan around the type of bike, the group's riding experience and the season.",
    image: "/images/mountain-biking-atlas-mountains-morocco.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Marrakech & the Countryside",
    text:
      "Use Marrakech as a starting point for shorter rides or a longer journey into the Atlas. Confirm the starting point, transfers, traffic considerations and route surface for the chosen cycling discipline.",
    image: "/images/cycling-tour-from-marrakech.jpg",
    href: "/destinations/marrakech",
  },
];

const faqs = [
  {
    question: "Which cycling styles can I enjoy around Imlil and Toubkal?",
    answer:
      "Depending on the specific route, current conditions and your experience, you can discuss mountain biking, E-MTB, gravel and road cycling options. Trail access, surface, gradients and traffic differ across the area, so the itinerary should be matched to the chosen bike and riding style.",
  },
  {
    question: "Is Imlil suitable for beginner cyclists?",
    answer:
      "Some easier roads or selected tracks may suit recreational riders, while technical trails, steep climbs and rough surfaces require more experience. Share your usual riding distance, fitness and bike handling confidence so an appropriate route can be discussed. Not every mountain trail is suitable for every rider or bicycle.",
  },
  {
    question: "When is the best time to cycle around Imlil and Toubkal?",
    answer:
      "Spring and autumn are often comfortable periods for many lower and mid-altitude routes, but the conditions depend on elevation and the specific itinerary. Higher areas can be cold or affected by snow, and summer temperatures can rise in lower valleys. Check conditions for your travel dates and planned route before confirming a trip.",
  },
  {
    question: "Can I combine MTB, E-MTB, gravel and road cycling in one holiday?",
    answer:
      "A mixed cycling holiday may be possible if route locations, bike availability, transfers and group preferences are compatible. Different disciplines need different surfaces and equipment, so discuss the order of activities, bike logistics and daily distances before settling on an itinerary.",
  },
  {
    question: "What should I consider for an E-MTB ride?",
    answer:
      "Battery capacity, elevation, assistance settings, rider weight, temperature, terrain and charging opportunities affect range. The plan should include a suitable battery margin and realistic stages. Confirm the bike and support arrangements before setting out on longer or more remote routes.",
  },
  {
    question: "Can I arrange a private cycling holiday?",
    answer:
      "You can enquire about a private trip for friends, couples or a group travelling together. Share travel dates, group size, cycling discipline, riding experience and accommodation preferences. These details help identify suitable route options and the practical arrangements that need to be confirmed.",
  },
];

export default function ImlilToubkalDestinationPage() {
  return (
    <>
      <main className="cycling-listing imlil-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/toubkal-imlil-enduro-mtb-expedition.jpg"
            alt="Mountain cycling scenery around Imlil and Toubkal in Morocco's High Atlas"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />
          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">IMLIL & TOUBKAL · HIGH ATLAS · MOROCCO</p>
            <h1>Imlil &amp; Toubkal Cycling Tours in Morocco</h1>
            <p className="cl-hero__intro">
              Ride the High Atlas around Imlil and the Toubkal foothills on MTB trails,
              E-MTB routes, gravel tracks and suitable mountain roads. Choose a
              day ride or a multi-day journey shaped around your experience,
              preferred bike and the landscapes you want to explore.
            </p>
            <div className="cl-actions">
              <Link className="cl-button cl-button--gold" href={{ pathname: "/contact", query: { destination: "Imlil & Toubkal", request: "planning" } }}>
                Plan Your Imlil & Toubkal Trip
              </Link>
              <Link className="cl-button cl-button--outline" href="#imlil-tours">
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
            <p className="cl-eyebrow cl-eyebrow--dark">RIDE IMLIL & TOUBKAL</p>
            <h2>From Imlil village to the Toubkal foothills, explore the Atlas by bike.</h2>
          </div>
          <div className="cl-intro__copy">
            <p>
              Imlil and the Toubkal foothills sit among terraced fields, traditional
              settlements and steep High Atlas slopes. The landscape changes
              quickly with altitude, from cultivated valley roads to rugged
              mountain tracks.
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

        <section className="cl-tours" id="imlil-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">CHOOSE YOUR CYCLING STYLE</p>
                <h2>MTB, E-MTB, gravel and road tours in Imlil & Toubkal</h2>
              </div>
              <p>
                Explore a mixed collection of cycling trip ideas for the Imlil
                Valley and nearby Atlas routes. Durations are starting points
                for planning; the final route, inclusions, availability and
                daily stages should be confirmed for your dates and group.
              </p>
            </div>
            <div className="imlil-page__card-grid">
              {tours.map((tour) => {
                const detailsHref = tour.href ?? {
                  pathname: "/contact",
                  query: { tour: tour.title, request: "details" },
                };
                const bookingHref = {
                  pathname: "/contact",
                  query: { tour: tour.title, request: "booking" },
                };
                const photo = (
                  <>
                    <img src={tour.image} alt={tour.title} loading="lazy" />
                    <span className="imlil-page__card-badge">{tour.label}</span>
                  </>
                );

                return (
                  <article className="imlil-page__card" key={tour.number}>
                    <Link className="imlil-page__card-image" href={detailsHref}>
                      {photo}
                    </Link>
                    <div className="imlil-page__card-content">
                      <h3><Link href={detailsHref}>{tour.title}</Link></h3>
                      <p>{tour.description}</p>
                      <div className="imlil-page__card-included">
                        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                          <path d="m5 10 3.2 3.2L15 6.8" />
                        </svg>
                        <span>{tour.discipline}</span>
                      </div>
                      <div className="imlil-page__card-bottom">
                        <div className="imlil-page__card-info">
                          <span className="imlil-page__card-info-label">LOCATION</span>
                          <strong>{tour.destination}</strong>
                          <span className="imlil-page__card-info-duration">{tour.duration}</span>
                        </div>
                        <div className="imlil-page__card-actions">
                          <Link
                            className="imlil-page__card-contact"
                            href={bookingHref}
                            aria-label={`Enquire about ${tour.title}`}
                          >
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                              <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
                            </svg>
                          </Link>
                          <Link className="imlil-page__card-view" href={detailsHref}>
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
              <Link className="cl-button cl-button--gold" href={{ pathname: "/contact", query: { destination: "Imlil & Toubkal", request: "planning" } }}>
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
              Imlil can be one part of a wider cycling holiday. Depending on
              your chosen bike and the route conditions, explore nearby valleys
              or connect the area with a journey starting from Marrakech.
            </p>
          </div>
          <div className="imlil-page__card-grid">
            {regions.map((region) => (
              <article className="imlil-page__card" key={region.title}>
                <Link href={region.href} className="imlil-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="imlil-page__region-badge">Cycling destination</span>
                </Link>
                <div className="imlil-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="imlil-page__region-link" href={region.href}>
                    Explore Destination <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cl-editorial">
          <div className="cl-editorial__image">
            <img src="/images/group-cycling-atlas-mountains.jpg" alt="Cyclists exploring the High Atlas Mountains in Morocco" loading="lazy" />
          </div>
          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">BEYOND THE RIDE</p>
            <h2>Make time for the villages, valleys and mountain views.</h2>
            <p>
              The experience of cycling around Imlil and Toubkal is not measured only in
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
              <h2>Imlil & Toubkal cycling: frequently asked questions</h2>
              <p>Find answers to common questions about cycling disciplines, routes and planning a ride around Imlil and Toubkal. Contact us with your dates and preferences to discuss a more specific itinerary.</p>
              <Link className="cl-text-link" href={{ pathname: "/contact", query: { destination: "Imlil & Toubkal", request: "details" } }}>Ask us about your trip <span aria-hidden="true">↗</span></Link>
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
            <p className="cl-eyebrow">YOUR NEXT IMLIL & TOUBKAL ADVENTURE</p>
            <h2>Ready to explore the High Atlas by bike?</h2>
            <p>
              Tell us when you would like to travel, which cycling style you
              prefer and how much time you have. We can start discussing
              suitable route options around Imlil and Toubkal, nearby valleys and the wider
              Atlas region.
            </p>
            <div className="cl-actions">
              <Link className="cl-button cl-button--gold" href={{ pathname: "/contact", query: { destination: "Imlil & Toubkal", request: "planning" } }}>Plan Your Imlil & Toubkal Holiday</Link>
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
            <Link href="/destinations/toubkal">Mount Toubkal</Link>
            <Link href="/destinations/marrakech">Marrakech</Link>
            <Link href="/destinations">All Destinations</Link>
          </div>
          <div>
            <h3>Let's plan</h3>
            <Link href="/about">About Us</Link>
            <Link href="/journal">Journal</Link>
            <Link href="/contact">Contact</Link>
            <Link href={{ pathname: "/contact", query: { destination: "Imlil & Toubkal", request: "planning" } }}>Plan Your Trip</Link>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2026 Mountain Bike Morocco</span>
          <span>Morocco cycling adventures, thoughtfully planned.</span>
        </div>
      </footer>

      <style>{`
        .imlil-page {
          --imlil-ink: #202a23;
          --imlil-muted: #525d54;
          --imlil-paper: #fbfaf6;
          --imlil-sand: #f2eee5;
          --imlil-green: #19392d;
          --imlil-gold: #e6bd79;
          --imlil-line: #e8e3d9;
          --imlil-display: var(--serif, Georgia, serif);
          background: var(--imlil-paper);
          color: var(--imlil-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .imlil-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .imlil-page .cl-hero__image {
          object-position: center 48%;
        }

        .imlil-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .imlil-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .imlil-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--imlil-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .imlil-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .imlil-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .imlil-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--imlil-gold);
        }

        .imlil-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .imlil-page .cl-button--gold {
          background: var(--imlil-gold);
          border-color: var(--imlil-gold);
          color: var(--imlil-ink);
        }

        .imlil-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--imlil-ink);
        }

        .imlil-page .cl-button--dark {
          background: var(--imlil-green);
          color: #fff;
        }

        .imlil-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--imlil-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .imlil-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .imlil-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .imlil-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--imlil-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .imlil-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--imlil-line);
        }

        .imlil-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--imlil-sand);
        }

        .imlil-page .cl-dark-band {
          background: var(--imlil-green);
        }

        .imlil-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .imlil-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .imlil-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .imlil-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .imlil-page .imlil-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .imlil-page .cl-hero {
            min-height: 580px;
          }

          .imlil-page .cl-hero__image {
            object-position: 56% center;
          }

          .imlil-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .imlil-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .imlil-page .cl-hero__meta {
            margin-top: 26px;
          }

          .imlil-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .imlil-page #imlil-tours {
          scroll-margin-top: 96px;
        }

        /* TOUR CARDS */

        .imlil-page .imlil-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .imlil-page .imlil-page__card {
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

        .imlil-page .imlil-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .imlil-page .imlil-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .imlil-page .imlil-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .imlil-page .imlil-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .imlil-page .imlil-page__card:hover .imlil-page__card-image img {
          transform: scale(1.055);
        }

        .imlil-page .imlil-page__card-badge {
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

        .imlil-page .imlil-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .imlil-page .imlil-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .imlil-page .imlil-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .imlil-page .imlil-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .imlil-page .imlil-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .imlil-page .imlil-page__card-included {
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

        .imlil-page .imlil-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .imlil-page .imlil-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .imlil-page .imlil-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .imlil-page .imlil-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .imlil-page .imlil-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .imlil-page .imlil-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .imlil-page .imlil-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .imlil-page .imlil-page__card-contact {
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

        .imlil-page .imlil-page__card-contact:hover {
          background: #e1eee2;
        }

        .imlil-page .imlil-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .imlil-page .imlil-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--imlil-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .imlil-page .imlil-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .imlil-page .imlil-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .imlil-page .imlil-page__card-bottom {
          flex-wrap: wrap;
        }

        .imlil-page .imlil-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .imlil-page .imlil-page__card-actions {
          flex-wrap: wrap;
        }

        .imlil-page .imlil-page__region-badge {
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

        .imlil-page .imlil-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .imlil-page .imlil-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--imlil-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .imlil-page .imlil-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .imlil-page .imlil-page__region-content p {
          margin: 0 0 17px;
          color: var(--imlil-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .imlil-page .imlil-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .imlil-page :is(.imlil-page__region-link, .imlil-page__region-content h3 a):hover {
          color: var(--imlil-green);
          text-decoration: underline;
        }

        .imlil-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .imlil-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .imlil-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .imlil-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .imlil-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .imlil-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .imlil-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .imlil-page :is(.imlil-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .imlil-page :is(.imlil-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .imlil-page .imlil-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .imlil-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .imlil-page .cl-button,
          .imlil-page .imlil-page__card:hover,
          .imlil-page .imlil-page__card:hover .imlil-page__card-image img,
          .imlil-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
