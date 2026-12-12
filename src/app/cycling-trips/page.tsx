import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guided Cycling Tours in Morocco",
  description:
    "Explore cycling tours in Morocco, from Atlas Mountain bike trails and electric-assisted adventures to gravel tracks, road climbs, family rides and private…",
  alternates: {
    canonical: "/cycling-trips",
    languages: { en: "/cycling-trips", es: "/es/cycling-trips" },
  },
};

type CyclingCategory = {
  number: string;
  label: string;
  title: string;
  description: string;
  image: string;
  href: string;
  linkText: string;
};

const cyclingCategories: CyclingCategory[] = [
  {
    number: "01",
    label: "TRAILS & SINGLETRACK",
    title: "Mountain Bike Tours",
    description:
      "Explore Morocco's mountain trails, rocky paths and Atlas singletrack with routes shaped around your riding experience. Choose a shorter trail day or a multi-day journey through valleys and mountain villages, with difficulty, elevation and support discussed before the trip is confirmed.",
    image: "/images/mountain-bike-morocco-hero.jpg",
    href: "/cycling-trips/mtb",
    linkText: "Explore MTB tours",
  },
  {
    number: "02",
    label: "ELECTRIC-ASSISTED RIDING",
    title: "E-MTB Tours",
    description:
      "Ride mountain tracks and scenic valleys with electric assistance on the climbs. E-MTB routes need practical planning for battery range, charging, elevation, trail conditions and the riding level of the group, so each stage is matched to the proposed itinerary.",
    image: "/images/eBike-tour-atlas-mountains-morocco.jpg",
    href: "/cycling-trips/e-mtb",
    linkText: "Explore E-MTB tours",
  },
  {
    number: "03",
    label: "QUIET ROADS & MIXED SURFACES",
    title: "Gravel Cycling Tours",
    description:
      "Discover rural lanes, mountain roads and selected unpaved tracks across changing Moroccan landscapes. Routes can range from a ride near Marrakech to a longer journey, with surface, tyre choice, daily distance, water stops and transfers considered in the plan.",
    image: "/images/gravel-adventure-bike-morocco.jpg",
    href: "/cycling-trips/gravel",
    linkText: "Explore gravel tours",
  },
  {
    number: "04",
    label: "CLIMBS & OPEN ROADS",
    title: "Road Cycling Tours",
    description:
      "Ride scenic roads, rolling countryside and rewarding mountain passes in Morocco. Compare day rides and multi-day road journeys around your fitness, preferred pace, climbing goals and the distances you want to cover, with road conditions and support discussed in advance.",
    image: "/images/road-cycling-tour-morocco.jpg",
    href: "/cycling-trips/road",
    linkText: "Explore road tours",
  },
  {
    number: "05",
    label: "COMFORT & LOCAL EXPERIENCES",
    title: "Luxury Cycling Holidays",
    description:
      "Combine days on the bike with carefully considered accommodation, regional transfers and time to experience Morocco beyond the route. Discuss your preferred riding style, comfort level, cultural interests and the services you want included before confirming a private or multi-day itinerary.",
    image: "/images/morocco-luxury-bike-tour.jpg",
    href: "/cycling-trips/luxury",
    linkText: "Explore luxury tours",
  },
  {
    number: "06",
    label: "RIDE TOGETHER",
    title: "Family MTB Tours",
    description:
      "Plan a family ride around the ages, confidence and experience of everyone taking part. Suitable routes, manageable stages, breaks and non-riding time can be considered so the trip balances time outdoors with comfort, flexibility and the landscapes along the way.",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/family-mtb",
    linkText: "Explore family tours",
  },
  {
    number: "07",
    label: "FRIENDS, CLUBS & TEAMS",
    title: "Private Group Cycling Tours",
    description:
      "Bring friends, a club, colleagues or a mixed-ability group together for a cycling trip planned around your dates and priorities. Choose the cycling discipline, compare route ideas and discuss group size, accommodation, transfers, equipment and support before the itinerary is finalised.",
    image: "/images/group-cycling-tour-morocco.jpg",
    href: "/cycling-trips/private-groups",
    linkText: "Explore group tours",
  },
  {
    number: "08",
    label: "START IN THE RED CITY",
    title: "Cycling Tours from Marrakech",
    description:
      "Use Marrakech as a starting point for countryside rides, Agafay landscapes and journeys towards the Atlas Mountains. Choose a day ride or discuss a longer holiday, with your preferred bike type, route surface, riding time and transfers taken into account.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/cycling-trips/from-marrakech",
    linkText: "Explore Marrakech tours",
  },
];

