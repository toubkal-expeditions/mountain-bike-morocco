import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Luxury Mountain Biking Tours Morocco | Private MTB Adventures",
  description:
    "Discover luxury mountain biking tours in Morocco. Enjoy private guided MTB adventures, spectacular Atlas Mountain trails, carefully selected accommodation and authentic Moroccan hospitality.",
  alternates: {
    canonical: "/luxury-mountain-biking-tour",
  },
  openGraph: {
    title: "Luxury Mountain Biking Tours Morocco | Mountain Bike Morocco",
    description:
      "Experience Morocco through private luxury mountain biking adventures, combining Atlas Mountain trails, personalised guiding and authentic local experiences.",
    url: "https://mountain-bike-morocco.com/luxury-mountain-biking-tour",
    siteName: "Mountain Bike Morocco",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/mountain-biking-atlas-mountains-morocco.jpg",
        alt: "Luxury mountain biking adventure in the Atlas Mountains of Morocco",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxury Mountain Biking Tours Morocco | Mountain Bike Morocco",
    description:
      "Discover private mountain biking holidays in Morocco, with spectacular Atlas trails, personalised guiding and carefully planned cycling experiences.",
    images: ["/images/mountain-biking-atlas-mountains-morocco.jpg"],
  },
};

const tours = [
  {
    number: "01",
    duration: "6 days",
    label: "LUXURY MTB · ATLAS SINGLETRACK",
    destination: "HIGH ATLAS MOUNTAINS",
    title: "Luxury Atlas Singletrack Mountain Bike Tour",
    description:
      "Explore the High Atlas on a private mountain biking journey combining rewarding singletrack, spectacular mountain scenery and traditional Berber villages. Ride around Imlil and the foothills of Mount Toubkal with routes selected around your riding experience, fitness and preferred technical level. Enjoy a carefully planned itinerary with local guiding, comfortable accommodation options and time to appreciate the mountain landscape.",
    image: "/images/singletrack-biking-morocco.jpg",
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
  {
    number: "02",
    duration: "8 days",
    label: "PRIVATE MTB · TECHNICAL TRAILS",
    destination: "IMLIL & TOUBKAL",
    title: "Private Luxury Atlas Mountain Biking Adventure",
    description:
      "Spend more time discovering the High Atlas on an extended private mountain biking holiday. Explore technical trails, rocky paths and remote mountain valleys around Imlil and the Toubkal region. Your journey can be organised around your group's riding level, preferred daily distances and accommodation expectations, with local support throughout the experience.",
    image: "/images/atlas-mountains-singletrack.jpg",
    href: "/cycling-trips/trip/morocco-singletrack-atlas-mountains-8-day",
  },
  {
    number: "03",
    duration: "5 days",
    label: "LUXURY ENDURO · HIGH ATLAS",
    destination: "ATLAS MOUNTAINS",
    title: "Luxury Atlas Enduro MTB Experience",
    description:
      "Discover the more technical side of Morocco through a private enduro mountain biking experience. Ride challenging mountain trails, rocky descents and varied terrain with routes planned around your technical ability and fitness. Combine full days on the bike with comfortable accommodation and the opportunity to discover the character of the High Atlas.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/cycling-trips/trip/atlas-enduro-mtb-tour-5-day",
  },
  {
    number: "04",
    duration: "4 days",
    label: "PREMIUM E-MTB · ATLAS",
    destination: "HIGH ATLAS & IMLIL",
    title: "Luxury Atlas Mountains E-Bike Escape",
    description:
      "Discover the Atlas Mountains by electric mountain bike, combining scenic mountain routes with the freedom to explore more terrain. Enjoy a private cycling experience through mountain valleys and traditional villages, with daily routes adapted to battery range, elevation and trail conditions. A comfortable way to experience the landscapes and hospitality of the High Atlas.",
    image: "/images/imlil-cycling-adventure-tour.jpeg",
    href: "/cycling-trips/e-mtb",
  },
];

const destinations = [
  {
    title: "Imlil and Mount Toubkal",
    text:
      "Discover one of Morocco's most spectacular mountain regions, where traditional Berber villages, terraced fields and dramatic valleys sit beneath Mount Toubkal. Imlil provides an excellent base for private mountain biking experiences, with access to a variety of mountain tracks and trails. Enjoy the scenery and local hospitality while exploring routes selected around your riding ability.",
    image: "/images/imlil-cycling-adventure-tour.jpeg",
    href: "/destinations/imlil",
  },
  {
    title: "High Atlas Mountains",
    text:
      "The High Atlas offers an exceptional setting for a premium mountain biking holiday. Explore remote valleys, rocky mountain paths, challenging climbs and rewarding singletrack surrounded by dramatic landscapes. Carefully planned routes and local knowledge help create a memorable experience across this diverse mountain region.",
    image: "/images/mountain-biking-atlas-mountains-morocco.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Agafay Desert",
    text:
      "Discover a different side of Morocco in the rocky landscapes of Agafay. Located south of Marrakech, this distinctive desert environment offers open scenery, rolling tracks and opportunities for off-road cycling. Combine a mountain biking experience with the atmosphere of the desert and the convenience of being close to Marrakech.",
    image: "/images/Agafay-desert-morocco.jpg",
    href: "/destinations/agafay-desert",
  },
  {
    title: "Marrakech and the Foothills",
    text:
      "Combine the energy and atmosphere of Marrakech with private cycling experiences in the surrounding countryside. The foothills provide access to mountain landscapes and routes towards the High Atlas. This region is an excellent starting point for a luxury cycling holiday, with opportunities to combine riding, local culture and time in the city.",
    image: "/images/cycling-tour-from-marrakech.jpg",
    href: "/destinations/marrakech",
  },
];

const faqs = [
  {
    question: "What makes a luxury mountain biking holiday in Morocco different?",
    answer:
      "A luxury mountain biking holiday combines private guiding, carefully planned routes and comfortable accommodation with opportunities to discover Morocco's landscapes and culture. The experience can be organised around your group, preferred riding level, available time and accommodation expectations.",
  },
  {
    question: "Are luxury mountain biking tours privately guided?",
    answer:
      "Private guided experiences can be arranged for individuals, couples, families and groups. A private itinerary offers more flexibility when planning daily distances, riding pace, destinations and the type of trails you want to explore.",
  },
  {
    question: "What type of accommodation can I expect?",
    answer:
      "Accommodation options depend on the itinerary and destination. A journey can include carefully selected hotels, mountain lodges and comfortable guesthouses. Discuss your expectations and preferred accommodation style when planning your trip so that suitable options can be considered.",
  },
  {
    question: "Do I need advanced mountain biking experience?",
    answer:
      "Not necessarily. The required experience depends on the trails selected. Some routes may suit confident recreational riders, while technical singletrack and enduro trails require stronger bike-handling skills and experience on uneven terrain. Your itinerary should reflect your actual riding ability.",
  },
  {
    question: "When is the best time for luxury mountain biking in Morocco?",
    answer:
      "Spring and autumn are generally popular seasons for mountain biking in the Atlas Mountains because temperatures are often more comfortable. Conditions vary with altitude and weather, so the best travel period also depends on the routes and destinations included in your itinerary.",
  },
  {
    question: "Can a luxury mountain biking itinerary be customised?",
    answer:
      "Yes. A private journey can be discussed around your travel dates, group size, riding experience, preferred destinations and accommodation expectations. Daily distances, trail difficulty and time away from the bike can all be considered when planning the experience.",
  },
  {
    question: "Can you organise transfers from Marrakech?",
    answer:
      "Transfers from Marrakech can be discussed as part of your cycling arrangements. The practical details depend on the destinations, accommodation and itinerary. Share your arrival information and travel plans when making an enquiry.",
  },
  {
    question: "Can I combine mountain biking with local cultural experiences?",
    answer:
      "Yes. An Atlas mountain biking holiday can include time in traditional Berber villages, mountain valleys and local communities. Depending on the itinerary, there may be opportunities to enjoy local food, visit viewpoints and discover the region beyond the trails.",
  },
  {
    question: "Are luxury mountain biking tours suitable for couples or small groups?",
    answer:
      "Private cycling experiences can be discussed for couples, friends and small groups. The itinerary should take account of everyone's riding experience, fitness and expectations so that the route and daily schedule are appropriate for the group.",
  },
  {
    question: "What should I include in my luxury MTB tour enquiry?",
    answer:
      "Include your preferred travel dates, group size, riding experience, fitness, preferred type of trails and accommodation expectations. It is also useful to mention whether you prefer a technical mountain biking adventure, scenic riding or a combination of cycling and cultural experiences.",
  },
];

function LuxuryMtbTourCard({ tour }: { tour: (typeof tours)[number] }) {
  const href = tour.href;
  const enquiryHref = {
    pathname: "/contact",
    query: { tour: tour.title, request: "booking" },
  };
  return (
    <article className="luxury-mtb-guide-page__card">
      <Link href={href} className="luxury-mtb-guide-page__card-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />

        <span className="luxury-mtb-guide-page__card-badge">
          {tour.label}
        </span>
      </Link>

      <div className="luxury-mtb-guide-page__card-content">
        <h3>
          <Link href={href}>{tour.title}</Link>
        </h3>

        <p>{tour.description}</p>

        <div className="luxury-mtb-guide-page__card-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>Luxury MTB · {tour.destination}</span>
        </div>

        <div className="luxury-mtb-guide-page__card-bottom">
          <div className="luxury-mtb-guide-page__card-info">
            <span className="luxury-mtb-guide-page__card-info-label">
              LOCATION
            </span>
            <strong>{tour.destination}</strong>
            {tour.duration && (
              <span className="luxury-mtb-guide-page__card-info-duration">{tour.duration}</span>
            )}
          </div>

          <div className="luxury-mtb-guide-page__card-actions">
            <Link
              className="luxury-mtb-guide-page__card-contact"
              href={enquiryHref}
              aria-label={`Book ${tour.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>

            <Link className="luxury-mtb-guide-page__card-view" href={href}>
              <span>More Details</span>
              <span className="luxury-mtb-guide-page__card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function LuxuryMountainBikingTourPage() {
  return (
    <>
      <main className="cycling-listing gravel-page luxury-mtb-guide-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/mountain-biking-atlas-mountains-morocco.jpg"
            alt="Luxury mountain biking adventure through the Atlas Mountains of Morocco"
            fetchPriority="high"
          />

          <div className="cl-hero__shade" />

          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">
              LUXURY MOUNTAIN BIKING · PRIVATE TOURS · MOROCCO
            </p>

            <h1>Luxury Mountain Biking Tours in Morocco</h1>

            <p className="cl-hero__intro">
              Discover Morocco through exceptional mountain
              biking experiences, combining spectacular Atlas
              Mountain trails, private local guiding and
              carefully planned journeys. Explore traditional
              Berber villages, remote mountain valleys and
              rewarding singletrack around Imlil and Mount
              Toubkal. Whether you are planning a private
              cycling escape, a multi-day MTB adventure or
              a special holiday with friends, enjoy an
              experience shaped around your riding level,
              preferred accommodation and travel ambitions.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href="/contact"
              >
                Plan Your Luxury MTB Tour
              </Link>

              <Link
                className="cl-button cl-button--outline"
                href="#luxury-mtb-tours"
              >
                Explore Luxury Tours
              </Link>
            </div>

            <div className="cl-hero__meta">
              <span>PRIVATE MTB EXPERIENCES</span>
              <span>SELECTED ACCOMMODATION</span>
              <span>PERSONALISED GUIDING</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">
              RIDE MOROCCO IN COMFORT
            </p>

            <h2>
              Discover the Atlas through a more personal mountain biking experience.
            </h2>

            <img
              src="/images/atlas-mountains-singletrack.jpg"
              alt="Mountain biking through the spectacular trails of the High Atlas"
              loading="lazy"
              style={{
                display: "block",
                width: "100%",
                aspectRatio: "16 / 9",
                objectFit: "cover",
                marginTop: "24px",
              }}
            />
          </div>

          <div className="cl-intro__copy">
            <p>
              A luxury mountain biking holiday in Morocco brings
              together rewarding riding, local knowledge and
              carefully planned travel arrangements. The Atlas
              Mountains offer a remarkable setting for this
              experience, with dramatic valleys, traditional
              villages, rocky mountain tracks and spectacular
              trails beneath the peaks.
            </p>

            <p>
              Around Imlil and Mount Toubkal, routes pass through
              mountain communities and changing landscapes.
              Private guiding allows the riding experience to
              be discussed around your technical ability,
              fitness and preferred daily distances, while
              accommodation and practical arrangements can
              be considered as part of the wider journey.
            </p>

            <p>
              A premium cycling experience is not only about
              the time spent on the bike. It is also about
              discovering the region at a comfortable pace,
              enjoying local hospitality and having the
              flexibility to shape the itinerary around
              your interests.
            </p>

            <p>
              Whether you prefer technical singletrack,
              challenging enduro trails or scenic mountain
              rides, a well-planned private itinerary can
              balance riding ambitions with comfortable
              accommodation, transfers and time to enjoy
              Morocco beyond the trails.
            </p>

            <Link className="cl-text-link" href="/cycling-trips/mtb">
              Explore all mountain bike tours <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="cl-tours" id="luxury-mtb-tours">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  PRIVATE & PREMIUM CYCLING EXPERIENCES
                </p>

                <h2>
                  Luxury mountain biking tours in Morocco
                </h2>
              </div>

              <p>
                Discover private mountain biking journeys through
                the Atlas Mountains and beyond. From singletrack
                adventures around Imlil to longer MTB holidays
                through the High Atlas, each experience can be
                discussed around your preferred trails, riding
                level, travel dates and accommodation expectations.
              </p>
            </div>

            <div className="luxury-mtb-guide-page__card-grid">
              {tours.map((tour) => (
                <LuxuryMtbTourCard key={tour.number} tour={tour} />
              ))}
            </div>

            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  MORE PRIVATE CYCLING EXPERIENCES
                </p>

                <h2>
                  Discover more ways to explore Morocco by bike
                </h2>
              </div>

              <p>
                Looking for a different destination or riding
                experience? Explore our mountain biking collection
                for more guided routes, private itineraries and
                multi-day adventures across Morocco. Discuss
                your preferred travel dates, group requirements
                and accommodation expectations with our team
                to start planning your cycling holiday.
              </p>
            </div>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--dark"
                href="/cycling-trips/mtb"
              >
                View All MTB Tours
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">
                A MORE PERSONAL WAY TO RIDE
              </p>

              <h2>
                Enjoy a private mountain biking journey shaped around you.
              </h2>
            </div>

            <div>
              <p>
                A private luxury cycling experience gives you
                the flexibility to discuss the type of riding,
                destinations and daily schedule that suit your
                group. Whether you want technical singletrack,
                scenic mountain routes or a combination of
                different terrain, the itinerary should reflect
                your experience and expectations.
              </p>

              <p>
                Accommodation, transfers and daily logistics
                are important parts of a multi-day journey.
                Discuss your preferred accommodation style,
                travel arrangements and the practical support
                needed for your planned routes before confirming
                your trip.
              </p>

              <p>
                With the right planning, your mountain biking
                holiday can combine rewarding days on the trails
                with comfortable places to stay, local food
                and opportunities to discover the culture
                and landscapes of Morocco.
              </p>

              <Link
                className="cl-button cl-button--gold"
                href="/contact"
              >
                Discuss Your Private Tour
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">
                DISCOVER MOROCCO
              </p>

              <h2>
                Explore exceptional destinations for your cycling holiday.
              </h2>
            </div>

            <p>
              From the mountain villages around Imlil to the
              wider High Atlas and the rocky landscapes of
              Agafay, Morocco offers a variety of destinations
              for a private mountain biking experience. Each
              region has its own character, terrain and
              opportunities to discover the country beyond
              the bike.
            </p>
          </div>

          <div className="luxury-mtb-guide-page__card-grid">
            {destinations.map((region) => (
              <article className="luxury-mtb-guide-page__card" key={region.title}>
                <Link href={region.href} className="luxury-mtb-guide-page__card-image">
                  <img src={region.image} alt={region.title} loading="lazy" />
                  <span className="luxury-mtb-guide-page__region-badge">Luxury MTB destination</span>
                </Link>
                <div className="luxury-mtb-guide-page__region-content">
                  <h3><Link href={region.href}>{region.title}</Link></h3>
                  <p>{region.text}</p>
                  <Link className="luxury-mtb-guide-page__region-link" href={region.href}>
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
              src="/images/atlas-berber-valley-bike.JPG"
              alt="Traditional Berber village in the Atlas Mountains of Morocco"
              loading="lazy"
            />
          </div>

          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">
              BEYOND THE TRAILS
            </p>

            <h2>
              Discover the culture and hospitality of the Moroccan mountains.
            </h2>

            <p>
              A luxury mountain biking holiday is an opportunity
              to experience more than the trails. The Atlas
              Mountains are home to traditional Berber villages,
              cultivated valleys and communities whose hospitality
              is an important part of travelling through the region.
            </p>

            <p>
              Around Imlil and the Toubkal region, mountain
              settlements sit within a dramatic landscape
              of steep slopes, terraced fields and changing
              elevations. Exploring these areas by bike offers
              a memorable way to discover the mountain scenery
              and local way of life.
            </p>

            <p>
              A thoughtfully planned itinerary can include
              time to enjoy local food, stop at scenic viewpoints
              and discover the places along your route. The
              balance between riding, accommodation and local
              experiences can be discussed when organising
              your private journey.
            </p>

            <p>
              Whether you are travelling as a couple, with
              friends or as a small group, the experience
              should reflect what matters most to you:
              the trails, the landscapes, the hospitality
              and the time spent discovering Morocco.
            </p>

            <Link
              className="cl-button cl-button--dark"
              href="/about"
            >
              Learn About Our Approach
            </Link>
          </div>
        </section>

        <section className="cl-why">
          <div className="cl-wrap">
            <div className="cl-section-heading cl-section-heading--light">
              <div>
                <p className="cl-eyebrow">
                  THE PRIVATE CYCLING EXPERIENCE
                </p>

                <h2>
                  What to expect from a luxury mountain biking holiday.
                </h2>
              </div>

              <p>
                A successful premium cycling holiday brings
                together suitable trails, experienced local
                guidance and practical arrangements that
                reflect your expectations. From the first
                enquiry to the daily riding schedule, clear
                planning helps create an experience that
                balances adventure, comfort and discovery.
              </p>
            </div>

            <div className="cl-why-grid">
              <article>
                <span>01</span>

                <h3>Private local guiding</h3>

                <p>
                  Explore the mountains with local knowledge
                  and routes discussed around your riding
                  ability, experience and preferred terrain.
                </p>
              </article>

              <article>
                <span>02</span>

                <h3>Personalised itineraries</h3>

                <p>
                  Consider daily distances, elevation,
                  destinations and riding pace when shaping
                  a journey around your group.
                </p>
              </article>

              <article>
                <span>03</span>

                <h3>Comfortable accommodation</h3>

                <p>
                  Discuss selected hotels, mountain lodges
                  and guesthouses that complement the
                  destinations and style of your journey.
                </p>
              </article>

              <article>
                <span>04</span>

                <h3>Thoughtful trip planning</h3>

                <p>
                  Consider transfers, practical support,
                  local experiences and time away from the
                  bike as part of the overall itinerary.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="cl-faq">
          <div className="cl-wrap cl-faq__inner">
            <div className="cl-faq__intro">
              <p className="cl-eyebrow cl-eyebrow--dark">
                GOOD TO KNOW
              </p>

              <h2>
                Luxury mountain biking in Morocco: frequently asked questions
              </h2>

              <p>
                Find answers to common questions about private
                mountain biking holidays, accommodation,
                guiding, destinations and planning your trip.
                Understanding the riding and practical
                arrangements can help you choose an experience
                that reflects your expectations. For advice
                about a particular journey, contact us with
                your dates and preferences.
              </p>

              <Link className="cl-text-link" href="/contact">
                Ask us about your luxury MTB tour <span aria-hidden="true">↗</span>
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
            src="/images/toubkal-imlil-enduro-mtb-expedition.jpg"
            alt="Private mountain biking adventure in the Atlas Mountains of Morocco"
            loading="lazy"
          />

          <div className="cl-final-cta__overlay" />

          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">
              YOUR PRIVATE MOROCCAN MTB ADVENTURE
            </p>

            <h2>
              Discover Morocco through a luxury mountain biking experience.
            </h2>

            <p>
              Tell us when you would like to travel, what kind
              of trails you enjoy and the experience you expect
              from your holiday. Share your group size, riding
              level and accommodation preferences to start
              discussing a private mountain biking journey
              through the Atlas Mountains.
            </p>

            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href="/contact"
              >
                Plan Your Luxury MTB Tour
              </Link>

              <Link
                className="cl-button cl-button--outline"
                href="/cycling-trips/mtb"
              >
                View All MTB Tours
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
              experiences across Morocco. Discover the landscapes,
              trails and local culture at your own pace.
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
            <Link href="/destinations/imlil">Imlil &amp; Toubkal</Link>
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
          <span>© {2026} Mountain Bike Morocco</span>
          <span>Morocco cycling adventures, thoughtfully planned.</span>
        </div>
      </footer>

      <style>{`
        .luxury-mtb-guide-page {
          --luxury-mtb-guide-ink: #202a23;
          --luxury-mtb-guide-muted: #525d54;
          --luxury-mtb-guide-paper: #fbfaf6;
          --luxury-mtb-guide-sand: #f2eee5;
          --luxury-mtb-guide-green: #19392d;
          --luxury-mtb-guide-gold: #e6bd79;
          --luxury-mtb-guide-line: #e8e3d9;
          --luxury-mtb-guide-display: var(--serif, Georgia, serif);
          background: var(--luxury-mtb-guide-paper);
          color: var(--luxury-mtb-guide-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .luxury-mtb-guide-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .luxury-mtb-guide-page .cl-hero__image {
          object-position: center 48%;
        }

        .luxury-mtb-guide-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .luxury-mtb-guide-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .luxury-mtb-guide-page .cl-hero h1 {
          max-width: 19ch;
          color: #fff;
          font-family: var(--luxury-mtb-guide-display);
          font-size: clamp(50px, 7vw, 102px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .luxury-mtb-guide-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .luxury-mtb-guide-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .luxury-mtb-guide-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--luxury-mtb-guide-gold);
        }

        .luxury-mtb-guide-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .luxury-mtb-guide-page .cl-button--gold {
          background: var(--luxury-mtb-guide-gold);
          border-color: var(--luxury-mtb-guide-gold);
          color: var(--luxury-mtb-guide-ink);
        }

        .luxury-mtb-guide-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--luxury-mtb-guide-ink);
        }

        .luxury-mtb-guide-page .cl-button--dark {
          background: var(--luxury-mtb-guide-green);
          color: #fff;
        }

        .luxury-mtb-guide-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content) h2 {
          font-family: var(--luxury-mtb-guide-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .luxury-mtb-guide-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .luxury-mtb-guide-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .luxury-mtb-guide-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--luxury-mtb-guide-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .luxury-mtb-guide-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--luxury-mtb-guide-line);
        }

        .luxury-mtb-guide-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--luxury-mtb-guide-sand);
        }

        .luxury-mtb-guide-page .cl-dark-band {
          background: var(--luxury-mtb-guide-green);
        }

        .luxury-mtb-guide-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .luxury-mtb-guide-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .luxury-mtb-guide-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .luxury-mtb-guide-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-image:focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .luxury-mtb-guide-page .cl-hero {
            min-height: 580px;
          }

          .luxury-mtb-guide-page .cl-hero__image {
            object-position: 56% center;
          }

          .luxury-mtb-guide-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .luxury-mtb-guide-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .luxury-mtb-guide-page .cl-hero__meta {
            margin-top: 26px;
          }

          .luxury-mtb-guide-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        .luxury-mtb-guide-page #luxury-mtb-tours {
          scroll-margin-top: 96px;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-grid + .cl-section-heading {
          margin-top: clamp(36px, 6vw, 80px);
        }

        /* TOUR CARDS */

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card {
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

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card:hover .luxury-mtb-guide-page__card-image img {
          transform: scale(1.055);
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-badge {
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

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-content h3 a:hover {
          color: #a66f1d;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-included {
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

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-info strong {
          color: #294432;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.25;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-contact {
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

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-contact:hover {
          background: #e1eee2;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--luxury-mtb-guide-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-bottom {
          flex-wrap: wrap;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-badge {
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__card-actions {
          flex-wrap: wrap;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__region-badge {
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

        .luxury-mtb-guide-page .luxury-mtb-guide-page__region-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 21px 21px 23px;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__region-content h3 {
          margin: 0 0 10px;
          color: var(--luxury-mtb-guide-ink);
          font-size: 17px;
          font-weight: 750;
          line-height: 1.3;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__region-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__region-content p {
          margin: 0 0 17px;
          color: var(--luxury-mtb-guide-muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .luxury-mtb-guide-page .luxury-mtb-guide-page__region-link {
          display: inline-flex;
          gap: 9px;
          margin-top: auto;
          color: #79511f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .luxury-mtb-guide-page :is(.luxury-mtb-guide-page__region-link, .luxury-mtb-guide-page__region-content h3 a):hover {
          color: var(--luxury-mtb-guide-green);
          text-decoration: underline;
        }

        .luxury-mtb-guide-page .cl-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .luxury-mtb-guide-page .cl-why-grid article {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .luxury-mtb-guide-page .cl-why-grid article:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .luxury-mtb-guide-page .cl-why-grid article > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .luxury-mtb-guide-page .cl-why-grid article h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.3;
        }

        .luxury-mtb-guide-page .cl-why-grid article p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .luxury-mtb-guide-page .cl-why-grid article p {
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .luxury-mtb-guide-page :is(.luxury-mtb-guide-page__card-grid, .cl-why-grid) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .luxury-mtb-guide-page :is(.luxury-mtb-guide-page__card-grid, .cl-why-grid) {
            grid-template-columns: minmax(0, 1fr);
          }

          .luxury-mtb-guide-page .luxury-mtb-guide-page__card-image {
            height: 245px;
            min-height: 245px;
          }

          .luxury-mtb-guide-page .cl-why-grid article {
            min-height: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .luxury-mtb-guide-page .cl-button,
          .luxury-mtb-guide-page .luxury-mtb-guide-page__card:hover,
          .luxury-mtb-guide-page .luxury-mtb-guide-page__card:hover .luxury-mtb-guide-page__card-image img,
          .luxury-mtb-guide-page .cl-why-grid article:hover {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
