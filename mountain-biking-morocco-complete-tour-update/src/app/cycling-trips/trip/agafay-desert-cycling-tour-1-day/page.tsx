import type { Metadata } from "next";
import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Agafay Desert Cycling Tour – 1 Day",
  description:
    "Ride the rocky landscapes of the Agafay Desert on a guided one-day cycling adventure from Marrakech, with a route selected around your experience, preferred bike and local conditions.",
  alternates: {
    canonical:
      "/cycling-trips/trip/agafay-desert-cycling-tour-1-day",
  },
};

const images = {
  hero: "/images/Agafay-desert-morocco.jpg",
  overview: "/images/Desert-Agafay-Morocco.jpg",
  village: "/images/atlas-desert-mtb-tour-morocco.JPG",
  final: "/images/gravel-desert-cycling-expedition.jpg",
};

const beyondTrail = [
  {
    title: "Amazigh hospitality",
    text: "Discover the traditions and hospitality of mountain communities while travelling through the villages and landscapes of the Agafay region.",
  },
  {
    title: "Moroccan cuisine",
    text: "Include opportunities to experience regional dishes and local flavours as part of your day adventure, according to the agreed itinerary.",
  },
  {
    title: "Desert villages and rural life",
    text: "Explore traditional settlements, terraced fields and stone-built houses surrounded by the rugged landscapes around Agafay.",
  },
  {
    title: "A relaxed riding rhythm",
    text: "Discuss the balance between riding, sightseeing and time to enjoy the desert landscape when planning your day plan.",
  },
];

const itinerary = [
  {
    day: "01",
    title: "Marrakech → Agafay Desert → Marrakech",
    location: "Marrakech · Agafay Desert",
    distance: "≈ 22–39 km",
    elevation: "≈ 120–470 m", riding: "Guided mountain bike or gravel ride",
    image: images.overview,
    text: "Meet in Marrakech and travel to the agreed Agafay starting point. After your guide checks the bike and reviews the route, ride the open stony tracks and rolling gravel of the desert. Pause for refreshments or lunch as arranged, then complete the afternoon ride and return to Marrakech using the confirmed transfer plan. Begin with a route briefing and a comfortable warm-up before settling into the main stage. Follow a mix of scenic roads and rural tracks, with the day’s pace shaped by the terrain and group. Your guide sets a sustainable pace and agrees regrouping and refreshment stops with the group. The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions.",
    details: [
      "Meet in Marrakech at the time and location confirmed in your booking.",
      "Travel to the Agafay trailhead according to your agreed transfer plan.",
      "Check your bike and equipment, then review the route and safety points with your guide.",
      "Ride the selected desert tracks at a pace suited to your group, with a planned break.",
      "Finish at the agreed collection point and return to Marrakech as arranged.",
    ],
  },
];

const inclusions = [
  "Route planning and coordination",
  "Local cycling guide where specified in your proposal",
  "Mountain-bike rental if included in your package",
  "Helmet and riding equipment only where specified",
  "Accommodation is not part of this day trip unless separately arranged",
  "Meals explicitly listed in your proposal",
  "Transfers where included in your arrangements",
  "Support vehicle and luggage assistance where confirmed",
  "Water, refreshment and route-support arrangements as confirmed",
];

const exclusions = [
  "International flights",
  "Travel insurance and emergency assistance cover",
  "Bike rental unless specified in your proposal",
  "Personal cycling equipment and protective gear",
  "Meals and drinks not listed in the itinerary",
  "Personal expenses and tips",
  "Additional nights and transfers not included in your package",
  "Personal bike repairs or replacement parts unless agreed",
  "Services not specifically listed in your confirmed booking",
];

const faqs = [
  {
    q: "What is an Agafay Desert cycling day trip?",
    a: "An Agafay Desert cycling day trip is a guided ride across rocky desert tracks and open landscapes near Marrakech. The route and bike choice should be agreed around your experience and the conditions on the day.",
  },
  {
    q: "Can I customise the itinerary?",
    a: "Yes. You can discuss your preferred travel dates, group size, riding experience, route preferences and the balance between cycling and cultural discovery. The final programme depends on route access, local conditions and availability.",
  },
  {
    q: "Where does the Agafay Desert cycling day trip start?",
    a: "Marrakech can be discussed as a starting point, or another meeting point can be agreed during planning. The confirmed proposal will specify the meeting point and any included transfers.",
  },
  {
    q: "Do I need previous cycling experience?",
    a: "Some cycling experience is recommended. A mountain bike or suitable gravel bike still requires balance, braking skills and control, particularly on rocky and loose surfaces. Share your experience so suitable routes can be discussed.",
  },
  {
    q: "Is a bicycle included?",
    a: "Bike rental is included only when it is specifically listed in your confirmed proposal. You can also discuss bringing your own suitable mountain or gravel bike.",
  },
  {
    q: "Can I bring my own bike?",
    a: "You can discuss bringing your own bike before booking. Check that its tyres, brakes and gearing are suitable for the selected rocky or gravel route.",
  },
  {
    q: "How far can we ride each day?",
    a: "Your guide confirms the ride distance and elevation gain once the route is agreed for your group.",
  },
  {
    q: "How much water should I carry?",
    a: "Water needs depend on temperature, ride duration and individual requirements. Carry enough for the full route and confirm whether refill points or refreshments are available.",
  },
  {
    q: "Is lunch included?",
    a: "This is a day trip, so accommodation is not part of the programme. Lunch and refreshments are included only when stated in your booking.",
  },
  {
    q: "Are transfers and a support vehicle included?",
    a: "Transfers between Marrakech and the riding area are included only when specified in your confirmed arrangements. Check the meeting point and return transport before departure.",
  },
  {
    q: "When is the best time to cycle in Agafay?",
    a: "Spring and autumn are often comfortable periods for riding around Agafay. Summer can be very hot, so an early start, enough water and a route suited to the forecast are important. Always check conditions for your travel date.",
  },
  {
    q: "Can the trip be arranged for different riding levels?",
    a: "The route can be discussed around your experience and preferred bike. Riders should share their abilities honestly so the proposed distance and rocky terrain are appropriate.",
  },
];

const relatedTours = [
  {
    category: "MOUNTAIN BIKE ADVENTURE",
    title: "Mountain Bike Tour in Morocco",
    text: "Discover the Agafay Desert by mountain bike on selected routes through spectacular Moroccan landscapes.",
    image: "/images/atlas-desert-mtb-tour.jpg",
    href: "/cycling-trips/mtb",
  },
  {
    category: "AGAFAY DESERT CYCLING",
    title: "Agafay Desert Cycling Experience",
    text: "Enjoy a cycling experience from Marrakech with a route selected for your day and riding preferences.",
    image: "/images/Agafay-desert-morocco.jpg",
    href: "/cycling-trips/trip/atlas-mountain-bike-day-trip-1-day",
  },
  {
    category: "MOROCCO CYCLING",
    title: "Agafay Desert Cycling Tour",
    text: "Explore Morocco’s mountain and desert landscapes on a multi-day cycling journey.",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/cycling-trips/gravel",
  },
];