const faqs = [
  {
    question: "Which type of cycling tour should I choose?",
    answer:
      "Start with the riding you enjoy most. MTB focuses on off-road trails, E-MTB adds electric assistance, gravel combines quieter roads and suitable unpaved tracks, and road cycling centres on paved routes and climbs. Luxury, family, private-group and Marrakech options describe the trip format or starting point. Share your experience and preferences to help narrow the choice.",
  },
  {
    question: "Are the tours suitable for different experience levels?",
    answer:
      "Experience requirements depend on the route surface, elevation, distance, weather and cycling discipline. Some day rides may suit recreational riders, while technical trails or long mountain stages can require more fitness and handling experience. Ask about the actual route before making a booking decision.",
  },
  {
    question: "Can I choose a day tour or a multi-day holiday?",
    answer:
      "Options vary by category and itinerary. Some rides are designed as day trips, while others can span several days or be tailored for a private group. Duration, route stages, accommodation and transfers should be confirmed for the specific tour you choose.",
  },
  {
    question: "Can a tour be tailored for my group?",
    answer:
      "You can enquire about private or customised arrangements. Include your dates, group size, cycling style, experience, preferred daily distance and accommodation expectations so the route and practical arrangements can be considered against your needs.",
  },
  {
    question: "What should I confirm before booking?",
    answer:
      "Confirm the itinerary, riding distance, elevation, route surface, difficulty, equipment, transfers, accommodation, support services, inclusions and any additional costs. Conditions and availability can vary by season and region, so treat a trip as confirmed only once the details have been agreed.",
  },
];

const cyclingRegions = [
  {
    href: "/destinations/atlas-mountains",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    alt: "Cycling in the Atlas Mountains",
    title: "Atlas Mountains",
    description: "Mountain scenery, climbs, rural tracks and routes linking valleys and villages.",
  },
  {
    href: "/destinations/marrakech",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    alt: "Cycling route beginning near Marrakech",
    title: "Marrakech & Foothills",
    description: "A practical base for countryside rides, day trips and journeys towards the mountains.",
  },
  {
    href: "/destinations/sahara-desert",
    image: "/images/atlas-to-desert-biking-tour.jpg",
    alt: "Open landscapes on a cycling route through southern Morocco",
    title: "Southern Morocco",
    description: "Open horizons and longer journeys that require careful planning for heat, water and transfers.",
  },
  {
    href: "/destinations/atlantic-coast",
    image: "/images/atlantic-coast-cycling-tour-morocco.jpg",
    alt: "Cycling landscapes along Morocco's Atlantic coast",
    title: "Atlantic Coast",
    description: "Coastal countryside and open routes where wind, surfaces and season help shape the ride.",
  },
];

