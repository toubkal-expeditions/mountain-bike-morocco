import type { Metadata } from "next";
import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Morocco Enduro Heaven – Pure Atlas Singletrack | 8-Day MTB Tour",
  description:
    "Ride 169 km of pure High Atlas singletrack on an 8-day guided enduro MTB tour from Marrakech through Ouirgane, Imlil and remote Atlas valleys.",
  alternates: {
    canonical: "/cycling-trips/trip/morocco-enduro-heaven-pure-atlas-singletrack-8-day",
  },
  openGraph: {
    title: "Morocco Enduro Heaven – Pure Atlas Singletrack",
    description:
      "An 8-day guided enduro mountain-bike adventure through Morocco's High Atlas Mountains.",
    url: "https://mountain-bike-morocco.com/cycling-trips/trip/morocco-enduro-heaven-pure-atlas-singletrack-8-day",
    siteName: "Mountain Bike Morocco",
    type: "website",
    images: [{ url: "/images/enduro-cycling-holiday-morocco.jpg", alt: "Mountain biking in Morocco's High Atlas" }],
  },
};

const images = {
  hero: "/images/enduro-cycling-holiday-morocco.jpg",
  atlas: "/images/atlas-mountains-enduro-biking-tour.jpg",
  imlil: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
  canyon: "/images/enduro-morrocco-cycling-tour.jpg",
  valley: "/images/singletrack-mtb-atlas-mountains.jpg",
  mule: "/images/atlas-mountains-enduro-biking-tour-3-day.jpg",
  kik: "/images/atlas-mtb-tour-morocco.jpg",
};

type ItineraryDay = {
  day: string;
  title: string;
  location: string;
  distance: string;
  elevation: string;
  descent: string;
  riding: string;
  image: string;
  text: string;
  details: string[];
};

const highlights = [
  { title: "169 km of Atlas singletrack", text: "Ride six supported stages across natural mule trails, rocky descents and remote village paths, with approximately 4,100 m of climbing." },
  { title: "Ouirgane mountain base", text: "Stay around Ouirgane between the main stages, giving the group time to recover while remaining close to some of the Atlas's best trails." },
  { title: "Toubkal foothill riding", text: "Ride beneath North Africa's highest mountain, beginning high near Imlil and descending through Tacheddirt, Imsker and the surrounding valleys." },
  { title: "Mule-assisted pass crossing", text: "Take on the remote Amislane stage, using local mule support for the steepest pass before a long descent through forest and mountain villages." },
  { title: "Stream beds and technical lines", text: "Expect rocky gulleys, stream crossings, loose sections and technical natural trails, with harder lines adjusted to the riders in the group." },
  { title: "Kik Plateau finale", text: "Finish across open plateau meadows with wide views towards the Toubkal range before a fast final descent and return to Marrakech." },
];

