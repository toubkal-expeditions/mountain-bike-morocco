"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const slides = [
  { name: "Mountain bike", eyebrow: "MTB · MONTI DELL'ATLANTE", description: "Pedala sui singletrack dell'Alto Atlante, sugli antichi sentieri e tra i villaggi di montagna con guide locali.", image: "/images/singletrack-mtb-atlas-mountains.jpg", href: "/it/cycling-trips/mtb" },
  { name: "E-MTB", eyebrow: "E-MTB · PEDALA PIÙ LONTANO", description: "Affronta salite più lunghe, valli remote e discese panoramiche con l'assistenza elettrica.", image: "/images/e-mtb-tour-morocco.jpg", href: "/it/cycling-trips/e-mtb" },
  { name: "Gravel", eyebrow: "GRAVEL · STRADE E PISTE TRANQUILLE", description: "Collega piste remote, paesaggi aperti e comunità rurali in un viaggio gravel guidato.", image: "/images/gravel-cycling-morocco.jpg", href: "/it/cycling-trips/gravel" },
  { name: "Ciclismo su strada", eyebrow: "STRADA · PASSI DI MONTAGNA", description: "Sali sulle strade panoramiche dell'Atlante e attraversa i paesaggi del Marocco.", image: "/images/road-cycling-morocco.jpg", href: "/it/cycling-trips/road" },
  { name: "Viaggi premium", eyebrow: "COMFORT · SUPPORTO ATTENTO", description: "Abbina giornate in sella a sistemazioni selezionate, trasferimenti e pianificazione personale.", image: "/images/morocco-luxury-bike-tour.jpg", href: "/it/cycling-trips/luxury" },
  { name: "Viaggi privati", eyebrow: "PRIVATO · IL TUO GRUPPO, IL TUO RITMO", description: "Scegli le date e pianifica percorso, ritmo e stile di ciclismo per il tuo gruppo.", image: "/images/group-cycling-atlas-mountains.jpg", href: "/it/cycling-trips/private-groups" },
];

export default function ItalianHomeHeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const activeSlide = slides[activeIndex];
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActiveIndex((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);
  const showSlide = (index: number) => setActiveIndex((index + slides.length) % slides.length);
  return <section className="cycling-home__hero" aria-label="Scopri gli stili di ciclismo in Marocco" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }}>
    <div className="cycling-home__hero-images" aria-hidden="true">{slides.map((slide,index)=><img className={`cycling-home__hero-image${index===activeIndex?" is-active":""}`} key={slide.name} src={slide.image} alt="" loading={index===0?"eager":"lazy"} fetchPriority={index===0?"high":"auto"}/>)}</div>
    <div className="cycling-home__hero-shade"/><div className="cycling-home__hero-content page-width"><p className="cycling-home__eyebrow">{activeSlide.eyebrow}</p><h1>Tour in bicicletta<span>in Marocco</span></h1><p className="cycling-home__hero-description" aria-live="polite" key={activeSlide.name}><strong>{activeSlide.name}:</strong> {activeSlide.description}</p><div className="cycling-home__hero-actions"><Link className="cycling-home__button cycling-home__button--gold" href={activeSlide.href}>Esplora {activeSlide.name} <span aria-hidden="true">→</span></Link><Link className="cycling-home__button cycling-home__button--light" href="/it/contact">Pianifica il viaggio</Link></div><div className="cycling-home__hero-controls" aria-label="Scegli uno stile di ciclismo"><button className="cycling-home__hero-arrow" type="button" aria-label="Stile precedente" onClick={()=>showSlide(activeIndex-1)}>←</button>{slides.map((slide,index)=><button className={`cycling-home__hero-dot${index===activeIndex?" is-active":""}`} type="button" key={slide.name} aria-label={`Mostra ${slide.name}`} aria-current={index===activeIndex?"true":undefined} onClick={()=>showSlide(index)}><span>{slide.name}</span></button>)}<button className="cycling-home__hero-arrow" type="button" aria-label="Stile successivo" onClick={()=>showSlide(activeIndex+1)}>→</button></div></div>
  </section>;
}
