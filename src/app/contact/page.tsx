import type { Metadata } from "next";
import ContactEnquiryForm from "./ContactEnquiryForm";
import "./contact-page.css";

export const metadata: Metadata = {
  title: "Contact Mountain Bike Morocco | Plan Your Cycling Tour",
  description:
    "Contact Mountain Bike Morocco to discuss MTB, E-MTB, gravel and road cycling tours across Morocco.",
  alternates: {
    canonical: "/contact",
    languages: { en: "/contact", es: "/es/contact" },
  },
};

export default function ContactPage() {
  return (
    <main className="cycling-listing contact-page contact-page--current-style" id="top">
      <section className="cl-hero" aria-labelledby="contact-hero-title">
        <img
          className="cl-hero__image"
          src="/images/mountain-bike-morocco-hero.jpg"
          alt="Cycling through Morocco's rugged Atlas Mountain landscape"
          fetchPriority="high"
        />
        <div className="cl-hero__shade" />
        <div className="cl-wrap cl-hero__content">
          <p className="cl-eyebrow">CONTACT · TRIP PLANNING · MOROCCO</p>
          <h1 id="contact-hero-title">Let’s plan your Morocco ride.</h1>
          <p className="cl-hero__intro">
            Tell us what you want from your cycling holiday—from an Atlas
            Mountain MTB escape to an E-MTB adventure, a gravel expedition,
            a road cycling trip or a private group journey. Start with your
            dates and ideas, and we can discuss the options that fit.
          </p>
          <div className="cl-actions">
            <a className="cl-button cl-button--gold" href="#enquiry-form">
              Start Your Enquiry
            </a>
          </div>
          <div className="cl-hero__meta">
            <span>MTB · E-MTB · GRAVEL · ROAD</span>
            <span>PRIVATE TRIPS &amp; GROUPS</span>
            <span>PERSONALISED TRIP PLANNING</span>
          </div>
        </div>
      </section>

      <section className="cl-intro cl-wrap" aria-labelledby="contact-intro-title">
        <div className="cl-intro__heading">
          <p className="cl-eyebrow cl-eyebrow--dark">START WITH A CONVERSATION</p>
          <h2 id="contact-intro-title">A great cycling trip begins with the right questions.</h2>
        </div>
        <div className="cl-intro__copy">
          <p>
            Morocco offers many ways to explore on two wheels. You might want
            technical trails in the High Atlas, an electric-assisted ride
            beyond Marrakech, gravel routes between rural communities, or
            longer road stages across changing landscapes. Your experience,
            preferred pace and available time all help determine which plan
            makes sense.
          </p>
          <p>
            Use the enquiry form to share what you already know. You do not
            need a finished itinerary. Even a rough idea of the dates, group
            size, preferred terrain and places you hope to see is a useful
            starting point. Route options, services, costs and availability
            should be reviewed and confirmed before you commit.
          </p>
        </div>
      </section>

      <section
        className="contact-page__contact-section"
        id="enquiry-form"
        aria-labelledby="contact-details-title"
      >
        <div className="cl-wrap contact-page__contact-layout">
          <div className="contact-page__contact-details">
            <p className="cl-eyebrow cl-eyebrow--dark">GET IN TOUCH · IMLIL, MOROCCO</p>
            <h2 id="contact-details-title">Mountain Bike Morocco</h2>
            <p className="contact-page__contact-intro">
              Tell us your dates, group size and preferred way to ride. We’ll
              help you discuss the right cycling trip in Morocco.
            </p>

            <div className="contact-page__contact-item">
              <span>PHONE &amp; WHATSAPP</span>
              <a href="tel:+212707222426">+212 707 22 24 26</a>
              <a
                className="contact-page__contact-secondary"
                href="https://wa.me/212707222426"
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="contact-page__contact-item">
              <span>EMAIL</span>
              <a href="mailto:mountainbikemorocco@gmail.com">
                mountainbikemorocco@gmail.com
              </a>
            </div>

            <div className="contact-page__contact-item">
              <span>OUR ADDRESS</span>
              <p>Center Imlil, Asni 42152<br />Marrakech, Morocco</p>
              <a
                className="contact-page__contact-secondary"
                href="https://maps.google.com/?q=Center+Imlil+Asni+42152+Morocco"
                target="_blank"
                rel="noreferrer"
              >
                View Imlil on Google Maps <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="contact-page__form-panel">
            <ContactEnquiryForm />
          </div>
        </div>
      </section>

      <section className="cl-final-cta">
        <img
          src="/images/group-cycling-atlas-mountains.jpg"
          alt="Cyclists sharing a guided ride in the Atlas Mountains"
          loading="lazy"
        />
        <div className="cl-final-cta__overlay" />
        <div className="cl-wrap cl-final-cta__content">
          <p className="cl-eyebrow">YOUR NEXT ADVENTURE STARTS HERE</p>
          <h2>Bring us the idea. Let’s talk through the ride.</h2>
          <p>
            Whether you are travelling solo, with friends, as a family or
            with a cycling club, share your priorities and questions. Start
            planning around your dates, riding style and the parts of Morocco
            you would most like to discover.
          </p>
          <div className="cl-actions">
            <a className="cl-button cl-button--gold" href="#enquiry-form">
              Start Your Enquiry
            </a>
            <a className="cl-button cl-button--outline" href="/cycling-trips">
              Browse All Cycling Tours
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
