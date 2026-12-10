"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tourLinks = [
  { label: "Day rides", href: "/cycling-trips/from-marrakech" },
  { label: "Multi-day Atlas bike tours", href: "/cycling-trips/high-atlas" },
  { label: "Atlas to Sahara bike tours", href: "/cycling-trips/gravel" },
  { label: "Desert & culture tours", href: "/destinations/sahara-desert" },
];

const bikeTypeLinks = [
  { label: "Mountain bike tours", href: "/cycling-trips/mtb" },
  { label: "Gravel bike tours", href: "/cycling-trips/gravel" },
  { label: "Enduro tours", href: "/cycling-trips/mtb" },
  { label: "E-bike tours", href: "/cycling-trips/e-mtb" },
  { label: "Road cycling tours", href: "/cycling-trips/road" },
  { label: "Private group tours", href: "/cycling-trips/private-groups" },
];

const discoverLinks = [
  { label: "About us", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Journal", href: "/journal" },
  { label: "Destinations", href: "/destinations" },
  { label: "All cycling tours", href: "/cycling-trips" },
];

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav className="morocco-footer__column" aria-label={title}>
      <h2>{title}</h2>
      {links.map((link) => (
        <Link href={link.href} key={link.href + link.label}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export default function SiteFooter() {
  const pathname = usePathname() || "/";
  const isSpanish = pathname === "/es" || pathname.startsWith("/es/");
  const isItalian = pathname === "/it" || pathname.startsWith("/it/");
  const localePrefix = isSpanish ? "/es" : isItalian ? "/it" : "";
  const routeForLocale = (href: string) => {
    const englishHref = href.replace(/^\/(?:es|it)(?=\/|$)/, "") || "/";
    return !localePrefix ? englishHref : englishHref === "/" ? localePrefix : `${localePrefix}${englishHref}`;
  };
  const localizedLinks = (links: { label: string; href: string }[]) =>
    links.map((link) => ({
      ...link,
      label: isSpanish ? (spanishFooterLabels[link.label] ?? link.label) : isItalian ? (italianFooterLabels[link.label] ?? link.label) : link.label,
      href: routeForLocale(link.href),
    }));
  const englishPath = pathname.replace(/^\/(?:es|it)(?=\/|$)/, "") || "/";
  const spanishPath = `/es${englishPath === "/" ? "" : englishPath}`;
  const italianPath = `/it${englishPath === "/" ? "" : englishPath}`;

  return (
    <footer className="morocco-footer">
      <div className="morocco-footer__pattern" aria-hidden="true">
        <svg viewBox="0 0 96 34" preserveAspectRatio="xMinYMid slice">
          <defs>
            <pattern id="morocco-zellige" width="48" height="34" patternUnits="userSpaceOnUse">
              <path d="M0 0h48v34H0z" fill="#17455a" />
              <path d="M0 17 12 5l12 12-12 12zm24-17 12 12-12 12-12-12zm24 17L36 5 24 17l12 12z" fill="none" stroke="#e4b332" strokeWidth="2" />
              <path d="m12 9 8 8-8 8-8-8zm24-8 8 8-8 8-8-8zm0 16 8 8-8 8-8-8z" fill="#f4eee0" stroke="#0c342d" strokeWidth="1.5" />
              <circle cx="12" cy="17" r="3" fill="#17836d" />
              <circle cx="36" cy="9" r="3" fill="#17836d" />
              <circle cx="36" cy="25" r="3" fill="#17836d" />
            </pattern>
          </defs>
          <rect width="100%" height="34" fill="url(#morocco-zellige)" />
        </svg>
      </div>

      <div className="morocco-footer__main">
        <div className="morocco-footer__brand">
          <Link className="morocco-footer__wordmark" href={routeForLocale("/")} aria-label="Mountain Bike Morocco home">
            <Image
              className="morocco-footer__logo"
              src="/images/logo-mountain-bike-morocco-footer.png"
              alt="Mountain Bike Morocco"
              width={190}
              height={64}
            />
          </Link>
          <h2>Mountain Bike Morocco</h2>
          <p>{isSpanish ? "Aventuras guiadas en bicicleta desde Marrakech hasta el Alto Atlas. Recorre Marruecos con guías locales y un equipo que conoce sus caminos." : isItalian ? "Avventure guidate in bici da Marrakech all'Alto Atlante. Scopri il Marocco con guide locali che conoscono il territorio." : "Guided bike adventures from Marrakech to the High Atlas. Ride with local guides, supported routes and a team that knows Morocco."}</p>
          <Link className="morocco-footer__cta" href={routeForLocale("/contact")}>{isSpanish ? "Planifica una ruta privada" : isItalian ? "Pianifica un tour privato" : "Plan a private trip"} <span aria-hidden="true">→</span></Link>
        </div>

        <FooterLinks title={isSpanish ? "Rutas" : isItalian ? "Tour" : "Tours"} links={localizedLinks(tourLinks)} />
        <FooterLinks title={isSpanish ? "Tipos de bicicleta" : isItalian ? "Tipi di bici" : "Bike types"} links={localizedLinks(bikeTypeLinks)} />

        <FooterLinks title={isSpanish ? "Descubre" : isItalian ? "Scopri" : "Discover"} links={localizedLinks(discoverLinks)} />

        <div className="morocco-footer__column morocco-footer__contact">
          <h2>{isSpanish ? "Información de contacto" : isItalian ? "Contatti" : "Contact information"}</h2>
          <a href="mailto:info@mountain-bike-morocco.com"><span aria-hidden="true">✉</span> info@mountain-bike-morocco.com</a>
          <a href="tel:+212707222426"><span aria-hidden="true">⌕</span> +212 707 22 24 26</a>
          <a href="https://wa.me/212707222426" target="_blank" rel="noreferrer">{isSpanish ? "Escríbenos por WhatsApp" : isItalian ? "Scrivici su WhatsApp" : "WhatsApp us"} <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div className="morocco-footer__bottom">
        <span>© 2026 Mountain Bike Morocco · {isSpanish ? "Aventuras ciclistas guiadas en Marruecos." : isItalian ? "Avventure guidate in bicicletta in Marocco." : "Guided cycling adventures in Morocco."}</span>
        <div className="morocco-footer__bottom-links">
          <Link href={routeForLocale("/contact")}>{isSpanish ? "Contacto" : isItalian ? "Contatti" : "Contact"}</Link>
          <Link href={routeForLocale("/privacy-policy")}>{isSpanish ? "Privacidad" : isItalian ? "Privacy" : "Privacy"}</Link>
          <Link href={englishPath}>English</Link>
          <Link href={spanishPath}>Español</Link>
          <Link href={italianPath}>Italiano</Link>
        </div>
      </div>
    </footer>
  );
}

const spanishFooterLabels: Record<string, string> = {
  "Day rides": "Rutas de un día",
  "Multi-day Atlas bike tours": "Rutas de varios días por el Atlas",
  "Atlas to Sahara bike tours": "Rutas en bicicleta del Atlas al Sáhara",
  "Desert & culture tours": "Desierto y cultura",
  "Mountain bike tours": "Rutas de mountain bike",
  "Gravel bike tours": "Rutas gravel",
  "Enduro tours": "Rutas de enduro",
  "E-bike tours": "Rutas en bicicleta eléctrica",
  "Road cycling tours": "Rutas de carretera",
  "Private group tours": "Rutas para grupos privados",
  "About us": "Sobre nosotros",
  Events: "Eventos",
  Journal: "Revista",
  Destinations: "Destinos",
  "All cycling tours": "Todas las rutas en bicicleta",
};

const italianFooterLabels: Record<string, string> = {
  "Day rides": "Uscite di un giorno", "Multi-day Atlas bike tours": "Tour di più giorni nell'Atlante", "Atlas to Sahara bike tours": "Tour dall'Atlante al Sahara", "Desert & culture tours": "Deserto e cultura",
  "Mountain bike tours": "Tour mountain bike", "Gravel bike tours": "Tour gravel", "Enduro tours": "Tour enduro", "E-bike tours": "Tour e-bike", "Road cycling tours": "Tour su strada", "Private group tours": "Tour privati per gruppi",
  "About us": "Chi siamo", Events: "Eventi", Journal: "Articoli", Destinations: "Destinazioni", "All cycling tours": "Tutti i tour in bici",
};
