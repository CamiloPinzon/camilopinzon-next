import { PRIVACY_CONTROLLER } from "@/lib/config/privacy";

export type PolicyBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export interface PolicySection {
  id: string;
  heading: string;
  blocks: PolicyBlock[];
}

export interface PolicyContent {
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  effective: string;
  version: string;
  sections: PolicySection[];
}

const { name, city, email, phone } = PRIVACY_CONTROLLER;

const es: PolicyContent = {
  metaTitle: "Política de tratamiento de datos personales",
  metaDescription:
    "Qué datos recogemos en camilopinzon.dev, para qué los usamos, con quién los compartimos y cómo puedes consultarlos, corregirlos o pedir que los borremos.",
  title: "Política de tratamiento de datos personales",
  intro:
    "Aquí explicamos qué datos tuyos recogemos en camilopinzon.dev y por WhatsApp, para qué los usamos y cómo puedes ejercer tus derechos. Seguimos la Ley 1581 de 2012 y el Decreto 1377 de 2013, hoy recogido en el Decreto 1074 de 2015.",
  effective: "Vigente desde el 20 de diciembre de 2026",
  version: "Versión",
  sections: [
    {
      id: "responsable",
      heading: "1. Quién es el responsable",
      blocks: [
        {
          type: "p",
          text: `${name}, persona natural, con domicilio en ${city}. Correo: ${email}. Teléfono y WhatsApp: ${phone}.`,
        },
        {
          type: "p",
          text: "En esta política, «nosotros» somos el responsable de tus datos y «tú» eres la persona a quien pertenecen. La ley te llama titular.",
        },
      ],
    },
    {
      id: "datos",
      heading: "2. Qué datos tratamos",
      blocks: [
        {
          type: "table",
          head: ["Dato", "Cuándo lo recogemos", "Para qué"],
          rows: [
            [
              "Nombre, correo, qué vendes, dónde vendes hoy y paquete de interés",
              "Cuando pides un diagnóstico en el formulario",
              "Responderte, preparar el diagnóstico y recomendarte un paquete",
            ],
            [
              "Número de WhatsApp (opcional)",
              "Si lo escribes en el formulario",
              "Responderte por ahí si lo prefieres",
            ],
            [
              "Tu número y lo que nos escribes",
              "Cuando nos escribes desde el botón de WhatsApp",
              "Responderte y cotizar",
            ],
            [
              "Correo",
              "Cuando te suscribes a las novedades del pie de página",
              "Enviarte las entradas nuevas del blog",
            ],
            [
              "Visitas, clics en el botón de WhatsApp y envíos del formulario",
              "Mientras navegas el sitio",
              "Saber qué páginas sirven y mejorarlas",
            ],
          ],
        },
        {
          type: "p",
          text: "Para medir las visitas usamos Vercel Analytics. No usa cookies de terceros: identifica la visita con un código generado a partir de la solicitud y lo descarta a las 24 horas. No lo usamos para saber quién eres.",
        },
        {
          type: "p",
          text: "El formulario y la suscripción usan Google reCAPTCHA para frenar el spam. Google puede recibir datos de tu navegador al cargarlo, según su propia política.",
        },
        {
          type: "p",
          text: "No pedimos datos sensibles (salud, origen étnico, creencias, vida sexual, datos biométricos) ni documentos de identidad. Por favor no los escribas en el formulario. Nuestro sitio no está dirigido a menores de 18 años.",
        },
      ],
    },
    {
      id: "finalidades",
      heading: "3. Para qué los usamos",
      blocks: [
        {
          type: "ul",
          items: [
            "Responder tu solicitud, preparar el diagnóstico y, si lo pides, cotizar.",
            "Enviarte un correo de confirmación de tu solicitud.",
            "Enviarte las novedades del blog, solo si te suscribes. Puedes darte de baja desde el enlace de cada correo.",
            "Medir cómo se usa el sitio para mejorarlo.",
            "Cumplir nuestras obligaciones legales, contables y tributarias si llegas a contratar.",
          ],
        },
        { type: "p", text: "No vendemos ni alquilamos tus datos." },
      ],
    },
    {
      id: "autorizacion",
      heading: "4. Cómo nos das tu autorización",
      blocks: [
        {
          type: "p",
          text: "Te pedimos la autorización antes de recoger tus datos o en el momento de hacerlo:",
        },
        {
          type: "ul",
          items: [
            "En el formulario, marcando la casilla de la política. Nunca viene marcada y sin ella no se envía.",
            "En la suscripción, con el aviso que hay debajo del campo del correo.",
            "Por WhatsApp, cuando nos escribes después de ver el enlace a esta política.",
          ],
        },
        {
          type: "p",
          text: "Tu silencio nunca cuenta como autorización. Con cada formulario guardamos la fecha y la versión de la política que aceptaste, como prueba.",
        },
      ],
    },
    {
      id: "derechos",
      heading: "5. Tus derechos",
      blocks: [
        {
          type: "ul",
          items: [
            "Conocer, actualizar y corregir tus datos.",
            "Pedirnos prueba de la autorización que nos diste.",
            "Preguntarnos cómo hemos usado tus datos.",
            "Revocar la autorización o pedir que borremos tus datos, salvo que una obligación legal o un contrato nos exija conservarlos.",
            "Consultar tus datos gratis al menos una vez al mes, y cada vez que cambiemos esta política de forma importante.",
            "Presentar quejas ante la Superintendencia de Industria y Comercio (SIC).",
          ],
        },
      ],
    },
    {
      id: "ejercer",
      heading: "6. Cómo ejercer tus derechos",
      blocks: [
        {
          type: "p",
          text: `Escríbenos a ${email} o por WhatsApp al ${phone}. Atiende tus solicitudes ${name}. Te podemos pedir que confirmes que eres tú.`,
        },
        {
          type: "p",
          text: "Consultas (saber qué datos tenemos o cómo los usamos): respondemos en máximo 10 días hábiles. Si necesitamos más tiempo, te avisamos antes con el motivo y una nueva fecha, que no pasará de 5 días hábiles más.",
        },
        {
          type: "p",
          text: "Reclamos (corregir, actualizar o borrar datos, revocar la autorización o avisarnos de un incumplimiento): cuéntanos tu nombre, qué pasó, qué pides y dónde quieres la respuesta. Si falta algo, te lo pedimos en los 5 días siguientes; si pasan 2 meses sin que lo completes, entendemos que desististe. Con el reclamo completo marcamos tus datos con «reclamo en trámite» en máximo 2 días hábiles y respondemos en máximo 15 días hábiles. Si necesitamos más tiempo, te avisamos con el motivo y una nueva fecha, de máximo 8 días hábiles más.",
        },
        {
          type: "p",
          text: "Quejas ante la SIC (www.sic.gov.co): solo después de hacer la consulta o el reclamo con nosotros. Así lo exige la ley.",
        },
      ],
    },
    {
      id: "terceros",
      heading: "7. Con quién compartimos tus datos",
      blocks: [
        {
          type: "p",
          text: "Cuatro proveedores nos ayudan a operar el sitio y tratan datos por cuenta nuestra, solo para lo que les pedimos:",
        },
        {
          type: "ul",
          items: [
            "Google (Firebase) guarda las solicitudes del formulario y las suscripciones.",
            "Resend envía los correos de confirmación y de novedades.",
            "Vercel aloja el sitio y mide las visitas.",
            "Google reCAPTCHA protege los formularios del spam.",
          ],
        },
        {
          type: "p",
          text: "Estos proveedores pueden guardar los datos fuera de Colombia, por ejemplo en Estados Unidos. Cada uno trabaja bajo sus propios términos de tratamiento de datos, que lo obligan a protegerlos y a usarlos solo para prestarnos el servicio. Si una autoridad nos pide datos con base en la ley, se los entregamos.",
        },
      ],
    },
    {
      id: "conservacion",
      heading: "8. Cuánto tiempo los guardamos",
      blocks: [
        {
          type: "ul",
          items: [
            "Solicitudes del formulario: 24 meses desde el último contacto.",
            "Suscripción a las novedades: hasta que te des de baja.",
            "Si contratas, lo que exijan las normas contables y tributarias.",
            "Prueba de tu autorización: mientras tratemos tus datos y el tiempo que la ley nos pida para demostrarla.",
          ],
        },
        { type: "p", text: "Pasado ese tiempo, los borramos." },
      ],
    },
    {
      id: "seguridad",
      heading: "9. Cómo cuidamos tus datos",
      blocks: [
        {
          type: "p",
          text: "El sitio usa conexión cifrada (https), las bases de datos solo las abre quien administra el sitio y los formularios llevan protección contra spam. Ningún sistema es infalible: si un incidente afecta tus datos, te avisamos y lo informamos a la SIC.",
        },
      ],
    },
    {
      id: "cambios",
      heading: "10. Cambios a esta política",
      blocks: [
        {
          type: "p",
          text: "Si cambia quién es el responsable o para qué usamos tus datos, te avisamos antes de aplicar el cambio. Si cambia la finalidad, te pedimos una nueva autorización. Los demás cambios los publicamos aquí con la fecha y la versión nuevas.",
        },
      ],
    },
  ],
};

