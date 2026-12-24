import type { Metadata } from "next";
import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Magic Carpet Trail Descent – 2-Day MTB Tour Morocco",
  description:
    "Ride the Magic Carpet singletrack and Oukaïmeden trails on a 2-day guided mountain bike tour from Marrakech through the Atlas Mountains.",
  alternates: {
    canonical: "/cycling-trips/trip/magic-carpet-trail-descent-2-day",
  },
};

const images = {
  hero: "/images/adventure-cycling-enduro-morocco.JPG",
  dayOne: "/images/atlas-valley-cycling-morocco.jpg",
  dayTwo: "/images/oukaimeden-ski-resort-enduro-tour.jpg",
  final: "/images/enduro-expedition-cycling-morocco.JPG",
};

const highlights = [
  {
    number: "01",
    title: "Ourika Valley Singletrack",
    text: "Ride from the Atlas foothills through Berber villages, river valleys and natural singletrack with wide views across the Ourika Valley.",
  },
  {
    number: "02",
    title: "The Jurassic Park Ridge",
    text: "Climb to a dramatic ridge shaped like a dinosaur’s back and enjoy a panoramic view towards the Atlas and Marrakech plain.",
  },
  {
    number: "03",
    title: "Oukaïmeden Trail Attack",
    text: "Shuttle to altitude and ride approximately 35 kilometres of red-earth singletrack through the high Oukaïmeden landscape.",
  },
  {
    number: "04",
    title: "Magic Carpet Descent",
    text: "Finish with one of the tour’s highlights: a playful, flowing and technical trail section known as the Magic Carpet.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Marrakech to Ourika Valley",
    location: "Marrakech · Berber village · Ourika Valley",
    distance: "≈ 30 km",
    elevation: "≈ 900 m gain",
    riding: "6–7 hours · flowing and technical singletrack",
    image: images.dayOne,
    text: "After breakfast we load the bikes and leave the bustle of Marrakech behind. We soon reach a Berber village at the foot of the Atlas, where the ride begins on a quiet paved road. After around 300 metres of climbing, we reach a ridge with a sweeping view over the surrounding valleys and mountains. The ridge looks like a dinosaur’s back, so we call this area Jurassic Park. From there, the first singletrack flows easily, with views back towards Marrakech. The trail then becomes more technical as it winds through short climbs and descents towards lunch. Refreshed, we follow another mix of fast, rocky and technical trails before joining the river. The final kilometres pass beside traditional irrigation channels, with a small suspension bridge providing one last challenge before we reach the hotel and a well-earned drink by the pool.",
    details: [
      "Transfer from Marrakech and bike preparation in a Berber village",
      "Warm up on the road and climb to the Jurassic Park ridge",
      "Ride flowing singletrack with views across the Atlas foothills",
      "Enjoy lunch before the more technical afternoon trails",
      "Follow the river and traditional irrigation channels to the hotel",
    ],
  },
  {
    day: "02",
    title: "Magic Carpet Trail Attack at Oukaïmeden",
    location: "Marrakech · Oukaïmeden · Atlas singletrack",
    distance: "≈ 48 km",
    elevation: "≈ 750 m gain · high point 2,400 m",
    riding: "6–7 hours · approximately 35 km of singletrack",
    image: images.dayTwo,
    text: "A support vehicle carries us through the first kilometres of the mountain pass road while we watch the landscape change outside the windows. After a short warm-up, we turn onto the trail for an exceptional day of riding. Around 35 kilometres of singletrack lead through red Atlas terrain, open mountain views and naturally sculpted trail. Weathered sections give way to the famous Magic Carpet trail, a highlight with smooth, playful flow and a few technical surprises. After the final descent into the valley, riders who want a little more can pedal approximately 12 kilometres and 200 metres of climbing to the hotel; everyone else can load the bikes and shuttle comfortably back to Marrakech.",
    details: [
      "Shuttle to the Oukaïmeden trailhead and warm up at altitude",
      "Ride red-earth singletrack through the High Atlas",
      "Take on the famous Magic Carpet trail and its flowing lines",
      "Descend into the valley after an epic trail day",
      "Optional final ride to the hotel or supported transfer to Marrakech",
    ],
  },
];

