import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Atlas Mountains Singletrack MTB | Morocco Trail Guide",
  description:
    "Discover natural singletrack in Morocco's Atlas Mountains. Explore riding areas around Imlil, Azzaden and Ouirgane, view trail photos and find guided MTB tours.",
  alternates: { canonical: "/singletrack-mtb-atlas-mountains" },
  openGraph: {
    title: "Singletrack Mountain Biking in Morocco's Atlas Mountains",
    description:
      "A guide to Atlas singletrack, example mountain routes, trail photos and guided MTB tours around Imlil, Azzaden and Ouirgane.",
    url: "https://mountain-bike-morocco.com/singletrack-mtb-atlas-mountains",
    siteName: "Mountain Bike Morocco",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/singletrack-mtb-atlas-mountains.jpg",
        alt: "Mountain bikers riding a natural singletrack trail in Morocco's Atlas Mountains",
      },
    ],
  },
};

const routes = [
  {
    number: "01",
    title: "Oukaimeden to Imlil via Tizi Addi",
    area: "Oukaimeden · Tachedirt · Imlil",
    distance: "About 34 km",
    climbing: "About 650 m climbing",
    image: "/images/mountain-biking-atlas-mountains-morocco.jpg",
    alt: "Riders on a rocky singletrack above an Atlas mountain valley",
    description:
      "A high-mountain stage that links the Oukaimeden area with Imlil by way of Tizi Addi and the Tachedirt Valley. Expect rocky trail, exposed mountain scenery and a final climb before the descent into Imlil. The route and rideable sections depend on trail conditions and the group's experience.",
  },
  {
    number: "02",
    title: "Tizi Tzikerte and the Azzaden Valley",
    area: "Imlil · Tizi Tzikerte · Azzaden",
    distance: "About 28 km",
    climbing: "About 700 m climbing",
    image: "/images/enduro-morrocco-cycling-tour.jpg",
    alt: "Mountain bikers crossing a trail in the High Atlas",
    description:
      "A remote mountain crossing with rough singletrack on the descent into the Azzaden Valley. Some sections may involve walking or hike-a-bike, so this route is best planned with a guide who can assess the group's skills, weather and current trail conditions.",
  },
  {
    number: "03",
    title: "Ouirgane to the Amizmiz Valley",
    area: "Ouirgane · mountain villages · Amizmiz",
    distance: "About 35 km",
    climbing: "About 550 m climbing",
    image: "/images/atlas-mountains-enduro-biking-tour-3-day.jpg",
    alt: "A mountain biker riding a natural trail through the Atlas foothills",
    description:
      "A village-to-village ride through the western High Atlas foothills. Natural singletrack, rocky connectors and a more technical gorge section make this a varied stage, with the exact line selected to suit the riders and conditions on the day.",
  },
];

const gallery = [
  {
    src: "/images/singletrack-mtb-atlas-mountains.jpg",
    alt: "Mountain bikers riding a rocky singletrack in the Atlas Mountains",
    caption: "Natural trail above an Atlas valley",
  },
  {
    src: "/images/atlas-mountains-enduro-biking-tour.jpg",
    alt: "Mountain biker descending a natural trail above an Atlas valley",
    caption: "A descent through the High Atlas",
  },
  {
    src: "/images/mountain-biking-atlas-mountains.jpg",
    alt: "Mountain bikers following a narrow path across the Atlas Mountains",
    caption: "A narrow track above the valley",
  },
  {
    src: "/images/atlas-mountains-singletrack.jpg",
    alt: "A group of mountain bikers on an Atlas trail",
    caption: "Open terrain and long mountain views",
  },
  {
    src: "/images/singletarck-mtb-morocco.jpg",
    alt: "Mountain biker following a narrow singletrack in Morocco",
    caption: "A narrow trail through the mountain scrub",
  },
  {
    src: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    alt: "A rider following a wooded mountain trail in the Atlas",
    caption: "Singletrack between mountain villages",
  },
];

