import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Family Mountain Bike Tours in Morocco | Atlas Cycling Holidays",
  description:
    "Discover family-friendly mountain bike tours in Morocco. Explore the Atlas Mountains, Marrakech countryside and Ouirgane Valley on cycling adventures planned around your family's ages, abilities and pace.",
  alternates: {
    canonical: "/cycling-trips/family-mtb",
  },
  openGraph: {
    title: "Family Mountain Bike Tours in Morocco | Atlas Cycling Holidays",
    description:
      "Plan a family cycling holiday in Morocco, with mountain bike adventures in the Atlas foothills, Ouirgane Valley and countryside around Marrakech.",
    url: "https://mountain-bike-morocco.com/cycling-trips/family-mtb",
    siteName: "Mountain Bike Morocco",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/group-cycling-atlas-mountains.jpg",
        alt: "Family mountain biking adventure in Morocco's Atlas Mountains",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Family Mountain Bike Tours in Morocco | Mountain Bike Morocco",
    description:
      "Explore Morocco together on family-friendly cycling adventures in the Atlas Mountains and Marrakech countryside.",
    images: ["/images/group-cycling-atlas-mountains.jpg"],
  },
};

const familyTours = [
  {
    number: "01",
    duration: "2 days",
    label: "FAMILY WEEKEND · ATLAS FOOTHILLS",
    destination: "ATLAS FOOTHILLS",
    title: "Family-Friendly Atlas MTB Weekend",
    slug: "family-friendly-atlas-mtb-weekend-2-day",
    description:
      "Spend two days discovering the Atlas foothills with a family mountain biking itinerary shaped around the ages, confidence and interests of everyone taking part. The route can focus on appropriate tracks, manageable distances and regular breaks to enjoy mountain scenery and village life. Before confirming the trip, discuss bike fit, trail surfaces, climbing, transfers and any support your family may need.",
    image: "/images/group-cycling-atlas-mountains.jpg",
  },
  {
    number: "02",
    duration: "1 day",
    label: "SHORT RIDE · FROM MARRAKECH",
    destination: "MARRAKECH COUNTRYSIDE",
    title: "Marrakech Family Mountain Bike Ride",
    slug: "marrakech-family-mountain-bike-ride-1-day",
    description:
      "Add a cycling experience to a Marrakech stay with a guided ride outside the busiest parts of the city. The programme can be discussed around your available time and the riding confidence of each family member, with a suitable route, breaks and transport arranged in advance. Share the ages and experience of the riders so the proposed terrain and duration can be considered carefully.",
    image: "/images/cycling-tour-from-marrakech.jpg",
  },
  {
    number: "03",
    duration: "2 days",
    label: "VALLEY TRACKS · VILLAGE DISCOVERY",
    destination: "OUIRGANE VALLEY",
    title: "Ouirgane Valley Family MTB Escape",
    slug: "ouirgane-valley-family-mtb-escape-2-day",
    description:
      "Explore the quieter landscapes of the western Atlas, where cultivated valleys, villages and countryside tracks provide a setting for a relaxed family adventure. A two-day trip can balance time on the bike with stops to take in the scenery and learn about local life. Route choice should reflect the group's cycling skills, the surface conditions and the pace that will make the experience enjoyable for everyone.",
    image: "/images/morocco-berber-valley.jpg",
  },
  {
    number: "04",
    duration: "3 days",
    label: "VILLAGES · SCENIC RIDING",
    destination: "ATLAS MOUNTAIN VILLAGES",
    title: "Atlas Villages and Gentle Trails",
    slug: "atlas-villages-and-gentle-trails-3-day",
    description:
      "Discover mountain foothills and rural settlements on a three-day journey that leaves room for family time as well as riding. The route can be designed around suitable tracks, realistic daily distances and places to pause rather than maximising kilometres. Discuss the youngest rider's ability, everyone else's experience, accommodation preferences and the practical arrangements needed between stages before settling on an itinerary.",
    image: "/images/Explore-Atlas-Mountains-by-bike.jpg",
  },
  {
    number: "05",
    duration: "2 days",
    label: "ELECTRIC ASSISTANCE · SHARED ADVENTURE",
    destination: "ATLAS MOUNTAINS",
    title: "Family E-Bike and MTB Adventure",
    slug: "family-e-bike-and-mtb-adventure-2-day",
    description:
      "For families with appropriate cycling experience, a mixed electric-assist and standard mountain bike experience may be worth discussing. The route must account for each rider's bike, handling skills, battery range, charging and comfort on the chosen terrain. We can help you review the options, but the final route should only be confirmed once the equipment and abilities of everyone in the group are understood.",
    image: "/images/group-ebike-tour-morocco.jpg",
  },
  {
    number: "06",
    duration: "4 days",
    label: "MULTI-DAY HOLIDAY · HIGH ATLAS",
    destination: "HIGH ATLAS MOUNTAINS",
    title: "Four-Day Family Atlas Explorer",
    slug: "four-day-family-atlas-explorer-4-day",
    description:
      "Create a longer family mountain biking holiday through selected Atlas foothill routes and rural landscapes. A four-day itinerary offers the possibility of mixing riding with recovery time, village stops and time away from the bike. Distances, elevation and trail difficulty should be chosen with the whole family in mind, with transfers, accommodation, food preferences and support arrangements discussed before travel.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
  },
  {
    number: "07",
    duration: "3 days",
    label: "COUNTRYSIDE · FLEXIBLE PACING",
    destination: "MARRAKECH COUNTRYSIDE",
    title: "Marrakech Countryside Family Cycling",
    slug: "marrakech-countryside-family-cycling-3-day",
    description:
      "Enjoy a family-friendly introduction to cycling in the countryside around Marrakech, with an itinerary tailored to the group's interests and experience. Depending on the chosen route, the ride may include rural landscapes, open views and time to pause between sections. Confirm the surface, distance, traffic exposure, start point and transfer arrangements in advance so the day or multi-day plan suits every rider.",
    image: "/images/cycling-holiday-trip-from-marrakech.jpg",
  },
  {
    number: "08",
    duration: "5 days",
    label: "PRIVATE GROUP · PERSONALISED ITINERARY",
    destination: "PRIVATE · CUSTOM ROUTE",
    title: "Private Family MTB Holiday in Morocco",
    slug: "private-family-mtb-holiday-in-morocco-5-day",
    description:
      "Plan a private five-day holiday that reflects your family's preferred pace, interests and experience on two wheels. The journey can be discussed around a suitable region, a realistic amount of riding, rest time and opportunities to discover local culture. Share group size, ages, heights for bike sizing, preferred dates and accommodation needs so practical details can be considered before the final route is agreed.",
    image: "/images/group-cycling-tour-morocco.jpg",
  },
  {
    number: "09",
    duration: "5 days",
    label: "MOUNTAIN SCENERY · FAMILY EXPLORATION",
    destination: "HIGH ATLAS MOUNTAINS",
    title: "High Atlas Family Adventure",
    slug: "high-atlas-family-adventure-5-day",
    description:
      "Experience the landscapes of the High Atlas on a five-day family trip built around suitable riding and time to explore. The area offers a varied mountain backdrop, but routes can differ considerably in surface, gradient and remoteness. A careful plan should take account of the abilities of all riders, seasonal conditions, daily distances, suitable equipment and the support required along the route.",
    image: "/images/mountain-biking-atlas-mountains-morocco.jpg",
  },
  {
    number: "10",
    duration: "7 days",
    label: "LONGER HOLIDAY · CULTURE AND CYCLING",
    destination: "MOROCCO · MULTI-REGION",
    title: "Morocco Family Cycling Week",
    slug: "morocco-family-cycling-week-7-day",
    description:
      "For families who want a longer holiday, a seven-day cycling journey can combine selected rides with time to enjoy Morocco's landscapes and culture. The route should be paced realistically, with rest or non-riding activities built in where useful. The most suitable programme depends on the ages and abilities in your group, preferred destinations, travel dates, transport arrangements and the type of accommodation you want.",
    image: "/images/women-cycling-tour-8-day.jpg",
  },
];

