import type { Metadata } from "next";
import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Guided Marrakech Atlas Road Cycling – 3 Days",
  description: "3 challenging days from Marrakech through Asni and Ourika to the Oukaïmeden plateau. Guided road cycling in Morocco with local route planning.",
  alternates: { canonical: "/cycling-trips/trip/marrakech-atlas-road-cycling-3-day" },
};

const tour = {"overview": ["Leave Marrakech on paved roads and ride into the High Atlas foothills, linking Tahanaout, Asni and the Ourika valley before tackling the long climb towards Oukaïmeden. The 3-day format is a compact, demanding road cycling escape with a support vehicle and guesthouse stays arranged around the confirmed route.", "The source itinerary identifies the route’s key places, paved mountain-road terrain and a high point around 2,600 m, but it does not publish daily ride distances or ascent totals. The figures below are indicative estimates for planning and should be replaced with verified route or GPX measurements before they are advertised as exact.", "Expect sustained climbing, variable weather at altitude and long descents. This trip suits riders with good road fitness and experience managing mountain passes."], "lead": "Three challenging days from Marrakech through Asni and Ourika to the Oukaïmeden plateau.", "imageAlt": "Marrakech Atlas Road Cycling on paved roads in Morocco", "itineraryIntro": "A suggested 3-day road cycling programme through Marrakech · Asni · Ourika. Daily riding figures are estimates and the final route is confirmed with your group.", "slug": "marrakech-atlas-road-cycling-3-day", "title": "Marrakech Atlas Road Cycling", "days": 3, "region": "Marrakech · Asni · Ourika", "tag": "MARRAKECH · HIGH ATLAS · 3 DAYS", "difficulty": "Challenging", "image": "/images/road-cycling-tour-morocco.jpg"};
const itinerary = [{"title": "Marrakech to Asni via Tahanaout", "location": "Marrakech · Tahanaout · Asni", "distance": 65, "ascent": 900, "image": "/images/atlas-mountains-cycling-tour-morocco.jpg", "text": "Meet in Marrakech for a bike fit and briefing, then head south on paved roads towards Tahanaout. Leave the busier city approaches behind as the landscape opens into foothills and villages. Continue to Asni at the foot of the High Atlas, stopping for water and a relaxed lunch. This first stage establishes a steady rhythm before the higher roads ahead.", "details": ["Bike fit and route briefing", "Ride out of Marrakech towards Tahanaout", "Continue through foothill villages", "Finish in Asni and prepare for the next stage"], "imageAlt": "Marrakech to Asni via Tahanaout road cycling in Morocco"}, {"title": "Asni to the Ourika valley", "location": "Asni · foothills · Ourika", "distance": 58, "ascent": 850, "image": "/images/atlas-valley-cycling-morocco.jpg", "text": "Ride across the foothills on a rolling paved route towards the Ourika valley. The road passes orchards, terraced fields and village cafés, with the High Atlas forming the backdrop. Take a steady pace over the day’s rises and regroup before the descent into the valley. Your overnight stop and exact route are confirmed with the final itinerary.", "details": ["Depart after breakfast and a bike check", "Ride rolling roads between valleys", "Stop for refreshments and lunch", "Arrive in the Ourika valley"], "imageAlt": "Asni to the Ourika valley road cycling in Morocco"}, {"title": "Climb to Oukaïmeden and return", "location": "Ourika valley · Oukaïmeden · Marrakech", "distance": 70, "ascent": 1550, "image": "/images/adventure-road-cycling-morocco.jpg", "text": "Start early for the final climb towards Oukaïmeden, with long paved switchbacks and wide views across the mountains. The pass reaches around 2,600 m, so allow time for a measured ascent and weather checks. After the summit area, descend with care and return to Marrakech by the agreed transfer or ride arrangement.", "details": ["Early start for cooler climbing conditions", "Climb towards the Oukaïmeden plateau", "Regroup near the high point", "Descend and transfer or ride back to Marrakech"], "imageAlt": "Climb to Oukaïmeden and return road cycling in Morocco"}];
const highlights = [{"number": "01", "title": "Ride Out from Marrakech", "text": "Leave the Red City on paved roads towards Tahanaout and the High Atlas foothills."}, {"number": "02", "title": "Discover Asni and the Ourika Valley", "text": "Link mountain villages, orchards and terraced countryside on a rolling road stage."}, {"number": "03", "title": "Climb to Oukaïmeden", "text": "Finish with a sustained ascent towards the plateau at around 2,600 m and a long mountain descent."}, {"number": "04", "title": "Guided Support on the Route", "text": "Plan the pace, refreshment stops and return arrangements with a local guide and support plan."}];
const faqs = [{"q": "Where does the 3-day ride go?", "a": "The suggested route starts in Marrakech, links Tahanaout and Asni with the Ourika valley, and finishes with a climb towards Oukaïmeden."}, {"q": "How challenging is the Oukaïmeden climb?", "a": "It is a sustained mountain-road climb reaching about 2,600 m. Riders should be comfortable with long climbs and controlled descents."}, {"q": "Can I rent a road bike?", "a": "Ask when enquiring. Bike availability, sizing, pedals and gearing should be confirmed before you travel."}];
const included = ["Local cycling guide for the confirmed programme", "Accommodation and meals listed in your final proposal", "Luggage transfers and support vehicle when confirmed", "Route planning and pre-trip briefing"];
const notIncluded = ["International flights and travel insurance", "Road bike rental unless included in your proposal", "Personal cycling clothing and equipment", "Meals, drinks and services not listed in the final itinerary"];
const related = [{"title": "Atlas Mountains Road Cycling Tour", "text": "4-day of paved Atlas climbs, descents and village scenery.", "duration": "4 days", "image": "/images/atlas-mountains-road-cycling-tour.jpg", "href": "/cycling-trips/trip/atlas-mountains-road-cycling-tour-4-day"}, {"title": "Tizi n’Test Mountain Pass Ride", "text": "A focused climb on one of the High Atlas’s classic paved passes.", "duration": "1 day", "image": "/images/atlas-mountains-road-cycling-tour.jpg", "href": "/cycling-trips/trip/tizi-n-test-mountain-pass-ride-1-day"}, {"title": "Atlantic Coast Road Cycling Tour", "text": "A 4-day cycling journey towards Morocco’s Atlantic coast.", "duration": "4 days", "image": "/images/essaouira-cycling-holiday.jpg", "href": "/cycling-trips/trip/atlantic-coast-road-cycling-tour-4-day"}];

