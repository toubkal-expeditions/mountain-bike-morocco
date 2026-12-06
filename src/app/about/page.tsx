import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Mountain Bike Morocco | Local Cycling Guides & Adventures",
  description:
    "Get to know Mountain Bike Morocco, a locally based Moroccan cycling company creating guided MTB, E-MTB, gravel, road and private cycling adventures across the Atlas Mountains and beyond.",
};

const cyclingStyles = [
  {
    number: "01",
    label: "TECHNICAL TRAILS · MOUNTAIN SCENERY",
    title: "Mountain Bike Tours",
    description:
      "Explore Morocco's mountain trails with guides who understand the terrain, villages and changing conditions. From flowing valley tracks to challenging rocky descents, each MTB journey should match your riding experience, confidence and ambitions.",
    image: "/images/mountain-biking-atlas-mountains-morocco.jpg",
    href: "/cycling-trips/mtb",
    action: "Explore MTB Tours",
    destination: "ATLAS MOUNTAINS",
    eyebrow: "MOUNTAIN BIKE TOUR",
  },
  {
    number: "02",
    label: "ELECTRIC ASSIST · BIGGER DAYS OUT",
    title: "E-MTB Tours",
    description:
      "Discover more of Morocco with the assistance of an electric mountain bike. Explore mountain valleys, climb towards remote villages and enjoy longer days on the trails, with route planning that considers battery range, charging and rider ability.",
    image: "/images/e-mtb-tour-morocco.jpg",
    href: "/cycling-trips/e-mtb",
    action: "Explore E-MTB Tours",
    destination: "HIGH ATLAS & MOROCCO",
    eyebrow: "E-MTB TOUR",
  },
  {
    number: "03",
    label: "QUIET TRACKS · LONG DISTANCES",
    title: "Gravel Cycling",
    description:
      "Travel beyond the familiar roads and discover Morocco's quieter backroads, mountain tracks and rural landscapes. Our gravel journeys bring together distance, scenery and local discovery, with practical planning for surfaces, elevation and support.",
    image: "/images/gravel-cycling-morocco.jpg",
    href: "/cycling-trips/gravel",
    action: "Explore Gravel Tours",
    destination: "MOROCCO GRAVEL ROUTES",
    eyebrow: "GRAVEL CYCLING TOUR",
  },
  {
    number: "04",
    label: "OPEN ROADS · STAGE RIDING",
    title: "Road Cycling",
    description:
      "Experience Morocco from the saddle through mountain climbs, open countryside and spectacular changing landscapes. Whether you prefer challenging mountain stages or longer scenic rides, the itinerary should reflect your fitness, experience and preferred pace.",
    image: "/images/road-cycling-morocco.jpg",
    href: "/cycling-trips/road",
    action: "Explore Road Tours",
    destination: "ATLAS & MOROCCO",
    eyebrow: "ROAD CYCLING TOUR",
  },
  {
    number: "05",
    label: "COMFORT · EXCLUSIVE EXPERIENCES",
    title: "Luxury Cycling",
    description:
      "Enjoy the freedom of exploring Morocco by bike with additional attention to comfort, accommodation and personal service. Combine rewarding riding days with carefully considered transfers, places to stay and experiences that make your holiday memorable.",
    image: "/images/mountain-bike-morocco-hero.jpg",
    href: "/cycling-trips/luxury",
    action: "Explore Luxury Cycling",
    destination: "ATLAS & MOROCCO",
    eyebrow: "LUXURY CYCLING TOUR",
  },
  {
    number: "06",
    label: "PRIVATE DEPARTURES · YOUR OWN PACE",
    title: "Private Group Cycling",
    description:
      "Bring friends, family, cycling clubs or colleagues together for a private Moroccan cycling adventure. Discuss your preferred dates, group size, riding style and interests to shape a journey around the people taking part.",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/cycling-trips/private-groups",
    action: "Explore Private Groups",
    destination: "PRIVATE TOURS IN MOROCCO",
    eyebrow: "PRIVATE GROUP CYCLING",
  },
];

const destinations = [
  {
    title: "Atlas Mountains",
    text: "Explore Morocco's spectacular High Atlas Mountains, with challenging mountain climbs, flowing trails, traditional Berber villages and breathtaking scenery.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/destinations/atlas-mountains",
  },
  {
    title: "Imlil & Toubkal",
    text: "Discover the mountain villages around Imlil and Mount Toubkal, with spectacular valleys, traditional communities and rewarding mountain cycling routes.",
    image: "/images/mountain-biking-atlas-mountains-morocco.jpg",
    href: "/destinations/toubkal",
  },
  {
    title: "Marrakech",
    text: "Combine the atmosphere of Marrakech with cycling adventures through surrounding countryside, mountain foothills and traditional rural landscapes.",
    image: "/images/mountain-bike-morocco-hero.jpg",
    href: "/destinations/marrakech",
  },
  {
    title: "Agafay Desert",
    text: "Ride through the dramatic rocky landscapes of Agafay, discovering desert tracks, open horizons and spectacular views towards the High Atlas.",
    image: "/images/Agafay-desert-morocco.jpg",
    href: "/destinations/agafay-desert",
  },
  {
    title: "Sahara & Southern Morocco",
    text: "Experience Morocco's southern landscapes through desert-edge trails, remote villages, wide-open spaces and unforgettable multi-day cycling adventures.",
    image: "/images/south-morocco-cycling-expedition.jpg",
    href: "/destinations/sahara-desert",
  },
  {
    title: "Atlantic Coast",
    text: "Discover Morocco's Atlantic coastline through quiet roads, coastal villages, ocean views and scenic gravel routes combining cycling and coastal culture.",
    image: "/images/atlantic-coast-cycling-tour-morocco.jpg",
    href: "/destinations/atlantic-coast",
  },
];

const principles = [
  {
    number: "01",
    title: "Local guides who know the terrain",
    text: "Our local perspective helps us understand the mountain trails, valleys, villages and changing conditions that shape a cycling day. We want riders to experience more than a route on a map.",
  },
  {
    number: "02",
    title: "A plan for remote riding",
    text: "Mountain and rural journeys deserve careful preparation. Route choices, weather, expected riding times, water, meeting points and alternative arrangements all form part of responsible trip planning.",
  },
  {
    number: "03",
    title: "Mechanical support that travels with you",
    text: "A well-prepared ride needs suitable tools, common spare parts and a plan for mechanical problems. Support vehicles and assistance depend on the route and the services confirmed for your tour.",
  },
  {
    number: "04",
    title: "Clear communication and preparation",
    text: "We encourage riders to share their experience, fitness, expectations and concerns before travelling. Understanding the group helps us discuss suitable routes and prepare everyone for the journey.",
  },
];

