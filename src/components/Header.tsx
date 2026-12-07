"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const cyclingLinks = [
  { label: "All Cycling Tours", href: "/cycling-trips", detail: "Explore every journey" },
  { label: "Mountain Bike Tours", href: "/cycling-trips/mtb", detail: "Singletrack & mountain trails" },
  { label: "E-MTB Tours", href: "/cycling-trips/e-mtb", detail: "Go further with electric power" },
  { label: "Gravel Cycling", href: "/cycling-trips/gravel", detail: "Remote roads & wild landscapes" },
  { label: "Road Cycling", href: "/cycling-trips/road", detail: "Ride Morocco's open roads" },
  { label: "Luxury Cycling", href: "/cycling-trips/luxury", detail: "Adventure with extra comfort" },
  { label: "Family MTB Tours", href: "/cycling-trips/family-mtb", detail: "Ride together at your own pace" },
  { label: "Private Group Tours", href: "/cycling-trips/private-groups", detail: "A journey designed for your group" },
  { label: "From Marrakech", href: "/cycling-trips/from-marrakech", detail: "Your adventure starts in the Red City" },
];

const guideLinks = [
  {
    label: "Mountain Bike Tours from Marrakech",
    href: "/mountain-bike-tours-from-marrakech",
    detail: "Discover MTB adventures starting in Marrakech",
  },
  {
    label: "Atlas Mountains MTB Tours",
    href: "/atlas-mountains-mtb-tours",
    detail: "Explore trails across the High Atlas",
  },
  {
    label: "Private Mountain Bike Tours in Morocco",
    href: "/private-mountain-bike-tours-morocco",
    detail: "Personalised private cycling adventures",
  },
  {
    label: "Beginner Mountain Biking in Morocco",
    href: "/beginner-mountain-biking-morocco",
    detail: "Find the right ride for your experience",
  },
  {
    label: "One-Day MTB Trips from Marrakech",
    href: "/one-day-mtb-trips-from-marrakech",
    detail: "Discover Morocco on a one-day ride",
  },
  {
    label: "E-Bike Tours Morocco",
    href: "/e-bike-tours-morocco",
    detail: "Explore Morocco on electric bikes",
  },
  {
    label: "Gravel Bike Tours Morocco",
    href: "/gravel-bike-tours-morocco",
    detail: "Discover Morocco's gravel routes and landscapes",
  },
  {
    label: "Road Cycling Tours Morocco",
    href: "/road-cycling-tours-morocco",
    detail: "Explore Morocco's mountain passes and open roads",
  },
];

const destinationLinks = [
  { label: "All Destinations", href: "/destinations", detail: "Discover Morocco by bike" },
  { label: "Atlas Mountains", href: "/destinations/atlas-mountains", detail: "High passes & mountain trails" },
  { label: "Imlil Valley", href: "/destinations/imlil", detail: "Traditional villages & valleys" },
  { label: "Mount Toubkal", href: "/destinations/toubkal", detail: "The heart of the High Atlas" },
  { label: "Anti-Atlas", href: "/destinations/anti-atlas", detail: "Wild landscapes & quiet roads" },
  { label: "Marrakech", href: "/destinations/marrakech", detail: "Culture, colour & adventure" },
  { label: "Agafay Desert", href: "/destinations/agafay-desert", detail: "Rocky desert landscapes" },
  { label: "Sahara Desert", href: "/destinations/sahara-desert", detail: "Ride into the vast desert" },
  { label: "Atlantic Coast", href: "/destinations/atlantic-coast", detail: "Ocean air & coastal routes" },
];

type NavLink = {
  label: string;
  href: string;
  detail?: string;
};

type MenuName = "cycling" | "guides" | "destinations";

