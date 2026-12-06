import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Marrakech Cycling Tours | MTB, E-MTB, Gravel & Road",
  description:
    "Discover cycling tours from Marrakech, Morocco. Explore mountain biking, E-MTB, gravel and road cycling around Agafay, the Atlas foothills, Ourika and nearby valleys.",
};

const tours = [
  {
    number: "01",
    discipline: "MTB",
    label: "TRAILS JUST BEYOND THE CITY",
    title: "Marrakech Mountain Bike Day Tour",
    duration: "1 day",
    destination: "MARRAKECH COUNTRYSIDE",
    description:
      "Leave the busy streets behind for a guided mountain bike ride in the countryside around Marrakech. Depending on your experience and the route selected, the day can include rural tracks, rolling foothills, open views and stops to appreciate the landscape. Confirm the meeting point, transfer time, trail surface, equipment and expected riding difficulty before setting off.",
    image: "/images/day-ebike-tour-from-marrakech.jpg",
  },
  {
    number: "02",
    discipline: "MTB · ATLAS",
    label: "MOUNTAIN TRACKS & VILLAGE ROUTES",
    title: "Marrakech to Atlas MTB Adventure",
    duration: "3 days",
    destination: "MARRAKECH TO ATLAS",
    description:
      "Use Marrakech as the starting point for a three-day mountain bike escape towards selected Atlas foothill routes and traditional villages. A short multi-day trip can balance time on the bike with transfers and opportunities to enjoy the mountain scenery. The route should be chosen around handling skills, fitness, seasonal conditions and the technical demands of each trail.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
  },
  {
    number: "03",
    discipline: "MTB · ENDURO",
    label: "TECHNICAL TERRAIN & DESCENTS",
    title: "Atlas Foothills Enduro Tour from Marrakech",
    duration: "2 days",
    destination: "ATLAS FOOTHILLS",
    description:
      "For riders who enjoy more technical terrain, an enduro-focused escape can connect selected mountain tracks and descent-oriented trails outside Marrakech. The suitable route depends on your bike, fitness, confidence on loose surfaces and experience with steeper sections. Confirm trail access, recent conditions, transfers and the level of technical difficulty before the itinerary is finalised.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  },
  {
    number: "04",
    discipline: "E-MTB",
    label: "ELECTRIC-ASSISTED COUNTRYSIDE RIDING",
    title: "Marrakech E-MTB Day Adventure",
    duration: "1 day",
    destination: "MARRAKECH COUNTRYSIDE",
    description:
      "Explore the countryside around Marrakech on an electric mountain bike, with a route planned around your available time and riding experience. Pedal assistance can make some climbs more manageable, but trail surface and bike handling still matter. Discuss battery capacity, assistance settings, elevation, water stops, transfers and equipment before confirming the ride.",
    image: "/images/e-mtb-tour-from-marrakech.jpg",
  },
  {
    number: "05",
    discipline: "E-MTB · ATLAS",
    label: "CLIMBS, VALLEYS & MOUNTAIN VIEWS",
    title: "Marrakech and Atlas E-Bike Tour",
    duration: "4 days",
    destination: "MARRAKECH & ATLAS",
    description:
      "Combine time in Marrakech with several days of electric-assisted riding on suitable routes in the nearby Atlas region. The itinerary can include changing landscapes and rural settlements, with distances planned around elevation, terrain and your group's battery range. Charging opportunities, transfers, overnight stops and the technical demands of each stage should be reviewed before travel.",
    image: "/images/eBike-tour-atlas-mountains-morocco.jpg",
  },
  {
    number: "06",
    discipline: "E-MTB · PRIVATE",
    label: "A PERSONALISED RIDING BREAK",
    title: "Private Marrakech E-MTB Holiday",
    duration: "3 days",
    destination: "MARRAKECH & MOROCCO",
    description:
      "A private E-MTB trip gives your group flexibility to choose dates, riding pace and the balance between time on the trails and exploring Marrakech. Share your bike type, group size, riding level and accommodation preferences so that battery range, charging, transfers and daily stages can be considered together. The final plan should reflect the routes available and the expected conditions.",
    image: "/images/group-ebike-tour-morocco.jpg",
    href: "/cycling-trips/trip/private-emtb-group-holiday-3-to-5-days",
  },
  {
    number: "07",
    discipline: "GRAVEL",
    label: "QUIET ROADS & RURAL TRACKS",
    title: "Marrakech Gravel Cycling Escape",
    duration: "2 days",
    destination: "MARRAKECH COUNTRYSIDE",
    description:
      "Discover the rural landscapes outside Marrakech on a short gravel cycling escape. A suitable route can link quiet paved roads with selected unpaved sections, depending on surface condition and your bike setup. Before setting off, check tyre suitability, navigation, water access, distance and elevation so the ride matches the group and leaves time to enjoy the countryside.",
    image: "/images/gravel-cycling-morocco.jpg",
  },
  {
    number: "08",
    discipline: "GRAVEL · AGAFAY",
    label: "OPEN TERRAIN & WIDE HORIZONS",
    title: "Marrakech to Agafay Gravel Tour",
    duration: "1 day",
    destination: "AGAFAY DESERT",
    description:
      "Ride from the Marrakech area towards selected routes around the rocky landscapes of Agafay. The open scenery offers a contrast to the greener mountain valleys, but exposed terrain, loose stones and heat can make a ride demanding. Plan around water, sun protection, tyre choice, route access and a realistic pace, with the exact route checked for current conditions.",
    image: "/images/Desert-Agafay-Morocco.jpg",
  },
  {
    number: "09",
    discipline: "GRAVEL · ATLAS",
    label: "VILLAGES & FOOTHILL PISTES",
    title: "Marrakech to Atlas Gravel Journey",
    duration: "4 days",
    destination: "MARRAKECH TO ATLAS",
    description:
      "Spend several days exploring suitable gravel roads and rural tracks between Marrakech and selected Atlas foothill areas. The journey can combine open countryside, village landscapes and changing mountain views. Daily distances should be based on the actual surface, elevation and services along the route, with time allowed for transfers, navigation and stops.",
    image: "/images/gravel-adventure-bike-morocco.jpg",
    href: "/cycling-trips/trip/high-atlas-and-ouirgane-gravel-tour-4-day",
  },
  {
    number: "10",
    discipline: "ROAD",
    label: "PAVED CLIMBS & COUNTRYSIDE ROADS",
    title: "Marrakech Road Cycling Day Ride",
    duration: "1 day",
    destination: "MARRAKECH COUNTRYSIDE",
    description:
      "Discover the countryside around Marrakech by road bike on a paved route chosen to suit your fitness and available time. The day can focus on steady riding, scenic roads and a manageable amount of climbing, depending on the route. Traffic, road surfaces, start time, water stops and your preferred daily distance should be considered when the ride is planned.",
    image: "/images/road-cycling-tour-morocco.jpg",
    href: "/cycling-trips/trip/road-cycling-from-marrakech-1-day",
  },
  {
    number: "11",
    discipline: "ROAD · ATLAS",
    label: "CLIMBING & MOUNTAIN SCENERY",
    title: "Marrakech to Atlas Road Cycling Tour",
    duration: "4 days",
    destination: "MARRAKECH TO ATLAS",
    description:
      "Use Marrakech as a base for a multi-day road cycling journey into selected Atlas foothill areas. The route can include paved climbs and scenic countryside riding, with daily stages adapted to your experience and comfort on shared roads. Confirm gradients, surface conditions, traffic exposure, support and transfers before committing to the itinerary.",
    image: "/images/adventure-road-cycling-morocco.jpg",
  },
  {
    number: "12",
    discipline: "ROAD · MULTI-REGION",
    label: "FROM THE RED CITY TOWARDS THE COAST",
    title: "Marrakech to Atlantic Road Cycling Journey",
    duration: "6 days",
    destination: "MARRAKECH TO ATLANTIC",
    description:
      "Discuss a six-day road cycling itinerary connecting Marrakech with selected routes towards the Atlantic region. A practical plan needs to balance ride days with the distances between regions, traffic, road quality, elevation and available support. The final stages and overnight stops should be confirmed around your travel dates, preferred daily mileage and recovery needs.",
    image: "/images/atlantic-coast-cycling-tour-morocco.jpg",
  },
];

const regions = [
  {
    title: "Marrakech Countryside",
    text:
      "The countryside around Marrakech can suit short guided rides and the start of longer cycling journeys. The right route depends on your chosen bike, preferred distance, traffic conditions and the surfaces available beyond the city.",
    image: "/images/cycling-tour-from-marrakech.jpg",
    href: "/cycling-trips/from-marrakech",
  },
  {
    title: "Agafay Rocky Desert",
    text:
      "Agafay offers an open, rocky landscape within reach of Marrakech. Selected MTB, E-MTB and gravel rides may be possible depending on surface and route access. Take account of heat, water, exposure and tyre suitability when planning a ride.",
    image: "/images/Agafay-desert-morocco.jpg",
    href: "/destinations/agafay-desert",
  },
  {
    title: "Atlas Foothills",
    text:
      "The Atlas foothills bring mountain views, rural tracks and routes towards traditional settlements. MTB, E-MTB, gravel and road options each need to be matched to the actual terrain, elevation, your experience and the time available.",
    image: "/images/mountain-biking-atlas-mountains-morocco.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Ourika and Nearby Valleys",
    text:
      "Routes towards the Ourika area can add mountain scenery and rural landscapes to a Marrakech stay. The best approach depends on road and track conditions, distance, climbing, transfer time and whether you want a day ride or part of a longer trip.",
    image: "/images/morocco-berber-valley.jpg",
    href: "/destinations/imlil",
  },
];

const faqs = [
  {
    question: "What types of cycling tours can I take from Marrakech?",
    answer:
      "You can enquire about MTB, E-MTB, gravel and road cycling experiences, from short rides to multi-day itineraries. The right choice depends on your experience, preferred bike, riding time and the route surface. Confirm the exact itinerary, equipment, transfers and support before booking.",
  },
  {
    question: "Is Marrakech a good base for mountain biking?",
    answer:
      "Marrakech can be a convenient starting point for rides in the surrounding countryside and selected Atlas foothill areas. Technical difficulty and trail access vary, so the specific route should be chosen around your handling skills, fitness, equipment and current conditions rather than assuming every trail suits every rider.",
  },
  {
    question: "Can I cycle in the Agafay area?",
    answer:
      "You can enquire about suitable routes around Agafay, particularly for MTB and gravel-style riding. Rocky terrain and exposure can make the ride more demanding than the distance suggests. Check route access, water requirements, temperature, tyres and the group's experience before setting out.",
  },
  {
    question: "When is the best time for cycling around Marrakech?",
    answer:
      "Spring and autumn are often considered for many rides in the region, but conditions depend on the route, elevation and travel dates. Lower and exposed areas can become very hot in summer, while mountain routes can be cooler. Check the forecast and plan start times, hydration and daily distance accordingly.",
  },
  {
    question: "Can I combine Marrakech with an Atlas Mountains cycling trip?",
    answer:
      "A trip can potentially combine time in Marrakech with riding in selected Atlas areas. The itinerary needs to account for transfers, ride duration, daily climbing, rest time and the cycling discipline you prefer. Discuss travel dates and riding experience so that distances and logistics can be considered realistically.",
  },
  {
    question: "Can I book a private cycling tour from Marrakech?",
    answer:
      "You can enquire about a private ride or multi-day holiday. Share your dates, group size, cycling style, experience, preferred distance and equipment needs. Availability, route conditions, inclusions and support arrangements should be confirmed before final booking.",
  },
];

export default function MarrakechDestinationPage() {
  return (
    <>
      <main className="cycling-listing marrakech-destination-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/mountain-bike-morocco-hero.jpg"
            alt="Cycling landscapes around Marrakech and Morocco's Atlas Mountains"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />
          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">MARRAKECH · AGAFAY · ATLAS FOOTHILLS</p>
            <h1>Cycling Tours from Marrakech, Morocco</h1>
            <p className="cl-hero__intro">
              Discover Morocco on two wheels from the Red City. Explore MTB trails, electric-assisted mountain rides, gravel routes and road cycling options around Marrakech, Agafay and the Atlas foothills, with each journey planned around your riding experience, available time and preferred terrain.
            </p>
            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{ pathname: "/contact", query: { destination: "Marrakech", request: "planning" } }}
              >
                Plan Your Marrakech Trip
              </Link>
              <Link className="cl-button cl-button--outline" href="#marrakech-tours">
                Explore Cycling Tours
              </Link>
            </div>
            <div className="cl-hero__meta">
              <span>MTB · E-MTB · GRAVEL · ROAD</span>
              <span>DAY RIDES & MULTI-DAY TRIPS</span>
              <span>PRIVATE OPTIONS</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">START IN THE RED CITY</p>
            <h2>City culture, open landscapes and four ways to explore by bike.</h2>
          </div>
          <div className="cl-intro__copy">
            <p>
              Marrakech offers a practical starting point for a cycling holiday that can range from a short countryside ride to a longer journey into the Atlas Mountains or towards the Atlantic. Leaving the busy city behind brings a change of pace, with rural roads, open foothills, villages and desert-edge scenery all possible depending on the route selected. Cycling gives you an opportunity to experience the landscape beyond the main sights and build a trip around the kind of riding you enjoy.
            </p>
            <p>
              Different disciplines call for different routes. MTB and enduro rides may involve rough tracks or technical descents; E-MTB itineraries need to account for battery capacity and elevation; gravel journeys depend on surface quality; and road cycling stages should reflect gradients, traffic and paved-road conditions. Share your experience, bike setup and preferred daily distance early so that the proposed route can be assessed realistically.
            </p>
            <p>
              Whether you want a single ride during a city break or several days linking Marrakech with the surrounding countryside, good planning should leave room for transfers, water stops, recovery and local discoveries. Exact routes, availability and inclusions should be confirmed for your travel dates.
            </p>
            <Link className="cl-text-link" href="/cycling-trips/from-marrakech">
              Explore all cycling trips from Marrakech <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="marrakech-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">CHOOSE YOUR CYCLING STYLE</p>
                <h2>MTB, E-MTB, gravel and road tours from Marrakech</h2>
              </div>
              <p>
                Explore a mixed collection of short rides and multi-day trip ideas based around Marrakech and nearby regions. Each route needs to be matched to the right bike, riding level, season and available time. Durations are starting points for planning; the final itinerary and details should be confirmed before booking.
              </p>
            </div>
            <div className="marrakech-destination-page__card-grid">
              {tours.map((tour) => {
                const detailsHref = tour.href ?? {
                  pathname: "/contact",
                  query: {
                    tour: tour.title,
                    destination: "Marrakech",
                    request: "details",
                  },
                };

                const bookingHref = {
                  pathname: "/contact",
                  query: {
                    tour: tour.title,
                    destination: "Marrakech",
                    request: "booking",
                  },
                };

                const photo = (
                  <>
                    <img src={tour.image} alt={tour.title} loading="lazy" />
                    <span className="marrakech-destination-page__card-badge">{tour.label}</span>
                  </>
                );

                return (
                  <article className="marrakech-destination-page__card" key={tour.number}>
                    <Link className="marrakech-destination-page__card-image" href={detailsHref}>
                      {photo}
                    </Link>
                    <div className="marrakech-destination-page__card-content">
                      <h3><Link href={detailsHref}>{tour.title}</Link></h3>
                      <p>{tour.description}</p>
                      <div className="marrakech-destination-page__card-included">
                        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                          <path d="m5 10 3.2 3.2L15 6.8" />
                        </svg>
                        <span>{tour.discipline}</span>
                      </div>
                      <div className="marrakech-destination-page__card-bottom">
                        <div className="marrakech-destination-page__card-info">
                          <span className="marrakech-destination-page__card-info-label">LOCATION</span>
                          <strong>{tour.destination}</strong>
                          <span className="marrakech-destination-page__card-info-duration">{tour.duration}</span>
                        </div>
                        <div className="marrakech-destination-page__card-actions">
                          <Link
                            className="marrakech-destination-page__card-contact"
                            href={bookingHref}
                            aria-label={`Enquire about ${tour.title}`}
                          >
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                              <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
                            </svg>
                          </Link>
                          <Link className="marrakech-destination-page__card-view" href={detailsHref}>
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
              <h2>Choose the ride that fits your time in Marrakech.</h2>
            </div>
            <div>
              <p>
                Some riders want a short outing between city visits, while others want to spend several days exploring the foothills and mountain roads beyond Marrakech. Think about the terrain you enjoy, the daily distance you prefer and the time available for transfers and stops. The route, equipment and support can then be discussed around your group's needs and the conditions for your dates.
              </p>
              <Link
                className="cl-button cl-button--gold"
                href={{ pathname: "/contact", query: { destination: "Marrakech", request: "planning" } }}
              >
                Discuss Your Cycling Plans
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">WHERE TO RIDE</p>
              <h2>Explore cycling landscapes around Marrakech</h2>
            </div>
            <p>
              Marrakech connects city culture with a range of nearby landscapes. Explore these areas as starting points, then choose the cycling style that fits the actual road or trail surface, your experience and the time available.
            </p>
          </div>
          <div className="marrakech-destination-page__card-grid">
            {regions.map((region) => (
              <article className="marrakech-destination-page__card" key={region.title}>
                <Link href={region.href} className="marrakech-destination-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="marrakech-destination-page__region-badge">Cycling destination</span>
                </Link>
                <div className="marrakech-destination-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="marrakech-destination-page__region-link" href={region.href}>
                    Explore Destination <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cl-editorial">
          <div className="cl-editorial__image">
            <img
              src="/images/cycling-tour-from-marrakech.jpg"
              alt="Cycling through the countryside near Marrakech, Morocco"
              loading="lazy"
            />
          </div>
          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">BEYOND THE CITY</p>
            <h2>Ride for the landscape. Stay for the wider experience.</h2>
            <p>
              A cycling trip from Marrakech can add another dimension to a city stay. Beyond the markets, gardens and historic streets, the surrounding region offers rural landscapes and routes that change with elevation and terrain. A ride can include time to appreciate a viewpoint, pass through a settlement or stop for a break rather than moving quickly from one point to another.
            </p>
            <p>
              The practical details matter as much as the route idea. Transfers, start times, traffic, road and track surfaces, temperature, water access and the abilities of the group should all inform the plan. For E-MTB trips, add battery range and charging; for gravel, check tyre suitability and surfaces; for MTB, review technical sections; and for road cycling, confirm gradients and road conditions.
            </p>
            <Link className="cl-button cl-button--dark" href="/about">Learn About Our Approach</Link>
          </div>
        </section>

        <section className="cl-why">
          <div className="cl-wrap">
            <div className="cl-section-heading cl-section-heading--light">
              <div>
                <p className="cl-eyebrow">WHY PLAN YOUR RIDE WITH US</p>
                <h2>Local insight and practical planning for cycling from Marrakech.</h2>
              </div>
              <p>
                The most suitable cycling day is one that reflects the riders taking part. Clear conversations about terrain, fitness, equipment and timings help make the experience more realistic and enjoyable.
              </p>
            </div>
            <div className="cl-why-grid">
              <article><span>01</span><h3>Routes matched to your bike</h3><p>Choose MTB, E-MTB, gravel or road routes based on the actual surface, your equipment and the kind of riding you enjoy.</p></article>
              <article><span>02</span><h3>Practical day planning</h3><p>Discuss start times, transfer duration, daily distance, water stops and the time needed to enjoy the ride without rushing.</p></article>
              <article><span>03</span><h3>Private trip options</h3><p>Share your group size, dates and experience so the route and pace can be discussed around your priorities.</p></article>
              <article><span>04</span><h3>More than a ride</h3><p>Make room for changing landscapes, village life, local food and the countryside beyond the city.</p></article>
            </div>
          </div>
        </section>

        <section className="cl-faq">
          <div className="cl-wrap cl-faq__inner">
            <div className="cl-faq__intro">
              <p className="cl-eyebrow cl-eyebrow--dark">GOOD TO KNOW</p>
              <h2>Cycling from Marrakech: FAQs</h2>
              <p>Find answers to common questions about riding styles, routes, planning and preparation. For advice about a particular trip, contact us with your dates and preferences.</p>
              <Link className="cl-text-link" href="/contact">Ask us about your trip <span aria-hidden="true">↗</span></Link>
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
          <img
            src="/images/mountain-biking-atlas-mountains-morocco.jpg"
            alt="Mountain scenery near Marrakech and the Atlas foothills"
            loading="lazy"
          />
          <div className="cl-final-cta__overlay" />
          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">YOUR NEXT MOROCCO RIDE</p>
            <h2>Ready to explore Marrakech and beyond by bike?</h2>
            <p>
              Tell us when you would like to travel, which cycling style suits you and how much time you have. We can start a conversation about a route from Marrakech that reflects your plans and riding experience.
            </p>
            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{ pathname: "/contact", query: { destination: "Marrakech", request: "planning" } }}
              >
                Plan Your Cycling Holiday
              </Link>
              <Link className="cl-button cl-button--outline" href="/cycling-trips">
                View All Cycling Tours
              </Link>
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
            <Link href="/destinations/imlil">Imlil Valley</Link>
            <Link href="/destinations/toubkal">Mount Toubkal</Link>
            <Link href="/destinations/anti-atlas">Anti-Atlas</Link>
            <Link href="/destinations/agafay-desert">Agafay Desert</Link>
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
        .marrakech-destination-page {
          --marrakech-destination-ink: #202a23;
          --marrakech-destination-muted: #525d54;
          --marrakech-destination-paper: #fbfaf6;
          --marrakech-destination-sand: #f2eee5;
          --marrakech-destination-green: #19392d;
          --marrakech-destination-gold: #e6bd79;
          --marrakech-destination-line: #e8e3d9;
          --marrakech-destination-display: var(--serif, Georgia, serif);
          background: var(--marrakech-destination-paper);
          color: var(--marrakech-destination-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .marrakech-destination-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .marrakech-destination-page .cl-hero__image {
          object-position: center 48%;
        }

        .marrakech-destination-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .marrakech-destination-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .marrakech-destination-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--marrakech-destination-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .marrakech-destination-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .marrakech-destination-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .marrakech-destination-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--marrakech-destination-gold);
        }

        .marrakech-destination-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .marrakech-destination-page .cl-button--gold {
          background: var(--marrakech-destination-gold);
          border-color: var(--marrakech-destination-gold);
          color: var(--marrakech-destination-ink);
        }

        .marrakech-destination-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--marrakech-destination-ink);
        }

        .marrakech-destination-page .cl-button--dark {
          background: var(--marrakech-destination-green);
          color: #fff;
        }

        .marrakech-destination-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--marrakech-destination-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .marrakech-destination-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .marrakech-destination-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .marrakech-destination-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--marrakech-destination-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .marrakech-destination-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--marrakech-destination-line);
        }

        .marrakech-destination-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--marrakech-destination-sand);
        }

        .marrakech-destination-page .cl-dark-band {
          background: var(--marrakech-destination-green);
        }

        .marrakech-destination-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .marrakech-destination-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .marrakech-destination-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .marrakech-destination-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .marrakech-destination-page .marrakech-destination-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .marrakech-destination-page .cl-hero {
            min-height: 580px;
          }

          .marrakech-destination-page .cl-hero__image {
            object-position: 56% center;
          }

          .marrakech-destination-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .marrakech-destination-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .marrakech-destination-page .cl-hero__meta {
            margin-top: 26px;
          }

          .marrakech-destination-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .marrakech-destination-page #marrakech-tours {
          scroll-margin-top: 96px;
        }

        /* TOUR CARDS */

        .marrakech-destination-page .marrakech-destination-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .marrakech-destination-page .marrakech-destination-page__card {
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

        .marrakech-destination-page .marrakech-destination-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .marrakech-destination-page .marrakech-destination-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .marrakech-destination-page .marrakech-destination-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .marrakech-destination-page .marrakech-destination-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .marrakech-destination-page .marrakech-destination-page__card:hover .marrakech-destination-page__card-image img {
          transform: scale(1.055);
        }

        .marrakech-destination-page .marrakech-destination-page__card-badge {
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

        .marrakech-destination-page .marrakech-destination-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .marrakech-destination-page .marrakech-destination-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .marrakech-destination-page .marrakech-destination-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .marrakech-destination-page .marrakech-destination-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .marrakech-destination-page .marrakech-destination-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .marrakech-destination-page .marrakech-destination-page__card-included {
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

        .marrakech-destination-page .marrakech-destination-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .marrakech-destination-page .marrakech-destination-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .marrakech-destination-page .marrakech-destination-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .marrakech-destination-page .marrakech-destination-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .marrakech-destination-page .marrakech-destination-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .marrakech-destination-page .marrakech-destination-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .marrakech-destination-page .marrakech-destination-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .marrakech-destination-page .marrakech-destination-page__card-contact {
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

        .marrakech-destination-page .marrakech-destination-page__card-contact:hover {
          background: #e1eee2;
        }

        .marrakech-destination-page .marrakech-destination-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .marrakech-destination-page .marrakech-destination-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--marrakech-destination-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .marrakech-destination-page .marrakech-destination-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .marrakech-destination-page .marrakech-destination-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .marrakech-destination-page .marrakech-destination-page__card-bottom {
          flex-wrap: wrap;
        }

        .marrakech-destination-page .marrakech-destination-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .marrakech-destination-page .marrakech-destination-page__card-actions {
          flex-wrap: wrap;
        }

        .marrakech-destination-page .marrakech-destination-page__region-badge {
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

        .marrakech-destination-page .marrakech-destination-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .marrakech-destination-page .marrakech-destination-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--marrakech-destination-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .marrakech-destination-page .marrakech-destination-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .marrakech-destination-page .marrakech-destination-page__region-content p {
          margin: 0 0 17px;
          color: var(--marrakech-destination-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .marrakech-destination-page .marrakech-destination-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .marrakech-destination-page :is(.marrakech-destination-page__region-link, .marrakech-destination-page__region-content h3 a):hover {
          color: var(--marrakech-destination-green);
          text-decoration: underline;
        }

        .marrakech-destination-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .marrakech-destination-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .marrakech-destination-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .marrakech-destination-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .marrakech-destination-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .marrakech-destination-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .marrakech-destination-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .marrakech-destination-page :is(.marrakech-destination-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .marrakech-destination-page :is(.marrakech-destination-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .marrakech-destination-page .marrakech-destination-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .marrakech-destination-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marrakech-destination-page .cl-button,
          .marrakech-destination-page .marrakech-destination-page__card:hover,
          .marrakech-destination-page .marrakech-destination-page__card:hover .marrakech-destination-page__card-image img,
          .marrakech-destination-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