const itinerary: ItineraryDay[] = [
  {
    day: "01",
    title: "Arrive in Marrakech – souks and trail briefing",
    location: "Marrakech medina",
    distance: "0 km",
    elevation: "0 m",
    descent: "0 m",
    riding: "Arrival and preparation",
    image: images.hero,
    text: "Arrive in Marrakech, transfer to a calm riad in the medina and meet the local team. After settling in, explore the souks and Jemaa el-Fnaa before a welcome dinner and briefing. The team checks your bikes, protective equipment and the plan for the week before the first Atlas stage.",
    details: ["Airport transfer and riad check-in", "Bike and equipment check", "Marrakech medina orientation", "Welcome dinner and route briefing"],
  },
  {
    day: "02",
    title: "Asni to Ouirgane – first Atlas singletrack",
    location: "Asni · Tisert · Toror · Anraz · Ouirgane",
    distance: "22 km",
    elevation: "600 m",
    descent: "950 m",
    riding: "Introductory enduro stage",
    image: images.atlas,
    text: "Transfer from Marrakech to Asni, the gateway to the High Atlas. After lunch, climb from the mountain villages before dropping onto rocky mule trails towards Tisert. The route then links village tracks, garden terraces and flowing singletrack into Ouirgane, where the group settles into the mountain lodge for the next stages.",
    details: ["Warm up on a steady village climb", "Ride rocky singletrack towards Tisert", "Cross rural tracks and traditional salt-mine country", "Finish with a scenic descent into Ouirgane"],
  },
  {
    day: "03",
    title: "Toubkal foothills – Tacheddirt to Asni",
    location: "Imlil · Tizi n'Tamater · Tacheddirt · Imsker · Asni",
    distance: "24 km",
    elevation: "350 m",
    descent: "1,400 m",
    riding: "High pass uplift and long descent",
    image: images.imlil,
    text: "Drive towards Imlil and continue up to the Tizi n'Tamater pass. From the high point, the day follows a long descent through the Toubkal foothills, remote villages and natural tracks. A shaded lunch stop near Imsker breaks the stage before a technical trail section and the final return towards Asni.",
    details: ["Transfer into the Toubkal region", "Start from the high Tizi n'Tamater area", "Descend through Tacheddirt and mountain villages", "Ride technical trails near Imsker", "Return by support vehicle or optional final road section"],
  },
  {
    day: "04",
    title: "The Ouirgane canyon classic – Ait Zitoun",
    location: "Ouirgane · Imi n'Tal'at · Amgrhas · Ait Zitoun",
    distance: "28 km",
    elevation: "850 m",
    descent: "750 m",
    riding: "Technical canyon singletrack",
    image: images.canyon,
    text: "Ride one of the most memorable trail stages below Ouirgane's lake. A steep opening climb leads to elevated singletrack above the river, followed by smooth goat trails and a picnic near Imi n'Tal'at. The afternoon continues through a dry river bed and village trails before the group reaches the Berber guesthouse at Ait Zitoun.",
    details: ["Climb above the Ouirgane canyon", "Ride a sustained elevated singletrack section", "Picnic lunch near Imi n'Tal'at", "Finish with a fast village descent", "Overnight in a Berber guesthouse with a hammam"],
  },
  {
    day: "05",
    title: "Anoughal Valley – clear-water singletrack to Imgdal",
    location: "Anoughal · Ourmer · Semghort · Imgdal",
    distance: "28 km",
    elevation: "700 m",
    descent: "1,050 m",
    riding: "Remote valley enduro stage",
    image: images.valley,
    text: "A short transfer takes the group into the Anoughal Valley. Follow stream-side singletrack towards Imi n'Ourmer, then climb rougher mountain tracks towards Ourmer. After a hike-a-bike section, the trail drops into a remote valley with rocky lines, stream crossings and natural springs before a late riverside lunch and transfer back to the lodge.",
    details: ["Ride through a green mountain valley", "Cross small streams and irrigation channels", "Hike a short steep section to the pass", "Descend technical and rocky valley trails", "Cool down beside clear mountain water"],
  },
  {
    day: "06",
    title: "The mule day – Amislane to Ouirgane",
    location: "Amislane · Tizgui · Assif Zagrawari · Ouirgane",
    distance: "39 km",
    elevation: "1,100 m",
    descent: "2,000 m",
    riding: "Big enduro day with mule-assisted pass crossing",
    image: images.mule,
    text: "Travel by 4x4 to remote Amislane and begin on a high mountain track. After the first descent towards Tizgui, climb towards the pass with sections of hike-a-bike. Local mules carry the bikes over the steepest part, then the group resumes riding through loose gravel, forest trails and a long flowing descent into Ouirgane.",
    details: ["4x4 transfer to remote Amislane", "Climb high above the valley gardens", "Use local mule support for the steep pass", "Ride loose gravel and forest singletrack", "Finish with a long descent to Ouirgane lake"],
  },
  {
    day: "07",
    title: "Kik Plateau – final descent to Marrakech",
    location: "Moulay Brahim · Kik Plateau · Tagenchoute · Marrakech",
    distance: "28 km",
    elevation: "500 m",
    descent: "1,100 m",
    riding: "Fast plateau trails and final descent",
    image: images.kik,
    text: "Transfer to Moulay Brahim and ride across the open Kik Plateau, with wide views towards the Toubkal range. The route crosses open meadows and rough tracks before a fast descent through the plateau edge and canyon country. Load the bikes in the afternoon and return to Marrakech for a final evening in the medina.",
    details: ["Short uplift to the Kik Plateau", "Ride open meadows and panoramic tracks", "Enjoy fast, rolling natural singletrack", "Descend through the canyon edge to Tagenchoute", "Return to Marrakech for the final night"],
  },
  {
    day: "08",
    title: "Departure from Marrakech",
    location: "Marrakech · airport",
    distance: "0 km",
    elevation: "0 m",
    descent: "0 m",
    riding: "Departure",
    image: images.hero,
    text: "Enjoy breakfast at the riad and use any remaining time for the medina before the airport or onward transfer. The Morocco Enduro Heaven adventure ends after eight days of guided Atlas singletrack.",
    details: ["Breakfast at the riad", "Pack bikes and personal equipment", "Airport or onward transfer", "End of the tour"],
  },
];

