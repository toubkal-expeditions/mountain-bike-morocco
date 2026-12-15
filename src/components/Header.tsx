"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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

const italianNavLabels: Record<string, string> = {
  "All Cycling Tours": "Tutti i tour in bici",
  "Mountain Bike Tours": "Tour in mountain bike",
  "E-MTB Tours": "Tour in e-MTB",
  "Gravel Cycling": "Ciclismo gravel",
  "Road Cycling": "Ciclismo su strada",
  "Luxury Cycling": "Tour ciclistici di lusso",
  "Family MTB Tours": "Tour MTB per famiglie",
  "Private Group Tours": "Tour privati per gruppi",
  "From Marrakech": "Da Marrakech",
  "Mountain Bike Tours from Marrakech": "Tour MTB da Marrakech",
  "Atlas Mountains MTB Tours": "Tour MTB nell'Atlante",
  "Private Mountain Bike Tours in Morocco": "Tour MTB privati in Marocco",
  "Beginner Mountain Biking in Morocco": "Mountain bike per principianti in Marocco",
  "One-Day MTB Trips from Marrakech": "Escursioni MTB di un giorno da Marrakech",
  "E-Bike Tours Morocco": "Tour in e-bike in Marocco",
  "Gravel Bike Tours Morocco": "Tour gravel in Marocco",
  "Road Cycling Tours Morocco": "Tour su strada in Marocco",
  "All Destinations": "Tutte le destinazioni",
  "Atlas Mountains": "Montagne dell'Atlante",
  "Imlil Valley": "Valle di Imlil",
  "Mount Toubkal": "Monte Toubkal",
  "Anti-Atlas": "Anti-Atlante",
  Marrakech: "Marrakech",
  "Agafay Desert": "Deserto di Agafay",
  "Sahara Desert": "Deserto del Sahara",
  "Atlantic Coast": "Costa Atlantica",
};