export default function RoadCyclingTourPage() {
  const totalDistance = itinerary.reduce((sum, stage) => sum + stage.distance, 0);
  const totalAscent = itinerary.reduce((sum, stage) => sum + stage.ascent, 0);
  const rideStages = itinerary.filter((stage) => stage.distance > 0);
  const highest = Math.max(0, ...rideStages.map((stage) => stage.ascent));
  const lowest = rideStages.length ? Math.min(...rideStages.map((stage) => stage.ascent)) : 0;
  const points = rideStages.map((stage, index) => {
    const x = rideStages.length < 2 ? 100 : 100 + index * (800 / (rideStages.length - 1));
    const y = 230 - (stage.ascent / Math.max(highest, 1)) * 155;
    return `${x},${y}`;
  }).join(" ");

  return (
    <main className="atlas-tour at-editorial-tour">
      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo"><img src={tour.image} alt={tour.imageAlt} fetchPriority="high" /></figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout"><div className="at-landscape-copy">
          <a className="at-hero-back" href="/cycling-trips/road">← All road cycling tours</a>
          <span className="at-eyebrow">{tour.tag}</span>
          <h1>{tour.title}</h1>
          <p className="at-landscape-lead">{tour.days} days · guided road cycling in Morocco</p>
          <p className="at-hero-description">{tour.lead}</p>
          <div className="at-hero-actions"><a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a><a className="at-hero-itinerary" href="#itinerary">View itinerary</a></div>
        </div></div>
      </section>

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration"><strong>{tour.days}</strong><span>Days</span></div>
        <div className="at-trip-summary-copy"><h2>{tour.title}</h2><div className="at-trip-proof"><span>{tour.region}</span><span>Road cycling</span><span>{tour.difficulty}</span></div></div>
        <div className="at-trip-actions"><span className="at-trip-save" aria-hidden="true">♡</span><a className="at-trip-action" href="#itinerary">Tour details</a><a className="at-trip-action at-trip-action-primary" href="#overview-form">Enquire now <span aria-hidden="true">→</span></a></div>
      </section>

      <section className="at-section at-summary-section at-overview-v2" id="overview">
        <div className="at-container at-overview-v2-grid">
          <div className="at-overview-v2-main">
            <section className="at-tour-information-card"><h2>Tour Information</h2><div className="at-tour-information-grid">
              <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">⌖</span><div><span>Destination</span><strong>{tour.region}</strong></div></div>
              <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">◷</span><div><span>Duration</span><strong>{tour.days} days</strong></div></div>
              <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">△</span><div><span>Difficulty</span><strong>{tour.difficulty}</strong></div></div>
              <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">◇</span><div><span>Tour Type</span><strong>Guided road cycling</strong></div></div>
            </div></section>
            <section className="at-tour-highlights-card"><h2>Tour Highlights</h2><ul>{highlights.map((item) => <li key={item.number}><span className="at-tour-highlight-check" aria-hidden="true">✓</span><span><strong>{item.title}</strong> — {item.text}</span></li>)}</ul></section>
            <div className="at-overview-copy-card"><h2>About This Tour</h2>{tour.overview.map((paragraph) => <p className="at-copy" key={paragraph}>{paragraph}</p>)}</div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form"><div className="at-overview-form-intro"><span className="at-overview-form-intro-icon" aria-hidden="true">▣</span><div><strong>Plan your ride around your dates</strong><p>Share your dates, group size and riding experience. We’ll reply with availability and route details.</p></div></div><ContactEnquiryForm tourName={tour.title} destination={tour.region} cyclingType="Road Cycling" /></aside>
        </div>
      </section>

      <section className="at-section at-itinerary-section" id="itinerary"><div className="at-container">
        <div className="at-section-head"><div><span className="at-eyebrow">ITINERARY · {tour.days} DAYS</span><h2 className="at-heading">{tour.title} Itinerary</h2></div><p>{tour.itineraryIntro}</p></div>
        <p className="at-itinerary-intro">Daily distances and climbing are indicative estimates for planning, not surveyed GPX measurements. Your final road sequence, accommodation, transfers and exact figures should be confirmed with the guide before departure.</p>
        <div className="at-itinerary-table-head"><span>Day</span><span>Stage &amp; Highlights</span></div>
        <div className="at-programme"><div className="at-itinerary-list">{itinerary.map((stage, index) => <article className="at-day" id={`itinerary-day-${index + 1}`} key={stage.title}><details className="at-stage" open><summary><span className="at-stage-index">Day {index + 1}</span><span className="at-stage-heading"><span className="at-stage-title">{stage.title}</span><span className="at-stage-location">{stage.location}</span></span><span className="at-stage-toggle" aria-hidden="true"/><span className="at-stage-route-note">{stage.distance > 0 ? `${stage.distance} km · approx. ${stage.ascent.toLocaleString()} m climbing` : "Arrival, rest or transfer day"}</span></summary><div className="at-day-content"><dl className="at-day-stats"><div><dt>Ride distance</dt><dd>{stage.distance > 0 ? `≈ ${stage.distance} km` : "No planned ride"}</dd></div><div><dt>Elevation gain</dt><dd>{stage.distance > 0 ? `≈ ${stage.ascent.toLocaleString()} m` : "—"}</dd></div></dl><p>{stage.text}</p><div className="at-day-image"><img src={stage.image} alt={stage.imageAlt} loading="lazy"/></div><h4 className="at-day-agenda">What to expect</h4><ul>{stage.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div></details></article>)}</div></div>
      </div></section>

      <section className="at-section at-elevation-profile" id="elevation-profile"><div className="at-elevation-heading-wrap"><h2 id="elevation-profile-heading">Elevation Profile</h2><p className="at-elevation-lead">Indicative day-by-day climbing generated from the proposed stages. Confirm final numbers against the route GPX.</p></div><div className="at-container"><div className="at-elevation-panel"><div className="at-elevation-metrics"><div className="at-elevation-metric"><span>Total distance</span><strong>≈ {totalDistance} km</strong></div><div className="at-elevation-metric"><span>Total ascent</span><strong>≈ {totalAscent.toLocaleString()} m</strong></div><div className="at-elevation-metric"><span>Highest ride-day gain</span><strong>≈ {highest.toLocaleString()} m</strong></div><div className="at-elevation-metric"><span>Lowest ride-day gain</span><strong>≈ {lowest.toLocaleString()} m</strong></div></div><svg className="at-elevation-chart" viewBox="0 0 1000 300" role="img" aria-label={`Indicative elevation profile for ${tour.title}`}><line x1="80" y1="65" x2="920" y2="65"/><line x1="80" y1="145" x2="920" y2="145"/><line x1="80" y1="230" x2="920" y2="230"/><polygon className="at-elevation-area" points={`80,230 ${points} 920,230`}/><polyline points={points}/>{rideStages.map((stage,index)=>{const x=rideStages.length<2?100:100+index*(800/(rideStages.length-1));const y=230-(stage.ascent/Math.max(highest,1))*155;return <g key={stage.title}><circle cx={x} cy={y} r="5"/><text x={x} y="270" textAnchor="middle">Day {itinerary.indexOf(stage)+1}</text><title>{`${stage.title}: ${stage.distance} km, approximately ${stage.ascent} m climbing`}</title></g>;})}</svg><p className="at-elevation-note">This is a planning illustration, not a surveyed altitude trace. Figures are approximate and should be checked against the final route file.</p></div></div></section>

      <section className="at-section" id="included"><div className="at-container"><div className="at-section-head"><div><span className="at-eyebrow">YOUR TRIP ARRANGEMENTS</span><h2 className="at-heading">What’s Included</h2></div><p>Confirm the services listed in your final trip proposal before booking.</p></div><div className="at-inclusions-grid"><div className="at-inclusion-card"><h3>Included in the plan</h3><ul>{included.map((item)=><li key={item}><span>+</span>{item}</li>)}</ul></div><div className="at-inclusion-card"><h3>Not included</h3><ul>{notIncluded.map((item)=><li key={item}><span>−</span>{item}</li>)}</ul></div></div></div></section>

      <section className="at-section at-faq-section" id="faqs"><div className="at-container at-faq-layout"><div><span className="at-eyebrow">GOOD TO KNOW</span><h2 className="at-heading">Frequently Asked Questions</h2><p className="at-copy">Practical information for planning this road cycling trip.</p><a className="at-text-link" href="/contact">Ask us a question →</a></div><div className="at-faq-list">{faqs.map((item)=><details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div></div></section>

      <section className="at-section at-rider-reviews" id="rider-testimonials" aria-labelledby="rider-testimonials-heading">
        <div className="at-rider-reviews-inner">
          <div className="at-rider-reviews-heading"><h2 id="rider-testimonials-heading">What our riders say</h2><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span></div>
          <div className="at-rider-review-grid">
            <article className="at-rider-review-card">
              <div className="at-rider-review-source"><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span><a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor ↗</a></div>
              <span className="at-rider-review-quote" aria-hidden="true">“</span>
              <h3>Incredible 3-day</h3>
              <blockquote>The reviewer praised the varied riding, flowing gravel sections, challenging terrain, beautiful scenery and knowledgeable guide.</blockquote>
              <p className="at-rider-review-author"><strong>Luke M</strong><span>· Oct 2024</span></p>
            </article>
            <article className="at-rider-review-card">
              <div className="at-rider-review-source"><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span><a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor ↗</a></div>
              <span className="at-rider-review-quote" aria-hidden="true">“</span>
              <h3>A great introduction to the Atlas</h3>
              <blockquote>A 3-day guided ride was praised for its mountain views, villages, food and organisation from pickup onward.</blockquote>
              <p className="at-rider-review-author"><strong>Trail674128</strong><span>· Apr 2026</span></p>
            </article>
            <article className="at-rider-review-card">
              <div className="at-rider-review-source"><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span><a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor ↗</a></div>
              <span className="at-rider-review-quote" aria-hidden="true">“</span>
              <h3>An unexpectedly rich experience</h3>
              <blockquote>A 3-day Atlas ride stood out for the guide’s local knowledge, warm hospitality and help with trip logistics.</blockquote>
              <p className="at-rider-review-author"><strong>Aaron C</strong><span>· May 2020</span></p>
            </article>
          </div>
          <p className="at-rider-reviews-note">These are concise summaries of individual TripAdvisor reviews about Mountain Bike Morocco. Reviews describe different company trips and may not refer to this exact itinerary. <a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">Read the original reviews on TripAdvisor ↗</a>.</p>
        </div>
      </section>

      <section className="at-final-cta"><div className="at-final-image"><img src={tour.image} alt={tour.imageAlt} loading="lazy"/></div><div className="at-final-shade"/><div className="at-final-content"><span className="at-eyebrow">YOUR ROAD CYCLING ADVENTURE STARTS HERE</span><h2>Ready to ride {tour.region}?</h2><p>Tell us your travel dates, group size and road cycling experience. We’ll discuss the route, support and stage plan with you.</p><a className="at-button" href="#overview-form">Plan this road cycling trip <span>→</span></a></div></section>

      <section className="at-related-section"><div className="at-container"><div className="at-section-head"><div><span className="at-eyebrow">EXPLORE MORE</span><h2 className="at-heading">More Road Cycling in Morocco</h2></div><p>Compare other guided road rides and multi-day journeys across Morocco.</p></div><div className="cycling-home__tour-grid cycling-home__tour-grid--related">{related.map((item)=><article className="cycling-home__tour-card english-tour-card" key={item.title}><a className="cycling-home__tour-image" href={item.href} aria-label={item.title}><img src={item.image} alt={item.title} loading="lazy"/><span className="cycling-home__tour-badge">ROAD CYCLING</span><span className="cycling-home__tour-local">Local Guides</span></a><div className="cycling-home__tour-content"><h3><a href={item.href}>{item.title}</a></h3><p>{item.text}</p><div className="cycling-home__tour-included"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3.2 3.2L15 6.8"/></svg><span>Guided road cycling</span></div><div className="cycling-home__tour-bottom"><div className="cycling-home__tour-info"><span className="cycling-home__tour-info-label">DURATION</span><strong>{item.duration}</strong><span className="cycling-home__tour-info-duration">Ask about dates</span></div><div className="cycling-home__tour-actions"><a className="cycling-home__tour-view" href={item.href}><span>View Tour</span><span className="cycling-home__tour-arrow" aria-hidden="true">→</span></a></div></div></div></article>)}</div></div></section>

      

      <section className="at-section at-private-bike-offer" id="private-bike-tours"><div className="at-private-bike-offer-inner"><h2>Now Offering 100% Private Bike Tours</h2><p className="at-private-bike-offer-lead">Ride Morocco on a trip planned around your own group, dates and cycling style.</p><div className="at-private-bike-benefits"><article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">⌁</span><strong>Personalised routes</strong><p>Discuss your preferred distance, climbs and pace.</p></article><article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">♙</span><strong>Local guide</strong><p>Ask about guiding and support for your itinerary.</p></article><article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">▦</span><strong>Flexible dates</strong><p>Choose a travel window that suits your group.</p></article><article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">♡</span><strong>Your own group</strong><p>Ride with your family, friends or cycling club.</p></article><article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">⚙</span><strong>Bike planning</strong><p>Confirm bicycle and equipment requirements in advance.</p></article></div><a className="at-private-bike-offer-link" href="#overview-form">Plan a private road tour <span aria-hidden="true">→</span></a></div></section>
    </main>
  );
}