const destinations = [
  {
    title: "Atlas Foothills",
    text:
      "A useful area to consider for family rides through changing mountain scenery and rural landscapes. The chosen tracks should match the group's ability and account for gradients, road crossings and surface conditions.",
    image: "/images/Explore-Atlas-Mountains-bike.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Imlil and the Toubkal Region",
    text:
      "Mountain villages and dramatic views create a memorable setting around Imlil. Route selection matters here: discuss elevation, trail surfaces and the experience of each rider before choosing a ride for the family.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/destinations/imlil-toubkal",
  },
  {
    title: "Marrakech Countryside",
    text:
      "The countryside around Marrakech can work well for a shorter cycling experience during a city break. Confirm the start point, route surface, riding time, transfers and any traffic exposure before the trip.",
    image: "/images/cycling-tour-from-marrakech.jpg",
    href: "/destinations/marrakech",
  },
  {
    title: "Ouirgane and the Western Atlas",
    text:
      "Valleys, cultivated land and quiet rural scenery provide another region to consider for a family itinerary. Daily stages can be discussed around your available time and the level of challenge that suits everyone.",
    image: "/images/morocco-berber-valley.jpg",
    href: "/destinations/atlas-mountains",
  },
];

const faqs = [
  {
    question: "Are the mountain bike tours suitable for children?",
    answer:
      "Suitability depends on each child's age, height, cycling confidence and experience, as well as the route surface and difficulty. Not every mountain trail is appropriate for children. Share the ages and abilities of everyone in your family so suitable options can be discussed before a route is selected.",
  },
  {
    question: "Can the riding distance be adjusted for our family?",
    answer:
      "The itinerary should be planned around the family's abilities, available time and the terrain. Shorter riding stages, extra breaks and non-riding time can be considered when discussing the programme. Daily distances and elevation should be confirmed only after the route and conditions have been reviewed.",
  },
  {
    question: "Do we need to bring our own bikes?",
    answer:
      "You can discuss using your own bikes or arranging suitable equipment as part of the enquiry. Bike sizes, brake condition, helmet fit and the type of terrain all matter. If travelling with your own equipment, confirm transport and assembly arrangements in advance.",
  },
  {
    question: "When is a good time for family mountain biking in Morocco?",
    answer:
      "Spring and autumn are often considered for many lower and mid-altitude routes, though weather varies by region and elevation. Higher mountain areas can be cold, and exposed lower landscapes can be very hot. The best dates depend on the chosen route, the ages of the riders and the conditions expected at that time.",
  },
  {
    question: "Can we combine riding with cultural activities?",
    answer:
      "Yes, the itinerary can be discussed to leave time for village visits, scenery, local food and other activities alongside riding. The most realistic combination depends on transfer times, the length of each ride and your overall holiday duration.",
  },
  {
    question: "Can we book a private family cycling holiday?",
    answer:
      "You can enquire about a private itinerary. Share your travel dates, group size, ages, cycling experience, preferred terrain and accommodation preferences. These details help shape a realistic plan and clarify which arrangements need to be confirmed before booking.",
  },
  {
    question: "What should our family bring?",
    answer:
      "A properly fitting helmet, gloves, suitable footwear, comfortable riding clothes, sun protection and water are useful basics. Depending on the season and elevation, warm layers and a lightweight waterproof may also be needed. Request a route-specific packing list once the itinerary and equipment arrangements are clearer.",
  },
];

