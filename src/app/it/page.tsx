import type { Metadata } from "next";
import Link from "next/link";
import ItalianHomeHeroCarousel from "@/components/ItalianHomeHeroCarousel";
import { shortItalianTourCardDescription } from "@/data/italianTourCatalog";

export const metadata: Metadata = {
  title: "Tour in bicicletta in Marocco | Mountain Bike Morocco",
  description:
    "Scopri tour guidati in MTB, e-MTB, gravel e bici da strada in Marocco con guide locali.",
  alternates: {
    canonical: "/it",
    languages: { en: "/", es: "/es", it: "/it" },
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://mountain-bike-morocco.com/it",
    siteName: "Mountain Bike Morocco",
    title: "Tour in mountain bike in Morocco | Mountain Bike Morocco",
    description:
      "Esplora i Monti dell'Atlante e il Marocco con tour guidati MTB, e-MTB e gravel con guide locali.",
    images: [
      {
        url: "/images/morocco-cycling-tour-hero.jpg",
        alt: "Mountain biking in Morocco's Atlas Mountains",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tour in mountain bike in Morocco | Mountain Bike Morocco",
    description:
      "Avventure guidate in MTB, e-MTB e gravel in tutto il Marocco.",
    images: ["/images/morocco-cycling-tour-hero.jpg"],
  },
};

const tours = [
  {
    category: "MTB ADVENTURE",
    title: "Tour MTB dell’Alto Atlante",
    description:
      "Scopri i sentieri spettacolari dell'Alto Atlante marocchino con un tour guidato in mountain bike. Pedala su antiche piste, attraversa villaggi amazigh e valli suggestive e ammira panorami montani insieme a guide locali esperte. Ogni itinerario può essere adattato alla tua esperienza, alle tue capacità tecniche e alla distanza che preferisci percorrere.",
    duration: "3–7 giorni",
    level: "Intermedio",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/it/cycling-trips/high-atlas",
  },
  {
    category: "MTB ADVENTURE",
    title: "Spedizione singletrack nell’Alto Atlante",
    description:
      "Dedica più giorni alla scoperta dei percorsi dell’Alto Atlante. Ogni tappa attraversa paesaggi diversi, tra sentieri rocciosi, campi terrazzati e villaggi remoti. Organizziamo itinerario, pernottamenti e assistenza in base al tuo gruppo, alternando pedalate, panorami e incontri con la cultura locale.",
    duration: "4–7 giorni",
    level: "Esperto",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/it/cycling-trips/high-atlas",
  },
  {
    category: "MTB ADVENTURE",
    title: "Tour MTB dell’Anti-Atlante",
    description:
      "Scopri i paesaggi selvaggi del sud del Marocco con un viaggio in mountain bike attraverso l'Anti-Atlante. Pedala su piste rocciose e valli remote, attraversa villaggi tradizionali e ammira una regione montuosa autentica e poco frequentata. L'itinerario può essere adattato alla tua esperienza, alle distanze giornaliere desiderate e al tempo a disposizione.",
    duration: "3–6 giorni",
    level: "Intermedio",
    image: "/images/anti-atlas-cycling-tour.jpg",
    href: "/it/cycling-trips/mtb",
  },
  {
    category: "E-MTB EXPERIENCE",
    title: "Avventura e-MTB nell’Alto Atlante",
    description:
      "Scopri il Marocco con il supporto di una moderna mountain bike elettrica. Esplora singletrack panoramici, villaggi di montagna e discese appaganti con itinerari flessibili, adatti a diversi livelli di preparazione. L'assistenza elettrica ti permette di percorrere più terreno e vivere da vicino i paesaggi e la cultura dell'Atlante.",
    duration: "2–6 giorni",
    level: "Tutti i livelli",
    image: "/images/e-mtb-tour-morocco.jpg",
    href: "/it/cycling-trips/e-mtb",
  },
  {
    category: "E-MTB EXPERIENCE",
    title: "Tour giornaliero in e-bike da Marrakech",
    description:
      "Lasciati alle spalle le strade animate di Marrakech e scopri la campagna circostante in e-bike. Pedala tra colline, piste rurali e villaggi tradizionali su un percorso scelto in base alla tua esperienza, al tempo disponibile e allo stile che preferisci. Goditi una giornata all’aperto con assistenza nelle salite e tempo per ammirare il paesaggio.",
    duration: "1 giorno",
    level: "Flessibile",
    image: "/images/day-ebike-tour-from-marrakech.jpg",
    href: "/it/cycling-trips/from-marrakech",
  },
  {
    category: "E-MTB EXPERIENCE",
    title: "Spedizione e-bike nell’Alto Atlante",
    description:
      "Esplora l'Alto Atlante in e-MTB, alternando salite panoramiche, sentieri di montagna e visite ai villaggi tradizionali. L'assistenza elettrica aiuta a coprire più terreno, lasciando spazio per godersi il paesaggio e la pedalata. Percorsi e distanze giornaliere possono essere adattati al gruppo e ai tuoi obiettivi.",
    duration: "3–5 giorni",
    level: "Tutti i livelli",
    image: "/images/atlas-mountains-ebike-tour.jpg",
    href: "/it/cycling-trips/e-mtb",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Strade gravel dall’Atlante al deserto",
    description:
      "Segui strade di montagna tranquille e piste gravel remote attraverso i paesaggi mutevoli del Marocco. Collega passi, comunità rurali e ampie vallate con un viaggio pianificato secondo il ritmo, la distanza giornaliera e l’esperienza che preferisci.",
    duration: "5–9 giorni",
    level: "Intermedio",
    image: "/images/gravel-cycling-morocco.jpg",
    href: "/it/cycling-trips/gravel",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Spedizione gravel nel sud del Marocco",
    description:
      "Attraversa i diversi paesaggi del sud del Marocco in un’avventura gravel tra strade tranquille, piste remote e campagne aperte. Scopri panorami sempre diversi e comunità rurali, pedalando lontano dalle arterie trafficate. L’itinerario può essere adattato alle distanze che preferisci e al livello di sfida desiderato.",
    duration: "5–8 giorni",
    level: "Intermedio",
    image: "/images/south-morocco-cycling-trips.jpg",
    href: "/it/cycling-trips/gravel",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Avventura gravel nell’Alto Atlante",
    description:
      "Scopri i Monti dell’Atlante in bici gravel, seguendo strade tranquille, passi di montagna e piste tra villaggi tradizionali e valli spettacolari. Il viaggio unisce salite appaganti, panorami ampi e occasioni per conoscere la vita locale. Scegli un itinerario adatto alla tua esperienza, al ritmo preferito e al tempo disponibile.",
    duration: "3–7 giorni",
    level: "Intermedio",
    image: "/images/gravel-bike-atlas-mountains.JPG",
    href: "/it/cycling-trips/gravel",
  },
  {
    category: "MTB ADVENTURE",
    title: "Tour MTB dell’Alto Atlante di 2 giorni",
    description:
      "Pedala su piste montane, sentieri tra i villaggi e discese panoramiche in una fuga guidata di due giorni da Marrakech.",
    duration: "2 giorni",
    level: "Intermedio",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/it/cycling-trips/trip/2-day-atlas-mountains-mtb-tour",
  },
  {
    category: "MTB ADVENTURE",
    title: "Spedizione in bici nell’Atlante di 3 giorni",
    description:
      "Un viaggio di tre giorni in mountain bike tra i sentieri dell’Alto Atlante, i villaggi tradizionali e le valli selvagge.",
    duration: "3 giorni",
    level: "Intermedio",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/it/cycling-trips/trip/atlas-biking-expedition-3-day",
  },
  {
    category: "MTB ADVENTURE",
    title: "Tour enduro giornaliero a Imlil",
    description:
      "Trascorri una giornata sui sentieri enduro intorno a Imlil, con panorami montani e percorsi scelti in base alla tua esperienza.",
    duration: "1 giorno",
    level: "Avanzato",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/it/cycling-trips/trip/imlil-enduro-biking-day-tour",
  },
  {
    category: "MTB ADVENTURE",
    title: "Tour MTB dell’Alto Atlante di 8 giorni",
    description:
      "Collega valli remote, passi d’alta quota e sentieri tra i villaggi in una spedizione guidata di una settimana.",
    duration: "8 giorni",
    level: "Esperto",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/it/cycling-trips/trip/8-day-atlas-mountains-mtb-tour",
  },
  {
    category: "E-MTB EXPERIENCE",
    title: "Tour e-bike dell’Atlante di 6 giorni",
    description:
      "Pedala per sei giorni tra le salite dell'Atlante e i villaggi di montagna, con assistenza elettrica nelle tappe più lunghe.",
    duration: "6 giorni",
    level: "Intermedio",
    image: "/images/eBike-tour-atlas-mountains-morocco.jpg",
    href: "/it/cycling-trips/trip/6-day-ebike-tour-atlas-mountains",
  },
  {
    category: "MTB ADVENTURE",
    title: "Tour MTB di lusso in Marocco di 8 giorni",
    description:
      "Abbina una settimana in mountain bike nell’Atlante a sistemazioni curate, assistenza privata e tempo per scoprire la cultura locale.",
    duration: "8 giorni",
    level: "Intermedio",
    image: "/images/morocco-luxury-bike-tour.jpg",
    href: "/it/cycling-trips/trip/8-day-luxury-mountain-bike-morocco",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Tour gravel da Marrakech a Essaouira – 5 giorni",
    description:
      "Pedala per cinque giorni da Marrakech verso l’Atlantico, seguendo strade tranquille e piste gravel tra paesaggi diversi.",
    duration: "5 giorni",
    level: "Intermedio",
    image: "/images/gravel-adventure-bike-morocco.jpg",
    href: "/it/cycling-trips/trip/marrakech-to-essaouira-gravel-bike-tour-5-day",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Tour gravel dell’Anti-Atlante: da Tafraoute a Legzira – 5 giorni",
    description:
      "Attraversa l’Anti-Atlante in cinque giorni su strade gravel remote tra Tafraoute, villaggi di montagna e costa atlantica.",
    duration: "5 giorni",
    level: "Esperto",
    image: "/images/anti-atlas-cycling-tour.jpg",
    href: "/it/cycling-trips/trip/anti-atlas-gravel-tour-tafraoute-to-legzira-5-day",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Tour gravel da Marrakech a Taroudant – 6 giorni",
    description:
      "Collega Marrakech e Taroudant in un viaggio gravel di sei giorni tra contrafforti montani, piste rurali e valli del sud.",
    duration: "6 giorni",
    level: "Intermedio",
    image: "/images/south-morocco-cycling-trips.jpg",
    href: "/it/cycling-trips/trip/6-day-gravel-bike-tour-marrakech-to-taroudant",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Tour gravel di 8 giorni dall’Atlante al deserto",
    description:
      "Pedala dall’Atlante verso il deserto in otto giorni, collegando strade di montagna, piste gravel e gli spazi aperti del sud.",
    duration: "8 giorni",
    level: "Esperto",
    image: "/images/atlas-to-desert-biking-tour.jpg",
    href: "/it/cycling-trips/trip/8-day-gravel-cycling-tour-atlas-to-desert",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Tour gravel di 11 giorni in Marocco",
    description:
      "Affronta un lungo viaggio gravel attraverso il Marocco, tra terreni diversi e soste nei villaggi, con tappe pianificate per il tuo gruppo.",
    duration: "11 giorni",
    level: "Esperto",
    image: "/images/gravel-cycling-morocco.jpg",
    href: "/it/cycling-trips/trip/11-day-morocco-gravel-cycling-tour",
  },
  {
    category: "GRAVEL CYCLING",
    title: "Tour gravel sulla rotta carovaniera",
    description:
      "Segui le antiche rotte carovaniere dall’Alto Atlante, passando per Skoura, le gole del Dades, Jebel Saghro e la valle del Draa.",
    duration: "8 giorni",
    level: "Moderato",
    image: "/images/gravel-desert-cycling-morocco.JPG",
    href: "/it/cycling-trips/trip/caravan-road-gravel-bike-tour-8-day",
  },
  {
    category: "MTB ADVENTURE",
    title: "Trekking e bici in Marocco di 7 giorni",
    description:
      "Unisci mountain bike guidata e camminate per scoprire sentieri, villaggi e paesaggi dell’Atlante a ritmi diversi.",
    duration: "7 giorni",
    level: "Flessibile",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/it/cycling-trips/trip/7-day-hike-and-bike-morocco",
  },
  {
    category: "MTB ADVENTURE",
    title: "Trekking e bici: Toubkal e Agafay",
    description:
      "Sali sul Jebel Toubkal e poi pedala sui sentieri dell'Atlante e sui tracciati rocciosi del deserto di Agafay, in un'avventura di otto giorni.",
    duration: "8 giorni",
    level: "Da moderato a impegnativo",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/it/cycling-trips/trip/hike-bike-toubkal-agafay-8-day",
  },
  {
    category: "MTB ADVENTURE",
    title: "Enduro: discesa dell’Atlante in 3 giorni",
    description:
      "Pedala per tre giorni sui tracciati enduro dell’Atlante, tra discese tecniche, panorami montani e assistenza di guide locali.",
    duration: "3 giorni",
    level: "Avanzato",
    image: "/images/enduro-morrocco-cycling-tour.jpg",
    href: "/it/cycling-trips/trip/enduro-3-day-atlas-descent",
  },
  {
    category: "E-MTB EXPERIENCE",
    title: "Villaggi dell’Atlante in e-bike, 5 giorni",
    description:
      "Scopri villaggi dell'Atlante, piste montane e paesaggi di valle durante un viaggio di cinque giorni in e-bike.",
    duration: "5 giorni",
    level: "Flessibile",
    image: "/images/atlas-mountains-ebike-tour.jpg",
    href: "/it/cycling-trips/trip/5-day-atlas-villages-by-ebike",
  },
];

const destinations = [
  {
    title: "Alto Atlante",
    description:
      "Attraversa passi d'alta montagna, valli profonde e paesaggi spettacolari. L'Atlante offre piste e sentieri diversi, ideali per chi cerca panorami remoti e incontri autentici con le comunità locali.",
    image: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    href: "/it/destinations/atlas-mountains",
    tag: "SENTIERI DI MONTAGNA",
  },
  {
    title: "Imlil e Jebel Toubkal",
    description:
      "Scopri i villaggi montani intorno a Imlil e i versanti selvaggi del Jebel Toubkal. Questa regione unisce architettura tradizionale, campi terrazzati e magnifici panorami sulle montagne.",
    image: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    href: "/it/destinations/imlil",
    tag: "VILLAGGI E VALLI",
  },
  {
    title: "Agafay e il deserto",
    description:
      "Esplora gli spazi rocciosi e gli ampi orizzonti alle porte di Marrakech. La regione di Agafay offre piste panoramiche, luci sempre diverse e un forte contrasto con i sentieri d'alta montagna.",
    image: "/images/Desert-Agafay-Morocco.jpg",
    href: "/it/destinations/agafay-desert",
    tag: "PAESAGGI DESERTICI",
  },
];

const rideStyles = [
  {
    number: "01",
    title: "Tour in mountain bike",
    description:
      "Pedala su antiche mulattiere, singletrack rocciosi e sentieri scorrevoli nell'Alto Atlante e oltre.",
    image: "/images/singletrack-mtb-atlas-mountains.jpg",
    href: "/it/cycling-trips/mtb",
    tag: "AVVENTURE MTB",
  },
  {
    number: "02",
    title: "Tour e-MTB",
    description:
      "Affronta salite più lunghe, villaggi di montagna e discese appaganti con l'assistenza di una mountain bike elettrica.",
    image: "/images/e-mtb-tour-morocco.jpg",
    href: "/it/cycling-trips/e-mtb",
    tag: "MOUNTAIN BIKE ELETTRICA",
  },
  {
    number: "03",
    title: "Ciclismo gravel",
    description:
      "Collega strade tranquille, piste remote e paesaggi aperti con un itinerario pensato intorno ai tuoi obiettivi di pedalata.",
    image: "/images/gravel-cycling-morocco.jpg",
    href: "/it/cycling-trips/gravel",
    tag: "AVVENTURE GRAVEL",
  },
  {
    number: "04",
    title: "Ciclismo su strada",
    description:
      "Scopri salite di montagna, strade aperte e paesaggi in continuo cambiamento con un viaggio in bici da strada attraverso il Marocco.",
    image: "/images/road-cycling-morocco.jpg",
    href: "/it/cycling-trips/road",
    tag: "TOUR SU STRADA",
  },
  {
    number: "05",
    title: "Ciclismo di lusso",
    description:
      "Unisci giornate appaganti in sella a soggiorni curati, trasferimenti organizzati e una pianificazione personalizzata.",
    image: "/images/group-cycling-tour-morocco.jpg",
    href: "/it/cycling-trips/luxury",
    tag: "COMFORT E SERVIZI",
  },
  {
    number: "06",
    title: "Tour privati per gruppi",
    description:
      "Organizza un viaggio in bici in base alle date, all'esperienza, alle destinazioni e al ritmo preferiti dal tuo gruppo.",
    image: "/images/group-cycling-atlas-mountains.jpg",
    href: "/it/cycling-trips/private-groups",
    tag: "IL TUO GRUPPO, IL TUO TOUR",
  },
];

const reasons = [
  {
    number: "01",
    title: "Conoscenza del territorio",
    text: "I nostri itinerari nascono dalla conoscenza delle regioni, dei villaggi, delle piste e delle condizioni locali. Ti aiutiamo a scoprire percorsi e luoghi adatti al tuo gruppo, senza seguire un programma rigido.",
  },
  {
    number: "02",
    title: "Percorsi per il tuo livello",
    text: "Dalle pedalate panoramiche ai sentieri tecnici e ai lunghi itinerari gravel, valutiamo la tua esperienza e i tuoi obiettivi prima di consigliarti percorso, ritmo e programma più adatti.",
  },
  {
    number: "03",
    title: "Supporto attento",
    text: "Una buona pianificazione rende l'avventura più piacevole. Coordiniamo gli aspetti pratici del viaggio, ti spieghiamo cosa aspettarti e ti aiutiamo a prepararti al terreno, al clima, all'attrezzatura e alle tappe giornaliere.",
  },
  {
    number: "04",
    title: "Un Marocco da vivere da vicino",
    text: "La bicicletta permette di osservare la vita quotidiana lontano dalle strade principali. Scopri paesaggi montani, cucina locale, villaggi tradizionali e la varietà che rende il Marocco una destinazione così speciale.",
  },
];

const faqs = [
  {
    question: "Qual è il periodo migliore per andare in bici in Marocco?",
    answer:
      "La primavera e l'autunno sono periodi apprezzati per molti itinerari ciclistici in Marocco, grazie a temperature spesso più gradevoli. Le condizioni cambiano in base all'altitudine e alla regione: in montagna può fare freddo, mentre nelle zone basse e desertiche può fare molto caldo. Scegli le date considerando destinazione, stile di pedalata e distanze giornaliere.",
  },
  {
    question: "Devo essere esperto di mountain bike?",
    answer:
      "Non per tutti i viaggi. La difficoltà tecnica e l'impegno giornaliero dipendono dall'itinerario. Alcuni percorsi sono adatti a principianti sicuri e ciclisti amatoriali; singletrack remoti e lunghe tappe di montagna richiedono più esperienza. Raccontaci il tuo livello, così potremo proporti un percorso adeguato.",
  },
  {
    question: "Posso organizzare un viaggio privato o personalizzato?",
    answer:
      "Sì. Un itinerario privato può essere organizzato in base alle date, alla dimensione del gruppo, al tipo di bici, agli alloggi e ai luoghi che desideri visitare. Anche percorso e assistenza vengono definiti considerando esperienza, preparazione e condizioni previste durante il viaggio.",
  },
  {
    question: "I tour in bici possono partire da Marrakech?",
    answer:
      "Molti itinerari possono iniziare a Marrakech o nei dintorni, in base al percorso. La città permette di raggiungere i contrafforti dell'Atlante e altri paesaggi vicini. Il programma confermerà trasferimenti, punti d'incontro, aree di pedalata e tempi previsti per ogni tappa.",
  },
  {
    question: "Cosa devo portare per un tour in bici?",
    answer:
      "Porta abbigliamento da ciclismo adatto, guanti, occhiali, calzature comode, protezione solare e una borraccia o sacca idrica riutilizzabile. In base alla stagione e all'altitudine possono servire anche strati caldi e una giacca antipioggia. Dopo aver scelto il percorso possiamo fornirti una lista più precisa.",
  },
];

const galleryImages = [
  {
    src: "/images/singletrack-mtb-atlas-mountains.jpg",
    alt: "Mountain biker riding singletrack in Morocco's Atlas Mountains",
  },
  {
    src: "/images/atlas-mountains-cycling-tour-morocco.jpg",
    alt: "Cycling through the Atlas Mountains",
  },
  {
    src: "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    alt: "Mountain biking near Imlil and Mount Toubkal",
  },
  {
    src: "/images/e-mtb-tour-morocco.jpg",
    alt: "Electric mountain bike tour in Morocco",
  },
  {
    src: "/images/gravel-cycling-morocco.jpg",
    alt: "Gravel cycling through Morocco",
  },
  {
    src: "/images/group-cycling-atlas-mountains.jpg",
    alt: "Cycling group in the Atlas Mountains",
  },
];

const guides = [
  {
    tag: "GUIDA ALLE DESTINAZIONI",
    title: "Scopri i Monti dell'Atlante",
    text: "Scopri la regione montuosa, le sue valli, i villaggi e le opportunità per pedalare.",
    image: "/images/Atlas-Mountains-Bike-trip-From-Marrakech.jpg",
    href: "/it/destinations/atlas-mountains",
  },
  {
    tag: "PIANIFICA IL VIAGGIO",
    title: "Pianifica un tour in bici da Marrakech",
    text: "Scopri le possibilità per iniziare il tuo viaggio in bici da Marrakech.",
    image: "/images/day-ebike-tour-from-marrakech.jpg",
    href: "/it/cycling-trips/from-marrakech",
  },
  {
    tag: "ESPERIENZE LOCALI",
    title: "Scopri il Marocco oltre i sentieri",
    text: "Scopri i villaggi, i paesaggi e la cultura locale lungo il percorso.",
    image: "/images/berber-villages-cycling-expeditions.jpg",
    href: "/it/journal",
  },
];

const partnerTiles = [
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

type TourCardProps = {
  tour: (typeof tours)[number];
};

function TourCard({ tour }: TourCardProps) {
  return (
    <article className="cycling-home__tour-card">
      <Link href={tour.href} className="cycling-home__tour-image">
        <img src={tour.image} alt={tour.title} loading="lazy" />

        <span className="cycling-home__tour-badge">
          {tour.category === "MTB ADVENTURE" ? "AVVENTURA MTB" : tour.category === "E-MTB EXPERIENCE" ? "ESPERIENZA E-MTB" : tour.category === "GRAVEL CYCLING" ? "CICLISMO GRAVEL" : tour.category}
        </span>

        <span className="cycling-home__tour-local">
          Guide locali
        </span>
      </Link>

      <div className="cycling-home__tour-content">
        <h3>
          <Link href={tour.href}>{tour.title}</Link>
        </h3>

        <p>{shortItalianTourCardDescription(tour.description)}</p>

        <div className="cycling-home__tour-included">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 10 3.2 3.2L15 6.8" />
          </svg>
          <span>Esperienza ciclistica guidata</span>
        </div>

        <div className="cycling-home__tour-bottom">
          <div className="cycling-home__tour-info">
            <span className="cycling-home__tour-info-label">
              LIVELLO DEL TOUR
            </span>
            <strong>{tour.level}</strong>
            <span className="cycling-home__tour-info-duration">
              {tour.duration}
            </span>
          </div>

          <div className="cycling-home__tour-actions">
            <Link
              className="cycling-home__tour-contact"
              href="/it/contact"
              aria-label={`Contattaci per informazioni su ${tour.title}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-12.1 6.9L4 20l1.6-3.7A8 8 0 1 1 20 11.5Z" />
                <path d="M9 9.2c.5 2 1.8 3.3 3.8 4" />
              </svg>
            </Link>

            <Link className="cycling-home__tour-view" href={tour.href}>
              <span>Scopri il tour</span>
              <span className="cycling-home__tour-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ItalianHomePage() {
  return (
    <main className="cycling-home">
      {/* HERO */}
      <ItalianHomeHeroCarousel />

      <nav className="cycling-home__ride-nav" aria-label="Esplora gli stili di ciclismo">
        <div className="page-width cycling-home__ride-nav-inner">
          <a href="#mountain-bike-tours">Mountain bike <span aria-hidden="true">↓</span></a>
          <a href="#emtb-adventures">E-MTB <span aria-hidden="true">↓</span></a>
          <a href="#gravel-adventures">Gravel <span aria-hidden="true">↓</span></a>
          <Link href="/it/cycling-trips/road">Ciclismo su strada <span aria-hidden="true">↗</span></Link>
        </div>
      </nav>

      {/* INTRODUCTION — WHY RIDE WITH US */}
      <section className="cycling-home__intro" id="intro">
        <div className="page-width cycling-home__intro-layout">
          <div className="cycling-home__intro-main">
            <div className="cycling-home__intro-image">
              <img
                src="/images/group-cycling-atlas-mountains.jpg"
                alt="Ciclisti ammirano i paesaggi dell’Alto Atlante in Marocco"
                loading="lazy"
              />
            </div>
            <div className="cycling-home__intro-story">
              <p>
                Grazie alla conoscenza locale dei sentieri montani, delle strade gravel
                e dei paesaggi del Marocco, Mountain Bike Morocco ti aiuta a
                scoprire il Paese secondo la tua esperienza e i tuoi obiettivi.
                Dall’Alto Atlante al deserto e alla costa, curiamo la scelta
                dei percorsi, la preparazione e ogni giornata in sella.
              </p>
              <h3>Trova il viaggio giusto per te</h3>
              <div className="cycling-home__intro-trust" aria-label="Le nostre esperienze in bici">
                <span>MTB &amp; E-MTB</span>
                <span>GRAVEL E STRADA</span>
                <span>TOUR PRIVATI</span>
              </div>
            </div>
          </div>

          <div className="cycling-home__intro-features">
            <article className="cycling-home__intro-feature">
              <span className="cycling-home__intro-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none">
                  <path d="M9 4h14v5a7 7 0 0 1-14 0V4Z" />
                  <path d="M9 7H4v3a6 6 0 0 0 6 6M23 7h5v3a6 6 0 0 1-6 6M16 16v6M11 28h10M13 22h6v6h-6z" />
                </svg>
              </span>
              <div>
                <h3>Conoscenza locale dell'Atlante</h3>
                <p>
                  Affidati a un team che conosce i villaggi, le valli, i sentieri
                  e gli aspetti pratici che rendono speciale ogni giornata in bici.
                </p>
              </div>
            </article>

            <article className="cycling-home__intro-feature">
              <span className="cycling-home__intro-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none">
                  <path d="M5 27V5M6 6h19l-4 6 4 6H6" />
                  <path d="M11 10h5M11 14h8" />
                </svg>
              </span>
              <div>
                <h3>Guide locali esperte</h3>
                <p>
                  Ricevi consigli sul percorso in base al terreno, al clima,
                  alle condizioni di pedalata e ai luoghi da scoprire lungo il viaggio.
                </p>
              </div>
            </article>

            <article className="cycling-home__intro-feature">
              <span className="cycling-home__intro-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none">
                  <circle cx="8" cy="23" r="5" />
                  <circle cx="24" cy="23" r="5" />
                  <path d="m8 23 6-11 5 11H8l5-8h8l3 8M12 8h4M18 8h3" />
                </svg>
              </span>
              <div>
                <h3>Bici e preparazione meccanica</h3>
                <p>
                  Definiamo bici, taglia e attrezzatura prima della partenza.
                  Assistenza e supporto meccanico dipendono dal tour scelto.
                </p>
              </div>
            </article>

            <article className="cycling-home__intro-feature">
              <span className="cycling-home__intro-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none">
                  <path d="M16 3 27 7v8c0 7-4.7 11.7-11 14-6.3-2.3-11-7-11-14V7l11-4Z" />
                  <path d="m11 16 3.5 3.5L21 13" />
                </svg>
              </span>
              <div>
                <h3>Sicurezza e supporto attento</h3>
                <p>
                  Una preparazione chiara, percorsi adatti e servizi di assistenza
                  concordati ti aiutano a sapere cosa aspettarti prima di partire.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SCOPRI I TOUR IN BICI BY STYLE */}
      <section
        className="cycling-home__section cycling-home__section--sand"
        id="cycling-styles"
      >
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                SCOPRI I TOUR IN BICI
              </p>
              <h2>Scegli il tuo stile di pedalata</h2>
            </div>
            <p>
              Inizia dallo stile di ciclismo più adatto a te. Confronta terreno,
              ritmo ed esperienze che desideri vivere in Marocco.
            </p>
          </div>
          <div className="cycling-home__style-grid">
            {rideStyles.map((style) => (
              <article className="cycling-home__style-card" key={style.number}>
                <Link href={style.href} className="cycling-home__style-image">
                  <img src={style.image} alt={style.title} loading="lazy" />
                  <span>{style.tag}</span>
                </Link>
                <div className="cycling-home__style-content">
                    <h3>
                    <Link href={style.href}>{style.title}</Link>
                  </h3>
                  <p>{style.description}</p>
                  <Link className="cycling-home__text-link" href={style.href}>
                    Scopri i tour <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SCOPRI PER DESTINAZIONE */}
      <section className="cycling-home__section">
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                SCOPRI I TOUR PER DESTINAZIONE
              </p>
              <h2>Dove vuoi pedalare?</h2>
            </div>
            <p>
              Ogni regione offre un’esperienza diversa. Scopri sentieri montani,
              itinerari tra i villaggi e paesaggi aperti; poi chiedici quale
              percorso si adatta meglio ai tuoi programmi.
            </p>
          </div>
          <div className="cycling-home__destination-grid">
            {destinations.map((destination) => (
              <article
                className="cycling-home__destination-card"
                key={destination.title}
              >
                <Link
                  href={destination.href}
                  className="cycling-home__destination-image"
                >
                  <img
                    src={destination.image}
                    alt={destination.title}
                    loading="lazy"
                  />
                  <span>{destination.tag}</span>
                </Link>
                <div>
                  <h3>
                    <Link href={destination.href}>{destination.title}</Link>
                  </h3>
                  <p>{destination.description}</p>
                  <Link
                    className="cycling-home__text-link"
                    href={destination.href}
                  >
                    Scopri la destinazione <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="cycling-home__center-action">
            <Link
              className="cycling-home__button cycling-home__button--dark"
              href="/it/destinations"
            >
              Scopri tutte le destinazioni
            </Link>
          </div>
        </div>
      </section>

      {/* POPULAR TOURS */}
      <section
        className="cycling-home__section cycling-home__section--sand"
        id="popular-tours"
      >
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                TROVA LA TUA PROSSIMA AVVENTURA
              </p>
              <h2>Tour in bici più richiesti in Marocco</h2>
            </div>
            <p>
              Scopri una selezione di tour MTB, e-MTB e gravel. Durata e livello
              sono indicativi: contattaci per confermare itinerario e dettagli
              nelle date che preferisci.
            </p>
          </div>

          <div className="cycling-home__tour-grid">
            {tours.slice(0, 6).map((tour) => (
              <TourCard key={tour.title} tour={tour} />
            ))}
          </div>

          <div className="cycling-home__center-action">
            <Link
              className="cycling-home__button cycling-home__button--dark"
              href="/it/cycling-trips"
            >
              Scopri tutti i tour in bici
            </Link>
          </div>
        </div>
      </section>

      {/* MOUNTAIN BIKE & ENDURO TOURS */}
      <section className="cycling-home__section" id="mountain-bike-tours">
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                AVVENTURE MTB ED ENDURO
              </p>
              <h2>Scopri i tour in mountain bike in Marocco</h2>
            </div>
            <p>
              Esplora l’Alto Atlante e l’Anti-Atlante con tour guidati in mountain
              bike. Pedala su sentieri di montagna e singletrack tecnici,
              attraversando paesaggi spettacolari e itinerari remoti.
            </p>
          </div>

          <div className="cycling-home__tour-grid">
            {tours
              .filter((tour) => tour.category === "MTB ADVENTURE")
              .map((tour) => (
                <TourCard key={tour.title} tour={tour} />
              ))}
          </div>

          <div className="cycling-home__center-action">
            <Link
              className="cycling-home__button cycling-home__button--dark"
              href="/it/cycling-trips/mtb"
            >
              Scopri tutti i tour MTB
            </Link>
          </div>
        </div>
      </section>

      {/* E-AVVENTURA MTBS */}
      <section
        className="cycling-home__section cycling-home__section--sand"
        id="emtb-adventures"
      >
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                MOUNTAIN BIKE ELETTRICA
              </p>
              <h2>Spingiti oltre con le avventure e-MTB</h2>
            </div>
            <p>
              Scopri i paesaggi montani del Marocco con l’assistenza della e-MTB.
              Affronta salite appaganti e sentieri panoramici con itinerari
              adattati al tuo gruppo.
            </p>
          </div>

          <div className="cycling-home__tour-grid">
            {tours
              .filter((tour) => tour.category === "E-MTB EXPERIENCE")
              .map((tour) => (
                <TourCard key={tour.title} tour={tour} />
              ))}
          </div>

          <div className="cycling-home__center-action">
            <Link
              className="cycling-home__button cycling-home__button--dark"
              href="/it/cycling-trips/e-mtb"
            >
              Scopri tutti i tour e-MTB
            </Link>
          </div>
        </div>
      </section>

      {/* CICLISMO GRAVEL TOURS */}
      <section className="cycling-home__section" id="gravel-adventures">
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                CICLISMO GRAVEL IN MOROCCO
              </p>
              <h2>Scopri le avventure gravel in Marocco</h2>
            </div>
            <p>
              Pedala su strade montane tranquille e piste remote, tra paesaggi
              spettacolari. Scopri viaggi gravel di più giorni attraverso
              l’Atlante e il sud del Marocco.
            </p>
          </div>

          <div className="cycling-home__tour-grid">
            {tours
              .filter((tour) => tour.category === "GRAVEL CYCLING")
              .map((tour) => (
                <TourCard key={tour.title} tour={tour} />
              ))}
          </div>

          <div className="cycling-home__center-action">
            <Link
              className="cycling-home__button cycling-home__button--dark"
              href="/it/cycling-trips/gravel"
            >
              Scopri tutti i tour gravel
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT / WHY RIDE WITH US */}
      <section className="cycling-home__about">
        <div className="page-width">
          <div className="cycling-home__about-heading">
            <div>
              <p className="cycling-home__eyebrow">
                CHI È MOUNTAIN BIKE MOROCCO
              </p>
              <h2>Conoscenza locale. Itinerari curati. Pedalate autentiche.</h2>
            </div>
            <p>
              Una vacanza in bici indimenticabile richiede più di un bel percorso.
              Servono consigli sinceri, preparazione realistica e conoscenza
              dei luoghi e delle persone che incontrerai.
            </p>
          </div>
          <div className="cycling-home__reason-grid">
            {reasons.map((reason) => (
              <article className="cycling-home__reason-card" key={reason.number}>
                <span>{reason.number}</span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </article>
            ))}
          </div>
          <div className="cycling-home__about-bottom">
            <p>
              Raccontaci la tua esperienza, il terreno che preferisci e i tuoi
              programmi. Ti aiuteremo a valutare le opzioni e i dettagli pratici.
            </p>
            <Link
              className="cycling-home__button cycling-home__button--gold"
              href="/it/about"
            >
              Scopri il nostro team
            </Link>
          </div>
        </div>
      </section>

      {/* RIDER TRUST AND LOCAL CYCLING NETWORK */}
      <section className="cycling-home__partners" aria-labelledby="cycling-home-partners-title">
        <div className="page-width cycling-home__partners-layout">
          <div className="cycling-home__partners-intro">
            <span className="cycling-home__partners-kicker">Ciclismo e viaggi</span>
            <h2 id="cycling-home-partners-title">Le realtà e le risorse che ispirano ogni viaggio in bici.</h2>
            <p>
              Scopri recensioni, pubblicazioni ciclistiche, risorse di viaggio
              e marchi che ispirano e aiutano a preparare un tour in bici in Marocco.
            </p>
          </div>
          <div className="cycling-home__partners-grid" aria-label="Siti, comunità ciclistiche, risorse di viaggio e marchi di biciclette">
            {partnerTiles.map((tile) => {
              return (
                <a className={`cycling-home__partner-tile cycling-home__partner-tile--${tile.className}`} href={tile.href} target="_blank" rel="noreferrer" key={tile.name} aria-label={`Visita ${tile.name}`}>
                  <strong>{tile.name}</strong>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* CYCLING GALLERY */}
      <section className="cycling-home__section">
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                IL MAROCCO SU DUE RUOTE
              </p>
              <h2>Immagini dal viaggio</h2>
            </div>
            <p>
              Sentieri di montagna, strade remote e paesaggi rendono unico ogni
              viaggio in bici. Scopri altre immagini e racconti nel nostro journal.
            </p>
          </div>
          <div className="cycling-home__gallery">
            {galleryImages.map((photo, index) => (
              <Link
                href="/it/journal"
                className={`cycling-home__gallery-item cycling-home__gallery-item--${index + 1}`}
                key={photo.src}
                aria-label={`Storie di ciclismo: ${photo.alt}`}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </Link>
            ))}
          </div>
          <div className="cycling-home__center-action">
            <Link
              className="cycling-home__button cycling-home__button--dark"
              href="/it/journal"
            >
              Leggi il journal
            </Link>
          </div>
        </div>
      </section>

      {/* TRAVEL GUIDES */}
      <section className="cycling-home__section cycling-home__section--sand">
        <div className="page-width">
          <div className="cycling-home__section-heading">
            <div>
              <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
                PIANIFICA IL TUO VIAGGIO IN BICI
              </p>
              <h2>Scopri il Marocco prima di partire</h2>
            </div>
            <p>
              Conosci le regioni, le opzioni di viaggio e le esperienze locali
              per pianificare con serenità la tua vacanza in bici.
            </p>
          </div>
          <div className="cycling-home__guide-grid">
            {guides.map((guide) => (
              <article className="cycling-home__guide-card" key={guide.title}>
                <Link href={guide.href} className="cycling-home__guide-image">
                  <img src={guide.image} alt={guide.title} loading="lazy" />
                </Link>
                <div>
                  <span>{guide.tag}</span>
                  <h3>
                    <Link href={guide.href}>{guide.title}</Link>
                  </h3>
                  <p>{guide.text}</p>
                  <Link className="cycling-home__text-link" href={guide.href}>
                    Leggi di più <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cycling-home__faq">
        <div className="page-width cycling-home__faq-grid">
          <div>
            <p className="cycling-home__eyebrow cycling-home__eyebrow--dark">
              INFORMAZIONI UTILI
            </p>
            <h2>Domande frequenti</h2>
            <p>
              Trova risposte alle domande più comuni sul ciclismo in Marocco.
              Contattaci per parlare di un itinerario o di un viaggio specifico.
            </p>
            <Link className="cycling-home__text-link" href="/it/contact">
              Scrivici una domanda <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="cycling-home__faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0}>
                <summary>
                  {faq.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cycling-home__cta">
        <img
          src="/images/group-cycling-atlas-mountains.jpg"
          alt="Ciclisti pedalano insieme sui Monti dell’Atlante in Marocco"
          loading="lazy"
        />
        <div className="cycling-home__cta-shade" />
        <div className="page-width cycling-home__cta-content">
          <p className="cycling-home__eyebrow">
            LA TUA PROSSIMA AVVENTURA INIZIA QUI
          </p>
          <h2>Pronto a scoprire il Marocco in bici?</h2>
          <p>
            Raccontaci che tipo di tour immagini. Condividi date, esperienza
            e dimensione del gruppo per iniziare a pianificare la tua avventura.
          </p>
          <div className="cycling-home__hero-actions">
            <Link
              className="cycling-home__button cycling-home__button--gold"
              href="/it/contact"
            >
              Pianifica il tuo viaggio
            </Link>
            <Link
              className="cycling-home__button cycling-home__button--light"
              href="/it/cycling-trips"
            >
              Scopri tutti i tour
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="page-width footer-grid">
          <div className="footer-brand">
            <Link className="brand" href="/it">
              <img
                className="brand__logo"
                src="/images/logo-mountain-bike-morocco-footer.png"
                alt="Mountain Bike Morocco"
              />
              <span>
                MOUNTAIN BIKE <em>MOROCCO</em>
              </span>
            </Link>
            <p>
              Esperienze guidate in MTB, e-MTB, gravel e bici da strada in tutto
              il Marocco. Scopri paesaggi, percorsi e cultura locale al tuo ritmo.
            </p>
          </div>
          <div>
            <h3>Esplora</h3>
            <Link href="/it/cycling-trips">Tutti i tour in bici</Link>
            <Link href="/it/cycling-trips/mtb">Mountain bike</Link>
            <Link href="/it/cycling-trips/e-mtb">Tour e-MTB</Link>
            <Link href="/it/cycling-trips/gravel">Ciclismo gravel</Link>
            <Link href="/it/cycling-trips/road">Ciclismo su strada</Link>
            <Link href="/it/cycling-trips/luxury">Ciclismo di lusso</Link>
            <Link href="/it/cycling-trips/private-groups">Gruppi privati</Link>
          </div>
          <div>
            <h3>Destinazioni</h3>
            <Link href="/it/destinations/atlas-mountains">Alto Atlante</Link>
            <Link href="/it/destinations/imlil">Imlil e Toubkal</Link>
            <Link href="/it/destinations/marrakech">Marrakech</Link>
            <Link href="/it/destinations/agafay-desert">Deserto di Agafay</Link>
            <Link href="/it/destinations">Tutte le destinazioni</Link>
          </div>
          <div>
            <h3>Pianifichiamo</h3>
            <Link href="/it/about">Chi siamo</Link>
            <Link href="/it/journal">Articoli</Link>
            <Link href="/it/contact">Contatti</Link>
            <Link href="/it/contact">Pianifica il viaggio</Link>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2026 Mountain Bike Morocco</span>
          <span>Avventure in bici in Marocco, pianificate con cura.</span>
        </div>
      </footer>

      <style>{`
        .cycling-home {
          --home-ink: #202a23;
          --home-muted: #525d54;
          --home-display: var(--serif, Georgia, serif);
          --home-body: var(--sans, Arial, sans-serif);
          font-family: var(--home-body);
          --home-paper: #fbfaf6;
          --home-sand: #f2eee5;
          --home-green: #263d30;
          --home-green-light: #355441;
          --home-line: #e8e3d9;
          color: var(--home-ink);
          background: var(--home-paper);
        }

        .cycling-home__hero {
          position: relative;
          display: flex;
          min-height: clamp(580px, 79svh, 820px);
          align-items: end;
          overflow: hidden;
          background: #26362d;
          color: #fff;
        }

        .cycling-home__hero-images,
        .cycling-home__hero-shade {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .cycling-home__hero-images {
          overflow: hidden;
          background: #26362d;
        }

        .cycling-home__hero-image {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 48%;
          opacity: 0;
          transform: scale(1.025);
          transition: opacity .9s ease, transform 6.5s linear;
        }

        .cycling-home__hero-image.is-active {
          opacity: 1;
          transform: scale(1);
        }

        .cycling-home__hero-shade {
          background:
            linear-gradient(90deg, rgba(12, 25, 19, .86), rgba(12, 25, 19, .48) 47%, transparent 85%),
            linear-gradient(0deg, rgba(12, 25, 19, .64), transparent 66%);
        }

        .cycling-home__hero-content {
          position: relative;
          z-index: 1;
          width: 100%;
          transform: translateX(clamp(18px, 4.5vw, 64px));
          padding-top: 124px;
          padding-bottom: clamp(60px, 9vh, 112px);
        }

        .cycling-home__eyebrow {
          margin: 0 0 15px;
          color: #e6bd79;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .2em;
          line-height: 1.5;
        }

        .cycling-home__hero h1 {
          max-width: 800px;
          margin: 0 0 20px;
          color: #fff;
          font-family: var(--home-display);
          font-size: clamp(52px, 8.6vw, 124px);
          font-weight: 600;
          letter-spacing: -.049em;
          line-height: .99;
        }

        .cycling-home__hero h1 > span {
          display: block;
        }

        .cycling-home__hero-content > p:not(.cycling-home__eyebrow) {
          max-width: 49ch;
          margin: 0;
          color: #fff;
          font-size: clamp(16px, 1.6vw, 19px);
          line-height: 1.75;
        }

        .cycling-home__hero-content > .cycling-home__hero-description {
          min-height: 3.5em;
          text-shadow: 0 1px 16px rgba(0,0,0,.2);
        }

        .cycling-home__hero-description strong {
          color: #f0c46d;
          font-weight: 750;
        }

        .cycling-home__hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        .cycling-home__hero-controls {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 36px;
        }

        .cycling-home__hero-arrow,
        .cycling-home__hero-dot {
          display: inline-flex;
          min-height: 38px;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,.55);
          border-radius: 999px;
          background: rgba(10,24,19,.28);
          color: #fff;
          cursor: pointer;
          transition: background .2s ease, border-color .2s ease, color .2s ease;
        }

        .cycling-home__hero-arrow {
          width: 38px;
          flex: 0 0 38px;
          font-size: 18px;
        }

        .cycling-home__hero-dot {
          padding: 0 14px;
          font-size: 11px;
          font-weight: 700;
        }

        .cycling-home__hero-arrow:hover,
        .cycling-home__hero-dot:hover,
        .cycling-home__hero-dot.is-active {
          border-color: #e6bd79;
          background: #e6bd79;
          color: #1e302b;
        }

        .cycling-home__button {
          display: inline-flex;
          min-height: 48px;
          align-items: center;
          justify-content: center;
          padding: 13px 23px;
          border: 1px solid transparent;
          border-radius: 7px;
          font-size: .9375rem;
          font-weight: 700;
          text-align: center;
          text-decoration: none;
          transition: transform .2s ease, background .2s ease, color .2s ease;
        }

        .cycling-home__button:hover {
          transform: translateY(-2px);
        }

        .cycling-home__button--gold {
          background: #e6bd79;
          color: #202a23;
        }

        .cycling-home__button--gold:hover {
          background: #f2cf95;
        }

        .cycling-home__button--light {
          border-color: rgba(255,255,255,.75);
          background: rgba(12, 25, 19, .42);
          color: #fff;
        }

        .cycling-home__button--light:hover {
          background: #fff;
          color: var(--home-ink);
        }

        .cycling-home__button--dark {
          background: var(--home-green);
          color: #fff;
        }

        .cycling-home__button--dark:hover {
          background: var(--home-green-light);
        }


        .cycling-home__intro {
          padding: 76px 0 82px;
          background: #f7f7f5;
        }

        .cycling-home__intro-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(0, .9fr);
          gap: clamp(32px, 4vw, 58px);
          align-items: stretch;
        }

        .cycling-home__intro-main {
          min-width: 0;
        }

        .cycling-home__intro-image {
          height: clamp(300px, 31vw, 430px);
          overflow: hidden;
          border-radius: 18px;
          background: #d8d4ca;
        }

        .cycling-home__intro-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 48%;
        }

        .cycling-home__intro-story {
          padding: 27px 2px 0;
        }

        .cycling-home__intro-story > p {
          max-width: 760px;
          margin: 0 0 25px;
          color: var(--home-ink);
          font-size: clamp(15px, 1.35vw, 18px);
          line-height: 1.8;
        }

        .cycling-home__intro-story h3 {
          margin: 0 0 17px;
          color: var(--home-ink);
          font-size: 21px;
          font-weight: 650;
          letter-spacing: -.025em;
        }

        .cycling-home__intro-trust {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .cycling-home__intro-trust span {
          display: inline-flex;
          min-height: 40px;
          align-items: center;
          padding: 9px 14px;
          border: 1px solid #deded9;
          border-radius: 5px;
          background: #fff;
          color: #315b60;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .08em;
        }

        .cycling-home__intro-features {
          display: grid;
          grid-template-columns: 1fr;
          align-content: stretch;
          border-left: 1px solid #e1e2de;
        }

        .cycling-home__intro-feature {
          display: grid;
          grid-template-columns: 48px minmax(0, 1fr);
          gap: 22px;
          align-content: center;
          padding: 25px 0 25px 34px;
          border-bottom: 1px solid #dedfdb;
        }

        .cycling-home__intro-feature:last-child {
          border-bottom: 0;
        }

        .cycling-home__intro-icon {
          display: flex;
          width: 42px;
          height: 42px;
          align-items: flex-start;
          justify-content: center;
          color: #155363;
        }

        .cycling-home__intro-icon svg {
          width: 34px;
          height: 34px;
          stroke: currentColor;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .cycling-home__intro-feature h3 {
          margin: 0 0 12px;
          color: #155363;
          font-size: clamp(17px, 1.55vw, 21px);
          font-weight: 700;
          line-height: 1.35;
        }

        .cycling-home__intro-feature p {
          max-width: 440px;
          margin: 0;
          color: #5d605e;
          font-size: 15px;
          line-height: 1.7;
        }

        .cycling-home__eyebrow--dark {
          color: #a66f1d;
        }

        .cycling-home__section-heading h2,
        .cycling-home__about-heading h2,
        .cycling-home__faq h2 {
          margin: 0;
          color: var(--home-ink);
          font-family: var(--home-display);
          font-size: clamp(34px, 4.5vw, 64px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .cycling-home__section {
          padding: clamp(76px, 8vw, 124px) 0;
        }

        .cycling-home__section--sand {
          background: var(--home-sand);
        }

        .cycling-home__section-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 35px;
          margin-bottom: clamp(30px, 4vw, 52px);
          padding-bottom: 25px;
          border-bottom: 1px solid var(--home-line);
        }

        .cycling-home__section-heading > p {
          max-width: 44ch;
          margin: 0 0 3px;
          color: var(--home-muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        /* SHARED IMAGE CARD DESIGN */

        .cycling-home__style-grid,
        .cycling-home__destination-grid,
        .cycling-home__guide-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .cycling-home__style-card,
        .cycling-home__destination-card,
        .cycling-home__guide-card {
          display: flex;
          min-width: 0;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid #e9e4da;
          border-radius: 16px;
          background: #fff;
          box-shadow: 0 3px 12px rgba(34, 39, 31, .045);
          transition: transform .25s ease, box-shadow .25s ease;
        }

        .cycling-home__style-card:hover,
        .cycling-home__destination-card:hover,
        .cycling-home__guide-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .cycling-home__style-image,
        .cycling-home__destination-image,
        .cycling-home__guide-image {
          position: relative;
          display: block;
          height: 235px;
          flex-shrink: 0;
          overflow: hidden;
          background: #d8d4ca;
        }

        .cycling-home__style-image::after,
        .cycling-home__destination-image::after,
        .cycling-home__guide-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .32));
          content: "";
          pointer-events: none;
        }

        .cycling-home__style-image img,
        .cycling-home__destination-image img,
        .cycling-home__guide-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .cycling-home__style-card:hover img,
        .cycling-home__destination-card:hover img,
        .cycling-home__guide-card:hover img {
          transform: scale(1.055);
        }

        .cycling-home__style-image > span,
        .cycling-home__destination-image > span {
          position: absolute;
          z-index: 1;
          bottom: 15px;
          left: 15px;
          max-width: calc(100% - 30px);
          padding: 8px 12px;
          border: 1px solid rgba(255,255,255,.25);
          border-radius: 4px;
          background: rgba(35, 57, 43, .92);
          color: #fff;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .cycling-home__style-content,
        .cycling-home__destination-card > div,
        .cycling-home__guide-card > div {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 23px 24px 25px;
        }


        .cycling-home__style-content h3,
        .cycling-home__destination-card h3,
        .cycling-home__guide-card h3 {
          margin: 0 0 12px;
          color: var(--home-ink);
          font-size: 21px;
          font-weight: 700;
          letter-spacing: -.025em;
          line-height: 1.25;
        }

        .cycling-home__style-content h3 a,
        .cycling-home__destination-card h3 a,
        .cycling-home__guide-card h3 a {
          color: inherit;
          text-decoration: none;
        }

        .cycling-home__style-content p,
        .cycling-home__destination-card p,
        .cycling-home__guide-card p {
          flex: 1;
          margin: 0 0 20px;
          color: var(--home-muted);
          font-size: 14px;
          line-height: 1.75;
        }

        .cycling-home__text-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-top: auto;
          color: #9a681f;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .07em;
          text-decoration: none;
          text-transform: uppercase;
          transition: color .2s ease, gap .2s ease;
        }

        .cycling-home__text-link:hover {
          gap: 13px;
          color: var(--home-green);
        }

        .cycling-home__guide-card > div > span {
          display: block;
          margin-bottom: 11px;
          color: #a56c17;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .14em;
        }

        .cycling-home__center-action {
          display: flex;
          justify-content: center;
          margin-top: 35px;
        }

        /* TOUR CARDS */

        .cycling-home__tour-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .cycling-home__tour-card {
          display: flex;
          min-width: 0;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid #e9e4da;
          border-radius: 16px;
          background: #fff;
          box-shadow: 0 3px 12px rgba(34, 39, 31, .045);
          transition: transform .25s ease, box-shadow .25s ease;
        }

        .cycling-home__tour-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(34, 39, 31, .11);
        }

        .cycling-home__tour-image {
          position: relative;
          display: block;
          height: 235px;
          min-height: 235px;
          overflow: hidden;
          background: #e5e0d5;
          text-decoration: none;
        }

        .cycling-home__tour-image::after {
          position: absolute;
          inset: 45% 0 0;
          background: linear-gradient(180deg, transparent, rgba(16, 28, 20, .36));
          content: "";
          pointer-events: none;
        }

        .cycling-home__tour-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .55s ease;
        }

        .cycling-home__tour-card:hover .cycling-home__tour-image img {
          transform: scale(1.055);
        }

        .cycling-home__tour-badge {
          position: absolute;
          z-index: 2;
          top: 14px;
          left: 14px;
          max-width: calc(100% - 125px);
          padding: 8px 12px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.65);
          border-radius: 4px;
          background: #fff;
          color: #29382d;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .06em;
          line-height: 1.3;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .cycling-home__tour-local {
          position: absolute;
          z-index: 2;
          top: 14px;
          right: 14px;
          padding: 8px 11px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 4px;
          background: rgba(36, 59, 44, .94);
          color: #fff;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .07em;
          text-transform: uppercase;
        }

        .cycling-home__tour-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 21px 0;
        }

        .cycling-home__tour-content h3 {
          min-height: 0;
          margin: 0 0 10px;
          color: #202a23;
          font-size: 20px;
          font-weight: 750;
          letter-spacing: -.035em;
          line-height: 1.3;
        }

        .cycling-home__tour-content h3 a {
          color: inherit;
          text-decoration: none;
        }

        .cycling-home__tour-content h3 a:hover {
          color: #a66f1d;
        }

        .cycling-home__tour-content > p {
          min-height: 0;
          margin: 0 0 17px;
          color: #687168;
          font-size: 1rem;
          font-weight: 400;
          line-height: 1.7;
        }

        .cycling-home__tour-included {
          display: flex;
          min-height: 36px;
          align-items: center;
          gap: 9px;
          margin: 0 0 17px;
          padding: 8px 11px;
          border: 1px solid #dce9df;
          border-radius: 5px;
          background: #f3f8f2;
          color: #315c3e;
          font-size: 12px;
          font-weight: 700;
          line-height: 1.4;
        }

        .cycling-home__tour-included svg {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          stroke: #3c7950;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .cycling-home__tour-bottom {
          display: flex;
          min-height: 108px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding: 16px 0;
          border-top: 1px solid #eeeae2;
        }

        .cycling-home__tour-info {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .cycling-home__tour-info-label {
          color: #9a8a72;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .cycling-home__tour-info strong {
          color: #294432;
          font-size: 17px;
          font-weight: 750;
          line-height: 1.25;
        }

        .cycling-home__tour-info-duration {
          color: #8a806f;
          font-size: 12px;
          line-height: 1.4;
        }

        .cycling-home__tour-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .cycling-home__tour-contact {
          display: flex;
          width: 42px;
          height: 44px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border: 1px solid #dce9df;
          border-radius: 7px;
          background: #f3f8f2;
          color: #39744d;
          text-decoration: none;
          transition: background .2s ease;
        }

        .cycling-home__tour-contact:hover {
          background: #e1eee2;
        }

        .cycling-home__tour-contact svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .cycling-home__tour-view {
          display: flex;
          min-width: 112px;
          min-height: 46px;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 6px;
          background: var(--home-green);
          color: #fff;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: background .2s ease, transform .2s ease;
        }

        .cycling-home__tour-view:hover {
          transform: translateY(-1px);
          background: #3b5943;
        }

        .cycling-home__tour-arrow {
          font-size: 17px;
          font-weight: 400;
        }

        /* ABOUT / REASON CARDS */

        .cycling-home__about {
          padding: 82px 0 78px;
          background: #263d30;
          color: #fff;
        }

        .cycling-home__about-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 40px;
        }

        .cycling-home__about-heading h2 {
          max-width: 680px;
          color: #fff;
        }

        .cycling-home__about-heading > p {
          max-width: 450px;
          margin: 0 0 4px;
          color: rgba(255,255,255,.78);
          font-size: 15px;
          line-height: 1.85;
        }

        .cycling-home__reason-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 40px;
        }

        .cycling-home__reason-card {
          min-width: 0;
          min-height: 235px;
          padding: 25px 23px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 12px;
          background: rgba(255,255,255,.075);
          box-shadow: 0 5px 18px rgba(0,0,0,.08);
          transition: transform .25s ease, background .25s ease;
        }

        .cycling-home__reason-card:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,.12);
        }

        .cycling-home__reason-card > span {
          display: block;
          margin-bottom: 25px;
          color: #e6bd79;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .16em;
        }

        .cycling-home__reason-card h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 19px;
          font-weight: 700;
          line-height: 1.3;
        }

        .cycling-home__reason-card p {
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .cycling-home__about-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          margin-top: 31px;
          padding-top: 25px;
          border-top: 1px solid rgba(255,255,255,.2);
        }

        .cycling-home__about-bottom p {
          max-width: 720px;
          margin: 0;
          color: rgba(255,255,255,.84);
          font-size: 14px;
          line-height: 1.7;
        }

        /* RIDER TRUST / LOCAL CYCLING NETWORK */

        .cycling-home__partners {
          padding: 58px 0;
          background: #f3f3f0;
        }

        .cycling-home__partners-layout {
          display: grid;
          grid-template-columns: minmax(330px, .92fr) minmax(0, 1.48fr);
          gap: 24px;
          align-items: stretch;
        }

        .cycling-home__partners-intro {
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-height: 540px;
          padding: clamp(32px, 4vw, 54px);
          border-radius: 22px;
          background: #10474b;
          color: #fff;
        }

        .cycling-home__partners-kicker {
          display: inline-flex;
          align-self: flex-start;
          margin-bottom: 34px;
          padding: 10px 18px;
          border-radius: 999px;
          background: #e99b32;
          color: #273b38;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: .02em;
        }

        .cycling-home__partners-intro h2 {
          max-width: 540px;
          margin: 0 0 22px;
          color: #fff;
          font-family: var(--home-serif);
          font-size: clamp(38px, 4.1vw, 62px);
          font-weight: 500;
          line-height: 1.08;
          letter-spacing: -.035em;
        }

        .cycling-home__partners-intro p {
          max-width: 510px;
          margin: 0;
          color: rgba(255,255,255,.84);
          font-size: clamp(16px, 1.35vw, 21px);
          line-height: 1.65;
        }

        .cycling-home__partners-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          grid-template-rows: repeat(2, minmax(170px, 1fr));
          overflow: hidden;
          border-top: 1px solid #d9dbd7;
          border-left: 1px solid #d9dbd7;
          background: #fff;
        }

        .cycling-home__partner-tile {
          display: flex;
          min-width: 0;
          align-items: center;
          justify-content: center;
          padding: 18px 10px;
          border-right: 1px solid #d9dbd7;
          border-bottom: 1px solid #d9dbd7;
          background: #fff;
          color: #24464a;
          text-align: center;
          text-decoration: none;
          transition: background .2s ease, color .2s ease;
        }

        .cycling-home__partner-tile:hover {
          background: #f7f5ef;
          color: #b75b27;
        }

        .cycling-home__partner-tile strong {
          color: currentColor;
          font-size: clamp(17px, 1.55vw, 25px);
          font-weight: 800;
          letter-spacing: .025em;
          line-height: 1.1;
          text-align: center;
        }

        .cycling-home__partner-tile--tripadvisor strong { color: #2f6b43; letter-spacing: -.04em; }
        .cycling-home__partner-tile--pinkbike strong { color: #222; font-size: clamp(18px, 1.8vw, 29px); font-style: italic; letter-spacing: -.07em; }
        .cycling-home__partner-tile--lonelyplanet strong { color: #25529b; font-family: Georgia, serif; font-weight: 700; letter-spacing: -.075em; }
        .cycling-home__partner-tile--kayak strong { color: #1769aa; font-size: clamp(21px, 2vw, 31px); font-weight: 900; letter-spacing: -.075em; }
        .cycling-home__partner-tile--nomadicmatt strong { color: #30352e; font-family: Georgia, serif; letter-spacing: -.06em; }
        .cycling-home__partner-tile--radavist strong { color: #222; font-family: Georgia, serif; font-weight: 700; letter-spacing: -.06em; }
        .cycling-home__partner-tile--rockshox strong { color: #e55c2e; font-style: italic; letter-spacing: -.055em; }
        .cycling-home__partner-tile--scott strong { color: #1d292c; font-size: clamp(21px, 2vw, 31px); font-weight: 900; letter-spacing: .13em; }
        .cycling-home__partner-tile--shimano strong { color: #075ca9; font-size: clamp(18px, 1.8vw, 29px); font-style: italic; letter-spacing: -.05em; }
        .cycling-home__partner-tile--sram strong { color: #cb2727; font-size: clamp(22px, 2vw, 31px); font-weight: 900; letter-spacing: .12em; }

        .cycling-home__partner-tile:hover strong {
          filter: brightness(.86);
        }

        /* GALLERY */

        .cycling-home__gallery {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          grid-auto-rows: 180px;
          gap: 12px;
        }

        .cycling-home__gallery-item {
          display: block;
          overflow: hidden;
          border-radius: 8px;
          background: #ddd8cc;
        }

        .cycling-home__gallery-item img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .45s ease;
        }

        .cycling-home__gallery-item:hover img {
          transform: scale(1.05);
        }

        .cycling-home__gallery-item--1,
        .cycling-home__gallery-item--4 {
          grid-row: span 2;
        }

        /* FAQ */

        .cycling-home__faq {
          padding: 80px 0;
          background: #f2eee5;
        }

        .cycling-home__faq-grid {
          display: grid;
          grid-template-columns: minmax(0, .75fr) minmax(0, 1.25fr);
          gap: clamp(35px, 8vw, 110px);
          align-items: start;
        }

        .cycling-home__faq-grid > div:first-child > p:not(.cycling-home__eyebrow) {
          max-width: 400px;
          color: var(--home-muted);
          font-size: 15px;
          line-height: 1.8;
        }

        .cycling-home__faq-grid .cycling-home__text-link {
          margin-top: 10px;
        }

        .cycling-home__faq-list details {
          border-bottom: 1px solid #dcd5c7;
        }

        .cycling-home__faq-list details:first-child {
          border-top: 1px solid #dcd5c7;
        }

        .cycling-home__faq-list summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 18px 0;
          color: #292e27;
          cursor: pointer;
          font-size: 15px;
          font-weight: 700;
          list-style: none;
        }

        .cycling-home__faq-list summary::-webkit-details-marker {
          display: none;
        }

        .cycling-home__faq-list summary span {
          color: #b47b25;
          font-size: 21px;
          font-weight: 400;
        }

        .cycling-home__faq-list details p {
          margin: 0;
          padding: 0 30px 19px 0;
          color: var(--home-muted);
          font-size: 14px;
          line-height: 1.8;
        }

        /* FINAL CTA */

        .cycling-home__cta {
          position: relative;
          display: flex;
          min-height: 440px;
          align-items: center;
          overflow: hidden;
          background: #24352b;
          color: #fff;
        }

        .cycling-home__cta > img,
        .cycling-home__cta-shade {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .cycling-home__cta > img {
          object-fit: cover;
        }

        .cycling-home__cta-shade {
          background: linear-gradient(90deg, rgba(12, 25, 19, .89), rgba(12, 25, 19, .62) 66%, rgba(12, 25, 19, .38));
        }

        .cycling-home__cta-content {
          position: relative;
          z-index: 1;
          padding-top: 75px;
          padding-bottom: 75px;
        }

        .cycling-home__cta h2 {
          max-width: 700px;
          margin: 0 0 16px;
          color: #fff;
          font-family: var(--home-display);
          font-size: clamp(38px, 6vw, 76px);
          font-weight: 600;
          letter-spacing: -.04em;
          line-height: 1.04;
        }

        .cycling-home__cta-content > p:not(.cycling-home__eyebrow) {
          max-width: 650px;
          margin: 0;
          color: rgba(255,255,255,.85);
          font-size: 15px;
          line-height: 1.8;
        }

        .cycling-home__ride-nav {
          background: #19392d;
          color: #fff;
        }

        .cycling-home__ride-nav-inner {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }

        .cycling-home__ride-nav a {
          display: flex;
          min-height: 68px;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 14px clamp(10px, 2vw, 28px);
          border-inline-start: 1px solid rgba(255, 255, 255, .18);
          color: inherit;
          font-size: 1rem;
          font-weight: 700;
          text-decoration: none;
        }

        .cycling-home__ride-nav a:last-child {
          border-inline-end: 1px solid rgba(255, 255, 255, .18);
        }

        .cycling-home__ride-nav a:hover {
          background: #2a4a3d;
        }

        .cycling-home__ride-nav a span {
          color: #e6bd79;
        }

        .cycling-home__section[id] {
          scroll-margin-top: 96px;
        }

        .cycling-home :is(a, summary):focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        .cycling-home__tour-image:focus-visible {
          outline-offset: -4px;
          color: white;
        }

        .cycling-home__tour-bottom {
          flex-wrap: wrap;
        }

        .cycling-home__faq-list details[open] summary span {
          transform: rotate(45deg);
        }

        @media (prefers-reduced-motion: reduce) {
          .cycling-home :is(a, article, img) {
            transition: none;
            transform: none;
          }
        }

        /* RESPONSIVE */

        @media (max-width: 1000px) {
          .cycling-home__partners-layout {
            grid-template-columns: minmax(0, 1fr);
          }

          .cycling-home__partners-intro {
            min-height: 0;
          }

          .cycling-home__partners-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            grid-template-rows: auto;
          }

          .cycling-home__partner-tile {
            min-height: 128px;
          }

          .cycling-home__intro-layout {
            grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr);
            gap: 25px;
          }

          .cycling-home__intro-feature {
            grid-template-columns: 38px minmax(0, 1fr);
            gap: 15px;
            padding-left: 22px;
          }

          .cycling-home__intro-feature p {
            font-size: 14px;
          }

          .cycling-home__style-grid,
          .cycling-home__destination-grid,
          .cycling-home__tour-grid,
          .cycling-home__guide-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cycling-home__reason-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cycling-home__section-heading,
          .cycling-home__about-heading {
            align-items: start;
            flex-direction: column;
          }

          .cycling-home__section-heading > p,
          .cycling-home__about-heading > p {
            max-width: 680px;
          }

          .cycling-home__tour-image,
          .cycling-home__style-image,
          .cycling-home__destination-image {
            height: 225px;
          }
        }

        @media (max-width: 680px) {
          .cycling-home__partners {
            padding: 30px 0;
          }

          .cycling-home__partners-intro {
            padding: 28px 24px;
            border-radius: 16px;
          }

          .cycling-home__partners-kicker {
            margin-bottom: 24px;
          }

          .cycling-home__partners-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cycling-home__partner-tile {
            min-height: 104px;
          }

          .cycling-home__hero {
            min-height: min(690px, max(500px, 79svh));
          }

          .cycling-home__hero-image {
            object-position: 56% center;
          }

          .cycling-home__hero-shade {
            background: linear-gradient(0deg, rgba(12, 25, 19, .92), rgba(12, 25, 19, .73) 45%, rgba(12, 25, 19, .12) 92%);
          }

          .cycling-home__ride-nav-inner {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cycling-home__ride-nav a {
            min-height: 54px;
            border: 0;
            border-bottom: 1px solid rgba(255, 255, 255, .18);
          }

          .cycling-home__ride-nav a:nth-child(even) {
            border-inline-start: 1px solid rgba(255, 255, 255, .18);
          }

          .cycling-home__ride-nav a:last-child {
            border-inline-end: 0;
          }

          .cycling-home__hero-content {
            transform: none;
            padding-top: 126px;
            padding-bottom: 45px;
          }

          .cycling-home__hero-content > .cycling-home__hero-description {
            min-height: 0;
          }

          .cycling-home__hero-controls {
            flex-wrap: wrap;
            gap: 6px;
            margin-top: 24px;
          }

          .cycling-home__hero-arrow {
            width: 34px;
            min-height: 34px;
            flex-basis: 34px;
          }

          .cycling-home__hero-dot {
            min-height: 34px;
            padding: 0 9px;
            font-size: 10px;
          }

          .cycling-home__hero h1 {
            font-size: clamp(42px, 11vw, 68px);
          }


          .cycling-home__intro {
            padding: 55px 0 60px;
          }

          .cycling-home__intro-layout,
          .cycling-home__faq-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .cycling-home__intro-image {
            height: 270px;
            border-radius: 12px;
          }

          .cycling-home__intro-story {
            padding-top: 21px;
          }

          .cycling-home__intro-features {
            border-left: 0;
          }

          .cycling-home__intro-feature {
            grid-template-columns: 40px minmax(0, 1fr);
            gap: 15px;
            padding: 22px 0;
            border-top: 1px solid #dedfdb;
            border-bottom: 0;
          }

          .cycling-home__intro-icon {
            width: 36px;
            height: 36px;
          }

          .cycling-home__intro-icon svg {
            width: 30px;
            height: 30px;
          }

          .cycling-home__intro-feature p {
            font-size: 14px;
          }

          .cycling-home__section {
            padding: 58px 0 64px;
          }

          .cycling-home__section-heading {
            gap: 15px;
            margin-bottom: 25px;
          }

          .cycling-home__style-grid,
          .cycling-home__destination-grid,
          .cycling-home__tour-grid,
          .cycling-home__guide-grid,
          .cycling-home__reason-grid {
            grid-template-columns: 1fr;
          }

          .cycling-home__style-image,
          .cycling-home__destination-image,
          .cycling-home__guide-image {
            height: 225px;
          }

          .cycling-home__style-content,
          .cycling-home__destination-card > div,
          .cycling-home__guide-card > div {
            padding: 21px 20px 23px;
          }

          .cycling-home__tour-image {
            height: 245px;
            min-height: 245px;
          }

          .cycling-home__tour-content {
            padding: 19px 18px 0;
          }

          .cycling-home__tour-content h3 {
            font-size: 20px;
          }


          .cycling-home__tour-bottom {
            min-height: 100px;
            gap: 8px;
          }

          .cycling-home__tour-actions {
            gap: 7px;
          }

          .cycling-home__tour-view {
            min-width: 105px;
            padding: 10px 12px;
          }

          .cycling-home__reason-card {
            min-height: 0;
          }

          .cycling-home__about {
            padding: 60px 0;
          }

          .cycling-home__about-bottom {
            align-items: start;
            flex-direction: column;
          }

          .cycling-home__gallery {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-auto-rows: 145px;
            gap: 8px;
          }

          .cycling-home__gallery-item--1,
          .cycling-home__gallery-item--4 {
            grid-row: span 1;
          }

          .cycling-home__faq {
            padding: 60px 0;
          }

          .cycling-home__cta {
            min-height: 430px;
          }

          .cycling-home__cta-content {
            padding-top: 65px;
            padding-bottom: 65px;
          }
        }
      `}</style>
    </main>
  );
}