export default function AgafayDesertCyclingTourPage() {
  return (
    <main className="atlas-tour at-editorial-tour" data-tour-layout="agafay-desert-day-tour">
      <style>{`
        .atlas-tour {
          --ink: #182637;
          --muted: #4e5963;
          --gold: #efb547;
          --line: #e6e1d6;
          color: var(--ink);
          background: #fff;
          font: 16px/1.65 Arial, sans-serif;
        }
        .atlas-tour *, .atlas-tour *::before, .atlas-tour *::after { box-sizing: border-box; }
        .atlas-tour img { display: block; width: 100%; height: 100%; object-fit: cover; }
        .atlas-tour a { color: inherit; }
        .atlas-tour :is(a, button, summary):focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
        .atlas-tour [id] { scroll-margin-top: 104px; }
        .atlas-tour .at-container { width: min(1180px, calc(100% - 48px)); margin-inline: auto; }
        .atlas-tour .at-eyebrow { display: block; color: #78551c; font-size: 11px; font-weight: 800; letter-spacing: .14em; }
        .atlas-tour .at-heading { margin: 6px 0 14px; font: 400 clamp(27px, 3.2vw, 43px)/1.14 Georgia, serif; }
        .atlas-tour .at-copy { margin: 0 0 15px; color: var(--muted); }
        .atlas-tour .at-button {
          display: inline-flex;
          min-height: 46px;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 10px 16px;
          border: 1px solid transparent;
          border-radius: 6px;
          background: var(--gold);
          color: #211911;
          font: 700 14px/1.3 Arial, sans-serif;
          text-decoration: none;
          cursor: pointer;
        }
        .atlas-tour .at-button:hover { background: #f7c66b; }
        .atlas-tour .at-text-link {
          padding: 0;
          border: 0;
          background: transparent;
          color: #765315;
          font: inherit;
          font-weight: 700;
          text-decoration: underline;
          text-underline-offset: 4px;
          cursor: pointer;
        }
        .atlas-tour .at-landscape-hero {
          position: relative;
          display: grid;
          align-items: end;
          isolation: isolate;
          min-height: clamp(400px, 62svh, 610px);
          background: #142535;
          color: #fff;
        }
        .atlas-tour :is(.at-landscape-photo, .at-hero-shade, .at-final-image, .at-final-shade) { position: absolute; inset: 0; margin: 0; }
        .atlas-tour :is(.at-landscape-photo, .at-final-image) { z-index: -2; }
        .atlas-tour .at-hero-shade { z-index: -1; background: linear-gradient(90deg, #101c2be8, #101c2b80 58%, #101c2b21), linear-gradient(0deg, #101c2b99, transparent 70%); }
        .atlas-tour .at-landscape-layout { padding-block: clamp(50px, 7vw, 88px) 38px; }
        .atlas-tour .at-landscape-copy { max-width: 590px; }
        .atlas-tour .at-hero-back { display: inline-block; margin-bottom: 18px; font-size: 13px; }
        .atlas-tour .at-hero .at-eyebrow, .atlas-tour .at-final-content .at-eyebrow { color: #ffd793; }
        .atlas-tour .at-hero h1 { margin: 9px 0 12px; color: white; font: 400 clamp(36px, 5.3vw, 68px)/1.03 Georgia, serif; }
        .atlas-tour .at-landscape-lead { margin: 0 0 10px; color: #f6dba9; font-weight: 700; }
        .atlas-tour .at-hero-description { max-width: 52ch; margin: 0; color: #fff; }
        .atlas-tour .at-hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 14px; margin-top: 20px; }
        .atlas-tour .at-hero-itinerary { font-size: 14px; font-weight: 700; text-underline-offset: 4px; }
        .atlas-tour .at-subnav { border-bottom: 1px solid var(--line); background: #fff; }
        .atlas-tour .at-subnav-inner { display: flex; align-items: center; gap: clamp(12px, 3vw, 32px); min-height: 54px; overflow-x: auto; }
        .atlas-tour .at-subnav :is(a, button) { flex: 0 0 auto; font-size: 14px; font-weight: 700; white-space: nowrap; }
        .atlas-tour .at-subnav a { padding-block: 10px; text-decoration: none; }
        .atlas-tour .at-subnav a:hover { text-decoration: underline; }
        .atlas-tour .at-subnav-enquiry { margin-left: auto; padding: 8px 12px; border: 0; border-radius: 5px; background: #fbf1dc; color: #513b19; cursor: pointer; }
        .atlas-tour .at-tour-body { display: grid; grid-template-columns: minmax(0, 1fr) minmax(250px, 290px); gap: clamp(28px, 6vw, 76px); align-items: start; padding-block: clamp(35px, 5vw, 65px); }
        .atlas-tour .at-tour-detail { display: grid; min-width: 0; gap: clamp(36px, 6vw, 72px); }
        .atlas-tour .at-tour-detail > section > .at-container { width: 100%; }
        .atlas-tour .at-section-head { margin-bottom: 18px; }
        .atlas-tour .at-section-head > p, .atlas-tour .at-itinerary-intro { margin: 0 0 15px; color: var(--muted); }
        .atlas-tour .at-section-head .at-heading::after, .atlas-tour .at-overview-top > .at-heading::after { display: block; width: 36px; height: 2px; margin-top: 11px; background: #ce983b; content: ""; }
        .atlas-tour .at-summary-copy { margin-top: 19px; }
        .atlas-tour .at-summary-copy .at-heading { font-size: clamp(23px, 2.6vw, 32px); }
        .atlas-tour .at-summary-copy > div + div { margin-top: 24px; }
        .atlas-tour :is(.at-trip-options, .at-inclusions-grid, .at-culture-grid) { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
        .atlas-tour :is(.at-trip-options > div, .at-inclusion-card) { padding: 17px; border: 1px solid var(--line); border-radius: 7px; background: #f8f5ee; }
        .atlas-tour :is(.at-trip-options h3, .at-culture-item h3, .at-inclusion-card h3) { margin: 0 0 6px; font-size: 17px; }
        .atlas-tour :is(.at-trip-options p, .at-culture-item p) { margin: 0; color: var(--muted); font-size: 14px; }

        .atlas-tour .at-programme-nav ol { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 22px; padding: 0; list-style: none; }
        .atlas-tour .at-programme-nav a { display: block; padding: 5px 12px; border: 1px solid var(--line); border-radius: 5px; font-size: 13px; text-decoration: none; }
        .atlas-tour .at-programme-nav a:hover { background: #fbf1dc; }
        .atlas-tour .at-itinerary-list { position: relative; display: grid; gap: 24px; padding-left: 40px; }
        .atlas-tour .at-itinerary-list::before { position: absolute; inset: 13px auto 16px 13px; border-left: 1px solid #dfd0aa; content: ""; }
        .atlas-tour .at-day { position: relative; padding-bottom: 22px; border-bottom: 1px solid var(--line); }
        .atlas-tour .at-stage-index { position: absolute; top: 0; left: -40px; display: grid; width: 28px; height: 28px; place-items: center; border-radius: 50%; background: var(--gold); color: #211911; font-weight: 800; font-size: 12px; }
        .atlas-tour .at-stage-title { margin: 0; font: 400 clamp(21px, 2.3vw, 29px)/1.2 Georgia, serif; }
        .atlas-tour :is(.at-stage-location, .at-stage-route-note) { display: block; margin-top: 4px; color: var(--muted); font-size: 13px; }
        .atlas-tour .at-day-content > p { margin: 14px 0; color: var(--muted); }
        .atlas-tour .at-day-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 13px 0; }
        .atlas-tour .at-day-stats > div { padding: 8px 10px; background: #f7f3e9; border-radius: 4px; }
        .atlas-tour .at-day-stats dt { color: #6c4c1d; font-size: 12px; font-weight: 700; }
        .atlas-tour .at-day-stats dd { margin: 2px 0 0; font-size: 14px; }
        .atlas-tour .at-day-image { width: min(100%, 520px); aspect-ratio: 2 / 1; overflow: hidden; border-radius: 7px; }
        .atlas-tour .at-day-agenda { margin: 12px 0 4px; }
        .atlas-tour .at-day-content ul { margin: 0; padding-left: 18px; color: var(--muted); }
        .atlas-tour .at-inclusion-card ul { display: grid; gap: 9px; margin: 8px 0 0; padding: 0; list-style: none; }
        .atlas-tour .at-inclusion-card li { display: grid; grid-template-columns: 16px 1fr; gap: 6px; color: var(--muted); font-size: 14px; }
        .atlas-tour .at-inclusion-card li span { font-weight: 800; color: #30614b; }
        .atlas-tour .at-inclusion-card:nth-child(2) li span { color: #8c463d; }
        .atlas-tour .at-culture { overflow: hidden; border: 1px solid var(--line); border-radius: 8px; }
        .atlas-tour .at-culture-image { height: clamp(180px, 29vw, 290px); }
        .atlas-tour .at-culture-content { padding: clamp(16px, 3vw, 27px); }
        .atlas-tour .at-faq-list { display: grid; gap: 8px; margin-top: 14px; }
        .atlas-tour .at-faq-list details { padding: 10px 14px; border: 1px solid var(--line); border-radius: 6px; }
        .atlas-tour .at-faq-list summary { cursor: pointer; font-weight: 700; }
        .atlas-tour .at-faq-list p { margin: 8px 0 0; color: var(--muted); }
        .atlas-tour .at-final-cta { position: relative; isolation: isolate; overflow: hidden; border-radius: 9px; background: #142535; color: #fff; }
        .atlas-tour .at-final-shade { z-index: -1; background: #122332d9; }
        .atlas-tour .at-final-content { padding: clamp(24px, 4vw, 45px); }
        .atlas-tour .at-final-content h2 { margin: 8px 0; font: 400 clamp(24px, 3vw, 34px)/1.16 Georgia, serif; }
        .atlas-tour .at-booking-card { overflow: hidden; border: 1px solid var(--line); border-top: 3px solid var(--gold); border-radius: 8px; background: #fff; box-shadow: 0 7px 20px #15263712; }
        .atlas-tour .at-booking-photo { height: 145px; }
        .atlas-tour .at-booking-body { padding: 16px; }
        .atlas-tour .at-booking-body h3 { margin: 6px 0; font: 400 23px/1.2 Georgia, serif; }
        .atlas-tour .at-booking-body p { color: var(--muted); font-size: 13px; }
        .atlas-tour .at-booking-list { margin: 12px 0; padding: 0; list-style: none; }
        .atlas-tour .at-booking-list li { display: grid; grid-template-columns: minmax(70px, .48fr) minmax(0, 1fr); gap: 8px; padding: 8px 0; border-top: 1px solid var(--line); font-size: 12px; line-height: 1.45; }
        .atlas-tour .at-booking-body .at-button { width: 100%; }
        .atlas-tour .at-related-section { padding-block: 42px 58px; background: #f4f4f1; }
        .atlas-tour .at-related-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
        .atlas-tour .at-related-card { display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: 14px; background: #fff; }
        .atlas-tour .at-related-image { display: block; position: relative; height: 190px; }
        .atlas-tour .at-related-badge { position: absolute; top: 10px; left: 10px; padding: 5px 8px; border-radius: 4px; background: #fff; color: #234637; font-size: 10px; font-weight: 800; }
        .atlas-tour .at-related-content { display: flex; flex: 1; flex-direction: column; padding: 15px; }
        .atlas-tour .at-related-content :is(h3, p) { margin: 0 0 9px; }
        .atlas-tour .at-related-content p { color: var(--muted); font-size: 14px; }
        .atlas-tour .at-related-content h3 { font-size: 17px; }
        .atlas-tour .at-related-actions { margin-top: auto; padding-top: 10px; border-top: 1px solid var(--line); }
        .atlas-tour .at-related-actions .at-button { background: #234637; color: #fff; }
        .atlas-tour .at-related-actions .at-button:hover { background: #315a46; }
        .atlas-tour .at-footer { padding-block: 40px 76px; background: #19392d; color: #fff; }
        .atlas-tour .at-footer-main { display: grid; grid-template-columns: 1.4fr repeat(3, 1fr); gap: 22px; }
        .atlas-tour .at-footer-brand img { width: min(170px, 100%); height: auto; object-fit: contain; }
        .atlas-tour .at-footer-links { display: grid; align-content: start; gap: 7px; }
        .atlas-tour .at-footer-links button { width: fit-content; border: 0; padding: 0; color: inherit; background: none; font: inherit; text-align: left; text-decoration: underline; cursor: pointer; }
        .atlas-tour .at-footer h3 { margin: 0; font-size: 15px; color: #f6dba9; }
        .atlas-tour .at-footer p, .atlas-tour .at-footer a, .atlas-tour .at-footer-links button { font-size: 14px; }
        .atlas-tour .at-footer-bottom { display: flex; flex-wrap: wrap; gap: 12px 24px; margin-top: 30px; padding-top: 16px; border-top: 1px solid #ffffff38; font-size: 12px; }
        @media (max-width: 900px) {
          .atlas-tour .at-itinerary-section .at-section-head { grid-template-columns: 1fr; gap: 14px; }
          .atlas-tour .at-itinerary-section .at-section-head > p { margin: 0; }
          .atlas-tour .at-tour-body { grid-template-columns: minmax(0, 1fr); }
          .atlas-tour .at-booking-card { max-width: 550px; }
          .atlas-tour .at-footer-main { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 620px) {
          .atlas-tour .at-container { width: calc(100% - 32px); }
          .atlas-tour .at-hero-shade { background: linear-gradient(0deg, #101c2bf5, #101c2b55); }
          .atlas-tour :is(.at-trip-options, .at-inclusions-grid, .at-related-grid, .at-culture-grid) { grid-template-columns: minmax(0, 1fr); }
          .atlas-tour .at-itinerary-list { padding-left: 32px; }
          .atlas-tour .at-itinerary-list::before { left: 11px; }
          .atlas-tour .at-stage-index { left: -32px; width: 24px; height: 24px; }
        }
        .atlas-tour .at-enquiry-section .contact-enquiry-form {
          box-sizing: border-box;
          margin-inline: auto;
          padding: clamp(20px, 4vw, 40px);
          border: 1px solid #e4dccb;
          border-radius: 16px;
          background: #fffefa;
          color: #19392d;
          box-shadow: 0 18px 46px rgba(9, 27, 18, .22);
        }
        .atlas-tour .at-enquiry-section .contact-enquiry-form__heading {
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 1px solid #e9e2d5;
        }
        .atlas-tour .at-enquiry-section .contact-enquiry-form__heading h3 {
          margin: 8px 0 10px;
          color: #19392d;
          font: 400 clamp(26px, 4vw, 38px)/1.17 Georgia, serif;
        }
        .atlas-tour .at-enquiry-section .contact-enquiry-form :is(input, select, textarea) {
          width: 100%;
          border: 1px solid #d7ded3;
          border-radius: 8px;
          background: #fff;
          color: #23372c;
        }
        .atlas-tour .at-enquiry-section .contact-enquiry-form :is(input, select, textarea):focus-visible {
          outline: 2px solid #387757;
          outline-offset: 2px;
        }
        .atlas-tour .at-enquiry-section .contact-enquiry-form__submit {
          border: 1px solid #24553b;
          border-radius: 8px;
          background: #24553b;
          color: #fff;
        }
        .atlas-tour .at-enquiry-section .contact-enquiry-form__submit:not(:disabled):hover {
          background: #19392d;
        }
          .atlas-tour .at-enquiry-section .contact-enquiry-form { padding: 20px 16px; }
        .at-editorial-tour .at-enquiry-layout .contact-enquiry-form { width: 100%; min-width: 0; }
        .at-editorial-tour .at-enquiry-section .contact-enquiry-form {
          border-top: 4px solid #d1ac67;
          box-shadow: 0 24px 54px rgba(9, 27, 18, .26);
        }
        .at-editorial-tour .at-enquiry-section .contact-enquiry-form__submit { min-height: 48px; }
        .at-editorial-tour .at-floating-enquiry {
          position: fixed;
          z-index: 50;
          left: max(16px, env(safe-area-inset-left));
          bottom: max(16px, env(safe-area-inset-bottom));
          box-shadow: 0 5px 20px rgba(9, 27, 18, .26);
        }
        .at-editorial-tour .at-floating-enquiry.at-button {
          background: #f59a45;
          border-color: #f59a45;
          color: #261a12;
        }
        .at-editorial-tour .at-floating-enquiry.at-button:hover {
          background: #ffad62;
          border-color: #ffad62;
          color: #261a12;
        }
        .at-editorial-tour .at-enquiry-popover {
          position: fixed;
          inset: auto auto max(16px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left));
          width: min(420px, calc(100% - 32px));
          max-height: min(680px, calc(100dvh - 32px));
          margin: 0;
          padding: 0 12px 12px;
          overflow-y: auto;
          border: 0;
          border-radius: 14px;
          background: #19392d;
          box-shadow: 0 12px 46px rgba(9, 27, 18, .32);
          scroll-padding-block-start: 54px;
        }
        .at-editorial-tour .at-enquiry-toolbar {
          display: flex;
          justify-content: flex-end;
          position: sticky;
          top: 0;
          z-index: 1;
          padding: 8px 0;
          background: #19392d;
        }
        .at-editorial-tour .at-enquiry-toolbar button {
          min-height: 36px;
          padding: 4px 10px;
          border: 1px solid #769586;
          border-radius: 5px;
          background: transparent;
          color: #fff;
        }
        .at-editorial-tour .at-enquiry-popover .contact-enquiry-form { width: 100%; min-width: 0; padding: 18px 14px; }
        .at-editorial-tour .at-enquiry-popover .contact-enquiry-form__heading h3 { font-size: 25px; }
        .at-editorial-tour .at-enquiry-popover .contact-enquiry-form__grid { grid-template-columns: minmax(0, 1fr); }
        /* Photo guide layout */
        .atlas-tour .at-landscape-hero {
          min-height: clamp(430px, 58svh, 640px);
        }
        .atlas-tour .at-hero-shade {
          background:
            linear-gradient(90deg, rgba(13, 29, 47, .94), rgba(13, 29, 47, .60) 49%, rgba(13, 29, 47, .10) 91%),
            linear-gradient(0deg, rgba(13, 29, 47, .68), transparent 73%);
        }
        .atlas-tour .at-landscape-layout { padding-block: clamp(52px, 8vw, 104px) 32px; }
        .atlas-tour .at-hero-actions { margin-top: 22px; }
        .atlas-tour .at-hero-itinerary {
          display: inline-flex;
          align-items: center;
          min-height: 46px;
          padding: 8px 14px;
          border: 1px solid rgba(255,255,255,.56);
          border-radius: 5px;
          text-decoration: none;
        }
        .atlas-tour .at-subnav { box-shadow: 0 3px 10px #1826370e; }
        .atlas-tour .at-tour-body { gap: clamp(20px, 4.5vw, 62px); }
        .atlas-tour .at-tour-detail { gap: clamp(28px, 4.5vw, 58px); }
        .atlas-tour .at-overview-top { margin-bottom: 8px; }
        .atlas-tour .at-summary-copy { margin-top: 0; }
        .atlas-tour .at-guide-rail {
          position: sticky;
          top: 100px;
          max-height: calc(100dvh - 116px);
          overflow: auto;
          scrollbar-width: thin;
        }
        .atlas-tour .at-stage-index { background: #e9ab3d; }
        .atlas-tour .at-stage-title { font-family: Arial, sans-serif; font-weight: 700; font-size: clamp(18px, 2vw, 24px); }
        .atlas-tour .at-day-stats { width: min(100%, 560px); }
        .atlas-tour .at-final-cta {
          width: 100%;
          min-height: 220px;
          border-radius: 0;
          background: #142535;
        }
        .atlas-tour .at-final-content { width: min(1180px, calc(100% - 48px)); margin-inline: auto; padding: 34px 0; }
        .atlas-tour .at-final-content p { max-width: 64ch; }
        @media (max-width: 900px) {
          .atlas-tour .at-guide-rail { position: static; max-height: none; }
        }
        @media (max-width: 620px) {
          .atlas-tour .at-hero-shade { background: linear-gradient(0deg, #101c2bf5, #101c2b55); }
          .atlas-tour .at-final-content { width: calc(100% - 32px); }
        }
        /* Tour page layout */
        .atlas-tour { --ink: #10283d; --muted: #425366; --line: #e5e9ed; }
        .atlas-tour .at-landscape-hero { min-height: clamp(380px, 56svh, 590px); }
        .atlas-tour .at-landscape-copy { max-width: 670px; }
        .atlas-tour .at-hero h1 { font-size: clamp(35px, 4.8vw, 67px); }
        .atlas-tour .at-hero-itinerary:hover { background: #ffffff26; }
        .atlas-tour .at-subnav { border-bottom: 2px solid #f2e3c1; }
        .atlas-tour .at-subnav-inner { min-height: 56px; }
        .atlas-tour .at-tour-body {
          grid-template-columns: minmax(0, 1fr) minmax(265px, 320px);
          gap: clamp(24px, 5vw, 66px);
          padding-block: clamp(28px, 5vw, 58px);
          border-bottom: 1px solid var(--line);
        }
        .atlas-tour .at-tour-body > .at-tour-detail { gap: 24px; }
        .atlas-tour .at-tour-body .at-summary-copy .at-heading { font-size: clamp(22px, 2.5vw, 32px); }
        .atlas-tour .at-tour-body .at-guide-rail { position: static; max-height: none; overflow: hidden; border-radius: 14px; }
        .atlas-tour .at-booking-photo { height: 172px; }
        .atlas-tour .at-booking-body { padding: 20px; }
        .atlas-tour .at-booking-body .at-button { border-radius: 999px; }
        .atlas-tour .at-trip-options > div { border-top: 2px solid #ca9a49; background: #fcfaf5; }
        .atlas-tour .at-tour-sections { padding-block: clamp(36px, 5vw, 64px); }
        .atlas-tour .at-tour-sections .at-tour-detail { gap: clamp(35px, 5vw, 64px); }
        .atlas-tour .at-section-head .at-heading::after,
        .atlas-tour .at-overview-top > .at-heading::after { width: 55px; background: #dda33b; }
        .atlas-tour .at-itinerary-section { background: #eae6db; }
        .atlas-tour .at-itinerary-list { display: grid; gap: 22px; }
        .atlas-tour .at-day-content { align-self: center; padding: 40px clamp(25px, 5vw, 65px); }
        .atlas-tour .at-day-number { color: #a27b40; font-family: Georgia, 'Times New Roman', serif; font-size: 38px; line-height: 1; }
        .atlas-tour .at-day-content h3 { margin: 12px 0; font-family: Georgia, 'Times New Roman', serif; font-size: clamp(24px, 2.6vw, 32px); font-weight: 400; line-height: 1.2; }
        .atlas-tour .at-day-location { margin-bottom: 16px; color: #927344; font-size: 11px; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase; }
        .atlas-tour .at-day-content > p { color: var(--muted); font-size: 14px; line-height: 1.85; }
        .atlas-tour .at-day-meta { display: flex; flex-wrap: wrap; gap: 8px 20px; margin: 18px 0; padding: 13px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); color: #62665d; font-size: 11px; }
        .atlas-tour .at-day-content ul { display: grid; gap: 7px; margin: 15px 0 0; padding-left: 18px; color: #62665d; font-size: 12px; }
        .atlas-tour .at-itinerary-section .at-section-head {
          display: grid;
          grid-template-columns: 1.15fr .85fr;
          align-items: end;
          gap: 44px;
          margin-bottom: 36px;
        }
        .atlas-tour .at-itinerary-section .at-section-head .at-heading { margin-bottom: 0; }
        .atlas-tour .at-itinerary-section .at-section-head > p {
          max-width: 480px;
          margin: 0 0 4px auto;
          color: var(--muted);
          font-size: 15px;
          line-height: 1.85;
        }
        .atlas-tour .at-tour-sections .at-itinerary-section {
          min-width: 0;
          padding: clamp(18px, 4vw, 48px);
          border: 1px solid #d9c69b;
          border-radius: 20px;
          background: linear-gradient(145deg, #fffdf7, #fff 55%);
          box-shadow: 0 12px 32px rgba(70, 54, 24, 0.08);
        }
        .atlas-tour .at-itinerary-intro { max-width: 76ch; }
        .atlas-tour .at-itinerary-list { gap: 32px; padding-left: 46px; }
        .atlas-tour .at-itinerary-list::before { left: 15px; }
        .atlas-tour .at-stage-index { left: -46px; width: 32px; height: 32px; }
        .atlas-tour .at-itinerary-section .at-day {
          display: block;
          min-height: 0;
          padding-bottom: 24px;
          background: #fffefa;
        }
        .atlas-tour .at-day-content {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(190px, .52fr);
          column-gap: 24px;
          align-items: start;
        }
        .atlas-tour .at-day-stats { grid-column: 1 / -1; }
        .atlas-tour .at-day-content > :is(p, h4, ul) { grid-column: 1; }
        .atlas-tour .at-day-content > p { margin-top: 0; }
        .atlas-tour .at-day-content .at-day-image { grid-column: 2; grid-row: 2 / span 3; aspect-ratio: 1.55 / 1; }
        .atlas-tour .at-inclusion-card { padding: clamp(18px, 3vw, 29px); border-radius: 10px; background: #f8f5ef; }
        .atlas-tour .at-culture { display: grid; grid-template-columns: minmax(0, .75fr) minmax(0, 1fr); background: #f7f9fa; }
        .atlas-tour .at-culture-image { height: 100%; min-height: 260px; }
        .atlas-tour .at-faq-list { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
        .atlas-tour .at-faq-list details { background: #fbfaf6; padding: 14px; }
        .atlas-tour .at-related-section { background: #f4f6f7; }
        .atlas-tour .at-related-card { box-shadow: 0 5px 18px #1425350c; }
        .atlas-tour .at-final-cta { border-top: 3px solid #e6ad48; }
        @media (max-width: 900px) {
          .atlas-tour .at-itinerary-section .at-section-head { grid-template-columns: 1fr; gap: 14px; }
          .atlas-tour .at-itinerary-section .at-section-head > p { margin: 0; }
          .atlas-tour .at-tour-body { grid-template-columns: minmax(0, 1fr); }
        }
        @media (max-width: 620px) {
          .atlas-tour .at-itinerary-list { padding-left: 34px; }
          .atlas-tour :is(.at-culture, .at-faq-list) { grid-template-columns: minmax(0, 1fr); }
          .atlas-tour .at-culture-image { height: 215px; min-height: 0; }
        }
        .atlas-tour .at-final-cta .at-final-content h2 { color: #fff; }
      `}</style>

      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo">
          <img
            src={images.hero}
            alt="Rocky Agafay Desert landscape near Marrakech, Morocco"
            fetchPriority="high"
          />
        </figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <a className="at-hero-back" href="/cycling-trips">← All cycling tours</a>
            <span className="at-eyebrow">GUIDED CYCLING · FROM MARRAKECH</span>
            <h1>Agafay Desert Cycling Tour</h1>
            <p className="at-landscape-lead">One full day on the rocky tracks of Agafay.</p>
            <p className="at-hero-description">
              Leave Marrakech for a guided mountain bike or gravel ride across
              Agafay’s stony hills and open desert tracks.
            </p>
            <div className="at-hero-actions">
              <button className="at-button" type="button" popoverTarget="enquiry">Check availability <span aria-hidden="true">→</span></button>
              <a className="at-hero-itinerary" href="#itinerary">Tour details</a>
            </div>
          </div>
        </div>
      </section>

      <section className="at-trip-summary" aria-label="Tour summary">
        <div className="at-trip-duration" aria-label="1 Days">
          <strong>1</strong><span>Days</span>
        </div>
        <div className="at-trip-summary-copy">
          <h2>Agafay Desert Cycling Tour</h2>
          <div className="at-trip-proof"><span>Morocco cycling tour</span>
              <span>Trip details below</span></div>
        </div>
        <div className="at-trip-actions">
          <span className="at-trip-save" aria-hidden="true">♡</span>
          <a className="at-trip-action" href="#itinerary">Customise Trip</a>
          <a className="at-trip-action at-trip-action-primary" href="#overview-form">Reserve Now <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <div className="at-container at-tour-body">
        <div className="at-tour-detail">
          <section className="at-section at-summary-section at-overview-v2" id="overview">
        <div className="at-container at-overview-v2-grid">
          <div className="at-overview-v2-main">
            <section className="at-tour-information-card" aria-labelledby="tour-information-heading">
              <h2 id="tour-information-heading">Tour Information</h2>
              <div className="at-tour-information-grid"><div className="at-tour-information-item">
                <span className="at-tour-information-icon" aria-hidden="true">◷</span>
                <div><span>Duration</span><strong>1 Days</strong></div>
              </div></div>
            </section>
            <section className="at-tour-highlights-card" aria-labelledby="tour-highlights-heading">
              <h2 id="tour-highlights-heading">Tour Highlights</h2>
              <ul>{itinerary.slice(0, 6).map((day) => (
                <li key={day.day}>
                  <span className="at-tour-highlight-check" aria-hidden="true">✓</span>
                  <span><strong>{day.title}</strong>{day.text ? <> — {day.text}</> : null}</span>
                </li>
              ))}</ul>
            </section>
            <div className="at-overview-copy-card"><h2>About This Tour</h2><p className="at-copy">Agafay offers a striking change of scenery just beyond Marrakech, with rocky hills, dry riverbeds, open plateaus and broad Atlas views. This guided day gives you time to experience that landscape from the saddle, following tracks chosen to suit your group and the conditions on the day.</p>
<p className="at-copy">The ride can be arranged on a mountain bike or a suitable gravel bike. Tell us your experience, fitness, preferred pace and whether you need a rental bike. Your guide can then propose an appropriate route and confirm the expected ride distance, climbing, meeting time and transfer plan before you set off.</p>
<p className="at-copy">Allow a full day for the Marrakech meeting, travel to the riding area, bike setup, guided ride and return. The exact schedule, rest stops, refreshments and any lunch arrangements are confirmed with your booking, so you know what to expect before departure.</p>
<p className="at-copy">Agafay’s surfaces can be rocky and loose in places. A mountain bike is a versatile choice for rougher tracks, while a gravel bike may suit a route with smoother sections. The final bike and route depend on your handling confidence, equipment, weather and trail conditions.</p>
<p className="at-copy">This is a private guided day planned around your available date and group. Before confirming, we’ll clarify what is included, such as transfers, bike rental, helmet, guide, water and food, so the arrangements are clear.</p></div>
          </div>
          <aside className="at-overview-form" id="overview-form" aria-label="Tour enquiry form">
            <div className="at-overview-form-intro">
              <span className="at-overview-form-intro-icon" aria-hidden="true">▣</span>
              <div><strong>Plan your trip around your dates</strong><p>Tell us your dates, group size and riding preferences. We’ll reply with availability and next steps.</p></div>
            </div>
            <ContactEnquiryForm tourName={"Agafay Desert Cycling Tour"} destination={""} cyclingType={"Mixed Cycling Tour"} />
          </aside>
        </div>
      </section>
        </div>
        <aside className="at-booking-card at-guide-rail">
          <div className="at-booking-photo">
            <img
              src={images.overview}
              alt="Agafay Desert near Marrakech"
            />
          </div>
          <div className="at-booking-body">
            <span className="at-eyebrow">AGAFAY DESERT</span>
            <h3>Agafay day ride at a glance</h3>
            <ul className="at-booking-list">
              <li><span>Duration</span><strong>One full day</strong></li>
              <li><span>Meeting point</span><strong>Marrakech, as agreed</strong></li>
              <li><span>Bike</span><strong>Mountain bike or suitable gravel bike</strong></li>
              <li><span>Terrain</span><strong>Rocky tracks and rolling gravel</strong></li>
              <li><span>Distance and climbing</span><strong>Confirmed with your route</strong></li>
            </ul>
            <button className="at-button" type="button" popoverTarget="enquiry">
              Enquire about the day ride <span aria-hidden="true">→</span>
            </button>
            <p className="at-booking-note">Share your dates and group size. We’ll check availability and discuss route options with you.</p>
          </div>
        </aside>
      </div>

      <div className="at-container at-tour-sections">
        <div className="at-tour-detail">
          <section className="at-section at-itinerary-section" id="itinerary">
            <div className="at-container">
              <div className="at-section-head">
                <div>
                  <span className="at-eyebrow">YOUR GUIDED PROGRAMME</span>
                  <h2 className="at-heading">
                    Agafay Desert Cycling Day Itinerary
                  </h2>
                </div>
                <p>Follow the day from meeting in Marrakech to the ride across Agafay and your return. Your final plan confirms the meeting time and route details.</p>
              </div>
              <p className="at-itinerary-intro">
                This is a sample schedule for a guided day ride. The exact route,
                distance, elevation, timing, bike rental, refreshments and transfer
                arrangements are confirmed with your booking.
              </p>
              <div className="at-itinerary-table-head"><span>Day</span><span>Stage &amp; Highlights</span></div>
          <div className="at-programme">
                <nav className="at-programme-nav" aria-label="Itinerary stages">
                  <ol>
                    {itinerary.map((day) => (
                      <li key={day.day}>
                        <a href={'#itinerary-day-' + day.day}>Day {day.day}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
                <div className="at-itinerary-list">
                  {itinerary.map((day) => (
                    <article className="at-day" id={'itinerary-day-' + day.day} key={day.day}>
                      <div className="at-stage">
                        <header className="at-open-day">
                          <span className="at-stage-index" aria-label={'Day ' + day.day}>{day.day}</span>
                          <div className="at-stage-heading">
                            <h3 className="at-stage-title">{day.title}</h3>
                            <span className="at-stage-location">{day.location}</span>
                          </div>
                          <span className="at-stage-route-note">{day.riding}</span>
                        </header>
                        <div className="at-day-content">
                          <dl className="at-day-stats">
                            <div>
                              <dt>Ride distance</dt>
                              <dd>{day.distance}</dd>
                            </div>
                            <div>
                              <dt>Elevation gain</dt>
                              <dd>{day.elevation}</dd>
                            </div>
                          </dl>
                          <p>{day.text}</p>
                          <div className="at-day-image">
                            <img src={day.image} alt={day.title} loading="lazy" />
                          </div>
                          <h4 className="at-day-agenda">What to expect</h4>
                          <ul>
                            {day.details.map((detail) => (
                              <li key={detail}>{detail}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

      <section className="at-section at-elevation-profile" id="elevation-profile" aria-labelledby="elevation-profile-heading">
        <div className="at-elevation-heading-wrap">
          <h2 id="elevation-profile-heading">Elevation Profile</h2>
          <p className="at-elevation-lead">Indicative day-by-day elevation chart generated from tour metrics. Hover over a point to see the day's ascent and distance.</p>
        </div>
        <div className="at-container"><div className="at-elevation-panel">
          {(() => {
            const numberFrom = (value) => {
              const text = String(value || "");
              const matches = [...text.matchAll(/[\d,.]+/g)].map((item) => Number(item[0].replace(/,/g, "")));
              if (!matches.length) return null;
              return matches.length > 1 && /\d\s*[-–—]\s*\d/.test(text) ? (matches[0] + matches[1]) / 2 : matches[0];
            };
            const stages = itinerary.map((day) => {
              const routeDay = day as { day: string | number; title: string; distance?: string; elevation?: string; elevationGain?: string; ascent?: string };
              return {
                day: String(routeDay.day),
                title: routeDay.title,
                distance: numberFrom(routeDay.distance),
                ascent: numberFrom(routeDay.elevation || routeDay.elevationGain || routeDay.ascent),
              };
            });
            const climbStages = stages.filter((stage) => stage.ascent !== null);
            const distanceStages = stages.filter((stage) => stage.distance !== null);
            const totalDistance = distanceStages.reduce((sum, stage) => sum + stage.distance, 0);
            const totalAscent = climbStages.reduce((sum, stage) => sum + stage.ascent, 0);
            const highestClimb = climbStages.length ? Math.max(...climbStages.map((stage) => stage.ascent)) : null;
            const lowestClimb = climbStages.length ? Math.min(...climbStages.map((stage) => stage.ascent)) : null;
            let coveredDistance = 0;
            const points = stages.map((stage, index) => {
              coveredDistance += stage.distance || 0;
              const x = totalDistance ? 80 + (coveredDistance / totalDistance) * 900 : 80 + (index / Math.max(stages.length - 1, 1)) * 900;
              const y = stage.ascent === null ? 240 : 245 - (stage.ascent / (highestClimb || 1)) * 190;
              return { ...stage, x: Math.min(980, x), y, index };
            });
            const plottedPoints = points.filter((point) => point.ascent !== null);
            const profileCoordinates = plottedPoints.map((point) => String(point.x) + "," + String(point.y)).join(" ");
            const areaCoordinates = "80,260 " + profileCoordinates + " 980,260";
            const chart = climbStages.length > 1 ? (
              <svg className="at-elevation-chart" viewBox="0 0 1000 300" role="img" aria-label="Indicative daily elevation gain over the tour distance">
                {[50, 120, 190, 260].map((y) => <line key={"h" + y} x1="80" y1={y} x2="980" y2={y} />)}
                {[260, 440, 620, 800].map((x) => <line key={"v" + x} className="at-elevation-vertical-grid" x1={x} y1="30" x2={x} y2="260" />)}
                <polygon className="at-elevation-area" points={areaCoordinates} />
                <polyline points={profileCoordinates} />
                {plottedPoints.map((point) => <circle key={point.day} cx={point.x} cy={point.y} r="5"><title>{"Day " + point.day + ": " + point.ascent + " m ascent" + (point.distance ? ", " + point.distance + " km" : "")}</title></circle>)}
                <text x="0" y="55">{highestClimb ? Math.round(highestClimb) + " m" : ""}</text>
                <text x="0" y="125">{highestClimb ? Math.round(highestClimb * .66) + " m" : ""}</text>
                <text x="0" y="195">{highestClimb ? Math.round(highestClimb * .33) + " m" : ""}</text>
                <text x="0" y="265">0 m</text>
                {[0, 1, 2, 3, 4, 5].map((tick) => <text key={tick} x={80 + tick * 180} y="292" textAnchor="middle">{totalDistance ? Math.round(totalDistance * tick / 5) + " km" : "Day " + Math.round(stages.length * tick / 5)}</text>)}
              </svg>
            ) : <p className="at-elevation-note">The itinerary does not yet include enough day-by-day elevation figures to draw a meaningful profile. Confirm route measurements with the final GPX track.</p>;
            return <>
              <div className="at-elevation-metrics">
                <div className="at-elevation-metric"><span>Total distance</span><strong>{totalDistance ? "≈ " + Math.round(totalDistance) + " km" : "To be confirmed"}</strong></div>
                <div className="at-elevation-metric"><span>Total ascent</span><strong>{climbStages.length ? "≈ " + Math.round(totalAscent) + " m" : "To be confirmed"}</strong></div>
                <div className="at-elevation-metric"><span>Highest daily gain</span><strong>{highestClimb !== null ? "≈ " + Math.round(highestClimb) + " m" : "To be confirmed"}</strong></div>
                <div className="at-elevation-metric"><span>Lowest daily gain</span><strong>{lowestClimb !== null ? "≈ " + Math.round(lowestClimb) + " m" : "To be confirmed"}</strong></div>
              </div>
              {chart}
              <p className="at-elevation-note">The line represents approximate daily climbing, not surveyed altitude. Figures are indicative where the itinerary uses estimates or ranges; check the final route file for exact measurements.</p>
            </>;
          })()}
        </div></div>
      </section>

          <section className="at-section" id="included">
            <div className="at-container">
              <div className="at-section-head">
                <div>
                  <span className="at-eyebrow">YOUR TRIP ARRANGEMENTS</span>
                  <h2 className="at-heading">
                    What’s included
                  </h2>
                </div>
                <p>
                  Guided itineraries can involve different services and
                  arrangements. The following lists are a guide; only the items
                  specifically stated in your confirmed proposal are included.
                </p>
              </div>
              <div className="at-inclusions-grid">
                <div className="at-inclusion-card">
                  <h3>Included When Confirmed</h3>
                  <ul>
                    {inclusions.map((item) => (
                      <li key={item}>
                        <span>+</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="at-inclusion-card">
                  <h3>Not Included Unless Agreed</h3>
                  <ul>
                    {exclusions.map((item) => (
                      <li key={item}>
                        <span>−</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          

          <section className="at-section at-packing-section" id="packing-list" aria-labelledby="packing-list-heading">
        <div className="at-container">
          <div className="at-packing-card">
            <h2 id="packing-list-heading"><span aria-hidden="true">♧ </span>Packing List</h2>
            <ul className="at-packing-list">
              <li>Cycling kit suited to the trip length and expected weather</li>
              <li>Helmet, padded gloves and comfortable cycling shoes</li>
              <li>Lightweight waterproof layer and warm layer for cool evenings</li>
              <li>Sunglasses, sunscreen and any personal medication</li>
              <li>Reusable water bottles or a hydration pack</li>
              <li>Small day bag and personal essentials</li>
            </ul>
            <p className="at-packing-note">Ask us about bike rental, e-bike charging and specialist equipment for your chosen route.</p>
          </div>
        </div>
      </section>

      <section className="at-section at-faq-section" id="faqs">
            <div className="at-container at-faq-layout">
              <div>
                <span className="at-eyebrow">GOOD TO KNOW</span>
                <h2 className="at-heading">Frequently Asked Questions</h2>
                <button className="at-text-link" type="button" popoverTarget="enquiry">
                  Ask Us a Question →
                </button>
              </div>
              <div className="at-faq-list">
                {faqs.map((item) => (
                  <details key={item.q}>
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

      <section className="at-section at-rider-reviews" id="rider-testimonials" aria-labelledby="rider-testimonials-heading">
        <div className="at-rider-reviews-inner">
          <div className="at-rider-reviews-heading"><h2 id="rider-testimonials-heading">What our riders say</h2><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span></div>
          <div className="at-rider-review-grid"><article className="at-rider-review-card">
              <div className="at-rider-review-source"><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span><a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor ↗</a></div>
              <span className="at-rider-review-quote" aria-hidden="true">“</span>
              <h3>Fun and beautiful!</h3>
              <blockquote>A three-day cycling trip with guide Abdul, with beautiful views, villages and local food. The reviewer highlighted the organisation from Marrakech pickup through to the end of the trip.</blockquote>
              <p className="at-rider-review-author"><strong>Trail674128</strong><span>· Apr 2026</span></p>
            </article>
            <article className="at-rider-review-card">
              <div className="at-rider-review-source"><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span><a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor ↗</a></div>
              <span className="at-rider-review-quote" aria-hidden="true">“</span>
              <h3>An authentic Atlas experience</h3>
              <blockquote>A week-long guided mountain bike tour through the Atlas Mountains was described as a fantastic, authentic experience, with excellent organisation from arrival through to departure.</blockquote>
              <p className="at-rider-review-author"><strong>catherine c</strong><span>· Apr 2026</span></p>
            </article>
            <article className="at-rider-review-card">
              <div className="at-rider-review-source"><span className="at-rider-review-stars" aria-label="5 out of 5 stars">★★★★★</span><a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor ↗</a></div>
              <span className="at-rider-review-quote" aria-hidden="true">“</span>
              <h3>A great ride in the mountains</h3>
              <blockquote>The reviewer enjoyed a ride with Abdul and mentioned the mountain scenery and a stop along the route.</blockquote>
              <p className="at-rider-review-author"><strong>Stuart H</strong><span>· Dec 2025</span></p>
            </article></div>
          <p className="at-rider-reviews-note">These are concise summaries of rider reviews on TripAdvisor. Read the original reviews and latest ratings on <a href="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" target="_blank" rel="noreferrer">TripAdvisor</a>.</p>
        </div>
      </section>


        </div>
      </div>

      <section className="at-related-section">
        <div className="at-container">
          <div className="at-section-head">
            <div>
              <span className="at-eyebrow">EXPLORE MORE</span>
              <h2 className="at-heading">
                More Cycling Adventures in Morocco
              </h2>
            </div>
          </div>
          <div className="at-related-grid">
            {relatedTours.map((tour) => (
              <article className="at-related-card" key={tour.title}>
                <a className="at-related-image" href={tour.href} aria-label={tour.title}>
                  <img src={tour.image} alt={tour.title} loading="lazy" />
                  <span className="at-related-badge">{tour.category}</span>
                </a>
                <div className="at-related-content">
                  <h3><a href={tour.href}>{tour.title}</a></h3>
                  <p>{tour.text}</p>
                  <div className="at-related-actions">
                    <a className="at-button" href={tour.href}>
                      View Tour <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="at-final-cta">
        <div className="at-final-image">
          <img
            src={images.final}
            alt="Cycling terrain in Morocco"
          />
        </div>
        <div className="at-final-shade" />
        <div className="at-final-content">
          <span className="at-eyebrow">
            GUIDED CYCLING FROM MARRAKECH
          </span>
          <h2>Plan Your Agafay Desert Cycling Day</h2>
          <p>Tell us your preferred date, group size and cycling experience. We’ll confirm availability and help you choose a route around Agafay.</p>
          <button className="at-button" type="button" popoverTarget="enquiry">
            Check Dates and Availability <span>→</span>
          </button>
        </div>
      </section>

      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco!%20I%20would%20like%20to%20check%20availability%20for%20the%20agafay%20desert%20cycling%20tour%201%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>

      <div id="enquiry" className="at-enquiry-section at-enquiry-popover" popover="auto" role="dialog" aria-label="Tour enquiry">
        <div className="at-enquiry-toolbar">
          <button type="button" popoverTarget="enquiry" popoverTargetAction="hide">
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <ContactEnquiryForm
          tourName="Agafay Desert Cycling Tour – 1 Day"
          destination="Agafay Desert"
        />
      </div>

      <section className="at-section at-available-departures" id="available-departures" aria-labelledby="available-departures-heading">
        <div className="at-container at-available-departures-heading">
          <h2 id="available-departures-heading">Available Departures</h2>
          <a href="#overview-form">Ask about other dates <span aria-hidden="true">↗</span></a>
        </div>
        <div className="at-container at-available-departures-inner">
          <span className="at-available-departures-icon" aria-hidden="true">▦</span>
          <h3>Private Departures Available Year-Round</h3>
          <p>This tour can be arranged as a private departure on dates that suit your group. Share your preferred travel window and we’ll confirm availability and the best schedule for your ride.</p>
          <a className="at-available-departures-link" href="#overview-form">Request Custom Dates <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="at-section at-private-bike-offer" id="private-bike-tours" aria-labelledby="private-bike-offer-heading">
        <div className="at-private-bike-offer-inner">
          <h2 id="private-bike-offer-heading">Now Offering 100% Private Bike Tours</h2>
          <p className="at-private-bike-offer-lead">Ride Morocco on a trip planned around your own group, dates and cycling style. Contact us to discuss a private mountain bike, e-bike, gravel or road cycling experience.</p>
          <div className="at-private-bike-benefits"><article className="at-private-bike-benefit">
              <span className="at-private-bike-benefit-icon" aria-hidden="true">⌁</span>
              <strong>Personalised itineraries</strong><p>Discuss the terrain, distance and pace that suit your group.</p>
            </article>
            <article className="at-private-bike-benefit">
              <span className="at-private-bike-benefit-icon" aria-hidden="true">♙</span>
              <strong>Dedicated guide and support</strong><p>Ask about local guide and on-route support for your itinerary.</p>
            </article>
            <article className="at-private-bike-benefit">
              <span className="at-private-bike-benefit-icon" aria-hidden="true">▦</span>
              <strong>Flexible schedule</strong><p>Choose preferred dates and talk through the daily programme.</p>
            </article>
            <article className="at-private-bike-benefit">
              <span className="at-private-bike-benefit-icon" aria-hidden="true">♡</span>
              <strong>Privacy and comfort</strong><p>Ride with your own family, friends or cycling group.</p>
            </article>
            <article className="at-private-bike-benefit">
              <span className="at-private-bike-benefit-icon" aria-hidden="true">⚙</span>
              <strong>Bike and equipment planning</strong><p>Confirm bicycle type, sizing and equipment before travel.</p>
            </article></div>
          <a className="at-private-bike-offer-link" href="#overview-form">Plan a private bike tour <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <footer className="at-footer">
        <div className="at-container at-footer-main">
          <div className="at-footer-brand">
            <img
              src="/images/logo-mountain-bike-morocco-footer.png"
              alt="Mountain Bike Morocco"
            />
            <p>
              Discover Morocco by bike. Explore the High Atlas, ride through
              rural villages and experience unforgettable mountain and
              countryside cycling journeys.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="at-footer-links">
              <a href="/cycling-trips">All Cycling Tours</a>
              <a href="/cycling-trips/mtb">Cycling Tours</a>
              <a href="/cycling-trips/e-mtb">e-MTB Tours</a>
              <a href="/cycling-trips/gravel">Gravel Cycling</a>
            </div>
          </div>
          <div>
            <h3>Destinations</h3>
            <div className="at-footer-links">
              <a href="/destinations">All Destinations</a>
              <a href="/destinations/atlas-mountains">Atlas Mountains</a>
              <a href="/destinations/imlil">Imlil</a>
              <a href="/destinations/marrakech">Marrakech</a>
            </div>
          </div>
          <div>
            <h3>Get in Touch</h3>
            <div className="at-footer-links">
              <a href="/about">About Us</a>
              <a href="/contact">Contact</a>
              <button type="button" popoverTarget="enquiry">Plan Your Trip</button>
              <a href="/cycling-trips">Explore Cycling Tours</a>
            </div>
          </div>
        </div>
        <div className="at-container at-footer-bottom">
          <span>© {2026} Cycling Morocco. All rights reserved.</span>
          <span>Ride the Atlas. Feel the Freedom.</span>
        </div>
      </footer>
    
      <a className="at-button at-floating-enquiry" href="https://wa.me/212707222426?text=Hello%20Mountain%20Bike%20Morocco%21%20I%20would%20like%20to%20check%20availability%20for%20the%20agafay%20desert%20cycling%20tour%201%20day%20tour." target="_blank" rel="noopener noreferrer" aria-label="Check availability for this tour on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.7a8.3 8.3 0 0 1-12.3 7.2L3.5 20l1.1-4.2A8.3 8.3 0 1 1 20.2 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.7.5-.9-.1-2-.6-3.3-1.7-1.1-.9-1.8-2-2.2-3-.4-1.1-.1-2 .3-2.8Z" fill="currentColor"/></svg><span>Check availability on WhatsApp</span></a>
    </main>
  );
}



