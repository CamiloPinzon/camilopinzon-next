/**
 * Contenido de la página para agencias en marca blanca (/[lang]/agencias).
 * Los paquetes que se pueden revender (nombre, plazo, enlace) salen de `t.services.items`.
 * Los precios para agencias no se publican aquí: se envían por WhatsApp (decisión D8, 5.7).
 */
export type AgencyLang = "en" | "es";

export interface AgencyContent {
  metaTitle: string;
  metaDescription: string;
  backLink: string;
  title: string;
  lead: string;
  stepsTitle: string;
  steps: string[];
  packagesTitle: string;
  packagesNote: string;
  rulesTitle: string;
  rules: string[];
  guaranteeTitle: string;
  guarantee: string;
  faqTitle: string;
  faq: { question: string; answer: string }[];
  closingTitle: string;
  closingText: string;
  cta: string;
  ctaAria: string;
  whatsappMessage: string;
}

const AGENCY_CONTENT: Record<AgencyLang, AgencyContent> = {
  es: {
    metaTitle: "Desarrollo web en marca blanca para agencias",
    metaDescription:
      "Páginas, tiendas en línea y automatización de WhatsApp en español e inglés, para que tu agencia las venda con su marca y su precio.",
    backLink: "← Volver al inicio",
    title: "Desarrollo web en marca blanca para agencias",
    lead: "Tú le vendes a tu cliente con tu marca y tu precio. Nosotros hacemos la página, la tienda o la automatización de WhatsApp sin aparecer en el trabajo.",
    stepsTitle: "Cómo funciona",
    steps: [
      "Nos cuentas qué necesita tu cliente y elegimos juntos el paquete que le sirve.",
      "Tú le cotizas con tu precio. Nosotros te cobramos el precio para agencias: 30 % para empezar y 70 % contra entrega.",
      "Hacemos el trabajo en español e inglés. Tú hablas con tu cliente y nosotros hablamos contigo.",
      "Con el segundo pago lo publicamos en el dominio de tu cliente, y tú lo presentas como trabajo de tu agencia.",
    ],
    packagesTitle: "Qué puedes vender",
    packagesNote:
      "Los precios de esas páginas son los que paga un cliente directo. El de agencia es más bajo y te lo enviamos por WhatsApp.",
    rulesTitle: "Las reglas",
    rules: [
      "Nos paga la agencia, no su cliente. Si tu cliente se demora en pagarte, el 70 % se paga igual al entregar.",
      "No ponemos nuestro nombre ni enlaces en el sitio que entregamos. Tampoco mostramos el proyecto en nuestro portafolio sin tu permiso por escrito.",
      "No hablamos con tu cliente, a menos que tú nos lo pidas.",
      "Durante 12 meses desde la entrega no le ofrecemos nada directo a tu cliente. Si nos busca por su cuenta, te lo remitimos.",
      "Alcance y plazos son los mismos que con un cliente directo. Cuentan desde que nos entregas todo el material.",
      "Dominio, hosting, pasarela de pagos y cuenta de Meta quedan a nombre de tu cliente. Tú puedes administrarlos.",
    ],
    guaranteeTitle: "Garantía",
    guarantee:
      "La garantía de la Tienda es para tu agencia: si en 15 días hábiles, contados desde que recibimos todo el material, la tienda no está cobrando con Wompi o Mercado Pago, te devolvemos el anticipo.",
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        question: "¿Mi cliente se va a enterar de que lo hicieron ustedes?",
        answer:
          "Solo si tú quieres. No aparecemos en el sitio y no hablamos con tu cliente si no nos lo pides.",
      },
      {
        question: "¿Cuánto gana mi agencia?",
        answer:
          "La diferencia entre lo que le cobras a tu cliente y nuestro precio para agencias. El precio final lo pones tú.",
      },
      {
        question: "¿Puedo revender el Plan Cuidado?",
        answer:
          "Sí. Se lo cobras tú a tu cliente cada mes y nosotros hacemos el mantenimiento. El mínimo es de 3 meses.",
      },
      {
        question: "¿Qué pasa si mi cliente pide algo que no está en el paquete?",
        answer:
          "Te lo cotizamos antes de hacerlo, y tú decides si se lo cobras a tu cliente.",
      },
    ],
    closingTitle: "¿Revisamos un primer proyecto?",
    closingText:
      "Escríbenos por WhatsApp. Te enviamos los precios para agencias y te decimos qué necesitamos para empezar.",
    cta: "Escríbenos por WhatsApp",
    ctaAria: "Escríbenos por WhatsApp para conocer los precios para agencias",
    whatsappMessage:
      "Hola, tengo una agencia y quiero conocer los precios de marca blanca.",
  },
  en: {
    metaTitle: "White-label web development for agencies",
    metaDescription:
      "Websites, online stores and WhatsApp automation in Spanish and English, built for your agency to sell under its own brand and price.",
    backLink: "← Back to home",
    title: "White-label web development for agencies",
    lead: "You sell to your client under your brand and at your price. We build the website, the store or the WhatsApp automation, and our name stays out of it.",
    stepsTitle: "How it works",
    steps: [
      "You tell us what your client needs, and we pick the right package together.",
      "You quote your client at your own price. We charge you the agency price: 30% to start and 70% on delivery.",
      "We build it in Spanish and English. You talk to your client, and we talk to you.",
      "Once the second payment is in, we publish it on your client's domain, and you present it as your agency's work.",
    ],
    packagesTitle: "What you can sell",
    packagesNote:
      "The prices on those pages are what a direct client pays. The agency price is lower, and we'll send it to you on WhatsApp.",
    rulesTitle: "The rules",
    rules: [
      "The agency pays us, not its client. If your client is late paying you, the 70% is still due on delivery.",
      "We don't put our name or any links on the site we deliver. We don't show the project in our portfolio without your written permission.",
      "We don't talk to your client unless you ask us to.",
      "For 12 months after delivery we don't offer your client anything directly. If they reach out to us on their own, we send them back to you.",
      "Scope and timelines are the same as for a direct client. They start once you've sent us all the material.",
      "The domain, hosting, payment gateway and Meta account stay in your client's name. You can manage them.",
    ],
    guaranteeTitle: "Guarantee",
    guarantee:
      "The Store guarantee goes to your agency: if the store isn't taking payments with Wompi or Mercado Pago within 15 business days of us receiving all the material, we refund your deposit.",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        question: "Will my client find out you built it?",
        answer:
          "Only if you want them to. We don't appear on the site, and we don't talk to your client unless you ask.",
      },
      {
        question: "How much does my agency make?",
        answer:
          "The difference between what you charge your client and our agency price. You set the final price.",
      },
      {
        question: "Can I resell the Care Plan?",
        answer:
          "Yes. You bill your client every month and we do the maintenance. The minimum is 3 months.",
      },
      {
        question: "What if my client asks for something outside the package?",
        answer:
          "We quote it before doing it, and you decide whether to charge your client for it.",
      },
    ],
    closingTitle: "Shall we look at a first project?",
    closingText:
      "Message us on WhatsApp. We'll send you the agency prices and tell you what we need to get started.",
    cta: "Message us on WhatsApp",
    ctaAria: "Message us on WhatsApp to get the agency prices",
    whatsappMessage:
      "Hi, I run an agency and I'd like to know your white-label prices.",
  },
};

export function getAgencyContent(lang: string): AgencyContent {
  return AGENCY_CONTENT[lang === "es" ? "es" : "en"];
}