function FamilyTourCard({ tour }: { tour: (typeof familyTours)[number] }) {
  const href = `/cycling-trips/trip/${tour.slug}`;
  const enquiryHref = {
    pathname: "/contact",
    query: { tour: tour.title, request: "booking" },
  };
  return (
    <article className="family-mtb-page__card">
      <Link href={href} className="family-mtb-page__card-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />

        <span className="family-mtb-page__card-badge">
          {tour.label}
        </span>
      </Link>

      <div className="family-mtb-page__card-content">
        <h3>
          <Link href={href}>{tour.title}</Link>
        </h3>

        <p>{tour.description}</p>

        <div className="family-mtb-page__card-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>Family cycling · {tour.destination}</span>
        </div>

        <div className="family-mtb-page__card-bottom">
          <div className="family-mtb-page__card-info">
            <span className="family-mtb-page__card-info-label">
              LOCATION
            </span>
            <strong>{tour.destination}</strong>
            {tour.duration && (
              <span className="family-mtb-page__card-info-duration">{tour.duration}</span>
            )}
          </div>

          <div className="family-mtb-page__card-actions">
            <Link
              className="family-mtb-page__card-contact"
              href={enquiryHref}
              aria-label={`Book ${tour.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>

            <Link className="family-mtb-page__card-view" href={href}>
              <span>More Details</span>
              <span className="family-mtb-page__card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function FamilyMountainBikeToursPage() {
  return (
    <>
      <main className="cycling-listing family-mtb-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/group-cycling-atlas-mountains.jpg"
            alt="Cycling adventure in the Atlas Mountains of Morocco"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />
          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">FAMILY CYCLING · ATLAS MOUNTAINS · MOROCCO</p>
            <h1>Family Mountain Bike Tours in Morocco</h1>
            <p className="cl-hero__intro">
              Discover Morocco together on a family cycling adventure, from the
              Atlas foothills and rural valleys to guided rides near Marrakech.
              Explore options shaped around your group's experience, preferred
              pace and the kind of journey everyone wants to share.
            </p>
            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{ pathname: "/contact", query: { tour: "Family Mountain Bike Tours in Morocco", request: "booking" } }}
              >
                Plan Your Family Trip
              </Link>
              <Link className="cl-button cl-button--outline" href="#family-tours">
                Explore Family Tours
              </Link>
            </div>
            <div className="cl-hero__meta">
              <span>FAMILY-PACED OPTIONS</span>
              <span>PRIVATE ITINERARIES</span>
              <span>ROUTES DISCUSSED AROUND YOUR GROUP</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">ADVENTURE TOGETHER</p>
            <h2>Discover Morocco by bike, with room for everyone to enjoy the journey.</h2>
          </div>
          <div className="cl-intro__copy">
            <p>
              A family cycling holiday is about sharing an experience as much as
              reaching a destination. Morocco offers mountain scenery, rural
              valleys, traditional villages and countryside around Marrakech
              that can provide a memorable backdrop for time together. The right
              trip leaves space to stop, look around and enjoy the places along
              the way instead of measuring the holiday only by kilometres.
            </p>
            <p>
              Families can have very different riding levels and expectations.
              Children may need shorter stages and frequent breaks, while
              confident adults may be interested in longer rides or more varied
              terrain. We recommend sharing the ages, heights, experience and
              interests of everyone travelling so that route options, equipment
              and practical arrangements can be discussed realistically.
            </p>
            <p>
              The routes shown below are starting points for planning. Final
              distances, riding surfaces, elevation, bike availability,
              transfers and other inclusions should be checked for your dates
              before a booking is confirmed.
            </p>
            <Link className="cl-text-link" href="/cycling-trips">
              Explore all cycling tours <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="family-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">CHOOSE YOUR FAMILY ADVENTURE</p>
                <h2>Family mountain bike holidays and shared cycling experiences</h2>
              </div>
              <p>
                Explore short rides and multi-day journeys across Morocco. Each
                option should be adapted to the ages, riding abilities and
                interests of your group, with realistic distances and time for
                breaks built into the plan.
              </p>
            </div>

            <div className="family-mtb-page__card-grid">
              {familyTours.map((tour) => (
                <FamilyTourCard key={tour.number} tour={tour} />
              ))}
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">YOUR FAMILY. YOUR PACE.</p>
              <h2>A good family ride balances adventure with comfort and confidence.</h2>
            </div>
            <div>
              <p>
                Choosing an appropriate route means considering more than the
                total distance. Surface, gradients, weather, traffic exposure,
                bike fit and the confidence of younger riders all matter. We can
                discuss the experience your family wants and the practical
                details that need to be checked before a route is confirmed.
              </p>
              <Link
                className="cl-button cl-button--gold"
                href={{ pathname: "/contact", query: { tour: "Family MTB route planning", request: "details" } }}
              >
                Discuss Your Family's Riding Level
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">WHERE TO RIDE TOGETHER</p>
              <h2>Explore family cycling destinations in Morocco</h2>
            </div>
            <p>
              The best area depends on the time you have, the kind of scenery
              your family wants to experience and the skills of the riders.
              These destinations are a useful starting point for discussing
              the right route and pace.
            </p>
          </div>
          <div className="family-mtb-page__card-grid">
            {destinations.map((region) => (
              <article className="family-mtb-page__card" key={region.title}>
                <Link href={region.href} className="family-mtb-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="family-mtb-page__region-badge">Family cycling destination</span>
                </Link>
                <div className="family-mtb-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="family-mtb-page__region-link" href={region.href}>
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
              alt="A cycling group enjoying the Moroccan countryside"
              loading="lazy"
            />
          </div>
          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">MORE THAN THE RIDE</p>
            <h2>Make time for village life, mountain views and shared memories.</h2>
            <p>
              The best family holidays leave room for the moments between the
              rides: a stop to take in the views, a quiet village, a meal after
              a morning outdoors or a chance to discover a different landscape.
              Cycling can be one part of a broader Moroccan experience, giving
              families time to see rural areas at a pace that encourages
              curiosity and conversation.
            </p>
            <p>
              A realistic itinerary also protects time for rest and changes of
              plan. Travel distances, weather, the group's energy and the
              character of the route can all influence how a day feels. When
              these are considered in advance, the holiday can balance active
              time with flexibility for different ages and interests.
            </p>
            <Link className="cl-button cl-button--dark" href="/about">
              Learn About Our Approach
            </Link>
          </div>
        </section>

        <section className="cl-why">
          <div className="cl-wrap">
            <div className="cl-section-heading cl-section-heading--light">
              <div>
                <p className="cl-eyebrow">WHY PLAN WITH US</p>
                <h2>Thoughtful planning for a family adventure in Morocco.</h2>
              </div>
              <p>
                Every family is different. Talking through experience,
                preferences and practical needs helps establish a route that is
                appropriate for the people taking part—not just the distance on
                a map.
              </p>
            </div>
            <div className="cl-why-grid">
              <article>
                <span>01</span>
                <h3>Routes matched to your group</h3>
                <p>Discuss the ages, experience, confidence and interests of everyone taking part before choosing terrain and daily distances.</p>
              </article>
              <article>
                <span>02</span>
                <h3>Realistic daily stages</h3>
                <p>Allow time for breaks, changing conditions and the pace that helps the whole family enjoy the ride.</p>
              </article>
              <article>
                <span>03</span>
                <h3>Practical arrangements</h3>
                <p>Consider bike sizes, equipment, transfers, accommodation and support requirements as part of the planning process.</p>
              </article>
              <article>
                <span>04</span>
                <h3>Space to discover</h3>
                <p>Make room for mountain scenery, village visits and cultural experiences alongside the cycling itself.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="cl-faq">
          <div className="cl-wrap cl-faq__inner">
            <div className="cl-faq__intro">
              <p className="cl-eyebrow cl-eyebrow--dark">GOOD TO KNOW</p>
              <h2>Family mountain biking in Morocco: FAQs</h2>
              <p>
                Review common questions about route suitability, equipment and
                planning. For advice about your family, share the ages of the
                riders, their experience and your preferred dates.
              </p>
              <Link className="cl-text-link" href="/contact">
                Ask us about your family trip <span aria-hidden="true">↗</span>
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
          <img
            src="/images/mountain-biking-atlas-mountains-morocco.jpg"
            alt="Atlas Mountain landscapes in Morocco"
            loading="lazy"
          />
          <div className="cl-final-cta__overlay" />
          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">YOUR NEXT FAMILY ADVENTURE</p>
            <h2>Ready to discover Morocco together?</h2>
            <p>
              Tell us who will be riding, when you plan to travel and what kind
              of experience your family would enjoy. We can start a conversation
              about suitable routes, equipment and the practical details for a
              cycling holiday in Morocco.
            </p>
            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href={{ pathname: "/contact", query: { tour: "Family Mountain Bike Tours in Morocco", request: "booking" } }}
              >
                Plan Your Family Holiday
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
            <p>
              Guided mountain biking, E-MTB, gravel and road cycling experiences
              across Morocco. Discover the landscapes, trails and local culture
              at your own pace.
            </p>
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
        .family-mtb-page {
          --family-mtb-ink: #202a23;
          --family-mtb-muted: #525d54;
          --family-mtb-paper: #fbfaf6;
          --family-mtb-sand: #f2eee5;
          --family-mtb-green: #19392d;
          --family-mtb-gold: #e6bd79;
          --family-mtb-line: #e8e3d9;
          --family-mtb-display: var(--serif, Georgia, serif);
          background: var(--family-mtb-paper);
          color: var(--family-mtb-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .family-mtb-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .family-mtb-page .cl-hero__image {
          object-position: center 48%;
        }

        .family-mtb-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .family-mtb-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .family-mtb-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--family-mtb-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .family-mtb-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .family-mtb-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .family-mtb-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--family-mtb-gold);
        }

        .family-mtb-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .family-mtb-page .cl-button--gold {
          background: var(--family-mtb-gold);
          border-color: var(--family-mtb-gold);
          color: var(--family-mtb-ink);
        }

        .family-mtb-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--family-mtb-ink);
        }

        .family-mtb-page .cl-button--dark {
          background: var(--family-mtb-green);
          color: #fff;
        }

        .family-mtb-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--family-mtb-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .family-mtb-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .family-mtb-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .family-mtb-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--family-mtb-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .family-mtb-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--family-mtb-line);
        }

        .family-mtb-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--family-mtb-sand);
        }

        .family-mtb-page .cl-dark-band {
          background: var(--family-mtb-green);
        }

        .family-mtb-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .family-mtb-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .family-mtb-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .family-mtb-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .family-mtb-page .family-mtb-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .family-mtb-page .cl-hero {
            min-height: 580px;
          }

          .family-mtb-page .cl-hero__image {
            object-position: 56% center;
          }

          .family-mtb-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .family-mtb-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .family-mtb-page .cl-hero__meta {
            margin-top: 26px;
          }

          .family-mtb-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .family-mtb-page #family-tours {
          scroll-margin-top: 96px;
        }

        /* TOUR CARDS */

        .family-mtb-page .family-mtb-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .family-mtb-page .family-mtb-page__card {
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

        .family-mtb-page .family-mtb-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .family-mtb-page .family-mtb-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .family-mtb-page .family-mtb-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .family-mtb-page .family-mtb-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .family-mtb-page .family-mtb-page__card:hover .family-mtb-page__card-image img {
          transform: scale(1.055);
        }

        .family-mtb-page .family-mtb-page__card-badge {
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

        .family-mtb-page .family-mtb-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .family-mtb-page .family-mtb-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .family-mtb-page .family-mtb-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .family-mtb-page .family-mtb-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .family-mtb-page .family-mtb-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .family-mtb-page .family-mtb-page__card-included {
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

        .family-mtb-page .family-mtb-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .family-mtb-page .family-mtb-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .family-mtb-page .family-mtb-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .family-mtb-page .family-mtb-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .family-mtb-page .family-mtb-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .family-mtb-page .family-mtb-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .family-mtb-page .family-mtb-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .family-mtb-page .family-mtb-page__card-contact {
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

        .family-mtb-page .family-mtb-page__card-contact:hover {
          background: #e1eee2;
        }

        .family-mtb-page .family-mtb-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .family-mtb-page .family-mtb-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--family-mtb-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .family-mtb-page .family-mtb-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .family-mtb-page .family-mtb-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .family-mtb-page .family-mtb-page__card-bottom {
          flex-wrap: wrap;
        }

        .family-mtb-page .family-mtb-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .family-mtb-page .family-mtb-page__card-actions {
          flex-wrap: wrap;
        }

        .family-mtb-page .family-mtb-page__region-badge {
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

        .family-mtb-page .family-mtb-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .family-mtb-page .family-mtb-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--family-mtb-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .family-mtb-page .family-mtb-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .family-mtb-page .family-mtb-page__region-content p {
          margin: 0 0 17px;
          color: var(--family-mtb-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .family-mtb-page .family-mtb-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .family-mtb-page :is(.family-mtb-page__region-link, .family-mtb-page__region-content h3 a):hover {
          color: var(--family-mtb-green);
          text-decoration: underline;
        }

        .family-mtb-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .family-mtb-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .family-mtb-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .family-mtb-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .family-mtb-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .family-mtb-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .family-mtb-page .cl-steps {
          gap: 25px;
        }

        .family-mtb-page .cl-steps article {
          padding: 23px 24px 25px;
          border: 1px solid #e9e4da;
          border-radius: 16px;
          background: #fff;
          box-shadow: 0 3px 12px rgba(34, 39, 31, .045);
        }

        .family-mtb-page .cl-steps article h3 {
          color: var(--family-mtb-ink);
          font-size: 17px;
        }

        .family-mtb-page .cl-steps article p,
        .family-mtb-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .family-mtb-page :is(.family-mtb-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .family-mtb-page :is(.family-mtb-page__card-grid, .cl-why-grid, .cl-steps) {
            grid-template-columns: minmax(0, 1fr);
          }

          .family-mtb-page .family-mtb-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .family-mtb-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .family-mtb-page .cl-button,
          .family-mtb-page .family-mtb-page__card:hover,
          .family-mtb-page .family-mtb-page__card:hover .family-mtb-page__card-image img,
          .family-mtb-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