const included = [
  "7 nights of accommodation in selected riads, hotels, lodges and mountain guesthouses",
  "Breakfasts and trail meals listed in the confirmed proposal",
  "Local mountain-bike guides and daily route briefings",
  "Private transfers and uplifts required by the itinerary",
  "Support vehicle and luggage assistance on supported stages",
  "Route planning around the group's riding level and dates",
];

const excluded = [
  "International flights and travel insurance",
  "Bike rental and protective equipment unless confirmed in writing",
  "Meals, drinks or hotel services not listed in the final proposal",
  "Personal expenses, tips and optional activities in Marrakech",
  "Additional nights, airport services or transfers outside the itinerary",
];

const faqs = [
  { q: "How difficult is this enduro tour?", a: "This is a challenging enduro MTB holiday with rocky singletrack, loose descents, sustained climbing and some hike-a-bike. It suits experienced mountain bikers who are comfortable on natural and technical terrain. Harder sections can be walked, and the guide adapts the line to the group." },
  { q: "How much riding is included?", a: "The riding stages total approximately 169 km and 4,100 m of climbing. Daily figures are 22 km/600 m, 24 km/350 m, 28 km/850 m, 28 km/700 m, 39 km/1,100 m and 28 km/500 m from Days 2 to 7." },
  { q: "What type of bike should I bring?", a: "A well-maintained trail or enduro mountain bike with suitable tyres, reliable brakes and enough suspension for rocky natural trails is recommended. Confirm rental options and bike transport before booking." },
  { q: "When can we run this trip?", a: "The tour is arranged on request. Spring, autumn and many winter dates can work, while lower valleys become very hot in summer. We confirm the route around your dates, weather and current trail conditions." },
  { q: "Are the hotels fixed?", a: "The route is centre-based around quality local accommodation, including a Marrakech riad and mountain lodges or guesthouses. The exact properties are confirmed in your booking proposal and may change to an equivalent standard." },
  { q: "Can the itinerary be private?", a: "Yes. This page describes a private guided itinerary that can be adjusted around your group size, riding experience, preferred dates and equipment needs." },
];

const relatedTours = [
  { category: "ENDURO MTB", title: "Atlas Enduro MTB Tour", text: "Technical mountain trails, natural singletrack and supported descents in the High Atlas.", image: "/images/atlas-mountains-enduro-biking-tour.jpg", href: "/cycling-trips/trip/atlas-enduro-mtb-tour-5-day" },
  { category: "SINGLETRACK MTB", title: "Atlas Singletrack Mountain Bike Tour", text: "A multi-day Atlas route linking villages, valleys and rewarding natural singletrack.", image: "/images/singletrack-mtb-atlas-mountains.jpg", href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day" },
  { category: "ATLAS MTB", title: "Epic Singletrack Atlas Mountains", text: "Spend more time riding remote mountain trails and high Atlas landscapes with local support.", image: "/images/atlas-mtb-tour-morocco.jpg", href: "/cycling-trips/trip/epic-singletrack-atlas-mountains-8-day" },
];

function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor" /></svg>;
}