const spanishNavLabels: Record<string, string> = {
  "All Cycling Tours": "Todas las rutas en bicicleta",
  "Mountain Bike Tours": "Rutas de mountain bike",
  "E-MTB Tours": "Rutas de e-MTB",
  "Gravel Cycling": "Ciclismo gravel",
  "Road Cycling": "Ciclismo de carretera",
  "Luxury Cycling": "Ciclismo de lujo",
  "Family MTB Tours": "Rutas MTB para familias",
  "Private Group Tours": "Rutas para grupos privados",
  "From Marrakech": "Desde Marrakech",
  "Mountain Bike Tours from Marrakech": "Rutas MTB desde Marrakech",
  "Atlas Mountains MTB Tours": "Rutas MTB por el Atlas",
  "Private Mountain Bike Tours in Morocco": "Rutas privadas de mountain bike en Marruecos",
  "Beginner Mountain Biking in Morocco": "Mountain bike para principiantes en Marruecos",
  "One-Day MTB Trips from Marrakech": "Rutas MTB de un día desde Marrakech",
  "E-Bike Tours Morocco": "Rutas en bicicleta eléctrica por Marruecos",
  "Gravel Bike Tours Morocco": "Rutas gravel por Marruecos",
  "Road Cycling Tours Morocco": "Rutas de carretera por Marruecos",
  "All Destinations": "Todos los destinos",
  "Atlas Mountains": "Montañas del Atlas",
  "Imlil Valley": "Valle de Imlil",
  "Mount Toubkal": "Monte Toubkal",
  "Anti-Atlas": "Anti-Atlas",
  "Marrakech": "Marrakech",
  "Agafay Desert": "Desierto de Agafay",
  "Sahara Desert": "Desierto del Sáhara",
  "Atlantic Coast": "Costa Atlántica",
};