const en: PolicyContent = {
  metaTitle: "Personal data policy",
  metaDescription:
    "What data we collect on camilopinzon.dev, what we use it for, who we share it with, and how you can see it, correct it or ask us to delete it.",
  title: "Personal data policy",
  intro:
    "This page explains what personal data we collect on camilopinzon.dev and over WhatsApp, what we use it for, and how you can exercise your rights. It follows Colombian Law 1581 of 2012 and Decree 1377 of 2013, now part of Decree 1074 of 2015. If this English version differs from the Spanish one, the Spanish version applies.",
  effective: "Effective from December 20, 2026",
  version: "Version",
  sections: [
    {
      id: "responsable",
      heading: "1. Who is responsible",
      blocks: [
        {
          type: "p",
          text: `${name}, an individual based in ${city}. Email: ${email}. Phone and WhatsApp: ${phone}.`,
        },
        {
          type: "p",
          text: 'In this policy, "we" means the party responsible for your data and "you" means the person it belongs to. Colombian law calls you the data subject (titular).',
        },
      ],
    },
    {
      id: "datos",
      heading: "2. What data we handle",
      blocks: [
        {
          type: "table",
          head: ["Data", "When we collect it", "Why"],
          rows: [
            [
              "Name, email, what you sell, where you sell today and the package you're interested in",
              "When you request a diagnosis through the form",
              "To reply, prepare the diagnosis and recommend a package",
            ],
            [
              "WhatsApp number (optional)",
              "If you enter it in the form",
              "To reply there if you prefer",
            ],
            [
              "Your number and what you write to us",
              "When you message us from the WhatsApp button",
              "To reply and send quotes",
            ],
            [
              "Email",
              "When you subscribe to updates in the footer",
              "To send you new blog posts",
            ],
            [
              "Visits, clicks on the WhatsApp button and form submissions",
              "While you browse the site",
              "To see which pages are useful and improve them",
            ],
          ],
        },
        {
          type: "p",
          text: "We measure visits with Vercel Analytics. It doesn't use third-party cookies: it identifies a visit with a code generated from the request and discards it after 24 hours. We don't use it to find out who you are.",
        },
        {
          type: "p",
          text: "The form and the subscription use Google reCAPTCHA to block spam. Google may receive data from your browser when it loads, under its own policy.",
        },
        {
          type: "p",
          text: "We don't ask for sensitive data (health, ethnic origin, beliefs, sex life, biometrics) or ID documents. Please don't write them in the form. Our site is not aimed at people under 18.",
        },
      ],
    },
    {
      id: "finalidades",
      heading: "3. What we use it for",
      blocks: [
        {
          type: "ul",
          items: [
            "Replying to your request, preparing the diagnosis and, if you ask, sending a quote.",
            "Sending you a confirmation email for your request.",
            "Sending you blog updates, only if you subscribe. You can unsubscribe from the link in each email.",
            "Measuring how the site is used so we can improve it.",
            "Meeting our legal, accounting and tax obligations if you end up hiring us.",
          ],
        },
        { type: "p", text: "We don't sell or rent your data." },
      ],
    },
    {
      id: "autorizacion",
      heading: "4. How you give your consent",
      blocks: [
        {
          type: "p",
          text: "We ask for your consent before or when we collect your data:",
        },
        {
          type: "ul",
          items: [
            "In the form, by ticking the policy box. It is never pre-ticked and the form can't be sent without it.",
            "For the subscription, through the notice under the email field.",
            "On WhatsApp, when you message us after seeing the link to this policy.",
          ],
        },
        {
          type: "p",
          text: "Silence never counts as consent. With each form we store the date and the version of the policy you accepted, as proof.",
        },
      ],
    },
    {
      id: "derechos",
      heading: "5. Your rights",
      blocks: [
        {
          type: "ul",
          items: [
            "See, update and correct your data.",
            "Ask us for proof of the consent you gave.",
            "Ask us how we've used your data.",
            "Withdraw your consent or ask us to delete your data, unless a legal or contractual duty requires us to keep it.",
            "Check your data for free at least once a month, and each time we make an important change to this policy.",
            "File a complaint with Colombia's Superintendence of Industry and Commerce (SIC).",
          ],
        },
      ],
    },
    {
      id: "ejercer",
      heading: "6. How to exercise your rights",
      blocks: [
        {
          type: "p",
          text: `Write to ${email} or message us on WhatsApp at ${phone}. ${name} handles your requests. We may ask you to confirm it's really you.`,
        },
        {
          type: "p",
          text: "Queries (finding out what data we hold or how we use it): we reply within 10 business days. If we need more time, we'll tell you why before the deadline and give you a new date, no more than 5 business days later.",
        },
        {
          type: "p",
          text: 'Claims (correcting, updating or deleting data, withdrawing consent, or reporting that we haven\'t met our obligations): tell us your name, what happened, what you ask for and where you want the answer. If something is missing, we\'ll ask for it within 5 days; if 2 months pass without it, we\'ll consider the claim withdrawn. Once the claim is complete we mark your data "claim in progress" within 2 business days and reply within 15 business days. If we need more time, we\'ll tell you why and give you a new date, no more than 8 business days later.',
        },
        {
          type: "p",
          text: "Complaints to the SIC (www.sic.gov.co): only after making your query or claim with us first. The law requires that step.",
        },
      ],
    },
    {
      id: "terceros",
      heading: "7. Who we share your data with",
      blocks: [
        {
          type: "p",
          text: "Four providers help us run the site and handle data on our behalf, only for what we ask them to do:",
        },
        {
          type: "ul",
          items: [
            "Google (Firebase) stores form requests and subscriptions.",
            "Resend sends the confirmation and update emails.",
            "Vercel hosts the site and measures visits.",
            "Google reCAPTCHA protects the forms from spam.",
          ],
        },
        {
          type: "p",
          text: "These providers may store data outside Colombia, for example in the United States. Each one works under its own data processing terms, which require it to protect the data and use it only to provide us the service. If an authority requests data under the law, we provide it.",
        },
      ],
    },
    {
      id: "conservacion",
      heading: "8. How long we keep it",
      blocks: [
        {
          type: "ul",
          items: [
            "Form requests: 24 months from our last contact.",
            "Subscription to updates: until you unsubscribe.",
            "If you hire us: as long as accounting and tax rules require.",
            "Proof of your consent: while we handle your data and for as long as the law requires us to be able to show it.",
          ],
        },
        { type: "p", text: "After that, we delete it." },
      ],
    },
    {
      id: "seguridad",
      heading: "9. How we protect your data",
      blocks: [
        {
          type: "p",
          text: "The site uses an encrypted connection (https), only the site's administrator can open the databases, and the forms have spam protection. No system is perfect: if an incident affects your data, we'll let you know and report it to the SIC.",
        },
      ],
    },
    {
      id: "cambios",
      heading: "10. Changes to this policy",
      blocks: [
        {
          type: "p",
          text: "If the party responsible changes, or the purpose we use your data for changes, we'll tell you before the change takes effect. If the purpose changes, we'll ask for your consent again. Other changes are published here with a new date and version.",
        },
      ],
    },
  ],
};

export function getPrivacyContent(lang: string): PolicyContent {
  return lang === "es" ? es : en;
}