const tours = [
  {
    category: "MOUNTAIN BIKE",
    title: "Atlas Singletrack MTB Tour",
    duration: "6 days",
    level: "Intermediate to advanced",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    description:
      "Ride Atlas singletrack around Imlil, Azzaden and Ouirgane on a private six-day guided mountain bike journey.",
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
  {
    category: "MOUNTAIN BIKE",
    title: "Epic Atlas Singletrack Tour",
    duration: "8 days",
    level: "Advanced",
    image: "/images/atlas-mountains-enduro-biking-tour.jpg",
    description:
      "Explore remote Atlas valleys, natural singletrack and technical descents on an extended eight-day MTB adventure.",
    href: "/cycling-trips/trip/epic-singletrack-atlas-mountains-8-day",
  },
  {
    category: "ENDURO MTB",
    title: "Atlas Enduro MTB Tour",
    duration: "5 days",
    level: "Intermediate to advanced",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    description:
      "Ride technical Atlas trails and rewarding descents on a guided enduro trip planned around your group's ability.",
    href: "/cycling-trips/trip/atlas-enduro-mtb-tour-5-day",
  },
];

const faqs = [
  {
    question: "What is singletrack mountain biking in Morocco like?",
    answer:
      "Atlas singletrack is a mix of natural mountain paths, rocky traverses, village trails and descents. Trail width, surface and technical difficulty change by area and altitude. Routes should be selected for the group and checked against current conditions.",
  },
  {
    question: "Where can I ride singletrack in the Atlas Mountains?",
    answer:
      "Guided routes can explore areas around Imlil, Tachedirt, Azzaden, Ouirgane and Amizmiz. These are examples of riding areas, not a promise that every trail is open or suitable on every date. Your guide can confirm the route after checking conditions and rider ability.",
  },
  {
    question: "Do I need previous mountain-bike experience?",
    answer:
      "For natural singletrack, you should be comfortable riding off-road and controlling your bike on uneven surfaces. More technical descents require stronger handling skills. Tell us about your experience before the route is planned so the technical level can be discussed honestly.",
  },
  {
    question: "Are the routes suitable for beginners?",
    answer:
      "Some Atlas tracks may suit confident beginners, but technical singletrack is not automatically beginner-friendly. A guide can discuss less technical alternatives, shorter stages and whether a particular route suits your group.",
  },
  {
    question: "How far and how much climbing will we ride each day?",
    answer:
      "Distance and climbing depend on the selected route. The route examples on this page show approximate figures from sample tour stages. Final distances can change with weather, access, trail conditions and group pace; confirm the day-by-day plan before booking.",
  },
  {
    question: "When is a good time to ride Atlas singletrack?",
    answer:
      "Spring and autumn are often comfortable periods for riding, but conditions vary by altitude and year. Higher areas can be cold or snowy in winter, and lower valleys can be hot in summer. Check the forecast and route conditions for your travel dates.",
  },
  {
    question: "Can I bring my own bike or arrange a rental?",
    answer:
      "You can discuss both options when enquiring. Confirm the bike type, suspension setup, tyres, brakes, spare parts and transport arrangements for the specific trails and tour you choose.",
  },
  {
    question: "Can I book a private singletrack tour?",
    answer:
      "Yes. Share your preferred dates, group size, riding experience and the kind of trails you enjoy. The team can discuss an itinerary and support plan around those details.",
  },
];

export default function SingletrackMtbAtlasMountainsPage() {
  return (
    <main className="cycling-listing singletrack-page">
      <section className="cl-hero">
        <img
          className="cl-hero__image"
          src="/images/mountain-biking-atlas-mountains-morocco 2.jpg"
          alt="Mountain bikers riding singletrack in Morocco's Atlas Mountains"
          fetchPriority="high"
        />
        <div className="cl-hero__shade" />
        <div className="cl-wrap cl-hero__content">
          <p className="cl-eyebrow">SINGLETRACK MTB · HIGH ATLAS · MOROCCO</p>
          <h1>Singletrack Mountain Biking in the Atlas Mountains</h1>
          <p className="cl-hero__intro">
            Ride natural mountain trails through the High Atlas, linking rocky
            descents, remote valleys and Amazigh villages. Explore sample
            singletrack areas, see the terrain and find guided MTB tours that
            can be planned around your riding experience.
          </p>
          <div className="cl-actions">
            <Link className="cl-button cl-button--gold" href="#atlas-singletrack-tours">
              Explore Singletrack Tours
            </Link>
            <Link className="cl-button cl-button--outline" href="#singletrack-routes">
              See Atlas Trail Areas
            </Link>
          </div>
          <div className="cl-hero__meta">
            <span>NATURAL HIGH ATLAS TRAILS</span>
            <span>GUIDED MTB OPTIONS</span>
            <span>PRIVATE ROUTE PLANNING</span>
          </div>
        </div>
      </section>

      <section className="cl-intro cl-wrap">
        <div className="cl-intro__heading">
          <p className="cl-eyebrow cl-eyebrow--dark">SINGLETRACK IN MOROCCO</p>
          <h2>Ride the trails that connect the Atlas Mountains.</h2>
        </div>
        <div className="cl-intro__copy">
          <p>
            Singletrack in Morocco's Atlas Mountains follows the shape of the
            terrain. Narrow paths cross hillsides, connect mountain villages
            and drop into valleys, with surfaces that can change from firm dirt
            to loose rock and uneven stone. The experience is less about a
            purpose-built trail network and more about reading the landscape
            with a local guide.
          </p>
          <p>
            Around Imlil and the Toubkal region, rides can combine high
            viewpoints, village paths and technical descents. In Azzaden and
            Ouirgane, routes may pass through cultivated valleys and remote
            settlements. The character of each ride depends on altitude,
            weather, trail access and the line selected for your group.
          </p>
          <p>
            Be ready to share paths with local people and other trail users.
            Some sections may be too steep or rough to ride and require
            walking. A responsible route plan respects homes, fields, livestock
            and local trail conditions while giving riders a memorable day in
            the mountains.
          </p>
          <Link className="cl-text-link" href="/cycling-trips/mtb">
            Browse all MTB tours <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="cl-regions singletrack-routes" id="singletrack-routes">
        <div className="cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">TRAIL STAGES · HIGH ATLAS</p>
              <h2>Example Atlas routes</h2>
            </div>
            <p>
              These route examples are drawn from sample tour stages. Distances
              and climbing are approximate; guides confirm the rideable route
              for your group and dates.
            </p>
          </div>
          <div className="cl-region-grid singletrack-route-grid">
            {routes.map((route) => (
              <article className="singletrack-route-card" key={route.title}>
                <div className="singletrack-route-card__image">
                  <img src={route.image} alt={route.alt} loading="lazy" />
                  <span className="singletrack-route-card__number">{route.number}</span>
                  <span className="singletrack-route-card__area">{route.area}</span>
                </div>
                <div className="singletrack-route-card__body">
                  <p className="singletrack-route-card__eyebrow">NATURAL SINGLETRACK · ATLAS</p>
                  <h3>{route.title}</h3>
                  <div className="singletrack-route-card__stats">
                    <div><span>Distance</span><strong>{route.distance}</strong></div>
                    <div><span>Ascent</span><strong>{route.climbing}</strong></div>
                  </div>
                  <p>{route.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="singletrack-gallery-section" aria-labelledby="singletrack-gallery-title">
        <div className="cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">SINGLETRACK · IN THE FIELD</p>
              <h2 id="singletrack-gallery-title">A look at singletrack in Morocco</h2>
            </div>
            <p>
              Rocky paths, open ridgelines and village trails give each Atlas
              ride its own character.
            </p>
          </div>
          <div className="singletrack-gallery">
            {gallery.map((image, index) => (
              <figure className={`singletrack-gallery__item singletrack-gallery__item--${index + 1}`} key={image.src}>
                <img src={image.src} alt={image.alt} loading="lazy" />
                <figcaption>
                  <span>0{index + 1}</span>
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="cl-tours" id="atlas-singletrack-tours">
        <div className="cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">GUIDED ATLAS MTB TRIPS</p>
              <h2>Find a mountain bike tour in the Atlas</h2>
            </div>
            <p>
              Choose a dedicated singletrack trip or compare it with a longer
              Atlas or enduro adventure. Tour details and riding plans are
              listed on each page.
            </p>
          </div>
          <div className="cycling-home__tour-grid">
            {tours.map((tour) => (
              <article className="cycling-home__tour-card english-tour-card" key={tour.href}>
                <Link className="cycling-home__tour-image" href={tour.href} data-bike-type="mtb">
                  <img src={tour.image} alt={tour.title} loading="lazy" />
                  <span className="cycling-home__tour-badge">{tour.category}</span>
                  <span className="cycling-home__tour-local">Local Guides</span>
                </Link>
                <div className="cycling-home__tour-content">
                  <h3><Link href={tour.href}>{tour.title}</Link></h3>
                  <p>{tour.description}</p>
                  <div className="cycling-home__tour-included">
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="m5 10 3.2 3.2L15 6.8" />
                    </svg>
                    <span>Guided Cycling Experience</span>
                  </div>
                  <div className="cycling-home__tour-bottom">
                    <div className="cycling-home__tour-info">
                      <span className="cycling-home__tour-info-label">TOUR LEVEL</span>
                      <strong>{tour.level}</strong>
                      <span className="cycling-home__tour-info-duration">{tour.duration}</span>
                    </div>
                    <div className="cycling-home__tour-actions">
                      <Link className="cycling-home__tour-contact" href="/contact" aria-label={`Contact us about ${tour.title}`}>
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                          <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
                        </svg>
                      </Link>
                      <Link className="cycling-home__tour-view" href={tour.href}>
                        <span>View Tour</span>
                        <span className="cycling-home__tour-arrow" aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cl-dark-band">
        <div className="cl-wrap cl-dark-band__inner">
          <div>
            <p className="cl-eyebrow">PLAN A TRAIL-FOCUSED TRIP</p>
            <h2>Choose your trails around the way you ride.</h2>
          </div>
          <div>
            <p>
              Share the trails you enjoy, your off-road experience, preferred
              daily pace and travel dates. The team can discuss route options,
              bike arrangements and support before you decide on a tour.
            </p>
            <Link
              className="cl-button cl-button--gold"
              href={{ pathname: "/contact", query: { tour: "Atlas Singletrack MTB", request: "booking" } }}
            >
              Ask about Atlas singletrack
            </Link>
          </div>
        </div>
      </section>

      <section className="cl-faq" id="singletrack-faqs">
        <div className="cl-wrap cl-faq__inner">
          <div className="cl-faq__intro">
            <p className="cl-eyebrow cl-eyebrow--dark">PLAN YOUR RIDE</p>
            <h2>Singletrack in the Atlas: FAQs</h2>
            <p>
              Answers to common questions about Atlas trails, riding experience,
              route planning and guided singletrack tours.
            </p>
            <Link className="cl-text-link" href="/contact">
              Ask us about a route <span aria-hidden="true">↗</span>
            </Link>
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
        <img src="/images/singletrack-cycling-morocco.jpg" alt="Singletrack ride in Morocco's High Atlas" loading="lazy" />
        <div className="cl-final-cta__overlay" />
        <div className="cl-wrap cl-final-cta__content">
          <p className="cl-eyebrow">YOUR NEXT ATLAS MTB ADVENTURE</p>
          <h2>Ready to ride Morocco's singletrack?</h2>
          <p>
            Tell us about your group, dates and riding level. We can help you
            find an Atlas mountain bike tour with trails suited to your trip.
          </p>
          <div className="cl-actions">
            <Link className="cl-button cl-button--gold" href="/contact?tour=Atlas%20Singletrack%20MTB&request=booking">
              Plan your ride
            </Link>
            <Link className="cl-button cl-button--outline" href="/cycling-trips/mtb">
              View all MTB tours
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .singletrack-page .singletrack-routes { padding-block: 88px; }
        .singletrack-page .singletrack-routes { background: #f3f0e9; }
        .singletrack-page .singletrack-route-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; align-items: stretch; }
        .singletrack-page .singletrack-route-card { display: flex; min-width: 0; flex-direction: column; overflow: hidden; border: 1px solid #e5dfd3; border-radius: 14px; background: #fff; box-shadow: 0 4px 18px rgba(29, 39, 31, .06); }
        .singletrack-page .singletrack-route-card__image { position: relative; height: 235px; overflow: hidden; background: #d9d4c8; }
        .singletrack-page .singletrack-route-card__image::after { position: absolute; inset: 35% 0 0; background: linear-gradient(180deg, transparent, rgba(12, 24, 18, .64)); content: ""; }
        .singletrack-page .singletrack-route-card__image img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
        .singletrack-page .singletrack-route-card:hover .singletrack-route-card__image img { transform: scale(1.035); }
        .singletrack-page .singletrack-route-card__number { position: absolute; z-index: 1; top: 14px; left: 14px; display: grid; width: 36px; height: 36px; place-items: center; border: 1px solid rgba(255,255,255,.65); border-radius: 50%; background: rgba(23, 49, 38, .86); color: #fff; font-size: 11px; font-weight: 700; }
        .singletrack-page .singletrack-route-card__area { position: absolute; z-index: 1; right: 16px; bottom: 15px; left: 16px; color: #fff; font-size: 11px; font-weight: 700; letter-spacing: .11em; text-transform: uppercase; }
        .singletrack-page .singletrack-route-card__body { display: flex; flex: 1; flex-direction: column; padding: 22px 22px 24px; }
        .singletrack-page .singletrack-route-card__eyebrow { margin: 0 0 9px; color: #9a7446; font-size: 9px; font-weight: 800; letter-spacing: .13em; }
        .singletrack-page .singletrack-route-card__body h3 { margin: 0 0 17px; color: #202a23; font-family: Georgia, "Times New Roman", serif; font-size: 24px; font-weight: 500; line-height: 1.22; }
        .singletrack-page .singletrack-route-card__stats { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 15px; padding-block: 13px; border-block: 1px solid #e9e4da; }
        .singletrack-page .singletrack-route-card__stats div { display: flex; flex-direction: column; gap: 5px; }
        .singletrack-page .singletrack-route-card__stats span { color: #89877e; font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
        .singletrack-page .singletrack-route-card__stats strong { color: #294432; font-size: 13px; font-weight: 750; line-height: 1.4; }
        .singletrack-page .singletrack-route-card__body > p:last-child { margin: 0; color: #687168; font-size: 14px; line-height: 1.75; }
        .singletrack-page .singletrack-gallery-section { padding-block: 88px 100px; background: #fff; }
        .singletrack-page .singletrack-gallery { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); grid-template-rows: repeat(3, 230px); gap: 12px; }
        .singletrack-page .singletrack-gallery__item { display: grid; grid-template-rows: minmax(0, 1fr) auto; min-width: 0; min-height: 0; margin: 0; overflow: hidden; background: #fff; }
        .singletrack-page .singletrack-gallery__item img { display: block; width: 100%; height: 100%; min-height: 0; object-fit: cover; transition: transform .45s ease; }
        .singletrack-page .singletrack-gallery__item--1 { grid-column: 1 / span 8; grid-row: 1 / span 2; }
        .singletrack-page .singletrack-gallery__item--2 { grid-column: 9 / span 4; grid-row: 1; }
        .singletrack-page .singletrack-gallery__item--3 { grid-column: 9 / span 4; grid-row: 2; }
        .singletrack-page .singletrack-gallery__item--4 { grid-column: 1 / span 4; grid-row: 3; }
        .singletrack-page .singletrack-gallery__item--5 { grid-column: 5 / span 4; grid-row: 3; }
        .singletrack-page .singletrack-gallery__item--6 { grid-column: 9 / span 4; grid-row: 3; }
        .singletrack-page .singletrack-gallery__item:hover img { transform: scale(1.035); }
        .singletrack-page .singletrack-gallery__item figcaption { display: flex; align-items: center; gap: 10px; min-height: 39px; padding: 8px 11px; border-top: 1px solid #ece8df; color: #566057; font-size: 12px; line-height: 1.35; }
        .singletrack-page .singletrack-gallery__item figcaption span { color: #9a7b47; font-size: 10px; font-weight: 700; letter-spacing: .08em; }
        .singletrack-page .cycling-home__tour-grid { margin-top: 0; }
        .singletrack-page .cl-final-cta__content > p:not(.cl-eyebrow) { max-width: 650px; }
        @media (max-width: 900px) {
          .singletrack-page .singletrack-route-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .singletrack-page .singletrack-gallery { grid-template-columns: repeat(6, minmax(0, 1fr)); grid-template-rows: repeat(5, 190px); }
          .singletrack-page .singletrack-gallery__item--1 { grid-column: 1 / span 6; grid-row: 1 / span 2; }
          .singletrack-page .singletrack-gallery__item--2 { grid-column: 1 / span 3; grid-row: 3; }
          .singletrack-page .singletrack-gallery__item--3 { grid-column: 4 / span 3; grid-row: 3; }
          .singletrack-page .singletrack-gallery__item--4 { grid-column: 1 / span 3; grid-row: 4; }
          .singletrack-page .singletrack-gallery__item--5 { grid-column: 4 / span 3; grid-row: 4; }
          .singletrack-page .singletrack-gallery__item--6 { grid-column: 1 / span 6; grid-row: 5; }
        }
        @media (max-width: 620px) {
          .singletrack-page .singletrack-route-grid { grid-template-columns: 1fr; }
          .singletrack-page .singletrack-route-card__image { height: 230px; }
          .singletrack-page .singletrack-gallery { grid-template-columns: 1fr; grid-template-rows: none; }
          .singletrack-page .singletrack-gallery__item--1,
          .singletrack-page .singletrack-gallery__item--2,
          .singletrack-page .singletrack-gallery__item--3,
          .singletrack-page .singletrack-gallery__item--4,
          .singletrack-page .singletrack-gallery__item--5,
          .singletrack-page .singletrack-gallery__item--6 { grid-column: auto; grid-row: auto; }
          .singletrack-page .singletrack-gallery__item img { aspect-ratio: 1.45 / 1; }
          .singletrack-page .singletrack-routes,
          .singletrack-page .singletrack-gallery-section { padding-block: 64px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .singletrack-page .singletrack-gallery__item img,
          .singletrack-page .singletrack-route-card__image img { transition: none; }
        }
      `}</style>
    </main>
  );
}