const whyRideWithUs = [
  {
    number: "01",
    title: "Local Experience",
    text: "Discover Morocco with a team based in the country and familiar with its mountain landscapes, rural communities and cycling regions.",
    icon: "experience",
  },
  {
    number: "02",
    title: "Professional Guides",
    text: "Enjoy the journey with local guides who help you navigate the terrain, understand the surroundings and experience Morocco beyond the usual tourist routes.",
    icon: "guides",
  },
  {
    number: "03",
    title: "Trust & Safety",
    text: "We believe good preparation, honest communication and appropriate support arrangements are essential to a rewarding cycling experience.",
    icon: "safety",
  },
  {
    number: "04",
    title: "Local Knowledge",
    text: "Meet the landscapes and communities that make Morocco special, from traditional Atlas villages to remote valleys and southern desert regions.",
    icon: "knowledge",
  },
  {
    number: "05",
    title: "Flexible Cycling Tours",
    text: "Choose a cycling style and discuss your preferred dates, group size and experience. Private journeys can be considered around your own interests.",
    icon: "flexibility",
  },
  {
    number: "06",
    title: "Transparent Pricing",
    text: "We believe you should understand what is included before booking, with clear discussions about accommodation, transfers, equipment and additional services.",
    icon: "pricing",
  },
];

const riderReviews = [
  {
    title: "Fun and beautiful!",
    summary:
      "A three-day cycling trip with guide Abdul, with beautiful views, villages and local food. The reviewer highlighted the organisation from Marrakech pickup through to the end of the trip.",
    name: "Trail674128",
    date: "Apr 2026",
  },
  {
    title: "An authentic Atlas experience",
    summary:
      "A week-long guided mountain bike tour through the Atlas Mountains was described as a fantastic, authentic experience, with excellent organisation from arrival through to departure.",
    name: "catherine c",
    date: "Apr 2026",
  },
  {
    title: "A great ride in the mountains",
    summary:
      "The reviewer enjoyed a ride with Abdul and mentioned the mountain scenery and a stop along the route.",
    name: "Stuart H",
    date: "Dec 2025",
  },
  {
    title: "A memorable group cycling day",
    summary:
      "A group of five enjoyed a birthday cycling trip, praising the transfer arrangements, the guide's enthusiasm and the overall experience.",
    name: "Dominic H",
    date: "Nov 2025",
  },
  {
    title: "Unforgettable Atlas Mountains tour",
    summary:
      "A three-day mountain bike tour was praised for its trails, village visits, local knowledge and freshly prepared meals. The reviewer also highlighted the team's attention to dietary needs.",
    name: "Cameron B",
    date: "Nov 2025",
  },
  {
    title: "A memorable E-bike experience",
    summary:
      "The reviewer described an E-bike ride through the Ouirgane Valley with lunch as a highlight of their Marrakech trip, praising guide Mustafa and the mountain views.",
    name: "Viktorija P",
    date: "Nov 2025",
  },
];

const tripAdvisorUrl =
  "https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html";

const faqs = [
  {
    question: "Who is Mountain Bike Morocco?",
    answer:
      "Mountain Bike Morocco is a locally based Moroccan cycling company focused on helping travellers discover the country by bike. Our cycling experiences cover mountain biking, E-MTB, gravel, road cycling, private groups and personalised cycling holidays.",
  },
  {
    question: "Where is your team based?",
    answer:
      "Our cycling experiences are centred around Morocco, particularly the Atlas Mountains and the region around Marrakech and Imlil. We also offer journeys and routes in other parts of the country, depending on the tour.",
  },
  {
    question: "What kinds of cycling tours do you organise?",
    answer:
      "Our cycling styles include mountain biking, E-MTB, gravel cycling, road cycling, luxury cycling holidays and private group adventures. Depending on the itinerary, trips can range from day rides to longer multi-day expeditions.",
  },
  {
    question: "Do I need to be an experienced cyclist?",
    answer:
      "Different tours require different levels of fitness and riding ability. Some routes involve technical mountain terrain, steep climbs or long distances, while others are more relaxed. Tell us about your experience so we can discuss an appropriate option.",
  },
  {
    question: "Can you organise a private cycling holiday?",
    answer:
      "Yes, you can enquire about private trips for friends, families, clubs and groups. Share your dates, group size, preferred cycling discipline and experience so the possible itinerary and arrangements can be discussed.",
  },
  {
    question: "Can I arrange a bike for my trip?",
    answer:
      "Bike availability depends on the discipline, model, size and requested dates. Contact us with your height, riding style and preferred bike type so we can discuss the available options before you travel.",
  },
  {
    question: "Do your cycling tours include accommodation and transfers?",
    answer:
      "The inclusions depend on the particular tour. Some itineraries may include accommodation, meals, transfers, guiding and support services. Please check the details of your chosen tour and confirm all inclusions before booking.",
  },
  {
    question: "How do I start planning a cycling adventure?",
    answer:
      "Contact us with your preferred dates, group size, cycling experience and the kind of adventure you have in mind. We can then discuss possible routes, trip length, services, availability and the next steps.",
  },
];

