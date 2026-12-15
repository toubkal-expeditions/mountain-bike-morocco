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

const associationLinks = [
  { name: "Tripadvisor", className: "tripadvisor", href: "https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" },
  { name: "pinkbike", className: "pinkbike", href: "https://www.pinkbike.com/" },
  { name: "lonely planet", className: "lonelyplanet", href: "https://www.lonelyplanet.com/" },
  { name: "KAYAK", className: "kayak", href: "https://www.kayak.fr/" },
  { name: "nomadic matt", className: "nomadicmatt", href: "https://www.nomadicmatt.com/travel-blogs/best-tour-companies-morocco/" },
  { name: "the Radavist", className: "radavist", href: "https://theradavist.com/riding-moroccos-singletrack" },
  { name: "ROCKSHOX", className: "rockshox", href: "https://www.sram.com/en/rockshox" },
  { name: "SCOTT", className: "scott", href: "https://www.scott-sports.com/" },
  { name: "SHIMANO", className: "shimano", href: "https://bike.shimano.com/" },
  { name: "SRAM", className: "sram", href: "https://www.sram.com/" },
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
      <section className="morocco-footer__association" aria-labelledby="morocco-footer-association-title">
        <h2 id="morocco-footer-association-title">WE’RE ASSOCIATED WITH</h2>
        <div className="morocco-footer__association-logos">
          {associationLinks.map((partner) => (
            <a className={`morocco-footer__association-logo morocco-footer__association-logo--${partner.className}`} href={partner.href} target="_blank" rel="noreferrer" key={partner.name} aria-label={`Visit ${partner.name}`}>
              {partner.name}
            </a>
          ))}
        </div>
        <div className="morocco-footer__landscape" aria-hidden="true">
          <div className="morocco-footer__bike-icons">
            <svg className="morocco-footer__type-icon morocco-footer__type-icon--mtb" viewBox="0 0 16 16"><path d="M4 4.5a.5.5 0 0 1 .5-.5H6a.5.5 0 0 1 0 1v.5h4.14l.386-1.158A.5.5 0 0 1 11 4h1a.5.5 0 0 1 0 1h-.64l-.311.935.807 1.29a3 3 0 1 1-.848.53l-.508-.812-2.076 3.322A.5.5 0 0 1 8 10.5H5.959a3 3 0 1 1-1.815-3.274L5 5.856V5h-.5a.5.5 0 0 1-.5-.5m1.5 2.443-.508.814c.5.444.85 1.054.967 1.743h1.139zM8 9.057 9.598 6.5H6.402zM4.937 9.5a2 2 0 0 0-.487-.877l-.548.877zM3.603 8.092A2 2 0 1 0 4.937 10.5H3a.5.5 0 0 1-.424-.765zm7.947.53a2 2 0 1 0 .848-.53l1.026 1.643a.5.5 0 1 1-.848.53z"/><path className="morocco-footer__type-accent" d="m1 5 2-2 2 2"/></svg>
            <svg className="morocco-footer__type-icon morocco-footer__type-icon--emtb" viewBox="0 0 16 16"><path d="M4 4.5a.5.5 0 0 1 .5-.5H6a.5.5 0 0 1 0 1v.5h4.14l.386-1.158A.5.5 0 0 1 11 4h1a.5.5 0 0 1 0 1h-.64l-.311.935.807 1.29a3 3 0 1 1-.848.53l-.508-.812-2.076 3.322A.5.5 0 0 1 8 10.5H5.959a3 3 0 1 1-1.815-3.274L5 5.856V5h-.5a.5.5 0 0 1-.5-.5m1.5 2.443-.508.814c.5.444.85 1.054.967 1.743h1.139zM8 9.057 9.598 6.5H6.402zM4.937 9.5a2 2 0 0 0-.487-.877l-.548.877zM3.603 8.092A2 2 0 1 0 4.937 10.5H3a.5.5 0 0 1-.424-.765zm7.947.53a2 2 0 1 0 .848-.53l1.026 1.643a.5.5 0 1 1-.848.53z"/><path className="morocco-footer__type-accent" d="m8.5 1.2-1.2 2h1.3l-.9 1.8 2.2-2.4H8.6l.8-1.4z"/></svg>
            <svg className="morocco-footer__type-icon morocco-footer__type-icon--road" viewBox="0 0 16 16"><path d="M4 4.5a.5.5 0 0 1 .5-.5H6a.5.5 0 0 1 0 1v.5h4.14l.386-1.158A.5.5 0 0 1 11 4h1a.5.5 0 0 1 0 1h-.64l-.311.935.807 1.29a3 3 0 1 1-.848.53l-.508-.812-2.076 3.322A.5.5 0 0 1 8 10.5H5.959a3 3 0 1 1-1.815-3.274L5 5.856V5h-.5a.5.5 0 0 1-.5-.5m1.5 2.443-.508.814c.5.444.85 1.054.967 1.743h1.139zM8 9.057 9.598 6.5H6.402zM4.937 9.5a2 2 0 0 0-.487-.877l-.548.877zM3.603 8.092A2 2 0 1 0 4.937 10.5H3a.5.5 0 0 1-.424-.765zm7.947.53a2 2 0 1 0 .848-.53l1.026 1.643a.5.5 0 1 1-.848.53z"/><path className="morocco-footer__type-accent" d="M1 14.4h2m2 0h2m2 0h2m2 0h2"/></svg>
            <svg className="morocco-footer__type-icon morocco-footer__type-icon--gravel" viewBox="0 0 16 16"><path d="M4 4.5a.5.5 0 0 1 .5-.5H6a.5.5 0 0 1 0 1v.5h4.14l.386-1.158A.5.5 0 0 1 11 4h1a.5.5 0 0 1 0 1h-.64l-.311.935.807 1.29a3 3 0 1 1-.848.53l-.508-.812-2.076 3.322A.5.5 0 0 1 8 10.5H5.959a3 3 0 1 1-1.815-3.274L5 5.856V5h-.5a.5.5 0 0 1-.5-.5m1.5 2.443-.508.814c.5.444.85 1.054.967 1.743h1.139zM8 9.057 9.598 6.5H6.402zM4.937 9.5a2 2 0 0 0-.487-.877l-.548.877zM3.603 8.092A2 2 0 1 0 4.937 10.5H3a.5.5 0 0 1-.424-.765zm7.947.53a2 2 0 1 0 .848-.53l1.026 1.643a.5.5 0 1 1-.848.53z"/><g className="morocco-footer__type-accent"><circle cx="2" cy="13.5" r=".45"/><circle cx="5" cy="14.2" r=".45"/><circle cx="11" cy="13.6" r=".45"/><circle cx="14" cy="14.2" r=".45"/></g></svg>
          </div>
          <svg viewBox="0 0 2048 300" preserveAspectRatio="xMidYMax slice">
            <path className="footer-mountain-back" d="m0 226 102-33 98 15 132-72 116 38 103-104 127 98 127-45 110 51 119-95 126 84 126-48 151 74 130-56 111 55 132-37 157 70v79H0z" />
            <path className="footer-mountain-mid" d="m0 245 133-27 121 23 134-49 123 41 120-33 146 52 124-54 151 47 116-35 150 50 135-39 137 46 158-22v55H0z" />
            <path className="footer-mountain-front" d="m0 270 135-26 149 24 132-27 148 34 144-25 159 18 133-33 147 22 141-26 153 34 152-21 147 27 108-14v43H0z" />
            <path className="footer-trail" d="M0 281c202-9 346 7 525-2 171-9 285-23 451-9 147 12 244 15 376-1 156-19 278-12 403 1 116 12 207 0 293-7v37H0z" />
          </svg>
        </div>
      </section>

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