const included = [
  "Local mountain-bike guide and trail coordination",
  "Support vehicle and transfers described in the confirmed itinerary",
  "Bike transport during the tour",
  "Lunch and hotel services as confirmed in your booking proposal",
  "Route briefing, practical support and daily trail planning",
];

const excluded = [
  "International flights and travel insurance",
  "Mountain bike and personal protective equipment unless agreed",
  "Meals, drinks and accommodation not listed in the final proposal",
  "Personal expenses, tips and optional activities",
];

const faqs = [
  {
    q: "How long is the Magic Carpet Trail Descent?",
    a: "It is a 2-day guided mountain-bike tour from Marrakech, with one ride in the Ourika Valley and one trail day around Oukaïmeden.",
  },
  {
    q: "How difficult is the riding?",
    a: "The tour combines flowing and technical singletrack, rocky surfaces and sustained climbing. Previous mountain-bike experience and confidence on uneven trails are recommended.",
  },
  {
    q: "How much distance will we ride?",
    a: "Day 1 is approximately 30 km with around 900 metres of elevation gain. Day 2 is approximately 48 km with around 750 metres of elevation gain, including about 35 km of singletrack.",
  },
  {
    q: "Can the route be adapted to our group?",
    a: "Yes. The guide can discuss the group’s riding experience, preferred pace and technical confidence before confirming the final route. Weather and trail conditions may also affect the programme.",
  },
  {
    q: "What bike and equipment should I bring?",
    a: "Bring a well-maintained mountain bike, helmet, gloves, suitable shoes, eye protection, water capacity and a light layer for changing mountain weather. Rental options can be discussed before booking.",
  },
];

const relatedTours = [
  {
    category: "ENDURO MTB",
    title: "Oukaïmeden Enduro MTB Tour",
    text: "Ride high Atlas trails, technical descents and remote valleys on a private enduro adventure.",
    image: "/images/oukaimeden-ski-resort-enduro-tour.jpg",
    href: "/cycling-trips/trip/oukaimeden-enduro-mtb-tour-4-day",
  },
  {
    category: "SINGLETRACK MTB",
    title: "Atlas Singletrack Mountain Bike Tour",
    text: "Link natural singletrack, mountain villages and dramatic High Atlas scenery over 6 days.",
    image: "/images/atlas-mountains-singletrack.jpg",
    href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day",
  },
  {
    category: "ATLAS MTB",
    title: "Atlas Enduro Trail Adventure",
    text: "A multi-day Atlas route for riders looking for technical trails, big views and local support.",
    image: "/images/atlas-mountains-enduro-biking-tour.jpg",
    href: "/cycling-trips/trip/atlas-enduro-trail-adventure-8-day",
  },
];