export default function AboutPage() {
  return (
    <>
      <main className="cycling-listing about-page">
        <section className="cl-hero">
          <img
            className="cl-hero__image"
            src="/images/mountain-bike-morocco-hero.jpg"
            alt="Cycling adventure through the mountain landscapes of Morocco"
            fetchPriority="high"
          />
          <div className="cl-hero__shade" />
          <div className="cl-wrap cl-hero__content">
            <p className="cl-eyebrow">ABOUT US · LOCAL GUIDES · MOROCCO</p>
            <h1>Local Knowledge. Real Moroccan Adventures.</h1>
            <p className="cl-hero__intro">
              We are Mountain Bike Morocco, a locally based cycling team with a
              passion for sharing the country's extraordinary landscapes.
              From the trails of the High Atlas to the open roads, gravel
              tracks and desert regions, we create opportunities to experience
              Morocco from a different perspective: the saddle of a bike.
            </p>
            <div className="cl-actions">
              <Link className="cl-button cl-button--gold" href="/cycling-trips">
                Explore Cycling Tours
              </Link>
              <Link className="cl-button cl-button--outline" href="/contact">
                Meet Our Team
              </Link>
            </div>
            <div className="cl-hero__meta">
              <span>LOCALLY BASED IN MOROCCO</span>
              <span>MTB · E-MTB · GRAVEL · ROAD</span>
              <span>PRIVATE CYCLING ADVENTURES</span>
            </div>
          </div>
        </section>

        <section className="cl-intro cl-wrap">
          <div className="cl-intro__heading">
            <p className="cl-eyebrow cl-eyebrow--dark">OUR STORY</p>
            <h2>
              We know Morocco as home. We want you to experience it as an
              adventure.
            </h2>
          </div>
          <div className="cl-intro__copy">
            <p>
              Mountain Bike Morocco was built around a love of cycling and a
              connection to the landscapes, trails and communities of Morocco.
              We believe that travelling by bike offers something different:
              the chance to move at a natural pace, explore beyond the main
              roads and experience the character of a place along the way.
            </p>
            <p>
              Our focus is the incredible variety of riding Morocco offers.
              The High Atlas brings mountain trails, traditional villages and
              demanding climbs. Around Marrakech, riders can discover rocky
              countryside and open landscapes. Further south, the scenery
              changes towards desert regions, remote tracks and wide horizons.
              Along the coast, quieter roads and rural routes offer another
              way to explore.
            </p>
            <p>
              We are not interested in making every journey look the same.
              Some riders come for technical singletrack, others for long
              gravel distances, road climbs, electric-assisted exploration or
              a private holiday with family and friends. Our role is to help
              you find the right way to experience Morocco, with honest
              conversations about the route, the riding and the practical
              arrangements.
            </p>
            <Link className="cl-text-link" href="/contact">
              Tell us what kind of ride you have in mind{" "}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="about-why">
          <div className="cl-wrap">
            <div className="about-why__heading">
              <p>THE MOUNTAIN BIKE MOROCCO DIFFERENCE</p>
              <h2>More than just a bike tour</h2>
              <div className="about-why__intro">
                We bring together local knowledge, a love of the outdoors and
                a practical approach to organising cycling adventures. We want
                every journey to be about more than covering kilometres: it
                should be about the landscapes, people and experiences along
                the way.
              </div>
            </div>

            <div className="about-why__grid">
              {whyRideWithUs.map((item) => (
                <article className="about-why__card" key={item.number}>
                  <div className="about-why__icon" aria-hidden="true">
                    {item.icon === "experience" && (
                      <svg viewBox="0 0 80 80" fill="none">
                        <path d="M40 7L50 29L74 32L56 49L60 73L40 61L20 73L24 49L6 32L30 29L40 7Z" />
                      </svg>
                    )}
                    {item.icon === "guides" && (
                      <svg viewBox="0 0 80 80" fill="none">
                        <circle cx="40" cy="40" r="32" />
                        <circle
                          cx="29"
                          cy="33"
                          r="3"
                          fill="currentColor"
                          stroke="none"
                        />
                        <circle
                          cx="51"
                          cy="33"
                          r="3"
                          fill="currentColor"
                          stroke="none"
                        />
                        <path d="M27 48C30 54 35 57 40 57C45 57 50 54 53 48" />
                      </svg>
                    )}
                    {item.icon === "safety" && (
                      <svg viewBox="0 0 80 80" fill="none">
                        <path d="M40 12C31 12 24 19 24 28C24 37 31 44 40 44C49 44 56 37 56 28C56 19 49 12 40 12Z" />
                        <path d="M12 37V53C12 57 15 61 19 64L27 70C31 73 36 70 36 65V55C36 51 34 48 31 46L24 41V23" />
                        <path d="M68 37V53C68 57 65 61 61 64L53 70C49 73 44 70 44 65V55C44 51 46 48 49 46L56 41V23" />
                      </svg>
                    )}
                    {item.icon === "knowledge" && (
                      <svg viewBox="0 0 80 80" fill="none">
                        <circle
                          cx="40"
                          cy="17"
                          r="7"
                          fill="currentColor"
                          stroke="none"
                        />
                        <path d="M40 34V69" />
                        <path d="M28 42H40V69H28" />
                        <path d="M40 42H52" />
                      </svg>
                    )}
                    {item.icon === "flexibility" && (
                      <svg viewBox="0 0 80 80" fill="none">
                        <rect x="13" y="19" width="54" height="52" rx="7" />
                        <path d="M26 10V26M54 10V26M14 34H66" />
                        <path d="M27 50L36 59L54 42" />
                      </svg>
                    )}
                    {item.icon === "pricing" && (
                      <svg viewBox="0 0 80 80" fill="none">
                        <path d="M12 38H25L34 27C38 22 44 24 44 30L42 39H60C65 39 68 44 65 48C69 52 66 58 61 59C63 64 59 68 54 68H35C30 68 27 65 24 62L12 56V38Z" />
                        <path d="M12 38V56" />
                        <path d="M43 39L49 28C52 22 60 24 60 30L57 40" />
                      </svg>
                    )}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            <div className="about-why__footer">
              <p>Come and discover Morocco with people who call it home.</p>
              <Link className="about-why__button" href="/contact">
                PLAN YOUR CYCLING ADVENTURE
              </Link>
            </div>
          </div>
        </section>

        <section className="about-page__detail-section" id="equipment-fleet">
          <div className="cl-wrap about-page__split">
            <div className="about-page__split-image">
              <img
                src="/images/e-mtb-tour-morocco.jpg"
                alt="A mountain bike ready for a cycling journey through Morocco"
                loading="lazy"
              />
            </div>
            <div className="about-page__split-copy">
              <p className="cl-eyebrow cl-eyebrow--dark">
                OUR BIKES &amp; EQUIPMENT
              </p>
              <h2>The right equipment makes every ride better.</h2>
              <p>
                We understand that the bike is an important part of the
                experience. The right setup can make a big difference on
                Morocco's varied terrain, whether you are riding mountain
                trails, exploring gravel roads or tackling long mountain
                stages.
              </p>
              <p>
                Before travelling, we encourage every rider to consider bike
                fit, suspension setup, tyres, brakes and the equipment needed
                for their chosen discipline. Mechanical preparation is
                particularly important when riding in remote mountain areas.
              </p>
              <p>
                If you need a supplied bike, tell us your height, preferred
                discipline and riding experience when enquiring. Bike models,
                sizes, E-MTB availability and the exact equipment included
                should be confirmed for your dates. Riders bringing their own
                bikes should arrange a service before travelling and let us
                know about any specialist parts they may require.
              </p>
              <Link
                className="cl-button cl-button--dark"
                href="/contact?request=equipment-and-bike-availability"
              >
                Ask About Bikes &amp; Equipment
              </Link>
            </div>
          </div>
        </section>

        <section className="cl-editorial">
          <div className="cl-editorial__image">
            <img
              src="/images/group-cycling-atlas-mountains.jpg"
              alt="Cyclists riding together through the Atlas region of Morocco"
              loading="lazy"
            />
          </div>
          <div className="cl-editorial__content">
            <p className="cl-eyebrow cl-eyebrow--dark">
              THE PEOPLE &amp; PLACES
            </p>
            <h2>Discover the Morocco that exists beyond the main roads.</h2>
            <p>
              For us, cycling is one of the best ways to experience the
              character of Morocco. It brings you closer to the landscapes,
              the changing scenery and the everyday life of the places you
              travel through.
            </p>
            <p>
              In the Atlas Mountains, a ride can take you past traditional
              villages, terraced fields and dramatic mountain scenery. In
              other parts of the country, the experience may be shaped by
              open plateaus, desert landscapes, coastal roads or quiet rural
              tracks.
            </p>
            <p>
              We want riders to have time to appreciate these places rather
              than simply pass through them. A good cycling holiday is
              remembered for the journey, the people you meet and the
              moments between the planned stages.
            </p>
            <Link className="cl-button cl-button--dark" href="/destinations">
              Explore Moroccan Destinations
            </Link>
          </div>
        </section>

        {/* CYCLING STYLE CARDS — HOMEPAGE STYLE CARD STRUCTURE */}
        <section className="cl-tours" id="cycling-styles">
          <div className="cl-wrap">
            <div className="cl-section-heading">
              <div>
                <p className="cl-eyebrow cl-eyebrow--dark">
                  OUR CYCLING EXPERIENCES
                </p>
                <h2>Different ways to discover Morocco by bike.</h2>
              </div>
              <p>
                Every rider has a different idea of the perfect cycling
                adventure. We offer different cycling styles and trip formats
                so you can explore the experience that suits your interests,
                ability and travel plans.
              </p>
            </div>

            <div className="about-page__style-grid">
              {cyclingStyles.map((style) => (
                <article
                  className="about-page__style-card"
                  key={style.number}
                >
                  <Link href={style.href} className="about-page__style-image">
                    <img
                      src={style.image}
                      alt={style.title}
                      loading="lazy"
                    />
                    <span>{style.label}</span>
                  </Link>

                  <div className="about-page__style-content">
                    <span className="about-page__style-number">
                      {style.number}
                    </span>
                    <h3>
                      <Link href={style.href}>{style.title}</Link>
                    </h3>
                    <p>{style.description}</p>
                    <Link
                      className="about-page__card-link"
                      href={style.href}
                    >
                      Explore tours <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cl-dark-band">
          <div className="cl-wrap cl-dark-band__inner">
            <div>
              <p className="cl-eyebrow">OUR APPROACH</p>
              <h2>
                Every adventure starts with understanding the people taking
                part.
              </h2>
            </div>
            <div>
              <p>
                We believe the best trips are built around the riders, not
                simply a fixed route. Your experience, fitness, interests,
                preferred pace and available time all help determine the kind
                of journey worth planning. We want you to understand what
                your chosen ride involves before setting off.
              </p>
              <Link className="cl-button cl-button--gold" href="/contact">
                Help Me Choose a Tour
              </Link>
            </div>
          </div>
        </section>

        {/* DESTINATION CARDS — HOMEPAGE DESTINATION CARD STRUCTURE */}
        <section className="cl-regions cl-wrap">
          <div className="cl-section-heading">
            <div>
              <p className="cl-eyebrow cl-eyebrow--dark">OUR MOROCCO</p>
              <h2>A country of mountains, deserts, valleys and coastlines.</h2>
            </div>
            <p>
              Morocco is a country of remarkable contrasts. These are some of
              the regions that inspire our cycling journeys, each with its
              own scenery, character and riding possibilities.
            </p>
          </div>

          <div className="about-page__destination-grid">
            {destinations.map((destination) => (
              <article
                className="about-page__destination-card"
                key={destination.title}
              >
                <Link
                  href={destination.href}
                  className="about-page__destination-image"
                >
                  <img
                    src={destination.image}
                    alt={destination.title}
                    loading="lazy"
                  />
                  <span>CYCLING DESTINATION</span>
                </Link>

                <div>
                  <h3>
                    <Link href={destination.href}>{destination.title}</Link>
                  </h3>
                  <p>{destination.text}</p>
                  <Link
                    className="about-page__card-link"
                    href={destination.href}
                  >
                    Explore destination <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-page__responsible-section">
          <div className="cl-wrap about-page__responsible-grid">
            <div className="about-page__responsible-copy">
              <p className="cl-eyebrow cl-eyebrow--dark">
                RESPONSIBLE TOURISM
              </p>
              <h2>
                Respect for Morocco is at the heart of every good journey.
              </h2>
              <p>
                Morocco's mountains, villages, valleys and desert environments
                are more than beautiful places to ride. They are home to
                communities, families, farmers and traditions that deserve
                respect. We believe that travelling responsibly should be
                part of every cycling adventure.
              </p>
              <p>
                We encourage riders to follow appropriate routes, respect
                private property and farmland, carry litter out, use water
                thoughtfully and ask before photographing local people.
                Small decisions can make a meaningful difference to the
                places we visit.
              </p>
              <p>
                We also believe in the value of local knowledge and local
                services. Taking time to appreciate the communities along
                the route helps make a cycling holiday more meaningful and
                creates a better connection with the country.
              </p>
            </div>
            <div className="about-page__responsible-image">
              <img
                src="/images/group-cycling-atlas-mountains.jpg"
                alt="Cyclists exploring a rural route in Morocco's Atlas Mountains"
                loading="lazy"
              />
              <div className="about-page__image-caption">
                <span>RIDE CONSIDERATELY</span>
                <strong>Respect the trail. Respect the community.</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="about-safety" aria-labelledby="about-safety-title">
          <div className="cl-wrap">
            <div className="about-safety__heading">
              <div>
                <p className="cl-eyebrow">SAFETY &amp; SUPPORT</p>
                <h2 id="about-safety-title">How we prepare for your ride</h2>
              </div>
              <p>
                Cycling in Morocco can take you into remote mountain areas,
                quiet rural landscapes and challenging terrain. We believe
                every journey should begin with an appropriate understanding
                of the route, the conditions and the people taking part.
              </p>
            </div>
            <div className="about-safety__grid">
              {principles.map((principle) => (
                <article key={principle.number}>
                  <span aria-hidden="true">{principle.number}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-reviews" id="reviews">
          <div className="cl-wrap">
            <div className="about-reviews__header">
              <p className="cl-eyebrow cl-eyebrow--dark">
                SHARED BY OUR RIDERS
              </p>
              <h2>Experiences that make the journey memorable.</h2>
              <div
                className="about-reviews__score"
                aria-label="4.8 out of 5 bubbles on TripAdvisor"
              >
                <strong>4.8</strong>
                <span className="about-reviews__stars" aria-hidden="true">
                  ★★★★★
                </span>
              </div>
              <p className="about-reviews__summary">
                4.8 out of 5 · 149 TripAdvisor reviews
              </p>
              <a
                className="about-reviews__all-link"
                href={tripAdvisorUrl}
                target="_blank"
                rel="noreferrer"
              >
                Read all 149 reviews on TripAdvisor{" "}
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="about-reviews__grid">
              {riderReviews.map((review) => (
                <article className="about-review-card" key={review.name}>
                  <div className="about-review-card__topline">
                    <span
                      className="about-reviews__stars"
                      aria-label="5 out of 5 bubbles"
                    >
                      ★★★★★
                    </span>
                    <a
                      href={tripAdvisorUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="about-review-card__source"
                    >
                      TripAdvisor <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                  <span
                    className="about-review-card__quote-mark"
                    aria-hidden="true"
                  >
                    “
                  </span>
                  <h3 className="about-review-card__title">{review.title}</h3>
                  <blockquote>{review.summary}</blockquote>
                  <p className="about-review-card__author">
                    <strong>{review.name}</strong>
                    <span> · {review.date}</span>
                  </p>
                </article>
              ))}
            </div>

            <p className="about-reviews__note">
              Review cards are concise summaries of customer reviews displayed
              on TripAdvisor. Read the original reviews and latest ratings
              directly on TripAdvisor.
            </p>
          </div>
        </section>

        <section className="cl-faq">
          <div className="cl-wrap cl-faq__inner">
            <div className="cl-faq__intro">
              <p className="cl-eyebrow cl-eyebrow--dark">GET TO KNOW US</p>
              <h2>Frequently asked questions</h2>
              <p>
                Learn more about Mountain Bike Morocco, our cycling
                experiences and how to start planning your adventure.
              </p>
              <Link className="cl-text-link" href="/contact">
                Ask us a question <span aria-hidden="true">↗</span>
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
            src="/images/group-cycling-atlas-mountains.jpg"
            alt="Cycling group riding through Morocco's mountain landscape"
            loading="lazy"
          />
          <div className="cl-final-cta__overlay" />
          <div className="cl-wrap cl-final-cta__content">
            <p className="cl-eyebrow">YOUR MOROCCAN CYCLING ADVENTURE</p>
            <h2>Come and discover Morocco with us.</h2>
            <p>
              Whether you dream of riding the High Atlas, exploring quiet
              gravel tracks, climbing mountain roads or sharing a private
              cycling holiday with friends, we would love to hear about your
              plans. Tell us what inspires you and let's start discussing
              your next adventure in Morocco.
            </p>
            <div className="cl-actions">
              <Link
                className="cl-button cl-button--gold"
                href="/contact?request=plan-cycling-trip"
              >
                Plan Your Trip
              </Link>
              <Link
                className="cl-button cl-button--outline"
                href="/cycling-trips"
              >
                View All Cycling Tours
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER — PRESERVED SITE FOOTER STRUCTURE */}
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
              Guided mountain biking, E-MTB, gravel, road, luxury cycling and
              private group experiences across Morocco. Discover the
              landscapes, trails and local culture at your own pace.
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
            <Link href="/cycling-trips/private-groups">Private Groups</Link>
          </div>

          <div>
            <h3>Destinations</h3>
            <Link href="/destinations/atlas-mountains">Atlas Mountains</Link>
            <Link href="/destinations/toubkal">Imlil &amp; Toubkal</Link>
            <Link href="/destinations/marrakech">Marrakech</Link>
            <Link href="/destinations/agafay-desert">Agafay Desert</Link>
            <Link href="/destinations/sahara-desert">Sahara Desert</Link>
            <Link href="/destinations/atlantic-coast">Atlantic Coast</Link>
            <Link href="/destinations">All Destinations</Link>
          </div>

          <div>
            <h3>Let's Plan</h3>
            <Link href="/about">About Us</Link>
            <Link href="/events">Events</Link>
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

        /* ABOUT PAGE — INDEPENDENT CYCLING STYLE & DESTINATION CARDS */
        .about-page__style-grid,
        .about-page__destination-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 26px;
          width: 100%;
          margin-top: 42px;
          align-items: stretch;
        }
        .about-page__style-card,
        .about-page__destination-card {
          display: flex;
          min-width: 0;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid #e7e3dc;
          border-radius: 12px;
          background: #fff;
          box-shadow: 0 8px 28px rgba(32, 36, 31, .055);
          transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease;
        }
        .about-page__style-card:hover,
        .about-page__destination-card:hover {
          transform: translateY(-5px);
          border-color: #d5c5a7;
          box-shadow: 0 17px 38px rgba(32, 36, 31, .12);
        }
        .about-page__style-image,
        .about-page__destination-image {
          position: relative;
          display: block;
          height: auto;
          aspect-ratio: 1.42 / 1;
          overflow: hidden;
          background: #e5e1d8;
          text-decoration: none;
        }
        .about-page__style-image::after,
        .about-page__destination-image::after {
          position: absolute;
          inset: 35% 0 0;
          background: linear-gradient(180deg, transparent 0%, rgba(13, 20, 15, .68) 100%);
          content: "";
          pointer-events: none;
        }
        .about-page__style-image img,
        .about-page__destination-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .65s cubic-bezier(.2,.7,.2,1);
        }
        .about-page__style-card:hover .about-page__style-image img,
        .about-page__destination-card:hover .about-page__destination-image img {
          transform: scale(1.055);
        }
        .about-page__style-image > span,
        .about-page__destination-image > span {
          position: absolute;
          z-index: 1;
          right: 18px;
          bottom: 17px;
          left: 18px;
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .15em;
          line-height: 1.4;
          text-transform: uppercase;
        }
        .about-page__style-content,
        .about-page__destination-card > div {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 25px 25px 24px;
        }
        .about-page__style-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 35px;
          height: 29px;
          margin-bottom: 15px;
          padding: 0 9px;
          border: 1px solid #e4d7c0;
          border-radius: 3px;
          color: #8a7046;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .08em;
        }
        .about-page__style-content h3,
        .about-page__destination-card h3 {
          margin: 0 0 12px;
          color: #20241f;
          font-family: inherit;
          font-size: clamp(21px, 2vw, 25px);
          font-weight: 650;
          letter-spacing: -.035em;
          line-height: 1.2;
        }
        .about-page__style-content h3 a,
        .about-page__destination-card h3 a {
          color: inherit;
          text-decoration: none;
          transition: color .2s ease;
        }
        .about-page__style-content h3 a:hover,
        .about-page__destination-card h3 a:hover { color: #967746; }
        .about-page__style-content p,
        .about-page__destination-card p {
          margin: 0 0 23px;
          color: #686b63;
          font-size: 15px;
          line-height: 1.75;
        }
        .about-page__card-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-top: auto;
          padding-top: 14px;
          border-top: 1px solid #e9e5de;
          color: #283d30;
          font-size: 11px;
          font-weight: 750;
          letter-spacing: .09em;
          line-height: 1.4;
          text-decoration: none;
          text-transform: uppercase;
          transition: color .2s ease, gap .2s ease;
        }
        .about-page__card-link:hover {
          gap: 15px;
          color: #a47d43;
        }
        .about-page__card-link span {
          font-size: 16px;
          line-height: 1;
        }
        @media (max-width: 1000px) {
          .about-page__style-grid,
          .about-page__destination-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 680px) {
          .about-page__style-grid,
          .about-page__destination-grid {
            grid-template-columns: 1fr;
            gap: 19px;
            margin-top: 28px;
          }
          .about-page__style-image,
          .about-page__destination-image { aspect-ratio: 1.55 / 1; }
          .about-page__style-content,
          .about-page__destination-card > div { padding: 22px 21px 21px; }
          .about-page__style-content h3,
          .about-page__destination-card h3 { font-size: 23px; }
        }
        .about-why {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(58px, 6vw, 82px) 0 64px;
          background-color: #fff;
          background-image:
            repeating-radial-gradient(
              ellipse at 0% 18%,
              transparent 0,
              transparent 18px,
              rgba(48, 55, 50, .055) 19px,
              transparent 20px,
              transparent 28px
            ),
            repeating-radial-gradient(
              ellipse at 100% 82%,
              transparent 0,
              transparent 21px,
              rgba(48, 55, 50, .05) 22px,
              transparent 23px,
              transparent 31px
            );
          background-size: 470px 560px, 520px 610px;
          background-position: left top, right bottom;
          background-repeat: no-repeat;
        }
        .about-why__heading {
          max-width: 1080px;
          margin: 0 auto;
          text-align: center;
        }
        .about-why__heading > p {
          margin: 0 0 6px;
          color: #202020;
          font-size: clamp(19px, 2vw, 23px);
          font-weight: 500;
          letter-spacing: .015em;
        }
        .about-why__heading h2 {
          margin: 0 0 19px;
          color: #ed1c24;
          font-size: clamp(25px, 2.5vw, 31px);
          font-weight: 500;
          letter-spacing: .015em;
          line-height: 1.25;
        }
        .about-why__intro {
          max-width: 1050px;
          margin: 0 auto;
          color: #555;
          font-size: clamp(15px, 1.4vw, 18px);
          font-style: italic;
          line-height: 1.7;
        }
        .about-why__grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          column-gap: clamp(24px, 4vw, 58px);
          row-gap: 28px;
          max-width: 1160px;
          margin: 28px auto 0;
        }
        .about-why__card {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .about-why__icon {
          display: flex;
          width: 82px;
          height: 82px;
          align-items: center;
          justify-content: center;
          margin-bottom: 15px;
          color: #ed1c24;
        }
        .about-why__icon svg {
          display: block;
          width: 78px;
          height: 78px;
          overflow: visible;
          stroke: currentColor;
          stroke-width: 6;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .about-why__card h3 {
          margin: 0 0 12px;
          color: #ed1c24;
          font-size: clamp(16px, 1.5vw, 19px);
          font-weight: 500;
          line-height: 1.35;
          text-transform: uppercase;
        }
        .about-why__card p {
          max-width: 365px;
          margin: 0;
          color: #555;
          font-size: 15.5px;
          line-height: 1.72;
        }
        .about-why__footer {
          margin-top: 42px;
          text-align: center;
        }
        .about-why__footer p {
          margin: 0 0 18px;
          color: #202020;
          font-size: clamp(17px, 1.8vw, 22px);
          line-height: 1.5;
        }
        .about-why__button {
          display: inline-flex;
          min-height: 44px;
          align-items: center;
          justify-content: center;
          padding: 12px 30px;
          background: #ed1c24;
          color: #fff;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: .04em;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }
        .about-why__button:hover {
          transform: translateY(-2px);
          background: #c9151c;
        }
        .about-page__detail-section {
          padding: clamp(76px, 9vw, 126px) 0;
          background: #fffefa;
        }
        .about-page__split {
          display: grid;
          grid-template-columns: minmax(0, .94fr) minmax(0, 1.06fr);
          align-items: center;
          gap: clamp(34px, 6vw, 86px);
        }
        .about-page__split-image {
          min-height: 520px;
          overflow: hidden;
          background: #d9d6cc;
        }
        .about-page__split-image img {
          width: 100%;
          height: 100%;
          min-height: 520px;
          object-fit: cover;
        }
        .about-page__split-copy h2,
        .about-page__responsible-copy h2 {
          max-width: 660px;
          margin-bottom: 22px;
          font-size: clamp(34px, 4.2vw, 56px);
          letter-spacing: -.055em;
          line-height: 1.08;
        }
        .about-page__split-copy p:not(.cl-eyebrow),
        .about-page__responsible-copy p:not(.cl-eyebrow) {
          color: #55584f;
          font-size: 16px;
          line-height: 1.9;
        }
        .about-page__split-copy .cl-button { margin-top: 8px; }
        .about-page__responsible-section {
          padding: clamp(76px, 9vw, 126px) 0;
          background: #f1eee8;
        }
        .about-page__responsible-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, .88fr);
          align-items: center;
          gap: clamp(38px, 7vw, 96px);
        }
        .about-page__responsible-image {
          position: relative;
          min-height: 490px;
          overflow: hidden;
          background: #d9d6cc;
        }
        .about-page__responsible-image img {
          width: 100%;
          height: 100%;
          min-height: 490px;
          object-fit: cover;
        }
        .about-page__image-caption {
          position: absolute;
          right: 18px;
          bottom: 18px;
          left: 18px;
          display: grid;
          gap: 6px;
          padding: 18px 21px;
          background: rgba(24, 29, 23, .88);
          color: #fff;
        }
        .about-page__image-caption span {
          color: #f1bd99;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .18em;
        }
        .about-page__image-caption strong {
          font-size: 18px;
          line-height: 1.3;
        }
        .about-reviews {
          padding: clamp(75px, 8.5vw, 118px) 0;
          background: #f8f7f5;
        }
        .about-reviews__header {
          max-width: 760px;
          margin: 0 auto 54px;
          text-align: center;
        }
        .about-reviews__header .cl-eyebrow {
          justify-content: center;
          margin-bottom: 18px;
          color: #e65d32;
        }
        .about-reviews__header .cl-eyebrow::before { display: none; }
        .about-reviews__header h2 {
          margin: 0 auto 24px;
          color: #201e1c;
          font-size: clamp(38px, 5.2vw, 62px);
          letter-spacing: -.06em;
          line-height: 1.04;
        }
        .about-reviews__score {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          margin-bottom: 7px;
        }
        .about-reviews__score strong {
          color: #e65d32;
          font-size: 27px;
          font-weight: 600;
        }
        .about-reviews__stars {
          color: #e38d17;
          font-size: 19px;
          letter-spacing: 1px;
          white-space: nowrap;
        }
        .about-reviews__summary {
          margin: 0 0 18px;
          color: #79756f;
          font-size: 15px;
        }
        .about-reviews__all-link {
          display: inline-flex;
          min-height: 43px;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 10px 21px;
          border: 1px solid #ddd9d3;
          border-radius: 999px;
          background: #fff;
          color: #27231f;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          transition: background .2s ease, border-color .2s ease;
        }
        .about-reviews__all-link:hover {
          border-color: #c8794e;
          background: #fff8f2;
        }
        .about-reviews__grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          align-items: start;
          gap: 22px;
        }
        .about-review-card {
          min-width: 0;
          padding: 26px 27px 24px;
          border: 1px solid #e1ddd8;
          border-radius: 5px;
          background: #fff;
          box-shadow: 0 2px 7px rgba(25, 21, 16, .045);
        }
        .about-review-card__topline {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .about-review-card__topline .about-reviews__stars {
          font-size: 18px;
        }
        .about-review-card__source {
          color: #716c66;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
        }
        .about-review-card__quote-mark {
          display: block;
          height: 30px;
          margin-top: 11px;
          color: #27231f;
          font-family: Georgia, serif;
          font-size: 40px;
          font-weight: 700;
          line-height: 1;
        }
        .about-review-card__title {
          margin: 0 0 10px;
          color: #24211e;
          font-size: 17px;
          line-height: 1.35;
        }
        .about-review-card blockquote {
          margin: 0 0 19px;
          color: #4d4945;
          font-size: 16px;
          line-height: 1.72;
        }
        .about-review-card__author {
          margin: 0;
          color: #89817a;
          font-size: 14px;
          line-height: 1.5;
        }
        .about-review-card__author strong {
          color: #24211e;
          font-weight: 700;
        }
        .about-reviews__note {
          margin: 24px 0 0;
          color: #79756f;
          font-size: 12px;
          text-align: center;
        }
        @media (max-width: 1000px) {
          .about-why__grid {
            column-gap: 25px;
            row-gap: 34px;
          }
          .about-reviews__grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .about-page__split { gap: 34px; }
          .about-page__split-image,
          .about-page__split-image img { min-height: 430px; }
          .about-page__responsible-grid { gap: 34px; }
          .about-page__responsible-image,
          .about-page__responsible-image img { min-height: 430px; }
        }
        @media (max-width: 680px) {
          .about-why {
            padding: 58px 0 54px;
            background-size: 300px 390px, 330px 420px;
          }
          .about-why__grid {
            grid-template-columns: 1fr;
            row-gap: 31px;
            max-width: 430px;
            margin-top: 32px;
          }
          .about-why__icon {
            width: 70px;
            height: 70px;
            margin-bottom: 11px;
          }
          .about-why__icon svg {
            width: 68px;
            height: 68px;
          }
          .about-why__card h3 { margin-bottom: 8px; }
          .about-why__card p { font-size: 15px; }
          .about-why__footer { margin-top: 34px; }
          .about-reviews__grid,
          .about-page__split,
          .about-page__responsible-grid { grid-template-columns: 1fr; }
          .about-page__split-image,
          .about-page__split-image img,
          .about-page__responsible-image,
          .about-page__responsible-image img { min-height: 300px; }
          .about-review-card { padding: 23px; }
          .about-reviews__header { margin-bottom: 36px; }
          .about-reviews__header h2 {
            font-size: clamp(36px, 10vw, 46px);
          }
        }

        .about-page {
          --about-ink: #202a23;
          --about-muted: #525d54;
          --about-paper: #fbfaf6;
          --about-sand: #f2eee5;
          --about-green: #19392d;
          --about-gold: #e6bd79;
          --about-line: #e8e3d9;
          --about-display: var(--serif, Georgia, serif);
          background: var(--about-paper);
          color: var(--about-ink);
          font-family: var(--sans, Arial, sans-serif);
        }

        .about-page .cl-hero {
          min-height: clamp(620px, 81svh, 840px);
          align-items: end;
        }

        .about-page .cl-hero__image {
          object-position: center 48%;
        }

        .about-page .cl-hero__shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .9), rgba(12, 25, 19, .5) 54%, transparent 91%),
            linear-gradient(0deg, rgba(12, 25, 19, .74), transparent 70%);
        }

        .about-page .cl-hero__content {
          padding-block: clamp(104px, 12vw, 150px) clamp(44px, 7vw, 85px);
        }

        .about-page .cl-hero h1 {
          max-width: 16ch;
          color: #fff;
          font-family: var(--about-display);
          font-size: clamp(52px, 7.4vw, 112px);
          font-weight: 600;
          letter-spacing: -.05em;
          line-height: .99;
          text-wrap: balance;
        }

        .about-page .cl-hero__intro {
          max-width: 59ch;
          color: #fff;
          font-size: clamp(1rem, 1.45vw, 1.125rem);
          line-height: 1.7;
        }

        .about-page .cl-hero__meta {
          max-width: 72ch;
          gap: 10px 24px;
          margin-top: 34px;
          font-size: .75rem;
          letter-spacing: .09em;
        }

        .about-page :is(.cl-hero, .cl-dark-band, .cl-final-cta) .cl-eyebrow {
          color: var(--about-gold);
        }

        .about-page .cl-button {
          min-height: 48px;
          border-radius: 7px;
          font-size: .9375rem;
          letter-spacing: normal;
          text-transform: none;
        }

        .about-page .cl-button--gold {
          background: var(--about-gold);
          border-color: var(--about-gold);
          color: var(--about-ink);
        }

        .about-page .cl-button--gold:hover {
          background: #f2cf95;
          border-color: #f2cf95;
          color: var(--about-ink);
        }

        .about-page .cl-button--dark {
          background: var(--about-green);
          color: #fff;
        }

        .about-page :is(.cl-intro__heading, .cl-editorial__content, .cl-section-heading,
          .cl-dark-band__inner, .cl-faq__intro, .cl-final-cta__content,
          .about-why__heading, .about-reviews__header) h2 {
          font-family: var(--about-display);
          font-size: clamp(34px, 4.4vw, 62px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .about-page .cl-intro {
          padding-block: clamp(62px, 8vw, 120px);
        }

        .about-page .cl-intro__heading {
          padding-top: 20px;
          border-top: 2px solid #ad8242;
        }

        .about-page :is(.cl-intro__copy, .cl-section-heading) > p {
          color: var(--about-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        .about-page .cl-section-heading {
          padding-bottom: 24px;
          border-bottom: 1px solid var(--about-line);
        }

        .about-page .about-why__heading > p {
          margin-bottom: 15px;
          color: #79511f;
          font-size: .75rem;
          font-weight: 800;
          letter-spacing: .15em;
        }

        .about-page .about-why__heading h2 {
          color: var(--about-ink);
        }

        .about-page :is(.cl-tours, .cl-editorial, .cl-faq) {
          background: var(--about-sand);
        }

        .about-page .cl-dark-band {
          background: var(--about-green);
        }

        .about-page .cl-final-cta__overlay {
          background: linear-gradient(90deg, rgba(12, 25, 19, .91), rgba(12, 25, 19, .73) 57%, rgba(12, 25, 19, .32));
        }

        .about-page .cl-final-cta__content > p:not(.cl-eyebrow) {
          color: #fff;
          font-size: 1rem;
          line-height: 1.75;
        }

        .about-page .cl-faq-item[open] summary span {
          transform: rotate(45deg);
        }

        .about-page :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .about-page :is(.about-page__style-image, .about-page__destination-image):focus-visible {
          outline-color: #fff;
          outline-offset: -4px;
        }

        @media (max-width: 680px) {
          .about-page .cl-hero {
            min-height: 580px;
          }

          .about-page .cl-hero__image {
            object-position: 56% center;
          }

          .about-page .cl-hero__shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .96), rgba(12, 25, 19, .8) 55%, rgba(12, 25, 19, .35));
          }

          .about-page .cl-hero h1 {
            font-size: clamp(40px, 10vw, 62px);
          }

          .about-page .cl-hero__meta {
            margin-top: 26px;
          }

          .about-page .cl-final-cta__overlay {
            background: rgba(12, 25, 19, .79);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-page .cl-button,
          .about-page :is(.about-page__style-card, .about-page__destination-card):hover,
          .about-page :is(.about-page__style-card, .about-page__destination-card) img {
            transition: none;
            transform: none;
          }

          .about-page :is(.about-page__style-card, .about-page__destination-card):hover img {
            transform: none;
          }
        }

        .about-page .about-safety {
          padding-block: clamp(60px, 8vw, 112px);
          background: var(--about-green);
          color: #fff;
        }

        .about-page .about-safety__heading {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr);
          align-items: end;
          gap: clamp(20px, 5vw, 72px);
          margin-bottom: clamp(28px, 4vw, 52px);
        }

        .about-page .about-safety__heading .cl-eyebrow {
          color: var(--about-gold);
        }

        .about-page .about-safety__heading h2 {
          margin: 0;
          color: #fff;
          font-family: var(--about-display);
          font-size: clamp(36px, 5vw, 68px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.06;
          text-wrap: balance;
        }

        .about-page .about-safety__heading > p {
          max-width: 53ch;
          margin: 0;
          color: #e0e9e3;
          font-size: 1rem;
          line-height: 1.75;
        }

        .about-page .about-safety__grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1px;
          overflow: hidden;
          border: 1px solid #526d61;
          border-radius: 16px;
          background: #526d61;
        }

        .about-page .about-safety__grid article {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          align-content: start;
          gap: 10px 18px;
          min-width: 0;
          padding: clamp(20px, 3vw, 34px);
          background: #234638;
        }

        .about-page .about-safety__grid article > span {
          margin-top: .3em;
          color: var(--about-gold);
          font-size: .8125rem;
          font-weight: 800;
          letter-spacing: .08em;
        }

        .about-page .about-safety__grid h3 {
          margin: 0;
          color: #fff;
          font-size: clamp(1.125rem, 2vw, 1.375rem);
          font-weight: 700;
          line-height: 1.3;
        }

        .about-page .about-safety__grid p {
          grid-column: 2;
          margin: 0;
          color: #e0e9e3;
          font-size: 1rem;
          line-height: 1.7;
        }

        @media (max-width: 720px) {
          .about-page .about-safety__heading,
          .about-page .about-safety__grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
