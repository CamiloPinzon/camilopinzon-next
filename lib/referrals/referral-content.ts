/**
 * Contenido de la página del programa de referidos (/[lang]/referidos).
 * Condiciones aprobadas por Camilo el 2026-12-23 (R1 a R8, tarea 5.9 de negocio).
 * La comisión es el 10 % del precio de lista: si cambia un precio en `t.services.items`,
 * actualiza aquí su comisión.
 */
import type { PackageSlug } from "@/lib/packages/package-content";

export type ReferralLang = "en" | "es";

export interface ReferralContent {
  metaTitle: string;
  metaDescription: string;
  backLink: string;
  title: string;
  lead: string;
  commissionsTitle: string;
  /** Comisión por paquete; el nombre del paquete sale de `t.services.items` */
  commissions: { slug: PackageSlug; amount: string }[];
  commissionsNote: string;
  stepsTitle: string;
  steps: string[];
  rulesTitle: string;
  rules: string[];
  faqTitle: string;
  faq: { question: string; answer: string }[];
  closingTitle: string;
  closingText: string;
  cta: string;
  ctaAria: string;
  whatsappMessage: string;
}

const REFERRAL_CONTENT: Record<ReferralLang, ReferralContent> = {
  es: {
    metaTitle: "Programa de referidos: gana el 10 % por recomendarnos",
    metaDescription:
      "Recomienda un negocio que necesite página, tienda o automatización de WhatsApp. Si contrata, te pagamos el 10 % del valor del paquete.",
    backLink: "← Volver al inicio",
    title: "Recomiéndanos y gana el 10 %",
    lead: "Si conoces un negocio que necesita página web, tienda en línea o automatización de WhatsApp, preséntanoslo. Si contrata, te pagamos el 10 % del valor del paquete.",
    commissionsTitle: "Cuánto ganas",
    commissions: [
      { slug: "arranque", amount: "240.000 COP" },
      { slug: "tienda", amount: "790.000 COP" },
      { slug: "automatizacion-whatsapp", amount: "180.000 COP" },
    ],
    commissionsNote:
      "El negocio paga el mismo precio publicado. La comisión sale de lo que cobramos nosotros.",
    stepsTitle: "Cómo funciona",
    steps: [
      "Antes de que el negocio firme, escríbenos por WhatsApp con su nombre. También vale que el negocio nos diga que tú lo mandaste.",
      "Hablamos con el negocio y le hacemos el diagnóstico gratis.",
      "Si contrata y paga el proyecto completo, te pagamos la comisión dentro de los 10 días hábiles siguientes.",
    ],
    rulesTitle: "Condiciones",
    rules: [
      "Cuentan Arranque, Tienda y Automatización de WhatsApp. El Plan Cuidado, las horas extra y los proyectos siguientes del mismo cliente no pagan comisión.",
      "Pagamos una comisión por cada negocio nuevo. No hay límite de referidos.",
      "Si dos personas nos recomiendan el mismo negocio, cuenta la primera que nos escribió. Si el negocio ya estaba hablando con nosotros, no cuenta.",
      "Si el cliente no paga el 70 % final, o le devolvemos el anticipo por la garantía, no hay comisión.",
      "Puede recomendar cualquier persona, también nuestros clientes. No aplica para tu propio negocio ni para las agencias que trabajan con nosotros en marca blanca.",
      "Pagamos en pesos colombianos por transferencia, Nequi o Daviplata, a una cuenta a tu nombre. Te pedimos tu nombre completo y tu cédula para nuestros registros.",
      "Podemos cambiar o terminar el programa. Los referidos que ya registraste se pagan con las condiciones que tenían cuando los registraste.",
    ],
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        question: "¿Tengo que ser cliente para recomendar?",
        answer: "No. Cualquier persona puede recomendarnos un negocio.",
      },
      {
        question: "¿Puedo recomendar más de un negocio?",
        answer:
          "Sí. No hay límite: ganas una comisión por cada negocio nuevo que contrate.",
      },
      {
        question: "¿El negocio paga más por venir recomendado?",
        answer:
          "No. Paga el mismo precio que aparece en la página de cada paquete.",
      },
    ],
    closingTitle: "¿Conoces un negocio que nos necesite?",
    closingText:
      "Escríbenos por WhatsApp con el nombre del negocio y cómo contactarlo.",
    cta: "Recomendar un negocio",
    ctaAria: "Recomiéndanos un negocio por WhatsApp",
    whatsappMessage: "Hola, quiero recomendarles un negocio.",
  },
  en: {
    metaTitle: "Referral program: earn 10% for recommending us",
    metaDescription:
      "Recommend a business that needs a website, an online store or WhatsApp automation. If they sign up, we pay you 10% of the package price.",
    backLink: "← Back to home",
    title: "Recommend us and earn 10%",
    lead: "If you know a business that needs a website, an online store or WhatsApp automation, introduce us. If they sign up, we pay you 10% of the package price.",
    commissionsTitle: "What you earn",
    commissions: [
      { slug: "arranque", amount: "COP 240,000" },
      { slug: "tienda", amount: "COP 790,000" },
      { slug: "automatizacion-whatsapp", amount: "COP 180,000" },
    ],
    commissionsNote:
      "The business pays the same published price. Your commission comes out of what we charge.",
    stepsTitle: "How it works",
    steps: [
      "Before the business signs, message us on WhatsApp with its name. It also counts if the business tells us you sent them.",
      "We talk to the business and give them the free assessment.",
      "If they sign up and pay for the whole project, we pay your commission within the next 10 business days.",
    ],
    rulesTitle: "Terms",
    rules: [
      "Starter, Store and WhatsApp automation count. The Care Plan, extra hours and later projects from the same client don't earn a commission.",
      "We pay one commission per new business. There's no limit on referrals.",
      "If two people recommend the same business, the first one to message us gets it. If the business was already talking to us, it doesn't count.",
      "If the client doesn't pay the final 70%, or we refund their deposit under the guarantee, there's no commission.",
      "Anyone can recommend us, including our clients. It doesn't apply to your own business or to agencies working with us under white label.",
      "We pay in Colombian pesos by bank transfer, Nequi or Daviplata, to an account in your name. We ask for your full name and ID number for our records.",
      "We may change or end the program. Referrals you've already registered are paid under the terms in place when you registered them.",
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      {
        question: "Do I have to be a client to recommend someone?",
        answer: "No. Anyone can recommend a business to us.",
      },
      {
        question: "Can I recommend more than one business?",
        answer:
          "Yes. There's no limit: you earn a commission for every new business that signs up.",
      },
      {
        question: "Does the business pay more for being referred?",
        answer: "No. They pay the same price shown on each package page.",
      },
    ],
    closingTitle: "Know a business that needs us?",
    closingText:
      "Message us on WhatsApp with the business name and how to reach them.",
    cta: "Recommend a business",
    ctaAria: "Recommend a business to us on WhatsApp",
    whatsappMessage: "Hi, I'd like to recommend a business to you.",
  },
};

export function getReferralContent(lang: string): ReferralContent {
  return REFERRAL_CONTENT[lang === "es" ? "es" : "en"];
}
