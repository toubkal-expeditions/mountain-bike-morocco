const eventDetailCss = `
  .atlas-tour {
    --paper: #fbfaf6;
    --paper-deep: #f2eee5;
    --ink: #202a23;
    --muted: #586159;
    --gold: #e6bd79;
    --gold-light: #f2cf95;
    --green: #19392d;
    --line: #e5e0d5;
    background: var(--paper);
    color: var(--ink);
    font-family: var(--sans, Arial, sans-serif);
    font-size: 16px;
    line-height: 1.75;
  }
  .atlas-tour .at-container { width: min(1240px, calc(100% - 48px)); }
  .atlas-tour .at-eyebrow { color: #946c30; font-family: var(--sans, Arial, sans-serif); font-size: .72rem; letter-spacing: .13em; }
  .atlas-tour .at-heading { margin: 8px 0 18px; color: var(--ink); font-family: var(--serif, Georgia, serif); font-size: clamp(34px, 4.5vw, 58px); font-weight: 600; letter-spacing: -.04em; line-height: 1.08; text-wrap: balance; }
  .atlas-tour .at-section { padding: clamp(60px, 8vw, 104px) 0; background: var(--paper); }
  .atlas-tour .at-section-head { gap: 30px; margin-bottom: 30px; }
  .atlas-tour .at-section-head > p, .atlas-tour .at-copy { color: var(--muted); font-size: 1rem; line-height: 1.8; }
  .atlas-tour .at-button { min-height: 49px; border: 1px solid var(--gold); border-radius: 7px; background: var(--gold); color: var(--ink); font-size: .94rem; letter-spacing: 0; text-transform: none; }
  .atlas-tour .at-button:hover { border-color: #f2cf95; background: #f2cf95; color: var(--ink); }
  .atlas-tour .at-button-dark { border-color: var(--green); background: var(--green); color: #fff; }
  .atlas-tour .at-hero { min-height: clamp(560px, 76svh, 780px); align-items: end; }
  .atlas-tour .at-hero-image { z-index: -2; }
  .atlas-tour .at-hero-image img { object-position: center 48%; }
  .atlas-tour .at-hero-shade { background: linear-gradient(90deg, rgba(12,25,19,.88), rgba(12,25,19,.48) 57%, rgba(12,25,19,.12)), linear-gradient(0deg, rgba(12,25,19,.58), transparent 65%); }
  .atlas-tour .at-hero-content { width: min(1240px, calc(100% - 48px)); padding: clamp(110px, 13vw, 156px) 0 48px; }
  .atlas-tour .at-hero .at-eyebrow { color: var(--gold); }
  .atlas-tour .at-hero h1 { max-width: 15ch; color: #fff; font-family: var(--serif, Georgia, serif); font-size: clamp(48px, 7vw, 88px); font-weight: 600; letter-spacing: -.045em; line-height: .99; text-wrap: balance; }
  .atlas-tour .at-hero-description { max-width: 62ch; color: #fff; font-size: clamp(1rem, 1.4vw, 1.125rem); line-height: 1.75; }
  .atlas-tour .at-hero-actions { gap: 12px; }
  .atlas-tour .at-hero .at-button { min-height: 49px; border-radius: 7px; font-size: .94rem; letter-spacing: 0; text-transform: none; }
  .atlas-tour .at-hero-bottom { gap: 12px 25px; margin-top: 30px; border-top-color: rgba(255,255,255,.3); }
  .atlas-tour .at-hero-bottom strong { color: var(--gold); font-size: .72rem; letter-spacing: .09em; }
  .atlas-tour .at-hero-bottom span { color: #fff; font-size: .82rem; }
  .atlas-tour .at-fact-strip { border-bottom: 1px solid var(--line); background: #fff; }
  .atlas-tour .at-fact-strip-inner { grid-template-columns: repeat(4,minmax(0,1fr)); gap: 20px; padding-block: 22px; }
  .atlas-tour .at-fact { display: grid; gap: 3px; padding: 0 18px; border-right: 0; border-left: 2px solid var(--gold); }
  .atlas-tour .at-fact span { color: var(--muted); font-size: .82rem; }
  .atlas-tour .at-fact strong { font-size: .95rem; }
  .atlas-tour .at-subnav { position: sticky; z-index: 10; top: 0; background: rgba(251,250,246,.96); border-bottom: 1px solid var(--line); backdrop-filter: blur(12px); }
  .atlas-tour .at-subnav-inner { justify-content: flex-start; gap: clamp(20px,4vw,48px); overflow-x: auto; }
  .atlas-tour .at-subnav a { color: var(--green); font-size: .9rem; font-weight: 700; }
  .atlas-tour .at-subnav a:hover { color: #a95727; }
  .atlas-tour .at-overview-grid, .atlas-tour .at-terrain-grid, .atlas-tour .at-facts-layout, .atlas-tour .at-difficulty-grid, .atlas-tour .at-faq-layout { gap: clamp(28px,6vw,76px); }
  .atlas-tour .at-overview-image, .atlas-tour .at-terrain-image, .atlas-tour .at-difficulty-image { overflow: hidden; border-radius: 12px; }
  .atlas-tour .at-overview-image { min-height: 420px; }
  .atlas-tour .at-overview-content { padding: 8px 0; }
  .atlas-tour .at-booking-card, .atlas-tour .at-highlight, .atlas-tour .at-inclusion-card, .atlas-tour .at-prep-card, .atlas-tour .at-related-card, .atlas-tour .at-day, .atlas-tour .at-event-enquiry-card { border: 1px solid var(--line); border-radius: 12px; background: #fff; box-shadow: 0 10px 28px rgba(32,42,35,.055); }
  .atlas-tour .at-booking-card { padding: clamp(23px,3.3vw,38px); }
  .atlas-tour .at-booking-card h3, .atlas-tour .at-highlight h3, .atlas-tour .at-inclusion-card h3, .atlas-tour .at-prep-card h3, .atlas-tour .at-related-content h3 { font-family: var(--serif, Georgia, serif); }
  .atlas-tour .at-booking-list li, .atlas-tour .at-facts-row { border-bottom-color: var(--line); }
  .atlas-tour .at-highlight-section, .atlas-tour .at-itinerary-section, .atlas-tour .at-prep-section, .atlas-tour .at-facts-section, .atlas-tour .at-faq-section { background: var(--paper-deep); }
  .atlas-tour .at-highlight-grid { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 16px; }
  .atlas-tour .at-highlight { min-height: 190px; padding: 24px; }
  .atlas-tour .at-highlight-number, .atlas-tour .at-day-number { color: #a95727; }
  .atlas-tour .at-highlight h3 { margin: 18px 0 8px; font-size: 1.5rem; }
  .atlas-tour .at-highlight p, .atlas-tour .at-prep-card p, .atlas-tour .at-related-content p { color: var(--muted); font-size: .95rem; line-height: 1.7; }
  .atlas-tour .at-terrain-points li { border-bottom-color: var(--line); }
  .atlas-tour .at-facts-table { border-top-color: var(--line); }
  .atlas-tour .at-culture { background: var(--green); }
  .atlas-tour .at-culture .at-eyebrow { color: var(--gold); }
  .atlas-tour .at-culture .at-heading { color: #fff; }
  .atlas-tour .at-culture .at-copy { color: rgba(255,255,255,.82); }
  .atlas-tour .at-culture-item { border-top-color: rgba(255,255,255,.25); }
  .atlas-tour .at-culture-item h3 { color: #fff; }
  .atlas-tour .at-culture-item p { color: rgba(255,255,255,.76); }
  .atlas-tour .at-gallery-grid { gap: 12px; }
  .atlas-tour .at-gallery-item { overflow: hidden; border-radius: 9px; }
  .atlas-tour .at-itinerary-intro { max-width: 80ch; margin-bottom: 24px; color: var(--muted); font-size: 1rem; }
  .atlas-tour .at-itinerary-list { gap: 14px; }
  .atlas-tour .at-day { grid-template-columns: minmax(190px,.44fr) minmax(0,1fr); overflow: hidden; }
  .atlas-tour .at-day:nth-child(even) .at-day-image { order: 0; }
  .atlas-tour .at-day-image { min-height: 250px; }
  .atlas-tour .at-day-content { padding: clamp(22px,3.2vw,38px); }
  .atlas-tour .at-day-content h3 { font-family: var(--serif, Georgia, serif); font-size: clamp(1.4rem,2.4vw,2rem); }
  .atlas-tour .at-day-location, .atlas-tour .at-day-content > p { color: var(--muted); }
  .atlas-tour .at-day-meta span { border-radius: 999px; background: var(--paper-deep); color: var(--green); }
  .atlas-tour .at-inclusions-grid { gap: 18px; }
  .atlas-tour .at-inclusion-card { padding: clamp(22px,3vw,34px); }
  .atlas-tour .at-inclusion-card h3 { font-size: 1.55rem; }
  .atlas-tour .at-prep-grid { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 14px; }
  .atlas-tour .at-prep-card { padding: 23px; }
  .atlas-tour .at-difficulty-note { border-left-color: var(--gold); background: var(--paper-deep); color: var(--muted); }
  .atlas-tour .at-faq-list { border-top: 0; }
  .atlas-tour .at-faq-list details { margin-bottom: 10px; padding: 0; border: 1px solid var(--line); border-radius: 9px; background: #fff; }
  .atlas-tour .at-faq-list summary { padding: 18px 48px 18px 20px; font-size: .96rem; }
  .atlas-tour .at-faq-list summary::after { right: 20px; color: #a95727; }
  .atlas-tour .at-faq-list details p { padding: 0 20px 19px; color: var(--muted); }
  .atlas-tour .at-event-enquiry { background: #e9efec; }
  .atlas-tour .at-event-enquiry::before { display: none; }
  .atlas-tour .at-event-enquiry-card { padding: clamp(20px,3vw,34px); }
  .atlas-tour .at-final-cta { min-height: 430px; }
  .atlas-tour .at-final-content { width: min(760px,calc(100% - 40px)); text-align: center; }
  .atlas-tour .at-final-content .at-eyebrow { color: var(--gold); }
  .atlas-tour .at-final-content h2 { font-family: var(--serif, Georgia, serif); font-size: clamp(36px,5.2vw,64px); }
  .atlas-tour .at-final-content p { max-width: 62ch; color: #fff; }
  .atlas-tour .at-related-section { padding: clamp(60px,8vw,104px) 0; background: var(--paper-deep); }
  .atlas-tour .at-related-grid { grid-template-columns: repeat(3,minmax(0,1fr)); gap: 16px; }
  .atlas-tour .at-related-card { overflow: hidden; }
  .atlas-tour .at-related-image { height: auto; aspect-ratio: 1.55/1; }
  .atlas-tour .at-related-content { padding: 20px; }
  .atlas-tour .at-related-content .at-eyebrow { color: #946c30; }
  .atlas-tour .at-related-content h3 { font-size: 1.35rem; }
  .atlas-tour .at-related-content a { color: var(--green); font-size: .9rem; font-weight: 700; }
  .atlas-tour .at-footer { display: none; }
  .atlas-tour :is(a,summary):focus-visible { outline: 2px solid #a95727; outline-offset: 3px; }
  @media (max-width: 900px) {
    .atlas-tour .at-section-head { display: block; }
    .atlas-tour .at-section-head > p { margin: 14px 0 0; }
    .atlas-tour .at-overview-grid, .atlas-tour .at-terrain-grid, .atlas-tour .at-facts-layout, .atlas-tour .at-difficulty-grid, .atlas-tour .at-faq-layout { grid-template-columns: 1fr; }
    .atlas-tour .at-related-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
  }
  @media (max-width: 640px) {
    .atlas-tour .at-container, .atlas-tour .at-hero-content { width: calc(100% - 32px); }
    .atlas-tour .at-hero { min-height: 620px; }
    .atlas-tour .at-hero-bottom { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); }
    .atlas-tour .at-fact-strip-inner { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 16px; }
    .atlas-tour .at-fact { padding-inline: 12px; }
    .atlas-tour .at-overview-image { min-height: 280px; }
    .atlas-tour .at-highlight-grid, .atlas-tour .at-prep-grid, .atlas-tour .at-inclusions-grid, .atlas-tour .at-related-grid { grid-template-columns: 1fr; }
    .atlas-tour .at-highlight { min-height: auto; }
    .atlas-tour .at-day { grid-template-columns: 1fr; }
    .atlas-tour .at-day-image { min-height: 210px; max-height: 260px; }
    .atlas-tour .at-day-content { padding: 24px; }
    .atlas-tour .at-event-enquiry .contact-enquiry-form__grid { grid-template-columns: 1fr; }
    .atlas-tour .at-event-enquiry .contact-enquiry-form__full { grid-column: auto; }
    .atlas-tour .at-related-image { aspect-ratio: 1.55/1; }
  }
`;

export default function EventDetailStyle() {
  const gravelEventCss = eventDetailCss
    .replaceAll(".atlas-tour", ".gravel-event")
    .replaceAll(".at-", ".ge-");

  return <style>{eventDetailCss + gravelEventCss}</style>;
}
