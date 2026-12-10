import Link from "next/link";
import ContactEnquiryForm from "@/app/contact/ContactEnquiryForm";
import EventCard from "@/components/events/EventCard";

type EventDetailPageProps = {
  title: string;
  description: string;
  heroImage: string;
  overviewImage?: string;
  finalImage?: string;
  discipline?: string;
  facts?: readonly unknown[];
  highlights?: readonly unknown[];
  features?: readonly unknown[];
  itinerary?: readonly unknown[];
  inclusions?: readonly unknown[];
  exclusions?: readonly unknown[];
  preparation?: readonly unknown[];
  faqs?: readonly unknown[];
  relatedEvents?: readonly unknown[];
};

type Data = Record<string, unknown>;

function asData(value: unknown): Data {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Data)
    : {};
}

function asText(value: unknown, fallback = ""): string {
  return typeof value === "string" || typeof value === "number"
    ? String(value)
    : fallback;
}

function asItems(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function factPair(value: unknown, index: number) {
  if (Array.isArray(value)) {
    return { label: asText(value[0], `Detail ${index + 1}`), value: asText(value[1]) };
  }
  const item = asData(value);
  return {
    label: asText(item.label ?? item.title, `Detail ${index + 1}`),
    value: asText(item.value ?? item.text),
  };
}

export default function EventDetailPage(props: EventDetailPageProps) {
  const facts = asItems(props.facts).map(factPair).filter((item) => item.label && item.value);
  const highlights = asItems(props.highlights).map((value, index) => {
    const item = asData(value);
    return {
      number: asText(item.number, String(index + 1).padStart(2, "0")),
      title: asText(item.title, "Event highlight"),
      text: asText(item.text ?? item.description),
    };
  });
  const features = asItems(props.features).map((value) => {
    const item = asData(value);
    return { title: asText(item.title), text: asText(item.text ?? item.description) };
  }).filter((item) => item.title || item.text);
  const itinerary = asItems(props.itinerary).map((value, index) => {
    const item = asData(value);
    return {
      day: asText(item.day, String(index + 1)),
      title: asText(item.title, `Event stage ${index + 1}`),
      location: asText(item.location),
      distance: asText(item.distance),
      elevation: asText(item.elevation ?? item.ascent ?? item.elevationGain),
      riding: asText(item.riding),
      text: asText(item.text ?? item.description),
      image: asText(item.image),
      details: asItems(item.details).map((detail) => asText(detail)).filter(Boolean),
    };
  });
  const inclusions = asItems(props.inclusions).map((value) => asText(value)).filter(Boolean);
  const exclusions = asItems(props.exclusions).map((value) => asText(value)).filter(Boolean);
  const preparation = asItems(props.preparation).map((value) => {
    const item = asData(value);
    return asText(item.text ?? item.title ?? value);
  }).filter(Boolean);
  const faqs = asItems(props.faqs).map((value) => {
    const item = asData(value);
    return { question: asText(item.question ?? item.q), answer: asText(item.answer ?? item.a) };
  }).filter((item) => item.question && item.answer);
  const relatedEvents = asItems(props.relatedEvents).map((value) => {
    const item = asData(value);
    const discipline = asText(item.category ?? item.discipline, "CYCLING EVENT");
    return {
      title: asText(item.title),
      image: asText(item.image),
      discipline,
      duration: asText(item.duration, "Group event"),
      description: asText(item.text ?? item.description),
      label: asText(item.label, discipline),
      location: asText(item.location, "Morocco"),
      href: asText(item.href, "/events"),
    };
  }).filter((item) => item.title && item.image);
  const duration = facts.find((fact) => /duration|days?/i.test(fact.label))?.value ?? "By arrangement";
  const location = facts.find((fact) => /location|destination|region/i.test(fact.label))?.value ?? "Morocco";
  const whatsappUrl = `https://wa.me/212707222426?text=${encodeURIComponent(`Hello Mountain Bike Morocco, I would like to ask about ${props.title}.`)}`;

  return (
    <main className="atlas-tour at-editorial-tour">
      <section className="at-hero at-landscape-hero">
        <figure className="at-landscape-photo"><img src={props.heroImage} alt={`${props.title} in Morocco`} fetchPriority="high" /></figure>
        <div className="at-hero-shade" aria-hidden="true" />
        <div className="at-container at-landscape-layout">
          <div className="at-landscape-copy">
            <Link className="at-hero-back" href="/events">← All cycling events</Link>
            <span className="at-eyebrow">{props.discipline ?? "MOROCCO · GUIDED CYCLING EVENT"}</span>
            <h1>{props.title}</h1>
            <p className="at-landscape-lead">A guided cycling experience planned around your group.</p>
            <p className="at-hero-description">{props.description}</p>
            <div className="at-hero-actions">
              <a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
              <a className="at-hero-itinerary" href="#itinerary">Event details</a>
            </div>
          </div>
        </div>
      </section>

      <section className="at-trip-summary" aria-label="Event summary">
        <div className="at-trip-duration"><strong>{duration}</strong><span>Event</span></div>
        <div className="at-trip-summary-copy">
          <h2>{props.title}</h2>
          <div className="at-trip-proof"><span>{location}</span><span>Private group options</span></div>
        </div>
        <nav className="at-trip-actions" aria-label="Event sections">
          <a className="at-trip-action" href="#overview">Overview</a>
          <a className="at-trip-action" href="#itinerary">Programme</a>
          <a className="at-trip-action" href="#included">Included</a>
          <a className="at-trip-action" href="#faqs">FAQs</a>
          <a className="at-trip-action at-trip-action-primary" href="#overview-form">Check availability <span aria-hidden="true">→</span></a>
        </nav>
      </section>

      <div className="at-container at-tour-body">
        <div className="at-tour-detail">
          <section className="at-section at-summary-section at-overview-v2" id="overview">
            <div className="at-container at-overview-v2-grid">
              <div className="at-overview-v2-main">
                <section className="at-tour-information-card" aria-labelledby="event-information-heading">
                  <h2 id="event-information-heading">Event Information</h2>
                  <div className="at-tour-information-grid">
                    {facts.slice(0, 4).map((fact, index) => (
                      <div className="at-tour-information-item" key={`${fact.label}-${index}`}>
                        <span className="at-tour-information-icon" aria-hidden="true">{["⌖", "◷", "△", "◎"][index]}</span>
                        <div><span>{fact.label}</span><strong>{fact.value}</strong></div>
                      </div>
                    ))}
                    {!facts.length ? <div className="at-tour-information-item"><span className="at-tour-information-icon" aria-hidden="true">⌖</span><div><span>Location</span><strong>Morocco · agreed with your group</strong></div></div> : null}
                  </div>
                </section>
                {highlights.length ? <section className="at-tour-highlights-card" aria-labelledby="event-highlights-heading">
                  <h2 id="event-highlights-heading">Event Highlights</h2>
                  <ul>{highlights.map((item) => <li key={`${item.number}-${item.title}`}><span className="at-tour-highlight-check" aria-hidden="true">✓</span><span><strong>{item.title}</strong>{item.text ? <> — {item.text}</> : null}</span></li>)}</ul>
                </section> : null}
                <div className="at-overview-copy-card">
                  <h2>About This Event</h2>
                  <p className="at-copy">{props.description}</p>
                  {features.map((feature, index) => <p className="at-copy" key={`${feature.title}-${index}`}><strong>{feature.title}</strong>{feature.text ? ` — ${feature.text}` : ""}</p>)}
                  {props.overviewImage ? <img src={props.overviewImage} alt={`${props.title} landscape`} loading="lazy" /> : null}
                </div>
              </div>
              <aside className="at-overview-form" id="overview-form" aria-label="Event enquiry form">
                <div className="at-overview-form-intro"><span className="at-overview-form-intro-icon" aria-hidden="true">▣</span><div><strong>Private event — choose your dates</strong><p>Share your group size, preferred dates and cycling style. We’ll reply about availability and planning.</p></div></div>
                <ContactEnquiryForm tourName={props.title} destination={location} cyclingType={props.discipline ?? "Cycling event"} />
              </aside>
            </div>
          </section>

          {itinerary.length ? <section className="at-section at-itinerary-section" id="itinerary">
            <div className="at-container">
              <div className="at-section-head"><div><span className="at-eyebrow">YOUR GROUP PROGRAMME</span><h2 className="at-heading">{props.title} Programme</h2></div><p>Review the suggested stages. We confirm the final route, timings and services with your event plan.</p></div>
              <div className="at-itinerary-table-head"><span>Day</span><span>Stage &amp; Highlights</span></div>
              <div className="at-programme"><nav className="at-programme-nav" aria-label="Programme stages"><ol>{itinerary.map((day, index) => <li key={`${day.day}-${index}`}><a href={`#event-day-${index + 1}`}>Day {day.day}</a></li>)}</ol></nav>
                <div className="at-itinerary-list">{itinerary.map((day, index) => <article className="at-day" id={`event-day-${index + 1}`} key={`${day.day}-${day.title}`}>
                  <details className="at-stage" open={index === 0}><summary><span className="at-stage-index">Day {day.day}</span><span className="at-stage-heading"><span className="at-stage-title">{day.title}</span><span className="at-stage-location">{day.location}</span></span><span className="at-stage-toggle" aria-hidden="true" /><span className="at-stage-route-note">{day.riding}</span></summary>
                    <div className="at-day-content">{day.distance || day.elevation ? <dl className="at-day-stats">{day.distance ? <div><dt>Ride distance</dt><dd>{day.distance}</dd></div> : null}{day.elevation ? <div><dt>Elevation gain</dt><dd>{day.elevation}</dd></div> : null}</dl> : null}<p>{day.text}</p>{day.image ? <div className="at-day-image"><img src={day.image} alt={day.title} loading="lazy" /></div> : null}{day.details.length ? <><h4 className="at-day-agenda">Stage details</h4><ul>{day.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></> : null}</div>
                  </details>
                </article>)}</div>
              </div>
            </div>
          </section> : null}

          {(inclusions.length || exclusions.length) ? <section className="at-section" id="included"><div className="at-container"><div className="at-section-head"><div><span className="at-eyebrow">YOUR EVENT ARRANGEMENTS</span><h2 className="at-heading">What Is Included?</h2></div><p>Confirm the final services and arrangements in your event proposal.</p></div><div className="at-inclusions-grid">{inclusions.length ? <div className="at-inclusion-card"><h3>Included or Planned</h3><ul>{inclusions.map((item) => <li key={item}><span>+</span>{item}</li>)}</ul></div> : null}{exclusions.length ? <div className="at-inclusion-card"><h3>Not Included Unless Agreed</h3><ul>{exclusions.map((item) => <li key={item}><span>−</span>{item}</li>)}</ul></div> : null}</div></div></section> : null}

          {preparation.length ? <section className="at-section at-packing-section"><div className="at-container"><div className="at-packing-card"><h2><span aria-hidden="true">♧ </span>Before Your Event</h2><ul className="at-packing-list">{preparation.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul></div></div></section> : null}

          {faqs.length ? <section className="at-section at-faq-section" id="faqs"><div className="at-container at-faq-layout"><div><span className="at-eyebrow">GOOD TO KNOW</span><h2 className="at-heading">Frequently Asked Questions</h2><p className="at-copy">Answers to common questions about this cycling event. Contact us to discuss your group’s plans.</p><a className="at-text-link" href="#overview-form">Ask about this event <span aria-hidden="true">→</span></a></div><div className="at-faq-list">{faqs.map((item, index) => <details key={item.question} open={index === 0}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></div></section> : null}

          <section className="at-final-cta"><div className="at-final-image"><img src={props.finalImage || props.heroImage} alt={`${props.title} in Morocco`} loading="lazy" /></div><div className="at-final-shade" /><div className="at-final-content"><span className="at-eyebrow">YOUR GROUP · YOUR ROUTE · YOUR RIDE</span><h2>Plan {props.title}</h2><p>Tell us when you want to ride, how many people are joining and what kind of cycling experience you have in mind.</p><a className="at-button" href="#overview-form">Check availability <span aria-hidden="true">→</span></a></div></section>
        </div>
      </div>

      {relatedEvents.length ? <section className="at-related-section"><div className="at-container"><div className="at-section-head"><div><span className="at-eyebrow">EXPLORE MORE</span><h2 className="at-heading">More Cycling Events in Morocco</h2></div><p>Explore other group rides and cycling experiences from Mountain Bike Morocco.</p></div><div className="cycling-home__tour-grid cycling-home__tour-grid--related">{relatedEvents.map((event) => <EventCard key={event.title} card={event} href={event.href} enquiryHref={{ pathname: "/contact", query: { event: event.title, request: "event-enquiry" } }} action="View Event" />)}</div></div></section> : null}

      <section className="at-section at-available-departures" id="available-departures"><div className="at-container at-available-departures-heading"><h2>Available Departures</h2><a href="#overview-form">Ask about dates <span aria-hidden="true">↗</span></a></div><div className="at-container at-available-departures-inner"><span className="at-available-departures-icon" aria-hidden="true">▦</span><h3>Private Group Dates Available</h3><p>Choose dates that work for your group. We’ll discuss the route, riding level and event arrangements with you.</p><a className="at-available-departures-link" href="#overview-form">Request Your Dates <span aria-hidden="true">→</span></a></div></section>

      <a className="at-button at-floating-enquiry" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${props.title} on WhatsApp`}><span>Ask about this event on WhatsApp</span></a>
    </main>
  );
}
