"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type HeroSlide = {
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  alt: string;
  href: string;
};

const slides: HeroSlide[] = [
  {
    name: "Mountain Bike",
    eyebrow: "MTB · ATLAS MOUNTAINS",
    description: "Ride High Atlas singletrack, ancient mule paths and mountain villages with local guides.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    alt: "Mountain biker riding a singletrack trail in Morocco's Atlas Mountains",
    href: "/cycling-trips/mtb",
  },
  {
    name: "E-MTB",
    eyebrow: "E-MTB · RIDE FURTHER",
    description: "Explore longer climbs, remote valleys and rewarding descents with electric assistance.",
    image: "/images/e-mtb-tour-morocco.jpg",
    alt: "Electric mountain biking through the Atlas Mountains in Morocco",
    href: "/cycling-trips/e-mtb",
  },
  {
    name: "Gravel",
    eyebrow: "GRAVEL · QUIET ROADS & TRACKS",
    description: "Connect remote tracks, open landscapes and rural communities on a guided gravel journey.",
    image: "/images/gravel-cycling-morocco.jpg",
    alt: "Gravel cyclist exploring a remote Moroccan landscape",
    href: "/cycling-trips/gravel",
  },
  {
    name: "Road Cycling",
    eyebrow: "ROAD · MOUNTAIN PASSES",
    description: "Climb scenic Atlas roads and follow open routes through Morocco's changing landscapes.",
    image: "/images/road-cycling-morocco.jpg",
    alt: "Road cycling on a mountain route in Morocco",
    href: "/cycling-trips/road",
  },
  {
    name: "Luxury Trips",
    eyebrow: "COMFORT · THOUGHTFUL SUPPORT",
    description: "Pair rewarding days in the saddle with considered stays, transfers and personal planning.",
    image: "/images/morocco-luxury-bike-tour.jpg",
    alt: "Cycling holiday in Morocco with comfortable accommodation and support",
    href: "/cycling-trips/luxury",
  },
  {
    name: "Private Trips",
    eyebrow: "PRIVATE · YOUR GROUP, YOUR RIDE",
    description: "Choose your dates and shape the route, pace and riding style around your own group.",
    image: "/images/group-cycling-atlas-mountains.jpg",
    alt: "Private group cycling tour in Morocco's Atlas Mountains",
    href: "/cycling-trips/private-groups",
  },
];

export default function HomeHeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const showSlide = (index: number) => {
    setActiveIndex((index + slides.length) % slides.length);
  };

  return (
    <section
      className="cycling-home__hero"
      aria-label="Explore cycling styles in Morocco"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="cycling-home__hero-images" aria-hidden="true">
        {slides.map((slide, index) => (
          <img
            className={`cycling-home__hero-image${index === activeIndex ? " is-active" : ""}`}
            key={slide.name}
            src={slide.image}
            alt=""
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "auto"}
          />
        ))}
      </div>
      <div className="cycling-home__hero-shade" />
      <div className="cycling-home__hero-content page-width">
        <p className="cycling-home__eyebrow">{activeSlide.eyebrow}</p>
        <h1>Morocco <span>Cycling Tours</span></h1>
        <p className="cycling-home__hero-description" aria-live="polite" key={activeSlide.name}>
          <strong>{activeSlide.name}:</strong> {activeSlide.description}
        </p>
        <div className="cycling-home__hero-actions">
          <Link className="cycling-home__button cycling-home__button--gold" href={activeSlide.href}>
            Explore {activeSlide.name} <span aria-hidden="true">→</span>
          </Link>
          <Link className="cycling-home__button cycling-home__button--light" href="/contact">
            Plan Your Ride
          </Link>
        </div>
        <div className="cycling-home__hero-controls" aria-label="Choose a cycling style">
          <button className="cycling-home__hero-arrow" type="button" aria-label="Previous cycling style" onClick={() => showSlide(activeIndex - 1)}>←</button>
          {slides.map((slide, index) => (
            <button
              className={`cycling-home__hero-dot${index === activeIndex ? " is-active" : ""}`}
              type="button"
              key={slide.name}
              aria-label={`Show ${slide.name} slide`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => showSlide(index)}
            >
              <span>{slide.name}</span>
            </button>
          ))}
          <button className="cycling-home__hero-arrow" type="button" aria-label="Next cycling style" onClick={() => showSlide(activeIndex + 1)}>→</button>
        </div>
      </div>
    </section>
  );
}