function CyclingCategoryCard({ category }: { category: CyclingCategory }) {
  return (
    <article className="cycling-directory__card">
      <Link href={category.href} className="cycling-directory__card-image">
        <img src={category.image} alt={category.title} loading="lazy" />
        <span className="cycling-directory__card-badge">{category.label}</span>
        <span className="cycling-directory__card-local">Morocco</span>
      </Link>
      <div className="cycling-directory__card-content">
        <h3><Link href={category.href}>{category.title}</Link></h3>
        <p>{category.description}</p>
        <div className="cycling-directory__card-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>Cycling holidays in Morocco</span>
        </div>
        <div className="cycling-directory__card-bottom">
          <div className="cycling-directory__card-actions">
            <Link
              className="cycling-directory__card-contact"
              href={`/contact?request=cycling-tour-planning&category=${encodeURIComponent(category.title)}`}
              aria-label={`Enquire about ${category.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>
            <Link className="cycling-directory__card-view" href={category.href}>
              <span>{category.linkText}</span>
              <span className="cycling-directory__card-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function AllCyclingToursPage() {
  return (
    <>
      <main className="cycling-listing all-cycling-tours-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/mountain-bike-morocco-hero.jpg"
            alt="Cycling through Morocco's Atlas Mountains"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />
          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">CYCLING HOLIDAYS · MOROCCO</p>
            <h1>Find Your Cycling Tour in Morocco</h1>
            <p className="cl-hero__intro">
              From Atlas Mountain trails and electric-assisted climbs to quiet
              gravel tracks, open roads and private cycling holidays, discover
              different ways to experience Morocco by bike. Choose the riding
              style that fits your interests, experience and available time.
            </p>
            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href="/contact?request=cycling-tour-planning"
              >
                Plan Your Cycling Holiday
              </Link>
              <Link
                className="cl-button cl-button--outline"
                href="#cycling-styles"
              >
                Explore Cycling Styles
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
            <p className="cl-eyebrow cl-eyebrow--dark">CHOOSE HOW YOU RIDE</p>
            <h2>One country, many ways to explore it by bike.</h2>
          </div>
          <div className="cl-intro__copy">
            <p>
              Morocco's riding landscapes range from mountain valleys and rocky
              trails to rural roads, open southern terrain and the Atlantic
              coast. The best way to explore depends on the bike you prefer,
              the terrain you enjoy and the amount of time you have. Our cycling
              categories help you compare different styles before looking at
              individual routes and itineraries.
            </p>
            <p>
              Every trip should be planned with realistic distances, elevation,
              road or trail conditions, seasonal weather and support in mind.
              For multi-day holidays, transfers, accommodation, equipment and
              recovery time also affect the experience. Use the categories
              below to find an appropriate starting point, then enquire about
              the details of the tour that interests you.
            </p>
            <Link className="cl-text-link" href="/destinations">
              Explore cycling destinations <span aria-hidden="true">↗</span>
            </Link>
            <Link className="cl-text-link annual-planning-link" href="/morocco-cycling-holidays-2027-2028">
              Plan a 2027/28 cycling holiday <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="cycling-styles">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  EXPLORE YOUR OPTIONS
                </p>
                <h2>Find the cycling experience that fits your trip.</h2>
              </div>
              <p>
                Browse by cycling discipline or by the way you want to travel.
                Each category has its own routes, practical considerations and
                trip formats to explore.
              </p>
            </div>

            <div className="cycling-directory__card-grid">
              {cyclingCategories.map((category) => (
                <CyclingCategoryCard category={category} key={category.href} />
              ))}
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">YOUR BIKE. YOUR PACE. YOUR MOROCCO.</p>
              <h2>Choose a route around the experience you want.</h2>
            </div>
            <div>
              <p>
                The right trip is about more than the region or the distance.
                Bike type, riding confidence, surface, climbing, daily effort
                and time for stops all make a difference. If you are unsure
                which category fits, tell us what you like riding and the kind
                of holiday you have in mind so the options can be discussed.
              </p>
              <Link
                className="cl-button cl-button--gold"
                href="/contact?request=cycling-tour-planning"
              >
                Help Me Choose a Tour
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">DISCOVER MOROCCO</p>
              <h2>Explore the places you can ride.</h2>
            </div>
            <p>
              The Atlas Mountains, Marrakech foothills, southern landscapes and
              Atlantic coast each offer a different setting. Explore the
              destinations to compare landscapes and consider what suits your
              preferred cycling style.
            </p>
          </div>

          <div className="cycling-directory__card-grid">
            {cyclingRegions.map((region) => (
              <article className="cycling-directory__card" key={region.href}>
                <Link href={region.href} className="cycling-directory__card-image">
                  <img src={region.image} alt={region.alt} loading="lazy" />
                  <span className="cycling-directory__region-badge">Cycling destination</span>
                </Link>
                <div className="cycling-directory__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.description}</p>
                  <Link className="cycling-directory__region-link" href={region.href}>
                    Explore Region <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cl-editorial">
          <div className="cl-editorial__image">
            <img
              src="/images/group-cycling-tour-morocco.jpg"
              alt="Cyclists exploring Morocco together"
              loading="lazy"
            />
          </div>
          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">PLAN WITH CONFIDENCE</p>
            <h2>A better cycling holiday starts with clear details.</h2>
            <p>
              Before choosing a trip, think about your preferred bike, usual
              riding distance, climbing experience and the type of landscape
              you want to discover. These basics help compare the different
              tour styles and identify which routes deserve a closer look.
            </p>
            <p>
              For a specific tour, confirm what the itinerary includes, how
              difficult the route is expected to be, where each stage begins
              and ends, and what support or equipment is available. The final
              plan should reflect the group, the season and the current route
              conditions.
            </p>
            <Link className="cl-button cl-button--dark" href="/about">
              Learn About Our Approach
            </Link>
          </div>
        </section>

        <section className="cl-faq">
          <div className="cl-wrap cl-faq__inner">
            <div className="cl-faq__intro">
              <p className="cl-eyebrow cl-eyebrow--dark">GOOD TO KNOW</p>
              <h2>Choosing a cycling tour in Morocco: FAQs</h2>
              <p>
                Review these general questions, then open the category that
                best fits your interests to compare individual routes and trip
                details.
              </p>
              <Link
                className="cl-text-link"
                href="/contact?request=cycling-tour-planning"
              >
                Ask us about choosing a tour{" "}
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="cl-faq-list">
              {faqs.map((faq, index) => (
                <details
                  className="cl-faq-item"
                  key={faq.question}
                  open={index === 0}
                >
                  <summary>
                    {faq.question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="cl-final-cta">
          <img
            src="/images/mountain-bike-morocco-hero.jpg"
            alt="Morocco cycling adventure in the Atlas Mountains"
            loading="lazy"
          />
          <div className="cl-final-cta__overlay" />
          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">YOUR NEXT CYCLING ADVENTURE</p>
            <h2>Ready to discover Morocco by bike?</h2>
            <p>
              Tell us when you want to travel, who is riding and what kind of
              terrain you enjoy. Start a conversation about a cycling
              experience that fits your plans.
            </p>
            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href="/contact?request=cycling-tour-planning"
              >
                Plan Your Cycling Holiday
              </Link>
              <Link
                className="cl-button cl-button--outline"
                href="/destinations"
              >
                Explore Destinations
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer cycling-listing__footer">
        <div className="page-width footer-grid">
          <div className="footer-brand">
            <Link className="brand" href="/">
              <img
                className="brand__logo"
                src="/images/mountain-bike-morocco-logo.png"
                alt="Mountain Bike Morocco"
              />
              <span>
                MOUNTAIN BIKE <em>MOROCCO</em>
              </span>
            </Link>
            <p>
              Guided mountain biking, E-MTB, gravel and road cycling
              experiences across Morocco. Discover the landscapes, trails and
              local culture at your own pace.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/cycling-trips">All Cycling Tours</Link>
            <Link href="/cycling-trips/mtb">Mountain Bike Tours</Link>
            <Link href="/cycling-trips/e-mtb">E-MTB Tours</Link>
            <Link href="/cycling-trips/gravel">Gravel Cycling</Link>
            <Link href="/cycling-trips/road">Road Cycling</Link>
            <Link href="/cycling-trips/luxury">Luxury Cycling</Link>
          </div>
          <div>
            <h3>Destinations</h3>
            <Link href="/destinations/atlas-mountains">Atlas Mountains</Link>
            <Link href="/destinations/imlil">Imlil Valley</Link>
            <Link href="/destinations/toubkal">Mount Toubkal</Link>
            <Link href="/destinations/marrakech">Marrakech</Link>
            <Link href="/destinations">All Destinations</Link>
          </div>
          <div>
            <h3>Let's Plan</h3>
            <Link href="/about">About Us</Link>
            <Link href="/journal">Journal</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/contact?request=cycling-tour-planning">
              Plan Your Trip
            </Link>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2026 Mountain Bike Morocco</span>
          <span>Morocco cycling adventures, thoughtfully planned.</span>
        </div>
      </footer>

      <style>{`
        .all-cycling-tours-page {
          --directory-ink: #202a23;
          --directory-muted: #525d54;
          --directory-paper: #fbfaf6;
          --directory-sand: #f2eee5;
          --directory-green: #19392d;
          --directory-gold: #e6bd79;
          --directory-line: #e8e3d9;
          --directory-display: var(--serif, Georgia, serif);
          background: var(--directory-paper);
          color: var(--directory-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .all-cycling-tours-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .all-cycling-tours-page .cl-hero__image {
          object-position: center 48%;
        }

        .all-cycling-tours-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .all-cycling-tours-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .all-cycling-tours-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--directory-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .all-cycling-tours-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .all-cycling-tours-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .all-cycling-tours-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--directory-gold);
        }

        .all-cycling-tours-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .all-cycling-tours-page .cl-button--gold {
          background: var(--directory-gold);
          border-color: var(--directory-gold);
          color: var(--directory-ink);
        }

        .all-cycling-tours-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--directory-ink);
        }

        .all-cycling-tours-page .cl-button--dark {
          background: var(--directory-green);
          color: #fff;
        }

        .all-cycling-tours-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--directory-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .all-cycling-tours-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .all-cycling-tours-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .all-cycling-tours-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--directory-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .all-cycling-tours-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--directory-line);
        }

        .all-cycling-tours-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--directory-sand);
        }

        .all-cycling-tours-page .cl-dark-band {
          background: var(--directory-green);
        }

        .all-cycling-tours-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .all-cycling-tours-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .all-cycling-tours-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .all-cycling-tours-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .all-cycling-tours-page .cycling-directory__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .all-cycling-tours-page .cl-hero {
            min-height: 580px;
          }

          .all-cycling-tours-page .cl-hero__image {
            object-position: 56% center;
          }

          .all-cycling-tours-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .all-cycling-tours-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .all-cycling-tours-page .cl-hero__meta {
            margin-top: 26px;
          }

          .all-cycling-tours-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .all-cycling-tours-page #cycling-styles {
          scroll-margin-top: 96px;
        }

        /* TOUR CARDS */

        .all-cycling-tours-page .cycling-directory__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .all-cycling-tours-page .cycling-directory__card {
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

        .all-cycling-tours-page .cycling-directory__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .all-cycling-tours-page .cycling-directory__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .all-cycling-tours-page .cycling-directory__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .all-cycling-tours-page .cycling-directory__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .all-cycling-tours-page .cycling-directory__card:hover .cycling-directory__card-image img {
          transform: scale(1.055);
        }

        .all-cycling-tours-page .cycling-directory__card-badge {
          position: absolute;
          z-index: 2;
          top: 14px;
          left: 14px;
          max-width: calc(100% - 125px);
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

        .all-cycling-tours-page .cycling-directory__card-local {
          position: absolute;
          z-index: 2;
          top: 14px;
          right: 14px;
          padding: 8px 11px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 4px;
          background: rgba(36, 59, 44, .94);
          color: #fff;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .07em;
          text-transform: uppercase;
        }

        .all-cycling-tours-page .cycling-directory__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .all-cycling-tours-page .cycling-directory__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .all-cycling-tours-page .cycling-directory__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .all-cycling-tours-page .cycling-directory__card-content h3 a:hover {
          color: #a66f1d;
        }

        .all-cycling-tours-page .cycling-directory__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .all-cycling-tours-page .cycling-directory__card-included {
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

        .all-cycling-tours-page .cycling-directory__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .all-cycling-tours-page .cycling-directory__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .all-cycling-tours-page .cycling-directory__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .all-cycling-tours-page .cycling-directory__card-contact {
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

        .all-cycling-tours-page .cycling-directory__card-contact:hover {
          background: #e1eee2;
        }

        .all-cycling-tours-page .cycling-directory__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .all-cycling-tours-page .cycling-directory__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--directory-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .all-cycling-tours-page .cycling-directory__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .all-cycling-tours-page .cycling-directory__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .all-cycling-tours-page .cycling-directory__card-bottom {
          flex-wrap: wrap;
        }

        .all-cycling-tours-page .cycling-directory__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .all-cycling-tours-page .cycling-directory__card-local {
          max-width: 100px;
          overflow-wrap: anywhere;
        }

        .all-cycling-tours-page .cycling-directory__card-bottom {
          min-height: 0;
        }

        .all-cycling-tours-page .cycling-directory__card-actions {
          width: 100%;
          flex-wrap: wrap;
        }

        .all-cycling-tours-page .cycling-directory__card-view {
          max-width: 100%;
          font-size: 13px;
        }

        .all-cycling-tours-page .cycling-directory__region-badge {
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

        .all-cycling-tours-page .cycling-directory__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .all-cycling-tours-page .cycling-directory__region-content h3 {
          margin: 0 0 10px;
          color: var(--directory-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .all-cycling-tours-page .cycling-directory__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .all-cycling-tours-page .cycling-directory__region-content p {
          margin: 0 0 17px;
          color: var(--directory-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .all-cycling-tours-page .cycling-directory__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .all-cycling-tours-page :is(.cycling-directory__region-link, .cycling-directory__region-content h3 a):hover {
          color: var(--directory-green);
          text-decoration: underline;
        }

        @media (max-width: 1000px) {
          .all-cycling-tours-page .cycling-directory__card-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .all-cycling-tours-page .cycling-directory__card-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .all-cycling-tours-page .cl-button:hover,
          .all-cycling-tours-page .cycling-directory__card:hover,
          .all-cycling-tours-page .cycling-directory__card:hover img {
            transform: none;
            transition: none;
          }
        }
      `}</style>
    </>
  );
}