function MegaMenu({
  label,
  links,
  open,
  onToggle,
  onNavigate,
  isSpanish,
}: {
  label: string;
  links: NavLink[];
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
  isSpanish: boolean;
}) {
  return (
    <div className={`premium-nav-item nav-dropdown ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="premium-nav-trigger nav-dropdown-trigger"
        aria-expanded={open}
        onClick={onToggle}
      >
        {label}
        <svg
          className={`premium-chevron ${open ? "is-rotated" : ""}`}
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="m2.5 4.5 3.5 3 3.5-3"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className="premium-mega-menu nav-dropdown-menu" hidden={!open}>
        <div className="mega-menu-heading">
          <span className="mega-eyebrow">{isSpanish ? "LA COLECCIÓN DE MARRUECOS" : "THE MOROCCO COLLECTION"}</span>
          <span className="mega-menu-title">{label}</span>
          <span className="mega-menu-description">
            {isSpanish
              ? "Experiencias ciclistas excepcionales, acompañadas por guías locales."
              : "Exceptional cycling experiences, guided by local knowledge."}
          </span>
        </div>

        <div className="mega-menu-links">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="mega-menu-link"
              onClick={onNavigate}
            >
              <span className="mega-link-copy">
                <span className="mega-link-title">{item.label}</span>
                {item.detail && (
                  <span className="mega-link-detail">{item.detail}</span>
                )}
              </span>
              <span className="mega-link-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const isSpanish = pathname === "/es" || Boolean(pathname?.startsWith("/es/"));
  const routeForLocale = (href: string) => {
    if (!isSpanish || href.startsWith("/es")) return href;
    return href === "/" ? "/es" : `/es${href}`;
  };
  const localizeLinks = (links: NavLink[]) =>
    isSpanish
      ? links.map((item) => ({
          ...item,
          label: spanishNavLabels[item.label] ?? item.label,
          href: routeForLocale(item.href),
          detail: undefined,
        }))
      : links;
  const [activeMenu, setActiveMenu] = useState<MenuName | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCyclingOpen, setMobileCyclingOpen] = useState(false);
  const [mobileGuidesOpen, setMobileGuidesOpen] = useState(false);
  const [mobileDestinationsOpen, setMobileDestinationsOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const englishPath = pathname?.replace(/^\/es(?=\/|$)/, "") || "/";
  const spanishPath = pathname?.startsWith("/es") ? pathname : pathname === "/" ? "/es" : `/es${pathname}`;

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileCyclingOpen(false);
    setMobileGuidesOpen(false);
    setMobileDestinationsOpen(false);
    setLanguageOpen(false);
  };

  const toggleDesktopMenu = (menu: MenuName) => {
    setActiveMenu((current) => (current === menu ? null : menu));
  };

  useEffect(() => {
    document.documentElement.lang = isSpanish ? "es" : "en";
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 12);
      setShowBackToTop(window.scrollY > 450);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenus();
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSpanish]);

  const renderMobileLinks = (links: NavLink[]) =>
    links.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        className="mobile-mega-link"
        onClick={closeMenus}
      >
        <span>
          <strong>{item.label}</strong>
          {item.detail && <small>{item.detail}</small>}
        </span>
        <span aria-hidden="true">↗</span>
      </Link>
    ));

  return (
    <>
    <header className={`site-header premium-header ${isScrolled ? "is-scrolled" : ""}`}>
      <div className="premium-header-inner header-inner">
        <Link
          href={routeForLocale("/")}
          className="header-logo premium-logo"
          aria-label="Mountain Bike Morocco home"
          onClick={closeMenus}
        >
          <Image
            src="/images/mountain-bike-morocco-logo.png"
            alt="Mountain Bike Morocco"
            width={190}
            height={64}
            priority
          />
        </Link>

        <nav className="desktop-nav premium-desktop-nav" aria-label={isSpanish ? "Navegación principal" : "Main navigation"}>
          <Link href={routeForLocale("/")} className="premium-nav-link nav-link" onClick={closeMenus}>
            {isSpanish ? "Inicio" : "Home"}
          </Link>

          <MegaMenu
            label={isSpanish ? "Rutas en bicicleta" : "Cycling Trips"}
            links={localizeLinks(cyclingLinks)}
            open={activeMenu === "cycling"}
            onToggle={() => toggleDesktopMenu("cycling")}
            onNavigate={closeMenus}
            isSpanish={isSpanish}
          />

          <MegaMenu
            label={isSpanish ? "Guías MTB" : "MTB Guides"}
            links={localizeLinks(guideLinks)}
            open={activeMenu === "guides"}
            onToggle={() => toggleDesktopMenu("guides")}
            onNavigate={closeMenus}
            isSpanish={isSpanish}
          />

          <MegaMenu
            label={isSpanish ? "Destinos" : "Destinations"}
            links={localizeLinks(destinationLinks)}
            open={activeMenu === "destinations"}
            onToggle={() => toggleDesktopMenu("destinations")}
            onNavigate={closeMenus}
            isSpanish={isSpanish}
          />

          <Link href={routeForLocale("/events")} className="premium-nav-link nav-link" onClick={closeMenus}>
            {isSpanish ? "Eventos" : "Events"}
          </Link>

          <Link href={routeForLocale("/about")} className="premium-nav-link nav-link" onClick={closeMenus}>
            {isSpanish ? "Nosotros" : "About"}
          </Link>

          <Link href={routeForLocale("/journal")} className="premium-nav-link nav-link" onClick={closeMenus}>
            {isSpanish ? "Revista" : "Journal"}
          </Link>
        </nav>

        <div className={`language-switcher ${languageOpen ? "is-open" : ""}`}>
          <button
            type="button"
            className="language-switcher__trigger"
            aria-label={isSpanish ? "Cambiar idioma" : "Change language"}
            aria-expanded={languageOpen}
            onClick={() => setLanguageOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.2 2.4 3.3 5.4 3.3 9S14.2 18.6 12 21M12 3c-2.2 2.4-3.3 5.4-3.3 9S9.8 18.6 12 21" />
            </svg>
            <span>{isSpanish ? "ES" : "EN"}</span>
            <svg className="language-switcher__chevron" viewBox="0 0 12 12" aria-hidden="true" fill="none"><path d="m2 4 4 4 4-4" /></svg>
          </button>
          {languageOpen && (
            <div className="language-switcher__menu" role="menu">
              <Link role="menuitem" href={englishPath} lang="en" onClick={closeMenus}>English <span>{!isSpanish ? "✓" : ""}</span></Link>
              <Link role="menuitem" href={spanishPath} lang="es" onClick={closeMenus}>Español <span>{isSpanish ? "✓" : ""}</span></Link>
            </div>
          )}
        </div>

        <Link href={routeForLocale("/contact")} className="nav-cta premium-header-cta" onClick={closeMenus}>
          <span>{isSpanish ? "Planifica tu viaje" : "Plan Your Trip"}</span>
          <span aria-hidden="true">↗</span>
        </Link>

        <button
          type="button"
          className="mobile-menu premium-mobile-toggle"
          aria-label={mobileOpen ? (isSpanish ? "Cerrar navegación" : "Close navigation") : (isSpanish ? "Abrir navegación" : "Open navigation")}
          aria-expanded={mobileOpen}
          aria-controls="premium-mobile-navigation"
          onClick={() => {
            setMobileOpen((current) => !current);
            setActiveMenu(null);
          }}
        >
          <span>{mobileOpen ? (isSpanish ? "CERRAR" : "CLOSE") : (isSpanish ? "MENÚ" : "MENU")}</span>
          <span className="premium-toggle-lines" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      {activeMenu && (
        <button
          type="button"
          className="mega-menu-backdrop"
          aria-label={isSpanish ? "Cerrar el menú de navegación" : "Close navigation menu"}
          onClick={() => setActiveMenu(null)}
        />
      )}

      <nav
        id="premium-mobile-navigation"
        className="premium-mobile-nav mobile-nav"
        hidden={!mobileOpen}
        aria-label={isSpanish ? "Navegación móvil" : "Mobile navigation"}
      >
        <Link href={routeForLocale("/")} className="mobile-primary-link" onClick={closeMenus}>
          {isSpanish ? "Inicio" : "Home"}
        </Link>

        <div className="mobile-menu-group">
          <button
            type="button"
            className="mobile-group-trigger"
            aria-expanded={mobileCyclingOpen}
            onClick={() => setMobileCyclingOpen((current) => !current)}
          >
            {isSpanish ? "Rutas en bicicleta" : "Cycling Trips"}
            <span aria-hidden="true">{mobileCyclingOpen ? "−" : "+"}</span>
          </button>

          {mobileCyclingOpen && (
            <div className="mobile-group-links">
              {renderMobileLinks(localizeLinks(cyclingLinks))}
            </div>
          )}
        </div>

        <div className="mobile-menu-group">
          <button
            type="button"
            className="mobile-group-trigger"
            aria-expanded={mobileGuidesOpen}
            onClick={() => setMobileGuidesOpen((current) => !current)}
          >
            {isSpanish ? "Guías MTB" : "MTB Guides"}
            <span aria-hidden="true">{mobileGuidesOpen ? "−" : "+"}</span>
          </button>

          {mobileGuidesOpen && (
            <div className="mobile-group-links">
              {renderMobileLinks(localizeLinks(guideLinks))}
            </div>
          )}
        </div>

        <div className="mobile-menu-group">
          <button
            type="button"
            className="mobile-group-trigger"
            aria-expanded={mobileDestinationsOpen}
            onClick={() => setMobileDestinationsOpen((current) => !current)}
          >
            {isSpanish ? "Destinos" : "Destinations"}
            <span aria-hidden="true">{mobileDestinationsOpen ? "−" : "+"}</span>
          </button>

          {mobileDestinationsOpen && (
            <div className="mobile-group-links">
              {renderMobileLinks(localizeLinks(destinationLinks))}
            </div>
          )}
        </div>

        <Link href={routeForLocale("/events")} className="mobile-primary-link" onClick={closeMenus}>
          {isSpanish ? "Eventos" : "Events"}
        </Link>
        <Link href={routeForLocale("/about")} className="mobile-primary-link" onClick={closeMenus}>
          {isSpanish ? "Nosotros" : "About"}
        </Link>
        <Link href={routeForLocale("/journal")} className="mobile-primary-link" onClick={closeMenus}>
          {isSpanish ? "Revista" : "Journal"}
        </Link>

        <Link href={routeForLocale("/contact")} className="mobile-nav-cta" onClick={closeMenus}>
          {isSpanish ? "Planifica tu viaje" : "Plan Your Trip"} <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
    {showBackToTop && (
      <button
        type="button"
        className="back-to-top"
        aria-label={isSpanish ? "Volver arriba" : "Back to top"}
        title={isSpanish ? "Volver arriba" : "Back to top"}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
        </svg>
      </button>
    )}
    </>
  );
}
