import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Jbel Saghro Cycling Guide | Mountain Bike Morocco",
  description:
    "Plan a cycling adventure in Jbel Saghro, southern Morocco. Explore rugged terrain, remote tracks, bike choice, route planning, water, support and responsible riding with this practical guide.",
  alternates: { canonical: "/journal/jbel-saghro-cycling" },
  openGraph: {
    title: "Jbel Saghro Cycling Guide",
    description:
      "Practical advice for cycling Jbel Saghro in southern Morocco, from terrain and bike setup to remote-route logistics, seasonal conditions and support.",
    type: "article",
    images: ["/images/saghro-morocco-bike-tour.jpg"],
  },
};

const relatedArticles = [
  {
    category: "MOUNTAIN BIKE GUIDES",
    title: "Best Mountain Bike Trails in Morocco",
    text: "Compare trail types across Morocco and match the terrain to your experience.",
    image: "/images/mtb-tours-morocco.jpg",
    href: "/journal/best-mountain-bike-trails-morocco",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Complete Gravel Bike Morocco",
    text: "Plan your bike setup, navigation, daily distances and support for a gravel trip.",
    image: "/images/gravel-bike-tour-morocco.jpg",
    href: "/journal/complete-gravel-bike-morocco",
  },
  {
    category: "DESERT ADVENTURES",
    title: "Sahara Desert E-Bike Adventure",
    text: "Learn how terrain, battery range, water and remote travel shape an e-bike trip.",
    image: "/images/sahara-desert-ebike-expeditions.jpg",
    href: "/journal/sahara-desert-ebike-adventure",
  },
];

const faqs = [
  {
    question: "What is Jbel Saghro like for cycling?",
    answer:
      "The region is known for rugged, open landscapes and remote-feeling terrain. A ride may involve rocky tracks, rough surfaces and long gaps between services. The exact experience depends on route choice, recent conditions, bike type and the support plan.",
  },
  {
    question: "Is Jbel Saghro better for MTB or gravel?",
    answer:
      "It depends on the route. An MTB is generally the more flexible choice for rough, rocky or steep tracks. Gravel can work on routes with suitable road and hardpack surfaces, but tyre clearance, gearing and comfort should be assessed against the roughest sections. Ask for a route description before selecting a bike.",
  },
  {
    question: "When should I plan a cycling trip in Jbel Saghro?",
    answer:
      "Spring and autumn are often considered for southern Morocco, but conditions vary by year, altitude and route. Heat, cold nights, wind and recent rainfall can affect comfort and access. Check a current forecast and local route conditions for your travel dates rather than relying on the season alone.",
  },
  {
    question: "Will I have access to water and shops along the route?",
    answer:
      "Do not assume that supplies will be available at regular intervals on remote stages. Confirm water carrying capacity, food stops, resupply points, support-vehicle access and emergency arrangements in advance. The plan should account for the most remote section of each day.",
  },
  {
    question: "Can I ride Jbel Saghro on an E-MTB?",
    answer:
      "An E-MTB may suit some routes, but battery range and charging logistics are especially important when services are sparse. Route distance, climbing, surface, assistance mode, rider load and temperature affect battery use. Confirm charging options and the contingency plan before booking.",
  },
  {
    question: "What should I confirm before booking a Jbel Saghro trip?",
    answer:
      "Ask for daily distances, ascent, surface, technical difficulty, start and finish points, transfers, accommodation, water and meals, luggage handling, bike arrangements, mechanical support and emergency procedures. Also clarify inclusions, exclusions and how the itinerary may change if conditions are unsuitable.",
  },
];