function MegaMenu({
  kind,
  label,
  links,
  open,
  onToggle,
  onHover,
  onLeave,
  onNavigate,
  isSpanish,
  isItalian,
}: {
  kind: MenuName;
  label: string;
  links: NavLink[];
  open: boolean;
  onToggle: () => void;
  onHover: () => void;
  onLeave: () => void;
  onNavigate: () => void;
  isSpanish: boolean;
  isItalian: boolean;
}) {
  const featured = {
    cycling: {
      image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
      href: "/cycling-trips",
      eyebrow: "RIDE MOROCCO",
      title: "All Cycling Tours",
    },
    guides: {
      image: "/images/singletrack-mtb-atlas-mountains.jpg",
      href: "/mountain-bike-tours-from-marrakech",
      eyebrow: "LOCAL KNOWLEDGE",
      title: "MTB Guides",
    },
    destinations: {
      image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
      href: "/destinations",
      eyebrow: "EXPLORE THE LANDSCAPES",
      title: "All Destinations",
    },
  }[kind];

  return (
    <div
      className={`premium-nav-item nav-dropdown ${open ? "is-open" : ""}`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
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
          <span className="mega-eyebrow">{isSpanish ? "LA COLECCIÓN DE MARRUECOS" : isItalian ? "LA COLLEZIONE DEL MAROCCO" : "THE MOROCCO COLLECTION"}</span>
          <span className="mega-menu-title">{label}</span>
          <span className="mega-menu-description">
            {isSpanish
              ? "Experiencias ciclistas excepcionales, acompañadas por guías locales."
              : isItalian ? "Esperienze in bicicletta con guide locali e conoscenza del territorio."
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

        <Link className="mega-menu-feature" href={links[0]?.href ?? featured.href} onClick={onNavigate}>
          <span className="mega-menu-feature__image" style={{ backgroundImage: `url("${featured.image}")` }} />
          <span className="mega-menu-feature__copy">
            <span>{featured.eyebrow}</span>
            <strong>{links[0]?.label ?? featured.title}</strong>
            <span className="mega-menu-feature__arrow" aria-hidden="true">↗</span>
          </span>
        </Link>
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const isSpanish = pathname === "/es" || Boolean(pathname?.startsWith("/es/"));
  const isItalian = pathname === "/it" || Boolean(pathname?.startsWith("/it/"));
  const localePrefix = isSpanish ? "/es" : isItalian ? "/it" : "";
  const routeForLocale = (href: string) => {
    const englishHref = href.replace(/^\/(?:es|it)(?=\/|$)/, "") || "/";
    if (!localePrefix) return englishHref;
    return englishHref === "/" ? localePrefix : `${localePrefix}${englishHref}`;
  };
  const localizeLinks = (links: NavLink[]) =>
    isSpanish
      ? links.map((item) => ({
          ...item,
          label: spanishNavLabels[item.label] ?? item.label,
          href: routeForLocale(item.href),
          detail: undefined,
        }))
      : isItalian
        ? links.map((item) => ({ ...item, label: italianNavLabels[item.label] ?? item.label, href: routeForLocale(item.href), detail: undefined }))
        : links;
  const [activeMenu, setActiveMenu] = useState<MenuName | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCyclingOpen, setMobileCyclingOpen] = useState(false);
  const [mobileGuidesOpen, setMobileGuidesOpen] = useState(false);
  const [mobileDestinationsOpen, setMobileDestinationsOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const menuCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const englishPath = pathname?.replace(/^\/(?:es|it)(?=\/|$)/, "") || "/";
  const spanishPath = `/es${englishPath === "/" ? "" : englishPath}`;
  const italianPath = `/it${englishPath === "/" ? "" : englishPath}`;

  const clearMenuCloseTimer = () => {
    if (menuCloseTimer.current) {
      clearTimeout(menuCloseTimer.current);
      menuCloseTimer.current = null;
    }
  };

  const openMenu = (menu: MenuName) => {
    clearMenuCloseTimer();
    setActiveMenu(menu);
  };

  const toggleMenu = (menu: MenuName) => {
    clearMenuCloseTimer();
    setActiveMenu((current) => (current === menu ? null : menu));
  };

  const scheduleMenuClose = () => {
    clearMenuCloseTimer();
    menuCloseTimer.current = setTimeout(() => {
      setActiveMenu(null);
      menuCloseTimer.current = null;
    }, 550);
  };

  const closeMenus = () => {
    clearMenuCloseTimer();
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileCyclingOpen(false);
    setMobileGuidesOpen(false);
    setMobileDestinationsOpen(false);
    setLanguageOpen(false);
  };

  useEffect(() => {
    document.documentElement.lang = isSpanish ? "es" : isItalian ? "it" : "en";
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
      clearMenuCloseTimer();
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSpanish, isItalian]);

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

        <nav className="desktop-nav premium-desktop-nav" aria-label={isSpanish ? "Navegación principal" : isItalian ? "Navigazione principale" : "Main navigation"}>
          <Link href={routeForLocale("/")} className="premium-nav-link nav-link" onClick={closeMenus}>
            {isSpanish ? "Inicio" : isItalian ? "Home" : "Home"}
          </Link>

          <MegaMenu
            kind="cycling"
            label={isSpanish ? "Rutas en bicicleta" : isItalian ? "Tour in bici" : "Cycling Trips"}
            links={localizeLinks(cyclingLinks)}
            open={activeMenu === "cycling"}
            onToggle={() => toggleMenu("cycling")}
            onHover={() => openMenu("cycling")}
            onLeave={scheduleMenuClose}
            onNavigate={closeMenus}
            isSpanish={isSpanish}
            isItalian={isItalian}
          />

          <MegaMenu
            kind="guides"
            label={isSpanish ? "Guías MTB" : isItalian ? "Guide MTB" : "MTB Guides"}
            links={localizeLinks(guideLinks)}
            open={activeMenu === "guides"}
            onToggle={() => toggleMenu("guides")}
            onHover={() => openMenu("guides")}
            onLeave={scheduleMenuClose}
            onNavigate={closeMenus}
            isSpanish={isSpanish}
            isItalian={isItalian}
          />

          <MegaMenu
            kind="destinations"
            label={isSpanish ? "Destinos" : isItalian ? "Destinazioni" : "Destinations"}
            links={localizeLinks(destinationLinks)}
            open={activeMenu === "destinations"}
            onToggle={() => toggleMenu("destinations")}
            onHover={() => openMenu("destinations")}
            onLeave={scheduleMenuClose}
            onNavigate={closeMenus}
            isSpanish={isSpanish}
            isItalian={isItalian}
          />

          <Link href={routeForLocale("/events")} className="premium-nav-link nav-link" onClick={closeMenus}>
            {isSpanish ? "Eventos" : isItalian ? "Eventi" : "Events"}
          </Link>

          <Link href={routeForLocale("/about")} className="premium-nav-link nav-link" onClick={closeMenus}>
            {isSpanish ? "Nosotros" : isItalian ? "Chi siamo" : "About"}
          </Link>

          <Link href={routeForLocale("/journal")} className="premium-nav-link nav-link" onClick={closeMenus}>
            {isSpanish ? "Revista" : isItalian ? "Articoli" : "Journal"}
          </Link>
        </nav>

        <div className={`language-switcher ${languageOpen ? "is-open" : ""}`}>
          <button
            type="button"
            className="language-switcher__trigger"
            aria-label={isSpanish ? "Cambiar idioma" : isItalian ? "Cambia lingua" : "Change language"}
            aria-expanded={languageOpen}
            onClick={() => setLanguageOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.2 2.4 3.3 5.4 3.3 9S14.2 18.6 12 21M12 3c-2.2 2.4-3.3 5.4-3.3 9S9.8 18.6 12 21" />
            </svg>
            <span>{isSpanish ? "ES" : isItalian ? "IT" : "EN"}</span>
            <svg className="language-switcher__chevron" viewBox="0 0 12 12" aria-hidden="true" fill="none"><path d="m2 4 4 4 4-4" /></svg>
          </button>
          {languageOpen && (
            <div className="language-switcher__menu" role="menu">
              <Link role="menuitem" href={englishPath} lang="en" onClick={closeMenus}><span className="language-switcher__option"><span className="language-switcher__flag" aria-hidden="true">🇬🇧</span>English</span><span>{!isSpanish && !isItalian ? "✓" : ""}</span></Link>
              <Link role="menuitem" href={spanishPath} lang="es" onClick={closeMenus}><span className="language-switcher__option"><span className="language-switcher__flag" aria-hidden="true">🇪🇸</span>Español</span><span>{isSpanish ? "✓" : ""}</span></Link>
              <Link role="menuitem" href={italianPath} lang="it" onClick={closeMenus}><span className="language-switcher__option"><span className="language-switcher__flag" aria-hidden="true">🇮🇹</span>Italiano</span><span>{isItalian ? "✓" : ""}</span></Link>
            </div>
          )}
        </div>

        <Link href={routeForLocale("/contact")} className="nav-cta premium-header-cta" onClick={closeMenus}>
          <span>{isSpanish ? "Planifica tu viaje" : isItalian ? "Organizza il tuo viaggio" : "Plan Your Trip"}</span>
          <span aria-hidden="true">↗</span>
        </Link>

        <button
          type="button"
          className="mobile-menu premium-mobile-toggle"
          aria-label={mobileOpen ? (isSpanish ? "Cerrar navegación" : isItalian ? "Chiudi navigazione" : "Close navigation") : (isSpanish ? "Abrir navegación" : isItalian ? "Apri navigazione" : "Open navigation")}
          aria-expanded={mobileOpen}
          aria-controls="premium-mobile-navigation"
          onClick={() => {
            setMobileOpen((current) => !current);
            setActiveMenu(null);
          }}
        >
          <span>{mobileOpen ? (isSpanish ? "CERRAR" : isItalian ? "CHIUDI" : "CLOSE") : (isSpanish ? "MENÚ" : isItalian ? "MENU" : "MENU")}</span>
          <span className="premium-toggle-lines" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <nav
        id="premium-mobile-navigation"
        className="premium-mobile-nav mobile-nav"
        hidden={!mobileOpen}
        aria-label={isSpanish ? "Navegación móvil" : isItalian ? "Navigazione mobile" : "Mobile navigation"}
      >
        <Link href={routeForLocale("/")} className="mobile-primary-link" onClick={closeMenus}>
          {isSpanish ? "Inicio" : isItalian ? "Home" : "Home"}
        </Link>

        <div className="mobile-menu-group">
          <button
            type="button"
            className="mobile-group-trigger"
            aria-expanded={mobileCyclingOpen}
            onClick={() => setMobileCyclingOpen((current) => !current)}
          >
            {isSpanish ? "Rutas en bicicleta" : isItalian ? "Tour in bici" : "Cycling Trips"}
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
            {isSpanish ? "Guías MTB" : isItalian ? "Guide MTB" : "MTB Guides"}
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
            {isSpanish ? "Destinos" : isItalian ? "Destinazioni" : "Destinations"}
            <span aria-hidden="true">{mobileDestinationsOpen ? "−" : "+"}</span>
          </button>

          {mobileDestinationsOpen && (
            <div className="mobile-group-links">
              {renderMobileLinks(localizeLinks(destinationLinks))}
            </div>
          )}
        </div>

        <Link href={routeForLocale("/events")} className="mobile-primary-link" onClick={closeMenus}>
          {isSpanish ? "Eventos" : isItalian ? "Eventi" : "Events"}
        </Link>
        <Link href={routeForLocale("/about")} className="mobile-primary-link" onClick={closeMenus}>
          {isSpanish ? "Nosotros" : isItalian ? "Chi siamo" : "About"}
        </Link>
        <Link href={routeForLocale("/journal")} className="mobile-primary-link" onClick={closeMenus}>
          {isSpanish ? "Revista" : isItalian ? "Articoli" : "Journal"}
        </Link>

        <Link href={routeForLocale("/contact")} className="mobile-nav-cta" onClick={closeMenus}>
          {isSpanish ? "Planifica tu viaje" : isItalian ? "Organizza il tuo viaggio" : "Plan Your Trip"} <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
    {showBackToTop && (
      <button
        type="button"
        className="back-to-top"
        aria-label={isSpanish ? "Volver arriba" : isItalian ? "Torna all'inizio" : "Back to top"}
        title={isSpanish ? "Volver arriba" : isItalian ? "Torna all'inizio" : "Back to top"}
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
