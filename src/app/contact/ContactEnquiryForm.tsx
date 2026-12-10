"use client";

import { FormEvent, useState } from "react";

type ContactEnquiryFormProps = {
  tourName?: string;
  eventName?: string;
  destination?: string;
  cyclingType?: string;
  fullWidth?: boolean;
  locale?: "en" | "es" | "it";
};

export default function ContactEnquiryForm({
  tourName = "",
  eventName = "",
  destination = "",
  cyclingType = "",
  fullWidth = false,
  locale = "en",
}: ContactEnquiryFormProps) {
  const isSpanish = locale === "es";
  const isItalian = locale === "it";
  const translate = (spanish: string, italian: string, english: string) => isSpanish ? spanish : isItalian ? italian : english;
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setFormMessage("");
    setIsSuccess(false);

    const form = event.currentTarget;
    const data = new FormData(form);

    const enquiry = {
      name: data.get("name"),
      email: data.get("email"),
      departureDate: data.get("departureDate"),
      cyclingType: data.get("cyclingType"),
      groupSize: data.get("groupSize"),
      destination: data.get("destination"),
      tour: data.get("tour"),
      message: data.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(enquiry),
      });

      const responseText = await response.text();

      let result: { error?: string; success?: boolean };

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error(
          translate("El servidor devolvió una respuesta no válida. Inténtalo de nuevo más tarde.", "Il server ha restituito una risposta non valida. Riprova più tardi.", "The server returned an invalid response. Please check the API route and server terminal.")
        );
      }

      if (!response.ok) {
        throw new Error(
          result.error ||
            translate(`Error del servidor (${response.status}). Inténtalo de nuevo.`, `Errore del server (${response.status}). Riprova.`, `Server error (${response.status}). Please try again.`)
        );
      }

      if (!result.success) {
        throw new Error(
          translate("El servidor no confirmó el envío de tu consulta.", "Il server non ha confermato l'invio della richiesta.", "The server did not confirm that your enquiry was sent.")
        );
      }

      setIsSuccess(true);
      setFormMessage(
        translate("¡Gracias! Tu consulta se ha enviado correctamente. Nuestro equipo se pondrá en contacto contigo pronto.", "Grazie! La richiesta è stata inviata. Il nostro team ti contatterà al più presto.", "Thank you! Your enquiry has been sent successfully. Our team will get back to you soon.")
      );

      form.reset();
    } catch (error) {
      setIsSuccess(false);
      setFormMessage(
        error instanceof Error
          ? error.message
          : translate("Se ha producido un error. Inténtalo de nuevo.", "Si è verificato un errore. Riprova.", "Something went wrong. Please try again.")
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const fieldStyle = {
    width: "100%",
    minHeight: "48px",
    border: "1px solid #d5d1c8",
    background: "#ffffff",
    padding: "12px 13px",
    borderRadius: "3px",
    font: "inherit",
    fontSize: "15px",
    color: "#20221d",
    boxSizing: "border-box" as const,
  };

  const labelStyle = {
    display: "grid",
    gap: "8px",
    fontSize: "13px",
    fontWeight: 650,
    color: "#34362f",
  };

  return (
    <form
      className={`contact-enquiry-form${
        fullWidth ? " contact-enquiry-form--wide" : ""
      }`}
      onSubmit={handleSubmit}
    >
      <div className="contact-enquiry-form__heading">
        <p className="cl-eyebrow cl-eyebrow--dark">
          {translate("PLANIFICA TU AVENTURA EN MARRUECOS", "PIANIFICA LA TUA AVVENTURA IN MAROCCO", "PLAN YOUR MOROCCO ADVENTURE")}
        </p>

        <h3>{translate("Diseñemos una ruta para recordar.", "Progettiamo un viaggio da ricordare.", "Let’s create a ride worth remembering.")}</h3>

        <p>
          {translate("Completa los campos obligatorios para que podamos empezar a planificar tu experiencia.", "Compila i campi obbligatori per aiutarci a pianificare la tua esperienza.", "Please complete the required fields below so we can start planning your experience.")}
        </p>
      </div>

      <div className="contact-enquiry-form__grid">
        <label style={labelStyle}>
          {translate("Nombre completo *", "Nome e cognome *", "Full name *")}
          <input
            style={fieldStyle}
            type="text"
            name="name"
            autoComplete="name"
            placeholder={translate("Tu nombre completo", "Il tuo nome e cognome", "Your full name")}
            maxLength={120}
            required
          />
        </label>

        <label style={labelStyle}>
          {translate("Correo electrónico *", "Indirizzo email *", "Email address *")}
          <input
            style={fieldStyle}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            maxLength={254}
            required
          />
        </label>

        <label style={labelStyle}>
          {translate("Fecha de salida", "Data di partenza", "Departure date")}
          <input
            style={fieldStyle}
            type="date"
            name="departureDate"
          />
        </label>

        <label style={labelStyle}>
          {translate("Modalidad ciclista *", "Tipo di ciclismo *", "Cycling style *")}
          <select
            style={fieldStyle}
            name="cyclingType"
            defaultValue={cyclingType}
            required
          >
            <option value="" disabled>
              {translate("Selecciona una modalidad", "Seleziona uno stile", "Select a cycling style")}
            </option>
            <option value="Mountain Bike">{translate("Mountain bike", "Mountain bike", "Mountain Bike")}</option>
            <option value="E-MTB Tour">{translate("Ruta e-MTB", "Tour e-MTB", "E-MTB Tour")}</option>
            <option value="Gravel Cycling">{translate("Ciclismo gravel", "Ciclismo gravel", "Gravel Cycling")}</option>
            <option value="Road Cycling">{translate("Ciclismo de carretera", "Ciclismo su strada", "Road Cycling")}</option>
            <option value="Mixed Cycling Tour">{translate("Ruta ciclista mixta", "Tour ciclistico misto", "Mixed Cycling Tour")}</option>
            <option value="Not sure yet">{translate("Aún no lo sé", "Non ho ancora deciso", "Not sure yet")}</option>
          </select>
        </label>

        <label style={labelStyle}>
          {translate("Tamaño del grupo", "Dimensione del gruppo", "Group size")}
          <select
            style={fieldStyle}
            name="groupSize"
            defaultValue=""
          >
            <option value="">{translate("Selecciona el tamaño", "Seleziona il numero", "Select group size")}</option>
            <option value="1 rider">{translate("1 ciclista", "1 ciclista", "1 rider")}</option>
            <option value="2 riders">{translate("2 ciclistas", "2 ciclisti", "2 riders")}</option>
            <option value="3–4 riders">{translate("3–4 ciclistas", "3–4 ciclisti", "3–4 riders")}</option>
            <option value="5–8 riders">{translate("5–8 ciclistas", "5–8 ciclisti", "5–8 riders")}</option>
            <option value="9+ riders">{translate("9 o más ciclistas", "9 o più ciclisti", "9+ riders")}</option>
          </select>
        </label>

        <label style={labelStyle}>
          {translate("Destino preferido", "Destinazione preferita", "Preferred destination")}
          <input
            style={fieldStyle}
            type="text"
            name="destination"
            placeholder={translate("Por ejemplo: Atlas, Agafay o Sáhara", "Ad esempio: Atlante, Agafay o Sahara", "e.g. Atlas Mountains, Agafay, Sahara")}
            maxLength={150}
            defaultValue={destination}
          />
        </label>

        <label
          className="contact-enquiry-form__full"
          style={labelStyle}
        >
          {translate("Nombre de la ruta o evento (si lo sabes)", "Nome del tour o dell'evento (se noto)", "Tour or event name (if known)")}
          <input
            style={fieldStyle}
            type="text"
            name="tour"
            placeholder={translate("La ruta o el evento que has elegido", "Il tour o l'evento scelto", "Your selected tour or event")}
            maxLength={200}
            defaultValue={tourName || eventName}
          />
        </label>

        <label
          className="contact-enquiry-form__full"
          style={labelStyle}
        >
          {translate("Tu mensaje *", "Il tuo messaggio *", "Your message *")}
          <textarea
            style={{
              ...fieldStyle,
              minHeight: "140px",
              resize: "vertical",
            }}
            name="message"
            rows={5}
            maxLength={5000}
            required
            placeholder={translate("Cuéntanos tu experiencia, fechas preferidas, duración del viaje y cualquier pregunta.", "Raccontaci la tua esperienza, le date preferite, la durata del viaggio e le tue domande.", "Tell us about your riding experience, preferred dates, trip length, budget range or any questions.")}
          />
        </label>
      </div>

      <button
        className="contact-enquiry-form__submit"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting
          ? translate("Enviando tu consulta...", "Invio della richiesta...", "Sending your enquiry...")
          : translate("Enviar consulta", "Invia la richiesta", "Send booking enquiry")}
        <span aria-hidden="true"> ↗</span>
      </button>

      {formMessage ? (
        <p
          className="contact-enquiry-form__status"
          role="status"
          aria-live="polite"
          style={{
            color: isSuccess ? "#287343" : "#b42318",
          }}
        >
          {formMessage}
        </p>
      ) : null}

      <p className="contact-enquiry-form__privacy">
        {translate("Tu consulta se enviará de forma segura a nuestro equipo. Usaremos tus datos de contacto únicamente para responderte.", "La tua richiesta sarà inviata in modo sicuro al nostro team. Useremo i tuoi dati solo per rispondere.", "Your enquiry will be sent securely to our team. We will use your contact details only to respond to your trip enquiry.")}
      </p>

      <style>{`
        .contact-enquiry-form {
          width: 100%;
          max-width: 900px;
          margin: 0 auto;
          padding: 48px;
          background: #ffffff;
          border: 2px solid #d8d3c9;
          border-radius: 10px;
          box-shadow: 0 14px 38px rgba(0, 0, 0, 0.10);
          box-sizing: border-box;
        }

        .contact-enquiry-form--wide {
          max-width: none;
        }

        .contact-enquiry-form__heading .cl-eyebrow {
          color: #b99a62 !important;
          letter-spacing: 0.18em;
          font-size: 11px;
          font-weight: 750;
          margin-bottom: 14px;
        }

        .contact-enquiry-form__heading h3 {
  color: #C58A4A;
  font-size: clamp(27px, 3vw, 38px);
  line-height: 1.2;
  font-weight: 600;
  letter-spacing: -0.035em;
  margin: 0 0 13px;
}

.contact-enquiry-form__heading > p:last-child {
  color: #D49A61;
  font-size: 13px;
  line-height: 1.8;
  margin: 0;
}

        .contact-enquiry-form__grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px;
          margin-top: 30px;
        }

        .contact-enquiry-form__full {
          grid-column: 1 / -1;
        }

        .contact-enquiry-form__submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-height: 54px;
          margin-top: 30px;
          padding: 0 28px;
          border: 1px solid #20221d;
          border-radius: 3px;
          background: #20221d;
          color: #ffffff;
          font: inherit;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.04em;
          cursor: pointer;
          transition:
            background 0.2s ease,
            border-color 0.2s ease;
        }

        .contact-enquiry-form__submit:hover:not(:disabled) {
          background: #a8874d;
          border-color: #a8874d;
        }

        .contact-enquiry-form__submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .contact-enquiry-form__status {
          margin-top: 20px;
          font-size: 14px;
          line-height: 1.7;
        }

        .contact-enquiry-form__privacy {
          margin-top: 22px;
          color: #77766e;
          font-size: 12px;
          line-height: 1.8;
        }

        @media (max-width: 640px) {
          .contact-enquiry-form {
            padding: 28px 20px;
            border-radius: 8px;
          }

          .contact-enquiry-form__grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .contact-enquiry-form__full {
            grid-column: auto;
          }

          .contact-enquiry-form__submit {
            width: 100%;
          }
        }
      `}</style>
    </form>
  );
}