export default function MoroccoEnduroHeavenPage() {
  return (
    <main className="atlas-tour at-editorial-tour">
      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo"><img src={images.hero} alt="Mountain bikers riding a natural trail in Morocco's High Atlas" fetchPriority="high" /></figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout"><div className="at-landscape-copy">
          <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
          <span className="at-eyebrow">PRIVATE GUIDED MTB · HIGH ATLAS SINGLETRACK</span>
          <h1>Morocco Enduro Heaven</h1>
          <p className="at-landscape-lead">Pure Atlas singletrack over 8 days.</p>
          <p className="at-hero-description">A centre-based enduro mountain-bike adventure through the High Atlas, linking Marrakech, Ouirgane, Imlil, remote valleys and the Kik Plateau.</p>
          <div className="at-hero-actions"><a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a><a className="at-hero-itinerary" href="#itinerary">Tour details</a></div>
        </div></div>
      </section>

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="8 Days"><strong>8</strong><span>Days</span></div>
        <div className="at-trip-summary-copy"><h2>Morocco Enduro Heaven</h2><div className="at-trip-proof"><span>High Atlas Mountains</span><span>169 km · 4,100 m climbing</span><span>Grade 4 challenging enduro</span></div></div>
        <div className="at-trip-actions"><span className="at-trip-save" aria-hidden="true">♡</span><a className="at-trip-action" href="#itinerary">View itinerary</a><a className="at-trip-action at-trip-action-primary" href="#overview-form">Reserve now <span aria-hidden="true">→</span></a></div>
      </section>

      <div className="at-container at-tour-body"><div className="at-tour-detail">
        <section className="at-section at-summary-section at-overview-v2" id="overview">
          <div className="at-container at-overview-v2-grid"><div className="at-overview-v2-main">
            <section className="at-tour-information-card" aria-labelledby="tour-information-heading"><h2 id="tour-information-heading">Tour Information</h2><div className="at-tour-information-grid">
              <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">⌖</span><div><span>Destination</span><strong>High Atlas Mountains, Ouirgane and Imlil</strong></div></div>
              <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">◷</span><div><span>Duration</span><strong>8 days / 7 nights</strong></div></div>
              <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">△</span><div><span>Difficulty</span><strong>Challenging enduro · technical singletrack</strong></div></div>
              <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">◇</span><div><span>Tour type</span><strong>Private guided MTB adventure</strong></div></div>
            </div></section>
            <section className="at-tour-highlights-card" aria-labelledby="tour-highlights-heading"><h2 id="tour-highlights-heading">Tour Highlights</h2><ul>{highlights.map((highlight) => <li key={highlight.title}><span className="at-tour-highlight-check" aria-hidden="true">✓</span><span><strong>{highlight.title}</strong> — {highlight.text}</span></li>)}</ul></section>
            <div className="at-overview-copy-card"><h2>About this tour</h2><p className="at-copy">Morocco Enduro Heaven is an 8-day guided mountain-bike journey built around the best natural singletrack in the High Atlas. The route combines long descents, remote villages, rocky mule trails and comfortable local stays rather than moving accommodation every night.</p><p className="at-copy">The programme starts and finishes in Marrakech, with a centre-based mountain section around Ouirgane and supported stages towards Imlil, Amislane and the Kik Plateau. It is designed for experienced riders who want challenging terrain, local culture and the freedom of a carefully guided route.</p><p className="at-copy">Across six riding stages, the itinerary covers approximately 169 km and 4,100 m of climbing. Final lines and timings are confirmed around the group, weather, access and current trail conditions.</p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form"><div className="at-overview-form-intro"><span className="at-overview-form-intro-icon" aria-hidden="true">▣</span><div><strong>Plan your Atlas enduro trip</strong><p>Send your dates, group size and riding experience. We will reply with availability and a practical route proposal.</p></div></div><ContactEnquiryForm tourName="Morocco Enduro Heaven – Pure Atlas Singletrack" destination="High Atlas Mountains, Ouirgane and Imlil" cyclingType="Enduro Mountain Biking" /></aside>
          </div>
        </section>

        <section className="at-section at-itinerary-section" id="itinerary"><div className="at-container"><div className="at-section-head"><div><span className="at-eyebrow">8 DAYS · HIGH ATLAS</span><h2 className="at-heading">Detailed itinerary</h2></div><p>169 km of guided singletrack, technical descents and remote Atlas valleys.</p></div><p className="at-itinerary-intro">Days 1 and 8 are arrival and departure days. Days 2 to 7 are riding stages with approximately 169 km and 4,100 m of total climbing.</p><div className="at-itinerary-table-head"><span>Day</span><span>Stage &amp; highlights</span></div><div className="at-programme"><nav className="at-programme-nav" aria-label="Itinerary stages"><ol>{itinerary.map((day) => <li key={day.day}><a href={`#itinerary-day-${day.day}`}>Day {day.day}</a></li>)}</ol></nav><div className="at-itinerary-list">{itinerary.map((day) => <article className="at-day" id={`itinerary-day-${day.day}`} key={day.day}><details className="at-stage" open><summary><span className="at-stage-index">Day {day.day}</span><span className="at-stage-heading"><span className="at-stage-title">{day.title}</span><span className="at-stage-location">{day.location}</span></span><span className="at-stage-toggle" aria-hidden="true" /><span className="at-stage-route-note">{day.riding}</span></summary><div className="at-day-content"><dl className="at-day-stats"><div><dt>Ride distance</dt><dd>{day.distance}</dd></div><div><dt>Elevation gain</dt><dd>{day.elevation}</dd></div><div><dt>Descent</dt><dd>{day.descent}</dd></div></dl><p>{day.text}</p><div className="at-day-image"><img src={day.image} alt={day.title} loading="lazy" /></div><h4 className="at-day-agenda">What to expect</h4><ul>{day.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div></details></article>)}</div></div></div></section>

        <section className="at-section at-elevation-profile" id="elevation-profile" aria-labelledby="elevation-profile-heading"><div className="at-elevation-heading-wrap"><h2 id="elevation-profile-heading">Elevation profile</h2><p className="at-elevation-lead">Approximate daily climbing for the six riding stages.</p></div><div className="at-container"><div className="at-elevation-panel"><div className="at-elevation-metrics"><div className="at-elevation-metric"><span>Total distance</span><strong>≈ 169 km</strong></div><div className="at-elevation-metric"><span>Total ascent</span><strong>≈ 4,100 m</strong></div><div className="at-elevation-metric"><span>Highest daily gain</span><strong>≈ 1,100 m</strong></div><div className="at-elevation-metric"><span>Riding stages</span><strong>6 days</strong></div></div><svg className="at-elevation-chart" viewBox="0 0 1000 300" role="img" aria-label="Approximate daily climbing profile"><line x1="80" y1="50" x2="980" y2="50" /><line x1="80" y1="120" x2="980" y2="120" /><line x1="80" y1="190" x2="980" y2="190" /><line x1="80" y1="260" x2="980" y2="260" /><polygon className="at-elevation-area" points="80,260 180,154 300,200 440,111 580,133 720,50 860,168 980,260" /><polyline points="80,260 180,154 300,200 440,111 580,133 720,50 860,168 980,260" />{["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8"].map((label, index) => <text key={label} x={80 + index * 128} y="292" textAnchor="middle">{label}</text>)}</svg><p className="at-elevation-note">Figures are planning estimates based on the route programme. The final GPX track and daily route briefing confirm exact measurements.</p></div></div></section>

        <section className="at-section" id="included"><div className="at-container"><div className="at-section-head"><div><span className="at-eyebrow">YOUR ARRANGEMENTS</span><h2 className="at-heading">What is included?</h2></div><p>Final services are confirmed in your personalised booking proposal.</p></div><div className="at-inclusions-grid"><div className="at-inclusion-card"><h3>Included</h3><ul>{included.map((item) => <li key={item}><span>+</span>{item}</li>)}</ul></div><div className="at-inclusion-card"><h3>Not included</h3><ul>{excluded.map((item) => <li key={item}><span>−</span>{item}</li>)}</ul></div></div></div></section>

        <section className="at-section at-packing-section" id="packing-list" aria-labelledby="packing-list-heading"><div className="at-container"><div className="at-packing-card"><h2 id="packing-list-heading"><span aria-hidden="true">♧ </span>What to bring</h2><ul className="at-packing-list"><li>Trail or enduro mountain bike in good working order</li><li>Helmet, gloves, eye protection and knee protection</li><li>Technical riding kit, warm layer and lightweight waterproof</li><li>Hydration pack, sun protection and personal medication</li><li>Basic repair kit and spare essentials</li><li>Small day bag for the supported riding stages</li></ul><p className="at-packing-note">Ask us about bike rental, equipment transport and a route-specific packing list before travelling.</p></div></div></section>

        <section className="at-section at-faq-section" id="faqs"><div className="at-container at-faq-layout"><div><span className="at-eyebrow">GOOD TO KNOW</span><h2 className="at-heading">Frequently Asked Questions</h2><p className="at-copy">Everything you need to know before planning your Atlas enduro adventure.</p><a className="at-text-link" href="/contact">Ask us a question →</a></div><div className="at-faq-list">{faqs.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div></div></section>
      </div></div>

      <section className="at-final-cta"><div className="at-final-image"><img src={images.kik} alt="Mountain biking across the High Atlas" /></div><div className="at-final-shade" /><div className="at-final-content"><span className="at-eyebrow">YOUR MOROCCO ENDURO HEAVEN STARTS HERE</span><h2>Ready for pure Atlas singletrack?</h2><p>Tell us your dates, group size, bike setup and riding experience. We will shape the route around your group and the best available trails.</p><a className="at-button" href="/contact">Plan this enduro adventure <span>→</span></a></div></section>

      <section className="at-related-section"><div className="at-container"><div className="at-section-head"><div><h2 className="at-heading">More Cycling Adventures in Morocco</h2></div></div><div className="cycling-home__tour-grid cycling-home__tour-grid--related">{relatedTours.map((tour) => <article className="cycling-home__tour-card english-tour-card" key={tour.title}><a className="cycling-home__tour-image" href={tour.href} aria-label={tour.title}><img src={tour.image} alt={tour.title} loading="lazy" /><span className="cycling-home__tour-badge">{tour.category}</span><span className="cycling-home__tour-local">Local Guides</span></a><div className="cycling-home__tour-content"><h3><a href={tour.href}>{tour.title}</a></h3><p>{tour.text}</p><div className="cycling-home__tour-included"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3.2 3.2L15 6.8" /></svg><span>Guided Cycling Experience</span></div><div className="cycling-home__tour-bottom"><div className="cycling-home__tour-info"><span className="cycling-home__tour-info-label">TOUR TYPE</span><strong>{tour.category}</strong><span className="cycling-home__tour-info-duration">8-day and private options</span></div><div className="cycling-home__tour-actions"><a className="cycling-home__tour-view" href={tour.href}><span>View Tour</span><span className="cycling-home__tour-arrow" aria-hidden="true">→</span></a></div></div></div></article>)}</div></div></section>

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20Morocco%20Enduro%20Heaven%20Pure%20Atlas%20Singletrack%208%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability on WhatsApp"><WhatsAppIcon /><span>Check availability on WhatsApp</span></a>
      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry"><div className="at-enquiry-toolbar"><button type="button" popoverTarget="enquiry" popoverTargetAction="hide">Close <span aria-hidden="true">×</span></button></div><ContactEnquiryForm tourName="Morocco Enduro Heaven – Pure Atlas Singletrack" destination="High Atlas Mountains, Ouirgane and Imlil" cyclingType="Enduro Mountain Biking" /></div>
      <section className="at-section at-private-bike-offer" id="private-bike-tours" aria-labelledby="private-bike-offer-heading"><div className="at-private-bike-offer-inner"><h2 id="private-bike-offer-heading">100% Private Bike Trips</h2><p className="at-private-bike-offer-lead">Ride Morocco with your own group, on your own dates and at a pace that suits your riders. We can adjust the Atlas singletrack programme around your experience, preferred accommodation, bike setup and support needs.</p><div className="at-private-bike-benefits"><article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">⌁</span><strong>Your own group</strong><p>Travel privately with friends, family or your cycling club.</p></article><article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">♙</span><strong>Dedicated local team</strong><p>Ride with guides who know the Atlas trails and villages.</p></article><article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">▦</span><strong>Flexible dates</strong><p>Choose when you want to ride and discuss the best season.</p></article><article className="at-private-bike-benefit"><span className="at-private-bike-benefit-icon" aria-hidden="true">⚙</span><strong>Bike planning</strong><p>Confirm rental, transport, setup and protective equipment before travel.</p></article></div><a className="at-private-bike-offer-link" href="#overview-form">Plan your private trip <span aria-hidden="true">→</span></a></div></section>
      <footer className="at-footer"><div className="at-container at-footer-main"><div className="at-footer-brand"><img src="/images/logo-mountain-bike-morocco-footer.png" alt="Mountain Bike Morocco" /><p>Discover Morocco by bike. Explore the Atlas Mountains, remote valleys and unforgettable landscapes with Mountain Bike Morocco.</p></div><div><h3>Explore</h3><div className="at-footer-links"><a href="/cycling-trips">All Cycling Tours</a><a href="/cycling-trips/mtb">Mountain Bike Tours</a><a href="/cycling-trips/e-mtb">E-MTB Tours</a><a href="/contact">Plan Your Trip</a></div></div><div><h3>Destinations</h3><div className="at-footer-links"><a href="/destinations">All Destinations</a><a href="/destinations/atlas-mountains">Atlas Mountains</a><a href="/destinations/imlil">Imlil</a><a href="/destinations/marrakech">Marrakech</a></div></div><div><h3>Get in touch</h3><div className="at-footer-links"><a href="/about">About Us</a><a href="/contact">Contact</a><a href="/contact">Check availability</a></div></div></div><div className="at-container at-footer-bottom"><span>© 2026 Mountain Bike Morocco. All rights reserved.</span><span>Ride the Atlas. Feel the Freedom.</span></div></footer>
    </main>
  );
}
