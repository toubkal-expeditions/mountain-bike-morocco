import type { Metadata } from "next";
import "../spanish-pages.css";

export const metadata: Metadata = {
  title: "Política de privacidad | Mountain Bike Morocco",
  description: "Información sobre los datos personales que se recopilan al contactar con Mountain Bike Morocco y cómo se utilizan.",
  alternates: { canonical: "/es/privacy-policy" },
};

export default function SpanishPrivacyPolicyPage() {
  return <main className="es-landing"><header className="es-landing__heading"><p className="es-landing__eyebrow">INFORMACIÓN LEGAL</p><h1>Política de privacidad</h1><p>Esta página explica cómo tratamos la información que compartes al consultar o planificar un viaje con Mountain Bike Morocco.</p></header><article className="es-article__content"><h2>Información que nos envías</h2><p>Cuando utilizas un formulario o contactas directamente con nosotros, podemos recibir tu nombre, dirección de correo electrónico, fechas previstas, tamaño del grupo, preferencias de ciclismo y el contenido de tu mensaje.</p><h2>Cómo utilizamos la información</h2><p>Utilizamos los datos que nos facilitas para responder a tu consulta, preparar una propuesta de viaje y comunicarnos contigo sobre los servicios que has solicitado. No vendemos tus datos personales.</p><h2>Conservación y seguridad</h2><p>Conservamos la información solo durante el tiempo necesario para gestionar la consulta o cumplir obligaciones aplicables. Aplicamos medidas razonables para protegerla frente a accesos no autorizados.</p><h2>Tus opciones</h2><p>Puedes pedirnos que actualicemos o eliminemos la información que nos hayas enviado, sujeto a las obligaciones legales que correspondan. Para cualquier consulta sobre privacidad, escríbenos a info@mountain-bike-morocco.com.</p></article></main>;
}