export default function MagicCarpetTrailDescentPage() {
  return (
    <main className="atlas-tour at-editorial-tour">
      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img src={images.hero} alt="Mountain bikers riding a trail in Morocco’s High Atlas" fetchPriority="high" />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">PRIVATE GUIDED MTB · OURIKA VALLEY & OUKAÏMEDEN</span>
            <h1>Magic Carpet Trail Descent</h1>
            <p className="at-landscape-lead">2-day singletrack adventure from Marrakech to the High Atlas.</p>
            <p className="at-hero-description">
              Ride Berber village trails, flowing singletrack and the famous Magic Carpet route on a compact two-day mountain-bike escape with local support.
            </p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Tour itinerary</a>
            </div>
          </div>
        </div>
      </section>

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="2 Days"><strong>2</strong><span>Days</span></div>
        <div className="at-trip-summary-copy">
          <h2>Magic Carpet Trail Descent</h2>
          <div className="at-trip-proof"><span>Ourika Valley & Oukaïmeden</span><span>Flowing and technical singletrack</span><span>Private 2-day guided MTB tour</span></div>
        </div>
        <div className="at-trip-actions"><span className="at-trip-save" aria-hidden="true">♡</span><a className="at-trip-action" href="#itinerary">View itinerary</a><a className="at-trip-action at-trip-action-primary" href="#overview-form">Reserve now <span aria-hidden="true">→</span></a></div>
      </section>

      <div className="at-container at-tour-body">
        <div className="at-tour-detail">
          <section className="at-section at-summary-section at-overview-v2" id="overview">
            <div className="at-container at-overview-v2-grid">
              <div className="at-overview-v2-main">
                <section className="at-tour-information-card" aria-labelledby="tour-information-heading">
                  <h2 id="tour-information-heading">Tour Information</h2>
                  <div className="at-tour-information-grid">
                    <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">⌖</span><div><span>Destination</span><strong>Ourika Valley and Oukaïmeden, Morocco</strong></div></div>
                    <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">◷</span><div><span>Duration</span><strong>2 days / 1 night</strong></div></div>
                    <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">△</span><div><span>Difficulty</span><strong>Intermediate to advanced trail riding</strong></div></div>
                    <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">◇</span><div><span>Tour type</span><strong>Private guided mountain-bike adventure</strong></div></div>
                  </div>
                </section>
                <section className="at-tour-highlights-card" aria-labelledby="highlights-heading">
                  <h2 id="highlights-heading">Tour Highlights</h2>
                  <ul>{highlights.map((item) => (
                    <li key={item.number}>
                      <span className="at-tour-highlight-check" aria-hidden="true">✓</span>
                      <span><strong>{item.title}</strong> — {item.text}</span>
                    </li>
                  ))}</ul>
                </section>
                <div className="at-overview-copy-card">
                  <h2>About This Tour</h2>
                  <p className="at-copy">Magic Carpet Trail Descent is a concentrated 2-day mountain-bike adventure for riders who want to move quickly from Marrakech into the High Atlas. The route combines quiet village roads, natural singletrack, river valleys and high mountain terrain.</p>
                  <p className="at-copy">The first day follows the Ourika Valley from the Atlas foothills into a varied trail network. Day 2 is the headline stage: a shuttle to Oukaïmeden followed by a long day of red-earth singletrack and the famous Magic Carpet descent.</p>
                  <p className="at-copy">The distances and elevation figures below are route-planning figures. The guide confirms the final line, meeting points and support arrangements with your group before departure.</p>
                </div>
              </div>
              <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
                <div className="at-overview-form-intro"><span className="at-overview-form-intro-icon" aria-hidden="true">▣</span><div><strong>Plan your trail escape</strong><p>Send us your dates, group size and riding experience. We’ll reply with availability and route options.</p></div></div>
                <ContactEnquiryForm tourName="Magic Carpet Trail Descent – 2 Days" destination="Ourika Valley and Oukaïmeden, High Atlas" cyclingType="Mountain Bike" />
              </aside>
            </div>
          </section>

          <section className="at-section at-itinerary-section" id="itinerary">
            <div className="at-container">
              <div className="at-section-head"><div><span className="at-eyebrow">2-DAY TRAIL PROGRAMME</span><h2 className="at-heading">Magic Carpet Trail Descent Itinerary</h2></div><p>Two contrasting days from Marrakech into the Ourika Valley and Oukaïmeden singletrack.</p></div>
              <p className="at-itinerary-intro">Each stage includes the planned riding distance, elevation gain, route character and the main experiences along the way.</p>
              <div className="at-itinerary-table-head"><span>Day</span><span>Stage &amp; highlights</span></div>
              <div className="at-programme"><nav className="at-programme-nav" aria-label="Itinerary stages"><ol>{itinerary.map((day) => <li key={day.day}><a href={`#itinerary-day-${day.day}`}>Day {day.day}</a></li>)}</ol></nav><div className="at-itinerary-list">{itinerary.map((day) => <article className="at-day" id={`itinerary-day-${day.day}`} key={day.day}><details className="at-stage" open><summary><span className="at-stage-index">Day {day.day}</span><span className="at-stage-heading"><span className="at-stage-title">{day.title}</span><span className="at-stage-location">{day.location}</span></span><span className="at-stage-toggle" aria-hidden="true" /><span className="at-stage-route-note">{day.riding}</span></summary><div className="at-day-content"><dl className="at-day-stats"><div><dt>Ride distance</dt><dd>{day.distance}</dd></div><div><dt>Elevation gain</dt><dd>{day.elevation}</dd></div></dl><p>{day.text}</p><div className="at-day-image"><img src={day.image} alt={day.title} loading="lazy" /></div><h4 className="at-day-agenda">What to expect</h4><ul>{day.details.map((item) => <li key={item}>{item}</li>)}</ul></div></details></article>)}</div></div>
            </div>
          </section>

          <section className="at-section at-elevation-profile" id="elevation-profile" aria-labelledby="elevation-heading">
            <div className="at-elevation-heading-wrap">
              <h2 id="elevation-heading">Elevation Profile</h2>
              <p className="at-elevation-lead">Indicative day-by-day elevation chart generated from the two planned riding stages.</p>
            </div>
            <div className="at-container"><div className="at-elevation-panel">
              <div className="at-elevation-metrics">
                <div className="at-elevation-metric"><span>Total distance</span><strong>≈ 78 km</strong></div>
                <div className="at-elevation-metric"><span>Total ascent</span><strong>≈ 1,650 m</strong></div>
                <div className="at-elevation-metric"><span>Highest daily gain</span><strong>≈ 900 m</strong></div>
                <div className="at-elevation-metric"><span>High point</span><strong>≈ 2,400 m</strong></div>
              </div>
              <svg className="at-elevation-chart" viewBox="0 0 1000 300" role="img" aria-label="Indicative daily elevation gain for the Magic Carpet Trail Descent">
                {[50, 120, 190, 260].map((y) => <line key={`h-${y}`} x1="80" y1={y} x2="980" y2={y} />)}
                {[260, 440, 620, 800].map((x) => <line key={`v-${x}`} className="at-elevation-vertical-grid" x1={x} y1="30" x2={x} y2="260" />)}
                <polygon className="at-elevation-area" points="80,260 426,55 980,87 980,260" />
                <polyline points="426,55 980,87" />
                <circle cx="426" cy="55" r="5"><title>Day 1: 900 m ascent, 30 km</title></circle>
                <circle cx="980" cy="87" r="5"><title>Day 2: 750 m ascent, 48 km</title></circle>
                <text x="0" y="55">900 m</text><text x="0" y="125">600 m</text><text x="0" y="195">300 m</text><text x="0" y="265">0 m</text>
                <text x="80" y="292" textAnchor="middle">0 km</text><text x="426" y="292" textAnchor="middle">30 km</text><text x="980" y="292" textAnchor="middle">78 km</text>
              </svg>
              <p className="at-elevation-note">The line represents approximate daily climbing, not surveyed altitude. Final figures may change slightly with the confirmed trail line, weather and access conditions.</p>
            </div></div>
          </section>

          <section className="at-section" id="included"><div className="at-container"><div className="at-section-head"><div><span className="at-eyebrow">YOUR TRIP ARRANGEMENTS</span><h2 className="at-heading">What Is Included?</h2></div><p>Review the services below and confirm the final arrangements in your booking proposal.</p></div><div className="at-inclusions-grid"><div className="at-inclusion-card"><h3>Included</h3><ul>{included.map((item) => <li key={item}><span>+</span>{item}</li>)}</ul></div><div className="at-inclusion-card"><h3>Not Included</h3><ul>{excluded.map((item) => <li key={item}><span>−</span>{item}</li>)}</ul></div></div></div></section>

          <section className="at-section at-packing-section" id="packing-list" aria-labelledby="packing-list-heading">
            <div className="at-container"><div className="at-packing-card">
              <h2 id="packing-list-heading"><span aria-hidden="true">♧ </span>Packing List</h2>
              <ul className="at-packing-list">
                <li>Mountain-bike clothing suited to two days of trail riding</li>
                <li>Helmet, padded gloves, cycling glasses and comfortable shoes</li>
                <li>Lightweight waterproof layer and warm layer for the Atlas</li>
                <li>Sunglasses, sunscreen and personal medication</li>
                <li>Reusable water bottles or a hydration pack</li>
                <li>Small day bag, repair essentials and personal items</li>
              </ul>
              <p className="at-packing-note">Ask us about bike rental, protective equipment and specialist setup for the Oukaïmeden trails.</p>
            </div></div>
          </section>

          <section className="at-section at-faq-section" id="faqs"><div className="at-container at-faq-layout"><div><span className="at-eyebrow">GOOD TO KNOW</span><h2 className="at-heading">Frequently Asked Questions</h2><p className="at-copy">Find practical answers about the Magic Carpet Trail Descent before planning your ride.</p><a className="at-text-link" href="/contact">Ask us a question →</a></div><div className="at-faq-list">{faqs.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div></div></section>

          <section className="at-section at-rider-reviews" id="rider-testimonials" aria-labelledby="rider-testimonials-heading">
            <div className="at-rider-reviews-inner">
              <div className="at-rider-reviews-heading"><h2 id="rider-testimonials-heading">What our riders say</h2><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span></div>
              <div className="at-rider-review-grid">
                <article className="at-rider-review-card"><div className="at-rider-review-source"><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span><a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor ↗</a></div><span className="at-rider-review-quote" aria-hidden="true">“</span><h3>Fun and beautiful!</h3><blockquote>A three-day cycling trip with guide Abdul, with beautiful views, villages and local food. The reviewer highlighted the organisation from Marrakech pickup through to the end of the trip.</blockquote><p className="at-rider-review-author"><strong>Trail674128</strong><span>· Apr 2026</span></p></article>
                <article className="at-rider-review-card"><div className="at-rider-review-source"><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span><a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor ↗</a></div><span className="at-rider-review-quote" aria-hidden="true">“</span><h3>An authentic Atlas experience</h3><blockquote>A week-long guided mountain bike tour through the Atlas Mountains was described as a fantastic, authentic experience, with excellent organisation from arrival through to departure.</blockquote><p className="at-rider-review-author"><strong>catherine c</strong><span>· Apr 2026</span></p></article>
                <article className="at-rider-review-card"><div className="at-rider-review-source"><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span><a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor ↗</a></div><span className="at-rider-review-quote" aria-hidden="true">“</span><h3>A great ride in the mountains</h3><blockquote>The reviewer enjoyed a ride with Abdul and mentioned the mountain scenery and a stop along the route.</blockquote><p className="at-rider-review-author"><strong>Stuart H</strong><span>· Dec 2025</span></p></article>
              </div>
              <p className="at-rider-reviews-note">These are concise summaries of rider reviews on TripAdvisor. Read the original reviews and latest ratings on <a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor</a>.</p>
            </div>
          </section>
        </div>
      </div>

      <section className="at-final-cta"><div className="at-final-image"><img src={images.final} alt="Mountain bike trail in the High Atlas of Morocco" loading="lazy" /></div><div className="at-final-shade" /><div className="at-final-content"><span className="at-eyebrow">YOUR MAGIC CARPET ADVENTURE STARTS HERE</span><h2>Ready to Ride the Atlas?</h2><p>Tell us your preferred dates, group size and riding experience. We’ll shape the trail plan and support around your group.</p><a className="at-button" href="/contact">Plan Your Trail Adventure <span>→</span></a></div></section>

      <section className="at-related-section"><div className="at-container"><div className="at-section-head"><div><span className="at-eyebrow">EXPLORE MORE</span><h2 className="at-heading">More Mountain Biking Adventures in Morocco</h2></div><p>Discover more ways to ride Morocco, from extended singletrack journeys to enduro trails and electric mountain-bike adventures.</p></div><div className="cycling-home__tour-grid cycling-home__tour-grid--related">{relatedTours.map((tour) => <article className="cycling-home__tour-card english-tour-card" key={tour.title}><a className="cycling-home__tour-image" href={tour.href} aria-label={tour.title}><img src={tour.image} alt={tour.title} loading="lazy" /><span className="cycling-home__tour-badge">{tour.category}</span><span className="cycling-home__tour-local">Local Guides</span></a><div className="cycling-home__tour-content"><h3><a href={tour.href}>{tour.title}</a></h3><p>{tour.text}</p><div className="cycling-home__tour-included"><span aria-hidden="true">✓</span><span>Guided Cycling Experience</span></div><div className="cycling-home__tour-bottom"><div className="cycling-home__tour-info"><span className="cycling-home__tour-info-label">TOUR TYPE</span><strong>{tour.category}</strong><span className="cycling-home__tour-info-duration">Ask us about dates and duration</span></div><div className="cycling-home__tour-actions"><a className="cycling-home__tour-contact" href="/contact" aria-label={`Contact us about ${tour.title}`}><span aria-hidden="true">◌</span></a><a className="cycling-home__tour-view" href={tour.href}><span>View Tour</span><span className="cycling-home__tour-arrow" aria-hidden="true">→</span></a></div></div></div></article>)}</div></div></section>

      <section className="at-section at-private-bike-offer" id="private-bike-tours" aria-labelledby="private-bike-offer-heading"><div className="at-private-bike-offer-inner"><h2 id="private-bike-offer-heading">Now Offering 100% Private Bike Tours</h2><p className="at-private-bike-offer-lead">Ride Morocco on a trip planned around your own group, dates and cycling style. Contact us to discuss a private mountain bike, e-bike, gravel or road cycling experience.</p><div className="at-private-bike-benefits"><article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">⌁</span><strong>Personalised itineraries</strong><p>Discuss the terrain, distance and pace that suit your group.</p></article><article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">♙</span><strong>Dedicated guide and support</strong><p>Ask about local guide and on-route support for your itinerary.</p></article><article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">▦</span><strong>Flexible schedule</strong><p>Choose preferred dates and talk through the daily programme.</p></article><article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">♡</span><strong>Privacy and comfort</strong><p>Ride with your own family, friends or cycling group.</p></article><article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">⚙</span><strong>Bike and equipment planning</strong><p>Confirm bicycle type, sizing and equipment before travel.</p></article></div><a className="at-private-bike-offer-link" href="#overview-form">Plan a private bike tour <span aria-hidden="true">→</span></a></div></section>

      <footer className="at-footer"><div className="at-container at-footer-main"><div className="at-footer-brand"><img src="/images/logo-mountain-bike-morocco-footer.png" alt="Mountain Bike Morocco" /><p>Discover Morocco by bike. Explore the Atlas Mountains, remote valleys and unforgettable trails with Mountain Bike Morocco.</p></div><div><h3>Explore</h3><div className="at-footer-links"><a href="/cycling-trips">All Cycling Tours</a><a href="/cycling-trips/mtb">Mountain Bike Tours</a><a href="/cycling-trips/e-mtb">E-MTB Tours</a><a href="/cycling-trips/gravel">Gravel Cycling</a></div></div><div><h3>Destinations</h3><div className="at-footer-links"><a href="/destinations">All Destinations</a><a href="/destinations/atlas-mountains">Atlas Mountains</a><a href="/destinations/imlil">Imlil</a><a href="/destinations/marrakech">Marrakech</a></div></div><div><h3>Get in Touch</h3><div className="at-footer-links"><a href="/about">About Us</a><a href="/contact">Contact</a><a href="/contact">Plan Your Trip</a><a href="/cycling-trips">Explore Cycling Tours</a></div></div></div><div className="at-container at-footer-bottom"><span>© {2026} Mountain Bike Morocco. All rights reserved.</span><span>Ride the Atlas. Feel the Freedom.</span></div></footer>

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20Magic%20Carpet%20Trail%20Descent%202-day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><span aria-hidden="true">◌</span><span>Check availability on WhatsApp</span></a>
    </main>
  );
}
