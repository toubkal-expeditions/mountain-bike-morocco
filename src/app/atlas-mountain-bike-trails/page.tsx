import type { Metadata } from "next";
import Link from "next/link";
import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Atlas Mountain Bike Trails | Guided MTB Morocco",
  description:
    "Ride the best Atlas Mountain bike trails in Morocco with local guides, from high passes and Berber villages to technical singletrack and red-earth descents.",
  alternates: { canonical: "/atlas-mountain-bike-trails" },
  openGraph: {
    title: "Atlas Mountain Bike Trails | Guided MTB Morocco",
    description:
      "Discover guided mountain bike trails across the High Atlas, Imlil, Ouirgane and Toubkal with local Moroccan guides.",
    url: "/atlas-mountain-bike-trails",
    type: "website",
  },
};

const highlights = [
  { label: "01 · HIGH PASSES", title: "Climb above the tree line", text: "Reach remote passes above 2,000 metres, take in the Toubkal skyline and descend on quiet tracks that connect the high valleys.", image: "/images/singletrack-mtb-advneture-morocco.jpg", alt: "Mountain biker riding a high Atlas trail" },
  { label: "02 · VILLAGE PATHS", title: "Ride through Amazigh valleys", text: "Follow old mule paths between terraced fields, stone houses and irrigation channels while everyday mountain life unfolds around you.", image: "/images/singletarck-mtb-morocco.jpg", alt: "Cyclist riding through a Berber valley in the Atlas Mountains" },
  { label: "03 · SINGLETRACK", title: "Technical trails with flow", text: "Loose red earth, rocky switchbacks and natural rock gardens create rewarding riding for confident mountain bikers and enduro riders.", image: "/images/adventure-cycling-enduro-morocco 2.JPG", alt: "Mountain biker riding Moroccan singletrack" },
];

const trailSections = [
  { number: "01", eyebrow: "THE HIGH COUNTRY", title: "Tizi n’Tamatert and the Imlil skyline", text: "Start in the Imlil Valley and climb gradually towards Tizi n’Tamatert. The trail opens into enormous views of the Imane Valley and the Toubkal massif before dropping through pine, stone and red mountain tracks.", image: "/images/enduro-expedition-cycling-morocco.JPG", alt: "Mountain bikers climbing a High Atlas track" },
  { number: "02", eyebrow: "THE OLD CONNECTIONS", title: "Singletrack between mountain villages", text: "Many Atlas trails are historic connections between Amazigh communities. Expect narrow corners, small stream crossings, terraces and long quiet sections where the trail follows the contours of the valley.", image: "/images/mtb-tour-atlas-mountains-2.jpg", alt: "Cyclists on a trail above an Atlas valley" },
  { number: "03", eyebrow: "THE DESCENTS", title: "Red earth, loose rock and natural flow", text: "Lower down, the terrain changes to loose shale, red earth and rough rock gardens. Your guide chooses the best line for the conditions and keeps the pace enjoyable for the whole group.", image: "/images/mtb-tour-atlas-mountains.jpg", alt: "Enduro rider descending a rocky trail in Morocco" },
  { number: "04", eyebrow: "THE PEOPLE", title: "Tea, lunch and mountain hospitality", text: "The best trail days include time off the bike. Stop for fresh bread, olives, seasonal food and mint tea in a village or on a terrace before continuing through the afternoon light.", image: "/images/mtb-tour-atlas-mountains 2.jpg", alt: "Cyclists taking a break in an Atlas valley" },
];

const tours = [
  { title: "Atlas Singletrack Mountain Bike Tour", details: "6 days · Intermediate to advanced", image: "/images/atlas-mtb-tour-6.jpg", href: "/cycling-trips/trip/atlas-singletrack-mountain-bike-tour-6-day" },
  { title: "Atlas Enduro MTB Tour", details: "5 days · Advanced", image: "/images/Mountain-Bike-Tour-Morocco-.jpg", href: "/cycling-trips/trip/atlas-enduro-mtb-tour-5-day" },
  { title: "Atlas Mountains MTB Tour", details: "2 days · Intermediate", image: "/images/mtb-tour-morocco.jpg", href: "/cycling-trips/trip/2-day-atlas-mountains-mtb-tour" },
  { title: "Anti-Atlas Mountain Bike Tour", details: "8 days · Experienced", image: "/images/mtb-holiday-morocco.JPG", href: "/cycling-trips/trip/anti-atlas-mountain-bike-tour-8-day" },
  { title: "Saghro Cycling Adventure", details: "7 days · Experienced", image: "/images/mtb-morocco-Saghro.JPG", href: "/cycling-trips/trip/saghro-cycling-adventure-7-day" },
  { title: "Toubkal & Mgoun MTB Expedition", details: "10 days · Experienced", image: "/images/anti-atlamountain-biking.jpg", href: "/cycling-trips/trip/toubkal-and-mgoun-mtb-expedition-10-day" },
];

export default function AtlasMountainBikeTrailsPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <img className={styles.heroImage} src="/images/adventure-cycling-enduro-morocco.JPG" alt="Mountain biker descending a red-earth Atlas trail in Morocco" fetchPriority="high" />
        <div className={styles.heroShade} />
        <div className={`${styles.wrap} ${styles.heroContent}`}>
          <p className={styles.eyebrow}>HIGH ATLAS · GUIDED MTB MOROCCO</p>
          <h1>Atlas Mountain Bike Trails</h1>
          <p className={styles.heroLead}>Ride the High Atlas on a network of mountain trails shaped by altitude, Amazigh villages and some of Morocco’s most dramatic landscapes.</p>
          <div className={styles.actions}>
            <a className={styles.goldButton} href="#trail-experiences">Explore the trails <span aria-hidden="true">↗</span></a>
            <a className={styles.outlineButton} href="#enquiry">Plan your ride</a>
          </div>
          <div className={styles.heroMeta}><span>Imlil · Toubkal · Ouirgane</span><span>Singletrack · Enduro · MTB</span><span>Local guides · Full support</span></div>
        </div>
      </section>

      <section className={styles.intro}>
        <div className={`${styles.wrap} ${styles.introGrid}`}>
          <div><p className={styles.darkEyebrow}>RIDE THE REAL ATLAS</p><h2>Trails with altitude, history and a real sense of place.</h2></div>
          <div className={styles.introCopy}><p>The Atlas is not a conventional bike park. Its routes are old connections between mountain communities: high passes, mule paths, terraced valleys and long natural descents.</p><p>Choose a guided day ride, a focused enduro adventure or a supported multi-day expedition. We confirm the distance, elevation, technical level and support around your group before you book.</p><Link className={styles.textLink} href="/cycling-trips/mtb">Browse all MTB tours <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>

      <section className={styles.sectionSand} id="trail-experiences"><div className={styles.wrap}><div className={styles.sectionHeading}><div><p className={styles.darkEyebrow}>THREE WAYS TO RIDE</p><h2>One mountain range. Completely different trail days.</h2></div><p>Every route is selected around the season, conditions and riding experience your group wants.</p></div><div className={styles.highlightGrid}>{highlights.map((item) => <article className={styles.highlightCard} key={item.label}><img src={item.image} alt={item.alt} loading="lazy" /><div><p className={styles.cardLabel}>{item.label}</p><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></div></section>

      <section className={styles.storySection}><div className={styles.wrap}><div className={styles.sectionHeading}><div><p className={styles.darkEyebrow}>THE TRAIL EXPERIENCE</p><h2>What an Atlas mountain bike day feels like.</h2></div><p>Climb patiently, descend naturally and finish the day with a village welcome.</p></div><div className={styles.storyList}>{trailSections.map((item, index) => <article className={styles.story} key={item.number}><img className={index % 2 ? styles.storyImageReverse : ""} src={item.image} alt={item.alt} loading="lazy" /><div className={styles.storyCopy}><p className={styles.darkEyebrow}>{item.number} · {item.eyebrow}</p><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></div></section>

      <section className={styles.tourSection}><div className={styles.wrap}><div className={styles.sectionHeading}><div><p className={styles.darkEyebrow}>CHOOSE YOUR JOURNEY</p><h2>Guided mountain bike tours across Morocco.</h2></div><p>Open a tour for its full itinerary, riding details and arrangements.</p></div><div className={styles.tourGrid}>{tours.map((tour) => <article className={styles.tourCard} key={tour.href}><Link href={tour.href} className={styles.tourImageLink}><img src={tour.image} alt={tour.title} loading="lazy" /></Link><div className={styles.tourCopy}><p className={styles.tourDetails}>{tour.details}</p><h3><Link href={tour.href}>{tour.title}</Link></h3><Link className={styles.textLink} href={tour.href}>View tour <span aria-hidden="true">↗</span></Link></div></article>)}</div></div></section>

      <section className={styles.enquirySection} id="enquiry"><div className={`${styles.wrap} ${styles.enquiryGrid}`}><div className={styles.enquiryIntro}><p className={styles.eyebrow}>PLAN YOUR TRAIL DAY</p><h2>Tell us how you want to ride the Atlas.</h2><p>Share your dates, group size, riding experience and the kind of trail you enjoy. We will recommend a route and support level that fits.</p><ul><li>Private and small-group departures</li><li>Local guides with detailed trail knowledge</li><li>Bike, transfer and support options confirmed before booking</li></ul></div><div className={styles.formCard}><ContactEnquiryForm tourName="Atlas Mountain Bike Trails" destination="High Atlas Mountains, Morocco" cyclingType="Mountain Bike" /></div></div></section>

      <section className={styles.finalCta}><img src="/images/group-cycling-atlas-mountains.jpg" alt="Mountain bikers riding together in the Atlas Mountains" loading="lazy" /><div className={styles.finalShade} /><div className={`${styles.wrap} ${styles.finalContent}`}><p className={styles.eyebrow}>YOUR NEXT DESCENT STARTS HERE</p><h2>Ready to find your Atlas trail?</h2><p>Tell us what you want to ride and we will shape the route around your group.</p><a className={styles.goldButton} href="#enquiry">Check trail availability <span aria-hidden="true">↗</span></a></div></section>
    </main>
  );
}