export default function JbelSaghroCyclingPage() {
  return (
    <main className="jbel-saghro-article journal-article-page" id="top">
      <div className="article-breadcrumbs article-shell" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span><Link href="/journal">Journal</Link><span>/</span><span>Jbel Saghro Cycling</span>
      </div>

      <header className="article-hero article-shell">
        <div className="article-hero-copy">
          <p className="article-eyebrow">DESTINATION GUIDE · SOUTHERN MOROCCO</p>
          <h1>Jbel Saghro Cycling</h1>
          <p className="article-deck">
            Jbel Saghro offers a rugged southern-Moroccan setting for riders seeking open landscapes, rocky tracks and a sense of remoteness beyond the better-known High Atlas. Successful trips depend on careful route selection, realistic daily stages, water planning and a support arrangement suited to the distance between services. This guide explains what to consider when choosing a cycling style and preparing for the terrain.
          </p>
          <div className="article-meta"><span>6 MIN READ</span><span>JBEL SAGHRO · SOUTH MOROCCO · CYCLING</span></div>
        </div>
        <figure className="article-hero-image">
          <img src="/images/saghro-morocco-bike-tour.jpg" alt="Cycling among the rugged landscapes of Jbel Saghro in southern Morocco" fetchPriority="high" />
          <figcaption>Plan remote stages around terrain, water, weather and access to support—not distance alone.</figcaption>
        </figure>
      </header>

      <div className="article-main-grid article-shell">
        <aside className="article-toc">
          <p>IN THIS GUIDE</p>
          <a href="#saghro-landscape">Understanding the landscape</a>
          <a href="#saghro-riding">What cycling is like</a>
          <a href="#saghro-bike-choice">Choose your bike</a>
          <a href="#saghro-route-planning">Route planning and distance</a>
          <a href="#saghro-water-support">Water and remote support</a>
          <a href="#saghro-season">Weather and timing</a>
          <a href="#saghro-equipment">Equipment and bike setup</a>
          <a href="#saghro-accommodation">Logistics and accommodation</a>
          <a href="#saghro-responsible">Responsible riding</a>
          <a href="#saghro-checklist">Pre-trip checklist</a>
          <a href="#saghro-faq">Frequently asked questions</a>
        </aside>

        <article className="article-body">
          <p className="article-lead">
            Jbel Saghro rewards preparation more than guesswork. Distances can look manageable on a map, but rough surfaces, climbing, heat, wind and long stretches without services affect how much ground a group can sensibly cover. Choose an itinerary that gives you time to ride well, manage supplies and respond calmly if the route or weather changes.
          </p>

          <section id="saghro-landscape">
            <h2>Understanding the Jbel Saghro landscape</h2>
            <p>
              Jbel Saghro lies in southern Morocco and has a character distinct from the greener valleys and higher, often snow-affected terrain of the High Atlas. The scenery is rugged and open, with rocky ridges, dry valleys and broad views. Routes can link remote areas, but road quality, surface and access vary, so the exact itinerary needs to be checked rather than inferred from a place name.
            </p>
            <p>
              The region is not the same as a dune-based Sahara ride. A cycling stage here may involve stony tracks, broken surfaces, gravelly sections and exposed terrain. Riders should expect the character of the route to change and allow time for slower technical sections, navigation and stops.
            </p>
            <figure className="article-inline-image"><img src="/images/mtb-morocco-Saghro.JPG" alt="Rugged Jbel Saghro terrain on a mountain biking journey in southern Morocco" loading="lazy" /><figcaption>Remote landscapes can make a trip memorable, but they also increase the importance of water, navigation and mechanical preparation.</figcaption></figure>
            <div className="article-tip"><strong>Ask for the route details</strong><p>Request the planned daily distance, ascent, surface description, start and finish points, and any remote sections before confirming that the route suits your group.</p></div>
          </section>

          <section id="saghro-riding">
            <h2>What cycling in Jbel Saghro is like</h2>
            <p>
              Riding can feel more expedition-like than a day tour close to a city. The rhythm of a stage depends on roughness, gradients, navigation, weather and the need to carry enough water. There may be fewer convenient places to stop for supplies, so plans should include realistic time for breaks and any transfer or support arrangements.
            </p>
            <p>
              Do not judge a route only by its distance. A shorter rocky stage can require more concentration and time than a longer paved ride. Groups with varied fitness or technical ability should agree on a pace that lets everyone ride safely and arrive with enough energy for the next day.
            </p>
          </section>

          <section id="saghro-bike-choice">
            <h2>Choose the right cycling style and bike</h2>
            <h3>Mountain biking</h3>
            <p>MTB is often the more versatile option for rough tracks, loose rock and uneven surfaces. Select a bike with reliable brakes, appropriate tyres and a setup that matches the terrain. Riders should be comfortable controlling the bike at lower speeds on loose surfaces and be prepared to walk sections that are too difficult or unsafe to ride.</p>
            <h3>Gravel cycling</h3>
            <p>Gravel can suit routes where roads and tracks remain manageable for the bike and tyres being used. Confirm the roughest surface, steepest gradients, tyre clearance and gearing before choosing a lightweight or fast-rolling setup. Remote rocky sections may be uncomfortable or unsuitable on a gravel bike with narrow tyres.</p>
            <h3>E-MTB</h3>
            <p>An E-MTB can assist with climbing, but battery strategy needs special attention when charging options are limited. Range depends on elevation, surface, assistance mode, rider load and temperature. Ask where charging will take place, whether spare batteries or vehicle support are available, and what happens if a battery runs low.</p>
            <h3>Road cycling</h3>
            <p>Road cycling should focus on suitable paved routes and confirmed road conditions. If an itinerary includes gravel or rocky tracks, check whether a road bike is appropriate and whether transfer sections are needed. Never assume every connecting line shown on a map is a suitable cycling road.</p>
          </section>

          <section id="saghro-route-planning">
            <h2>Route planning, elevation and realistic daily distances</h2>
            <p>
              A well-designed itinerary considers both distance and accumulated effort. Climbing, loose surfaces, technical handling, navigation and stops all affect the day. Ask for a stage-by-stage outline rather than a single total distance, and confirm whether the route includes hike-a-bike sections, vehicle transfers or exposed areas where conditions can change quickly.
            </p>
            <p>
              Build in enough time for food, rest, photographs and mechanical checks. For multi-day trips, the effort of successive stages matters just as much as the difficulty of one individual ride. A realistic plan should leave room to adapt without putting pressure on the group to ride faster than is comfortable.
            </p>
            <div className="article-tip"><strong>Plan for the slowest section</strong><p>Base the schedule on the roughest or most remote part of the day, not on your average speed from smoother roads.</p></div>
          </section>

          <section id="saghro-water-support">
            <h2>Water, food and support in remote terrain</h2>
            <p>
              Do not rely on finding water or shops at predictable intervals unless those stops have been confirmed. Ask how much water each rider should carry, where the planned resupply points are, whether the support vehicle can reach the route, and how food and emergency supplies will be handled if a stage takes longer than expected.
            </p>
            <p>
              Mechanical support is equally important. Clarify which tools and spares are carried, how punctures and more serious problems are managed, and what communication options are available in areas with weak mobile coverage. Any remote itinerary should have a clear response plan for injury, illness, mechanical failure and changes in weather.
            </p>
          </section>

          <section id="saghro-season">
            <h2>Weather and when to plan a Jbel Saghro cycling trip</h2>
            <p>
              Spring and autumn are often considered for cycling in southern Morocco, but conditions vary by year and route. Daytime heat, cool nights, wind and recent rainfall can change the comfort and difficulty of a stage. Summer exposure may make some itineraries demanding, while cooler months require preparation for low temperatures after sunset and early in the morning.
            </p>
            <p>
              Check a current forecast close to departure and ask your organiser about recent route conditions. Carry layers, sun protection and enough water capacity for the longest expected gap between reliable resupply points. Be prepared to adjust the itinerary if conditions make the planned route inappropriate.
            </p>
          </section>

          <section id="saghro-equipment">
            <h2>Equipment and bike setup</h2>
            <p>
              A basic preparation check should cover tyres, sealant or puncture equipment, brakes, chain, shifting, bolts and fit. Choose tyres and gearing for the actual surfaces and climbs, and carry the personal tools or spares suited to your components. If a bike is supplied, confirm size, condition, pedals, helmet availability and whether setup time is included before the first ride.
            </p>
            <p>
              Take suitable clothing for sun, wind and cooler evenings, plus gloves, eye protection, a helmet, comfortable riding shoes and a hydration system. Ask for a route-specific packing list and clarify what the organiser supplies so you can pack sensibly without leaving essential items behind.
            </p>
          </section>

          <section id="saghro-accommodation">
            <h2>Transfers, accommodation and multi-day logistics</h2>
            <p>
              Jbel Saghro journeys can involve long transfers and overnight stops where accommodation and meal choices are more limited than in major towns. Ask where each stage begins and ends, whether luggage is transferred, what accommodation is planned, which meals are included and how the group will reach the next riding area.
            </p>
            <p>
              Clarify inclusions, exclusions, group size and any minimum requirements. If the trip uses a support vehicle, confirm what it can carry and whether it can access each section of the route. These practical details are part of choosing a safe and enjoyable expedition, not minor administrative details to leave until the last minute.
            </p>
          </section>

          <section id="saghro-responsible">
            <h2>Responsible riding in southern Morocco</h2>
            <p>
              Use established routes, respect local access guidance and give walkers, animals and other road users space. Slow down near settlements, avoid cutting across crops or private land, and dismount when a narrow or uncertain section makes riding inappropriate. Take all litter with you and avoid leaving food packaging or repair materials at viewpoints and overnight stops.
            </p>
            <p>
              Treat local residents and hosts with respect, ask permission before taking photographs of people or private property, and follow guidance from your local team. Good preparation helps reduce avoidable pressure on communities and the landscape while making the trip better for everyone involved.
            </p>
          </section>

          <section id="saghro-checklist">
            <h2>Pre-trip checklist</h2>
            <ul className="article-checklist">
              <li><strong>Route:</strong> Confirm distance, ascent, surface, technical grade and start/finish points for every stage.</li>
              <li><strong>Water and food:</strong> Confirm carrying capacity, resupply points, meal arrangements and contingency supplies.</li>
              <li><strong>Bike:</strong> Check tyres, brakes, drivetrain, fit, pedals, helmet, tools and route-appropriate spares.</li>
              <li><strong>Support:</strong> Understand vehicle access, mechanical help, luggage handling and emergency procedures.</li>
              <li><strong>Conditions:</strong> Review the forecast, daylight, wind, heat and any recent route-access changes.</li>
              <li><strong>Trip details:</strong> Confirm accommodation, transfers, inclusions, exclusions, payment terms and group requirements.</li>
            </ul>
          </section>

          <section className="article-faq" id="saghro-faq">
            <h2>Frequently asked questions</h2>
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </section>

          <div className="article-author-note">
            <strong>Planning note</strong>
            <p>This guide provides general trip-planning information rather than live route, weather or access reports. Confirm current conditions, the precise itinerary, supply points and support arrangements with your organiser before travelling.</p>
          </div>
        </article>
      </div>

      <section className="article-related">
        <div className="article-shell">
          <div className="article-section-heading"><div><p className="article-eyebrow">KEEP EXPLORING</p><h2>Related cycling guides</h2></div><Link className="article-text-link" href="/journal">View all journal articles ↗</Link></div>
          <div className="article-related-grid">
            {relatedArticles.map((article) => (
              <article className="article-related-card" key={article.href}>
                <Link href={article.href} className="article-related-image"><img src={article.image} alt={article.title} loading="lazy" /></Link>
                <div className="article-related-content"><p className="article-eyebrow">{article.category}</p><h3><Link href={article.href}>{article.title}</Link></h3><p>{article.text}</p><Link className="article-text-link" href={article.href}>Read article ↗</Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="article-cta">
        <div className="article-shell article-cta-inner">
          <div><p className="article-eyebrow">READY TO EXPLORE SOUTHERN MOROCCO?</p><h2>Plan a Jbel Saghro cycling trip around your group.</h2><p>Share your dates, riding style, experience and preferred daily distances so route options, water, accommodation and remote support can be discussed before booking.</p></div>
          <div className="article-cta-actions"><Link className="article-button article-button-light" href="/contact?request=jbel-saghro-cycling-planning">Plan Your Trip ↗</Link><Link className="article-button article-button-outline" href="/destinations/sahara-desert">Explore Southern Morocco</Link></div>
        </div>
      </section>

      <footer className="article-site-footer">
        <div className="article-shell article-footer-grid">
          <div className="article-footer-brand"><Link className="article-brand" href="/"><img src="/images/logo-mountain-bike-morocco-footer.png" alt="Mountain Bike Morocco" /><span>MOUNTAIN BIKE <em>MOROCCO</em></span></Link><p>Guided mountain biking, E-MTB, gravel and road cycling experiences across Morocco. Discover the landscapes, trails and local culture at your own pace.</p></div>
          <div><h3>Explore</h3><Link href="/cycling-trips">All Cycling Tours</Link><Link href="/cycling-trips/mtb">Mountain Bike Tours</Link><Link href="/cycling-trips/e-mtb">E-MTB Tours</Link><Link href="/cycling-trips/gravel">Gravel Cycling</Link><Link href="/cycling-trips/road">Road Cycling</Link></div>
          <div><h3>Destinations</h3><Link href="/destinations/atlas-mountains">Atlas Mountains</Link><Link href="/destinations/imlil">Imlil Valley</Link><Link href="/destinations/toubkal">Mount Toubkal</Link><Link href="/destinations/marrakech">Marrakech</Link><Link href="/destinations">All Destinations</Link></div>
          <div><h3>Let's Plan</h3><Link href="/about">About Us</Link><Link href="/events">Events</Link><Link href="/journal">Journal</Link><Link href="/contact">Contact</Link><Link href="/contact">Plan Your Trip</Link></div>
        </div>
        <div className="article-shell article-footer-bottom"><span>© 2026 Mountain Bike Morocco</span><span>Morocco cycling adventures, thoughtfully planned.</span><Link href="#top">Back to top ↑</Link></div>
      </footer>
    </main>
  );
}
