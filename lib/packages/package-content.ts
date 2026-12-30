/**
 * Contenido largo de las páginas de paquete (/[lang]/servicios/[paquete]).
 * Nombre, precio, plazo y mensaje de WhatsApp salen de `t.services.items`.
 * Una página existe solo cuando su paquete tiene contenido aquí, en los dos idiomas.
 */
export type PackageSlug =
  | "arranque"
  | "sitio-corporativo"
  | "auditoria-seo-geo"
  | "ajustes-seo-geo"
  | "tienda"
  | "automatizacion-whatsapp"
  | "plan-cuidado"
  | "plan-visibilidad";

export type PackageLang = "en" | "es";

export interface PackageContent {
  metaTitle: string;
  metaDescription: string;
  /** Párrafos sobre el problema que resuelve el paquete */
  problem: string[];
  includes: string[];
  excludes: string[];
  /** Condiciones de pago, junto al precio */
  payment: string;
  /** Solo para los paquetes que tienen garantía */
  guarantee?: string;
  faq: { question: string; answer: string }[];
}

export const PACKAGE_CONTENT: Partial<
  Record<PackageSlug, Record<PackageLang, PackageContent>>
> = {
  arranque: {
    es: {
      metaTitle: "Arranque: una página web para que te encuentren",
      metaDescription:
        "Página en español e inglés con botón de WhatsApp, formulario o agenda, SEO y GEO de base y perfil de Google. 2.400.000 COP, lista en 7 días hábiles.",
      problem: [
        "Quien busca lo que haces en Google, o le pregunta a ChatGPT, no te encuentra. O ya tienes una página y casi nadie la visita.",
        "Arranque es una página corta y clara que muestra qué haces, dónde estás y cómo contactarte. Tú eliges qué hace su botón principal: que te escriban por WhatsApp con el mensaje ya listo, que te pidan una cotización o que agenden en tu calendario. Sirve para negocios que atienden con cita, como peluquerías o spas, y también para profesionales independientes, bandas y negocios de barrio.",
      ],
      includes: [
        "Una página con portada, tus servicios o productos, quiénes son, ubicación, preguntas frecuentes y contacto.",
        "Español e inglés, con un selector para cambiar de idioma.",
        "Diseño con tu logo y tus colores, que se ve bien en el celular.",
        "Los textos en los dos idiomas: los redactamos a partir de una conversación contigo y tú los apruebas.",
        "Un botón principal para lo que quieres que haga quien te visita: escribirte por WhatsApp con el mensaje ya escrito, pedirte una cotización con un formulario que te llega al correo o abrir la agenda que ya usas. Puedes tener dos.",
        "Si usas WhatsApp, catálogo de WhatsApp Business con hasta 20 productos o servicios, en el idioma que elijas.",
        "SEO de base, para que Google te encuentre: título y descripción de la página, datos estructurados de tu negocio (tu información en un formato que Google lee sin adivinar), buena velocidad en el celular y la página dada de alta en Google Search Console.",
        "GEO de base, para que asistentes de IA como ChatGPT puedan encontrarte y citarte: sus rastreadores de búsqueda pueden entrar, tus datos son los mismos en la página y en tu perfil de Google, y las preguntas frecuentes responden lo que de verdad te preguntan.",
        "Perfil de Google Business creado o corregido, para que aparezcas en Google Maps.",
        "Google Analytics, para ver las visitas y los clics o envíos del botón principal.",
        "Publicación en tu dominio (la dirección de tu página, como tunegocio.com) y política de tratamiento de datos.",
        "Dos rondas de ajustes antes de publicar.",
      ],
      excludes: [
        "Pagos en línea ni carrito. Para eso está la Tienda lista para vender.",
        "Más de una página. Si necesitas varias, mira el Sitio corporativo.",
        "Logo o identidad de marca.",
        "Fotos profesionales: usamos las que tengas.",
        "Publicidad en Google o Instagram.",
        "Mensajes automáticos por WhatsApp. Eso es el paquete de Automatización.",
        "Un sistema de reservas propio. Si quieres que agenden, enlazamos la agenda que ya usas.",
        "El seguimiento mensual de cómo te encuentran Google y los asistentes de IA. Eso es el Plan Visibilidad.",
        "Otros idiomas además de español e inglés.",
        "Cambios después de publicar. No los haces tú: los hacemos nosotros, dentro de las 2 horas al mes del Plan Cuidado o cotizados a 120.000 COP la hora.",
      ],
      payment:
        "Pagas 720.000 COP para empezar (30 %) y 1.680.000 COP contra entrega (70 %), antes de publicar. El Plan Cuidado es voluntario: 290.000 COP al mes, o 261.000 COP si lo contratas junto con la página. El Plan Visibilidad también: 590.000 COP al mes, o 531.000 COP junto con la página. Los dos son por mínimo 3 meses, desde el mes siguiente a la entrega. Precios finales, sin IVA.",
      faq: [
        {
          question: "¿Qué necesitan de mí para empezar?",
          answer:
            "El logo o el nombre del negocio, fotos, la lista de servicios con precios y un correo de Google para el perfil y Search Console. Según el botón que elijas, tu número de WhatsApp Business, el correo donde quieres recibir las cotizaciones o el enlace de tu agenda. El dominio lo compras tú y queda a tu nombre; si no sabes cómo, te guiamos.",
        },
        {
          question: "¿Qué es eso de GEO?",
          answer:
            "Es trabajar para que los asistentes de IA, como ChatGPT, Gemini o Perplexity, puedan leer tu página y citarla cuando alguien pregunta por un negocio como el tuyo. Google dice que, para su buscador, eso sigue siendo SEO bien hecho, así que la base es la misma. Lo que sumamos es dejar entrar a sus rastreadores y que tus datos coincidan en todas partes. Nadie puede garantizar que un asistente te recomiende.",
        },
        {
          question: "¿Desde cuándo cuentan los 7 días hábiles?",
          answer:
            "Desde el día hábil siguiente a que recibimos todo el material y el anticipo. Si durante el trabajo tardas más de 2 días hábiles en responder o aprobar algo, el plazo se corre los mismos días.",
        },
        {
          question: "¿Tengo que contratar el Plan Cuidado?",
          answer:
            "No, es voluntario. Es el mantenimiento mensual: vigilamos que la página esté en línea, hacemos copias de seguridad, la actualizamos y usamos hasta 2 horas al mes en tus cambios. Si lo contratas, es por mínimo 3 meses.",
        },
        {
          question: "¿La página queda a mi nombre?",
          answer:
            "El dominio, el hosting (el servicio que mantiene tu página en internet), el perfil de Google y las demás cuentas quedan a tu nombre y los pagas tú. Nosotros los configuramos. Si algún día nos vamos, siguen siendo tuyos.",
        },
      ],
    },
    en: {
      metaTitle: "Starter: a one-page website that gets you found",
      metaDescription:
        "A Spanish and English page with a WhatsApp button, a quote form or your booking link, basic SEO and GEO, and your Google profile. COP 2,400,000, in 7 business days.",
      problem: [
        "People who search Google for what you do, or ask ChatGPT, can't find you. Or you already have a website and hardly anyone visits it.",
        "Starter is a short, clear page that shows what you do, where you are and how to reach you. You choose what its main button does: have people message you on WhatsApp with the text already written, ask you for a quote or book a slot in your calendar. It works for appointment businesses like hair salons and spas, and also for freelancers, bands and neighborhood shops.",
      ],
      includes: [
        "One page with a cover, your services or products, who you are, location, frequently asked questions and contact.",
        "Spanish and English, with a language switcher.",
        "A design with your logo and colors that looks right on a phone.",
        "Copy in both languages: we write it after a conversation with you, and you approve it.",
        "A main button for what you want visitors to do: message you on WhatsApp with the text already written, ask for a quote through a form that lands in your inbox, or open the booking calendar you already use. You can have two.",
        "If you use WhatsApp, a WhatsApp Business catalog with up to 20 products or services, in the language you choose.",
        "Basic SEO, so Google can find you: the page title and description, structured data about your business (your details in a format Google reads without guessing), good speed on phones, and the page registered in Google Search Console.",
        "Basic GEO, so AI assistants like ChatGPT can find and cite you: their search crawlers can get in, your details match on the page and on your Google profile, and the FAQ answers what people actually ask you.",
        "A Google Business profile, created or fixed, so you show up on Google Maps.",
        "Google Analytics, so you can see visits and clicks or submissions on the main button.",
        "Publishing on your domain (your web address, like yourbusiness.com) and a data processing policy.",
        "Two rounds of adjustments before we publish.",
      ],
      excludes: [
        "Online payments or a cart. That is the Ready-to-sell store.",
        "More than one page. If you need several, look at the Corporate website.",
        "A logo or brand identity.",
        "Professional photography: we use the photos you have.",
        "Ads on Google or Instagram.",
        "Automated WhatsApp messages. That is the Automation package.",
        "A booking system of our own. If you want people to book, we link the calendar you already use.",
        "Monthly tracking of how Google and AI assistants find you. That is the Visibility Plan.",
        "Languages other than Spanish and English.",
        "Changes after publishing. You don't edit this page yourself: we make the changes, within the Care Plan's 2 hours a month or quoted at COP 120,000 an hour.",
      ],
      payment:
        "You pay COP 720,000 to start (30%) and COP 1,680,000 on delivery (70%), before we publish. The Care Plan is optional: COP 290,000 a month, or COP 261,000 if you sign it together with the page. So is the Visibility Plan: COP 590,000 a month, or COP 531,000 together with the page. Both have a 3-month minimum, starting the month after delivery. Final prices, no VAT added.",
      faq: [
        {
          question: "What do you need from me to get started?",
          answer:
            "Your logo or business name, photos, your list of services with prices and a Google email for the profile and Search Console. Depending on the button you pick, your WhatsApp Business number, the email where you want quote requests, or your booking link. You buy the domain and it stays in your name; if you don't know how, we walk you through it.",
        },
        {
          question: "What is GEO?",
          answer:
            "It means working so AI assistants such as ChatGPT, Gemini or Perplexity can read your page and cite it when someone asks about a business like yours. Google says that for its own search this is still good SEO, so the foundation is the same. What we add is letting their crawlers in and making sure your details match everywhere. Nobody can guarantee that an assistant will recommend you.",
        },
        {
          question: "When do the 7 business days start?",
          answer:
            "On the business day after we receive all the material and your deposit. If you take more than 2 business days to answer or approve something along the way, the deadline moves by the same number of days.",
        },
        {
          question: "Do I have to take the Care Plan?",
          answer:
            "No, it is optional. It is the monthly upkeep: we check that your page is online, make backups, keep it updated and spend up to 2 hours a month on your changes. If you take it, the minimum term is 3 months.",
        },
        {
          question: "Is the website mine?",
          answer:
            "The domain, the hosting (the service that keeps your page on the internet), the Google profile and the other accounts are in your name and you pay for them. We set them up. If we ever part ways, they are still yours.",
        },
      ],
    },
  },
  tienda: {
    es: {
      metaTitle: "Tienda lista para vender: cobra en línea",
      metaDescription:
        "Tienda WooCommerce en español e inglés, con Wompi o Mercado Pago y aviso de cada pedido. 7.900.000 COP, en 15 días hábiles.",
      problem: [
        "Cobras por transferencia, anotas los pedidos a mano y algunas ventas se pierden en el chat mientras confirmas un pago.",
        "Con la tienda, tu cliente elige, paga y recibe la confirmación sin esperar a que le respondas, y a ti te llega el aviso del pedido. Está pensada para marcas que venden productos, como café, cosméticos, ropa o alimentos.",
      ],
      includes: [
        "Tienda en WooCommerce (la herramienta de tiendas en línea de WordPress) con hasta 30 productos cargados, con foto, descripción, precio y variantes simples como tamaño o sabor.",
        "Español e inglés, con selector de idioma. Tú das las descripciones en español y nosotros hacemos el inglés.",
        "Diseño con tu marca en el inicio, el catálogo, el producto, el carrito y el pago.",
        "Cobro con Wompi o Mercado Pago, la que elijas, en una cuenta a tu nombre.",
        "Envíos con las tarifas por ciudad o zona que tú definas.",
        "Aviso de cada pedido para ti por WhatsApp, correo o Telegram, o varios a la vez.",
        "Confirmación para tu cliente en el idioma en que compró: por correo y, si lo activas, también por WhatsApp con la API oficial.",
        "Conexión con tu plataforma de facturación digital, para que cada pedido pagado genere su factura. Tu plataforma debe tener plugin o API, es decir, una forma de conectarse.",
        "Política de datos y borradores de términos y devoluciones para que los revises.",
        "Una capacitación grabada de 1 hora para cargar productos y revisar pedidos.",
        "Dos rondas de ajustes antes de publicar.",
      ],
      excludes: [
        "Más de 30 productos. Los adicionales se cargan por lotes, cotizados antes.",
        "Fotos de producto.",
        "Conexión con transportadoras.",
        "Venta en Mercado Libre u otros marketplaces.",
        "Inventario conectado a un sistema externo.",
        "Suscripciones o cobros recurrentes.",
        "Otros idiomas además de español e inglés, o varias monedas.",
        "Traer los datos de una tienda anterior (se cotiza aparte).",
        "Publicidad.",
        "Conectar una plataforma de facturación que pida más de 4 horas de trabajo o que no tenga plugin ni API: se cotiza antes de firmar.",
        "Respuestas automáticas por WhatsApp. Eso es el paquete de Automatización.",
        "El costo de los mensajes de WhatsApp, si eliges ese canal. Se lo pagas a Meta.",
        "La licencia anual del plugin de traducción, si no contratas el Plan Cuidado. Con el plan, la pagamos nosotros.",
      ],
      payment:
        "Pagas 2.370.000 COP para empezar (30 %) y 5.530.000 COP contra entrega (70 %), antes de publicar. El Plan Cuidado es voluntario: 490.000 COP al mes, o 441.000 COP (10 % de descuento) si lo contratas junto con la tienda, por mínimo 3 meses y desde el mes siguiente a la entrega. Precios finales, sin IVA.",
      guarantee:
        "Te entregamos la tienda cobrando en 15 días hábiles o te devolvemos el anticipo. El plazo empieza el día hábil siguiente a que recibimos todo el material y el anticipo. No cuenta el tiempo que la pasarela de pagos o Meta tarden en aprobar tu cuenta, porque no depende de nosotros; mientras tanto la tienda queda lista en modo de prueba. Si tardas más de 2 días hábiles en responder o aprobar algo, el plazo se corre los mismos días.",
      faq: [
        {
          question: "¿Qué necesitan de mí para empezar?",
          answer:
            "Los productos con foto, precio y descripción en español; las ciudades y tarifas de envío; un dominio (la dirección de tu tienda); tu cuenta de Wompi o Mercado Pago; el canal donde quieres los avisos y el acceso a tu plataforma de facturación. Conviene pedir la cuenta de pagos el primer día, porque la aprobación depende de la pasarela.",
        },
        {
          question: "¿Cuánto cuestan los avisos por WhatsApp?",
          answer:
            "Meta cobra por cada mensaje entregado y lo pagas tú. Antes de firmar te mostramos el cálculo con tu volumen de pedidos y la tarifa vigente. Si prefieres, el aviso para ti puede llegar por correo o Telegram.",
        },
        {
          question: "¿Y si todavía no uso facturación digital?",
          answer:
            "Te guiamos para abrir una cuenta a tu nombre; la suscripción la pagas tú. Si no quieres tenerla, la tienda se entrega sin factura automática y sigues facturando como hoy.",
        },
        {
          question: "¿Puedo cargar mis propios productos?",
          answer:
            "Sí. La capacitación cubre cómo cargar productos y revisar pedidos. Si prefieres que lo hagamos nosotros, entra en las 2 horas al mes del Plan Cuidado, si lo contratas, o se cotiza a 120.000 COP la hora.",
        },
      ],
    },
    en: {
      metaTitle: "Ready-to-sell store: get paid online",
      metaDescription:
        "A WooCommerce store in Spanish and English with Wompi or Mercado Pago and a notice for every order. COP 7,900,000, in 15 business days.",
      problem: [
        "You get paid by bank transfer, write orders down by hand and lose some sales in the chat while you check a payment.",
        "With the store, your customer picks, pays and gets a confirmation without waiting for you to reply, and you get a notice about the order. It is made for brands that sell products, such as coffee, cosmetics, clothing or food.",
      ],
      includes: [
        "A WooCommerce store (WordPress's tool for selling online) with up to 30 products loaded, with photo, description, price and simple variants such as size or flavor.",
        "Spanish and English, with a language switcher. You give us the descriptions in Spanish and we write the English.",
        "Your brand on the home page, catalog, product page, cart and checkout.",
        "Payments through Wompi or Mercado Pago, whichever you choose, in an account in your name.",
        "Shipping rates by city or zone, set by you.",
        "A notice for you about every order by WhatsApp, email or Telegram, or more than one.",
        "A confirmation for your customer in the language they bought in: by email and, if you turn it on, by WhatsApp through the official API.",
        "A connection to your digital invoicing platform, so every paid order creates its invoice. The platform needs a plugin or an API, meaning a way to connect to it.",
        "A data policy, plus draft terms and return rules for you to review.",
        "A recorded 1-hour training on loading products and checking orders.",
        "Two rounds of adjustments before we publish.",
      ],
      excludes: [
        "More than 30 products. Extra ones are loaded in batches, quoted beforehand.",
        "Product photography.",
        "Integrations with shipping carriers.",
        "Selling on Mercado Libre or other marketplaces.",
        "Inventory synced with an external system.",
        "Subscriptions or recurring charges.",
        "Languages other than Spanish and English, or multiple currencies.",
        "Moving data over from a previous store (quoted separately).",
        "Advertising.",
        "Connecting an invoicing platform that takes more than 4 hours of work or has no plugin or API: we quote it before you sign.",
        "Automated WhatsApp replies. That is the Automation package.",
        "The cost of WhatsApp messages, if you choose that channel. You pay it to Meta.",
        "The yearly license for the translation plugin, if you don't take the Care Plan. With the plan, we pay it.",
      ],
      payment:
        "You pay COP 2,370,000 to start (30%) and COP 5,530,000 on delivery (70%), before we publish. The Care Plan is optional: COP 490,000 a month, or COP 441,000 (10% off) if you sign it together with the store, for at least 3 months starting the month after delivery. Final prices, no VAT added.",
      guarantee:
        "We deliver your store taking payments within 15 business days, or we refund your deposit. The count starts on the business day after we receive all the material and your deposit. Time the payment provider or Meta take to approve your account doesn't count, because we don't control it; meanwhile the store is ready in test mode. If you take more than 2 business days to answer or approve something, the deadline moves by the same number of days.",
      faq: [
        {
          question: "What do you need from me to get started?",
          answer:
            "Your products with photo, price and description in Spanish; your shipping cities and rates; a domain (your store's web address); your Wompi or Mercado Pago account; the channel where you want order notices and access to your invoicing platform. Apply for the payment account on day one, since approval depends on the provider.",
        },
        {
          question: "How much do WhatsApp notices cost?",
          answer:
            "Meta charges for each delivered message and you pay it. Before you sign we show you the estimate using your order volume and the current rate. If you prefer, your own notices can arrive by email or Telegram.",
        },
        {
          question: "What if I don't use digital invoicing yet?",
          answer:
            "We walk you through opening an account in your name; you pay the subscription. If you'd rather not have one, we deliver the store without automatic invoices and you keep invoicing as you do today.",
        },
        {
          question: "Can I add products myself?",
          answer:
            "Yes. The training covers loading products and checking orders. If you'd rather have us do it, it comes out of the Care Plan's 2 hours a month if you have it, or is quoted at COP 120,000 an hour.",
        },
      ],
    },
  },
  "automatizacion-whatsapp": {
    es: {
      metaTitle: "Automatización de WhatsApp: respuestas y recordatorios",
      metaDescription:
        "Tu WhatsApp responde las preguntas de siempre y recuerda las citas, en español e inglés. 1.800.000 COP, en 5 días hábiles.",
      problem: [
        "Contestas las mismas preguntas todo el día: horarios, precios, ubicación. Y cuando se te pasa confirmar una cita, el cliente no llega.",
        "La automatización contesta las preguntas de siempre y recuerda las citas desde tu propio número. Quien te escribe elige español o inglés, y lo que no se entienda te llega a ti. Puedes sumarla a un Arranque o a una Tienda, o contratarla sola si ya tienes una cuenta de WhatsApp Business verificada por Meta.",
      ],
      includes: [
        "La cuenta de la API oficial de WhatsApp Business (la conexión autorizada por Meta para automatizar mensajes), a tu nombre. Si ya contrataste la Tienda, esta cuenta ya existe.",
        "Hasta 3 flujos, cada uno en español y en inglés. Al empezar la conversación, un botón deja elegir el idioma.",
        "Flujo 1: respuestas a preguntas frecuentes con botones. Horarios, precios, ubicación y hasta 10 preguntas más.",
        "Flujo 2: confirmación de cita o de pedido.",
        "Flujo 3: recordatorio de cita o de pedido.",
        "Las plantillas de mensajes, una por idioma, enviadas a Meta para que las apruebe.",
        "Solo escribimos a quien aceptó recibir mensajes tuyos.",
        "Cuando el flujo no entiende algo, pasa la conversación a ti.",
        "Una prueba con 10 mensajes reales antes de entregar.",
        "Una guía de una página para manejar la bandeja de mensajes.",
        "Una ronda de ajustes.",
      ],
      excludes: [
        "Envíos masivos de promociones a gente que no te escribió. Meta puede bloquear tu número y no lo hacemos.",
        "Un asistente con inteligencia artificial que converse libremente.",
        "Personas que atiendan los chats.",
        "Más de 3 flujos.",
        "Otros idiomas además de español e inglés.",
        "Un sistema de reservas. Leemos la agenda de tu Google Calendar o de una hoja de cálculo.",
        "Conexión con un CRM (el programa donde llevas tus clientes) o con un sistema contable.",
        "Avisos por Telegram. Este paquete trabaja solo dentro de WhatsApp.",
        "El costo de los mensajes. Se lo pagas a Meta, por mensaje entregado.",
        "La verificación de tu negocio en Meta. La tramitamos contigo, pero el tiempo lo decide Meta.",
      ],
      payment:
        "Pagas 540.000 COP para empezar (30 %) y 1.260.000 COP contra entrega (70 %), antes de publicar. Precios finales, sin IVA.",
      faq: [
        {
          question: "¿Qué necesitan de mí para empezar?",
          answer:
            "Un número de WhatsApp Business que no esté en uso en otra API, acceso a tu cuenta de Meta, tu agenda o tu lista de pedidos, y las respuestas a tus preguntas frecuentes en español. El inglés lo hacemos nosotros.",
        },
        {
          question: "¿Desde cuándo cuentan los 5 días hábiles?",
          answer:
            "Desde el día hábil siguiente a que recibimos todo el material y tu cuenta de Meta verificada. Si tardas más de 2 días hábiles en responder o aprobar algo, el plazo se corre los mismos días.",
        },
        {
          question: "¿Cuánto cuestan los mensajes?",
          answer:
            "Meta cobra por cada mensaje entregado y lo pagas tú, directo a Meta. El valor depende del tipo de mensaje y de tu volumen. Antes de firmar te mostramos el cálculo con la tarifa vigente.",
        },
        {
          question: "¿Puedo contratarla sin tener una página con ustedes?",
          answer:
            "Sí, si ya tienes una cuenta de WhatsApp Business verificada en Meta. Si no la tienes, la verificación de tu negocio es el primer paso y la tramitamos contigo.",
        },
      ],
    },
    en: {
      metaTitle: "WhatsApp automation: replies and reminders",
      metaDescription:
        "Your WhatsApp answers the usual questions and reminds people of their appointments, in Spanish and English. COP 1,800,000, in 5 business days.",
      problem: [
        "You answer the same questions all day: hours, prices, location. And when you forget to confirm an appointment, the customer doesn't show up.",
        "The automation answers the usual questions and reminds people of their appointments from your own number. Whoever writes to you picks Spanish or English, and anything it can't understand comes to you. You can add it to a Starter or a Store, or take it on its own if you already have a WhatsApp Business account verified by Meta.",
      ],
      includes: [
        "An official WhatsApp Business API account (the connection Meta approves for automating messages), in your name. If you already took the Store, this account exists.",
        "Up to 3 flows, each in Spanish and English. At the start of the conversation, a button lets the person pick the language.",
        "Flow 1: answers to frequent questions with buttons. Hours, prices, location and up to 10 more questions.",
        "Flow 2: appointment or order confirmation.",
        "Flow 3: appointment or order reminder.",
        "The message templates, one per language, sent to Meta for approval.",
        "We only message people who agreed to hear from you.",
        "When the flow doesn't understand something, it hands the conversation to you.",
        "A test with 10 real messages before we deliver.",
        "A one-page guide to managing your inbox.",
        "One round of adjustments.",
      ],
      excludes: [
        "Mass promotions sent to people who never wrote to you. Meta can block your number, so we don't do it.",
        "An AI assistant that chats freely.",
        "People to staff your chats.",
        "More than 3 flows.",
        "Languages other than Spanish and English.",
        "A booking system. We read the calendar in your Google Calendar or a spreadsheet.",
        "A connection to a CRM (the program where you keep your customers) or an accounting system.",
        "Telegram notices. This package works inside WhatsApp only.",
        "The cost of the messages. You pay Meta for each delivered message.",
        "Verifying your business with Meta. We handle it with you, but Meta decides how long it takes.",
      ],
      payment:
        "You pay COP 540,000 to start (30%) and COP 1,260,000 on delivery (70%), before we publish. Final prices, no VAT added.",
      faq: [
        {
          question: "What do you need from me to get started?",
          answer:
            "A WhatsApp Business number that isn't in use on another API, access to your Meta account, your calendar or order list, and your answers to frequent questions in Spanish. We write the English.",
        },
        {
          question: "When do the 5 business days start?",
          answer:
            "On the business day after we receive all the material and your verified Meta account. If you take more than 2 business days to answer or approve something, the deadline moves by the same number of days.",
        },
        {
          question: "How much do the messages cost?",
          answer:
            "Meta charges for each delivered message and you pay Meta directly. The price depends on the message type and your volume. Before you sign we show you the estimate at the current rate.",
        },
        {
          question: "Can I take it without a website from you?",
          answer:
            "Yes, if you already have a WhatsApp Business account verified with Meta. If you don't, verifying your business is the first step and we handle it with you.",
        },
      ],
    },
  },
  "plan-cuidado": {
    es: {
      metaTitle: "Plan Cuidado: mantenimiento mensual de tu sitio",
      metaDescription:
        "Mantenemos tu sitio en línea, actualizado y seguro, con 2 horas al mes para cambios. Desde 290.000 COP al mes, mínimo 3 meses.",
      problem: [
        "Tu página ya está publicada y funcionando. Pero un sitio no se cuida solo: los plugins se desactualizan, el dominio se vence sin que nadie se dé cuenta y, cuando algo se daña, no sabes a quién llamar.",
        "El Plan Cuidado es el mantenimiento mensual de tu sitio o tu Tienda. Nos encargamos de que las versiones en español y en inglés sigan en línea, al día y seguras, para que no tengas que pensar en eso.",
        "Somos quienes cuidamos que tu sitio funcione.",
        "También te puede interesar el Plan Visibilidad, que le suma a este plan trabajo de SEO y GEO para que te encuentren Google y los asistentes de IA.",
      ],
      includes: [
        "Administración del hosting (el servicio que mantiene tu sitio en internet) y del dominio: vigilamos que el sitio esté arriba y que nada se venza.",
        "Copias de seguridad: diarias en la Tienda y semanales en el sitio. Si algo se rompe, las restauramos.",
        "Actualizaciones de WordPress, WooCommerce y plugins, o de las piezas de tu página, probadas antes de publicarlas.",
        "El plugin de traducción de la Tienda al día, con la licencia que lo sostiene.",
        "Seguridad: vigilamos el sitio y, si hay un problema, lo atendemos.",
        "2 horas al mes para cambios: textos, fotos, banners, productos y la revisión de tus flujos de WhatsApp si los tienes. Cada cambio sale en español y en inglés, de esas mismas 2 horas. Las horas que no uses no se acumulan.",
        "Un reporte mensual: cuánto estuvo arriba el sitio, qué se actualizó, el estado de las copias, las visitas, los clics o envíos de tu botón principal y en qué usamos tus horas.",
        "Respuesta a tus mensajes en 1 día hábil.",
      ],
      excludes: [
        "La factura del hosting y del dominio. La pagas tú al proveedor, desde tu cuenta.",
        "Cambios que pasen de las 2 horas: 120.000 COP la hora, cotizados antes de hacerlos.",
        "Rediseños o funciones nuevas. Se cotizan aparte.",
        "Contenido nuevo cada mes, como blog o publicaciones. Se cotiza.",
        "Trabajo mensual de SEO y GEO para que te encuentren Google y los asistentes de IA. Eso es el Plan Visibilidad.",
        "Publicidad y redes sociales.",
        "Arreglar daños que vengan de cambios hechos por otra persona sin avisarnos.",
      ],
      payment:
        "290.000 COP al mes para un sitio (Arranque o Sitio corporativo) y 490.000 COP al mes para una Tienda. Si lo contratas junto con la página, tienes 10 % de descuento: 261.000 o 441.000 COP al mes. Es por mínimo 3 meses y se cobra desde el mes siguiente a la entrega. Se paga por adelantado, dentro de los primeros 5 días de cada mes. Precios finales, sin IVA.",
      faq: [
        {
          question: "¿Tengo que contratarlo?",
          answer:
            "No, es voluntario. Si lo tomas, el mínimo es de 3 meses. Las condiciones de salida quedan escritas en el contrato.",
        },
        {
          question: "¿Qué pasa con las horas que no uso?",
          answer:
            "No se acumulan al mes siguiente. Si un mes necesitas más de 2 horas, el resto se cotiza a 120.000 COP la hora antes de hacerlo.",
        },
        {
          question: "¿Cuándo empiezo a pagarlo?",
          answer:
            "Desde el mes siguiente a la entrega. Se paga cada mes por adelantado, dentro de los primeros 5 días. Si lo contratas junto con la página, tienes 10 % de descuento.",
        },
        {
          question: "¿Quién paga el hosting y el dominio?",
          answer:
            "Tú, directo al proveedor y a tu nombre. Nosotros los administramos: configuramos, vigilamos y renovamos. Si algún día nos vamos, siguen siendo tuyos.",
        },
      ],
    },
    en: {
      metaTitle: "Care Plan: monthly upkeep for your website",
      metaDescription:
        "We keep your site online, updated and secure, with 2 hours a month for changes. From COP 290,000 a month, 3 months minimum.",
      problem: [
        "Your site is live and working. But a website doesn't look after itself: plugins fall out of date, the domain expires without anyone noticing, and when something breaks you don't know who to call.",
        "The Care Plan is the monthly upkeep for your website or your Store. We make sure the Spanish and English versions stay online, up to date and secure, so you don't have to think about it.",
        "We're the ones who make sure your site keeps working.",
        "You might also like the Visibility Plan, which adds SEO and GEO work to this plan so Google and AI assistants can find you.",
      ],
      includes: [
        "Management of your hosting (the service that keeps your site on the internet) and your domain: we check that the site is up and that nothing expires.",
        "Backups: daily for the Store and weekly for the site. If something breaks, we restore them.",
        "Updates to WordPress, WooCommerce and plugins, or to the pieces of your page, tested before we publish them.",
        "The Store's translation plugin kept up to date, along with the license behind it.",
        "Security: we monitor the site and, if there is a problem, we deal with it.",
        "2 hours a month for changes: text, photos, banners, products and a check of your WhatsApp flows if you have them. Every change goes out in Spanish and English, from those same 2 hours. Hours you don't use don't carry over.",
        "A monthly report: how long the site was up, what we updated, the state of the backups, visits, clicks or submissions on your main button and what we used your hours on.",
        "A reply to your messages within 1 business day.",
      ],
      excludes: [
        "The hosting and domain bills. You pay the provider directly, from your own account.",
        "Changes beyond the 2 hours: COP 120,000 an hour, quoted before we do them.",
        "Redesigns or new features. Those are quoted separately.",
        "New content every month, such as a blog or posts. Quoted separately.",
        "Monthly SEO and GEO work so Google and AI assistants find you. That is the Visibility Plan.",
        "Advertising and social media.",
        "Fixing damage caused by changes someone else made without telling us.",
      ],
      payment:
        "COP 290,000 a month for a website (Starter or Corporate website) and COP 490,000 a month for a Store. If you sign it together with the page, you get 10% off: COP 261,000 or COP 441,000 a month. The minimum term is 3 months, billed from the month after delivery. You pay monthly in advance, within the first 5 days of each month. Final prices, no VAT added.",
      faq: [
        {
          question: "Do I have to take it?",
          answer:
            "No, it is optional. If you take it, the minimum term is 3 months. The terms for leaving are written into the contract.",
        },
        {
          question: "What happens to hours I don't use?",
          answer:
            "They don't carry over to the next month. If you need more than 2 hours in a month, the rest is quoted at COP 120,000 an hour before we start.",
        },
        {
          question: "When do I start paying for it?",
          answer:
            "From the month after delivery. You pay monthly in advance, within the first 5 days. If you sign it together with the page, you get 10% off.",
        },
        {
          question: "Who pays for hosting and the domain?",
          answer:
            "You do, directly to the provider and in your name. We manage them: we set them up, monitor them and renew them. If we ever part ways, they are still yours.",
        },
      ],
    },
  },
  "sitio-corporativo": {
    es: {
      metaTitle: "Sitio corporativo en español e inglés, con SEO y GEO",
      metaDescription:
        "Sitio de hasta 8 páginas en español e inglés, con portafolio, formulario de cotización y SEO y GEO de base. 4.900.000 COP, en 15 días hábiles.",
      problem: [
        "Antes de llamarte, tus clientes te buscan en Google o le preguntan a un asistente de IA. Si no encuentran un sitio claro, con tus proyectos y una forma fácil de pedirte una cotización, llaman a otro.",
        "El Sitio corporativo tiene varias páginas en español e inglés. Es para empresas que no venden en línea pero necesitan que confíen en ellas y les escriban: constructoras, consultoras, firmas, clínicas, artistas y productoras.",
      ],
      includes: [
        "Hasta 8 páginas, por ejemplo inicio, quiénes somos, servicios, proyectos o portafolio, preguntas frecuentes y contacto.",
        "Español e inglés, con un selector para cambiar de idioma.",
        "Diseño con tu marca, que se ve bien en el celular.",
        "Los textos en los dos idiomas: los redactamos a partir de una conversación contigo y tú los apruebas.",
        "Formulario de cotización o de contacto que te llega al correo, y botón de WhatsApp si lo quieres.",
        "SEO técnico de base: cada página con su título y descripción, mapa del sitio (la lista de páginas que le entregamos a Google), datos estructurados de tu negocio, buena velocidad en el celular y el sitio dado de alta en Google Search Console.",
        "GEO de base: los rastreadores de búsqueda de ChatGPT, Perplexity y Claude pueden entrar, tus datos (nombre, dirección, teléfono, horarios y servicios) son los mismos en el sitio y en tu perfil de Google, y las preguntas frecuentes responden lo que de verdad te preguntan.",
        "Perfil de Google Business creado o corregido.",
        "Google Analytics, incluidos los envíos del formulario.",
        "Publicación en tu dominio y política de tratamiento de datos.",
        "Dos rondas de ajustes antes de publicar.",
      ],
      excludes: [
        "Más de 8 páginas. Cada página extra se cotiza antes.",
        "Artículos de blog escritos por nosotros. Podemos dejar la sección lista para que publiques tú.",
        "Pagos en línea o carrito. Para eso está la Tienda lista para vender.",
        "Logo, identidad de marca o fotos profesionales: usamos las que tengas.",
        "Publicidad en Google o en redes.",
        "El seguimiento mensual de cómo te encuentran Google y los asistentes de IA. Eso es el Plan Visibilidad.",
        "Una garantía de posiciones en Google o de que un asistente de IA te recomiende.",
      ],
      payment:
        "Pagas 1.470.000 COP para empezar (30 %) y 3.430.000 COP contra entrega (70 %), antes de publicar. El Plan Cuidado es voluntario: 290.000 COP al mes, o 261.000 COP si lo contratas junto con el sitio. El Plan Visibilidad también: 590.000 COP al mes, o 531.000 COP junto con el sitio. Los dos son por mínimo 3 meses, desde el mes siguiente a la entrega. Precios finales, sin IVA.",
      faq: [
        {
          question: "¿Qué necesitan de mí para empezar?",
          answer:
            "El logo, fotos de tus proyectos o de tu equipo, la lista de servicios, los datos de contacto y un correo de Google para Search Console y el perfil de Google. El dominio lo compras tú y queda a tu nombre; si no sabes cómo, te guiamos.",
        },
        {
          question: "¿Desde cuándo cuentan los 15 días hábiles?",
          answer:
            "Desde el día hábil siguiente a que recibimos todo el material y el anticipo. Si durante el trabajo tardas más de 2 días hábiles en responder o aprobar algo, el plazo se corre los mismos días.",
        },
        {
          question: "¿Me garantizan salir primero en Google?",
          answer:
            "No, y desconfía de quien lo prometa. Nadie controla qué muestra Google ni qué responde ChatGPT. Lo que entregamos es un sitio que Google y los asistentes de IA pueden leer bien: rápido, ordenado y con tus datos claros. Eso sí se puede revisar y medir.",
        },
        {
          question: "¿Qué diferencia hay con el Arranque?",
          answer:
            "El Arranque es una sola página y queda en 7 días hábiles. El Sitio corporativo tiene hasta 8 páginas, con espacio para mostrar tus proyectos y explicar cada servicio, y queda en 15. Si no sabes cuál te sirve, te lo decimos en el diagnóstico.",
        },
      ],
    },
    en: {
      metaTitle: "Corporate website in Spanish and English, with SEO and GEO",
      metaDescription:
        "A website of up to 8 pages in Spanish and English, with a portfolio, a quote form and basic SEO and GEO. COP 4,900,000, in 15 business days.",
      problem: [
        "Before they call, your clients look you up on Google or ask an AI assistant. If they don't find a clear website, with your projects and an easy way to ask for a quote, they call someone else.",
        "The Corporate website has several pages in Spanish and English. It is for companies that don't sell online but need people to trust them and get in touch: builders, consultancies, firms, clinics, artists and production companies.",
      ],
      includes: [
        "Up to 8 pages, for example home, about us, services, projects or portfolio, FAQ and contact.",
        "Spanish and English, with a language switcher.",
        "A design with your brand that looks right on a phone.",
        "Copy in both languages: we write it after a conversation with you, and you approve it.",
        "A quote or contact form that lands in your inbox, plus a WhatsApp button if you want one.",
        "Basic technical SEO: each page with its own title and description, a sitemap (the list of pages we hand to Google), structured data about your business, good speed on phones, and the site registered in Google Search Console.",
        "Basic GEO: the search crawlers from ChatGPT, Perplexity and Claude can get in, your details (name, address, phone, hours and services) match on the site and on your Google profile, and the FAQ answers what people actually ask you.",
        "A Google Business profile, created or fixed.",
        "Google Analytics, including form submissions.",
        "Publishing on your domain and a data processing policy.",
        "Two rounds of adjustments before we publish.",
      ],
      excludes: [
        "More than 8 pages. Each extra page is quoted beforehand.",
        "Blog posts written by us. We can leave the section ready for you to publish.",
        "Online payments or a cart. That is the Ready-to-sell store.",
        "A logo, brand identity or professional photography: we use what you have.",
        "Ads on Google or social media.",
        "Monthly tracking of how Google and AI assistants find you. That is the Visibility Plan.",
        "A guarantee of Google rankings or that an AI assistant will recommend you.",
      ],
      payment:
        "You pay COP 1,470,000 to start (30%) and COP 3,430,000 on delivery (70%), before we publish. The Care Plan is optional: COP 290,000 a month, or COP 261,000 if you sign it together with the site. So is the Visibility Plan: COP 590,000 a month, or COP 531,000 together with the site. Both have a 3-month minimum, starting the month after delivery. Final prices, no VAT added.",
      faq: [
        {
          question: "What do you need from me to get started?",
          answer:
            "Your logo, photos of your projects or your team, your list of services, your contact details and a Google email for Search Console and your Google profile. You buy the domain and it stays in your name; if you don't know how, we walk you through it.",
        },
        {
          question: "When do the 15 business days start?",
          answer:
            "On the business day after we receive all the material and your deposit. If you take more than 2 business days to answer or approve something along the way, the deadline moves by the same number of days.",
        },
        {
          question: "Do you guarantee I'll rank first on Google?",
          answer:
            "No, and be wary of anyone who does. Nobody controls what Google shows or what ChatGPT answers. What we deliver is a site that Google and AI assistants can read well: fast, well organized and with your details clear. That part you can check and measure.",
        },
        {
          question: "How is it different from the Starter?",
          answer:
            "The Starter is a single page, ready in 7 business days. The Corporate website has up to 8 pages, with room to show your projects and explain each service, and takes 15. If you're not sure which one fits, we tell you in the assessment.",
        },
      ],
    },
  },
  "auditoria-seo-geo": {
    es: {
      metaTitle: "Auditoría SEO y GEO: por qué no te encuentran",
      metaDescription:
        "Revisamos tu sitio y te decimos, en orden, qué le impide aparecer en Google y en asistentes de IA como ChatGPT. 1.200.000 COP, en 3 días hábiles.",
      problem: [
        "Tienes sitio web, pero casi nadie llega por Google. Y cuando alguien le pregunta a ChatGPT por un negocio como el tuyo, tu nombre no sale.",
        "SEO es el trabajo para que Google encuentre tu sitio, lo entienda y lo muestre cuando alguien busca lo que ofreces. GEO busca lo mismo en los asistentes de IA, como ChatGPT, Gemini o Perplexity: arman su respuesta con unas pocas páginas de internet, y la idea es que la tuya pueda ser una de ellas. Google dice que, para su buscador, eso sigue siendo SEO bien hecho, así que revisamos las dos cosas juntas.",
        "Sirve para cualquier sitio, aunque no lo hayamos hecho nosotros. También sirve si vas a rehacerlo y quieres saber qué conservar.",
      ],
      includes: [
        "Revisión de todo el sitio con herramientas automáticas, y a mano de las 10 páginas más importantes.",
        "Si Google puede encontrar y guardar tus páginas, y cuáles tienen errores.",
        "La velocidad en el celular, medida con las métricas que usa Google.",
        "El título y la descripción de cada página, que es lo que la gente ve en los resultados de búsqueda.",
        "Los datos estructurados de tu negocio, los enlaces rotos y las páginas duplicadas. Si tu sitio está en dos idiomas, que Google sepa cuál mostrarle a quién.",
        "Tu perfil de Google Business.",
        "Si los rastreadores de búsqueda de ChatGPT, Perplexity y Claude pueden entrar a tu sitio. A veces un archivo de configuración o el firewall los bloquea sin que nadie lo sepa.",
        "Si tu nombre, dirección, teléfono, horarios y servicios dicen lo mismo en el sitio, en tu perfil de Google y en tus redes.",
        "Si tu contenido responde las preguntas concretas que te hacen los clientes.",
        "Una prueba con 10 preguntas que haría alguien buscando un negocio como el tuyo, en ChatGPT, Gemini, Perplexity y Google con IA, para ver si apareces y cómo te describen.",
        "Un informe en PDF con cada hallazgo ordenado por impacto y por esfuerzo: qué pasa, por qué importa y cómo se arregla.",
        "Qué hallazgos puedes arreglar tú, cuáles arreglamos nosotros y el precio fijo de los Ajustes.",
        "Una reunión de 30 minutos para explicarte el informe.",
      ],
      excludes: [
        "Arreglar lo que encontramos. Eso son los Ajustes SEO y GEO.",
        "Escribir contenido nuevo o conseguir enlaces desde otros sitios.",
        "Un estudio a fondo de tu competencia o de palabras clave nuevas.",
        "Publicidad.",
        "Una garantía de posiciones en Google o de aparecer en un asistente de IA.",
      ],
      payment:
        "Pagas 360.000 COP para empezar (30 %) y 840.000 COP contra entrega (70 %). El informe se entrega con el segundo pago. Si en los 30 días siguientes contratas un Arranque o un Sitio corporativo, te descontamos los 1.200.000 COP completos. Precios finales, sin IVA.",
      faq: [
        {
          question: "¿Qué necesitan de mí?",
          answer:
            "La dirección de tu sitio. Si tienes Google Search Console y Google Analytics, acceso de solo lectura a los dos; si no, auditamos con lo que es público y te ayudamos a crear Search Console. Y acceso a tu perfil de Google, si lo tienes.",
        },
        {
          question: "¿Sirve si mi sitio está en Wix, Shopify o WordPress?",
          answer:
            "Sí, la auditoría sirve para cualquier plataforma. Lo que cambia es qué se puede arreglar después: en WordPress o Next.js arreglamos casi todo; en Wix, Squarespace o Shopify, solo lo que la plataforma deja tocar. El informe te lo dice antes de cotizar.",
        },
        {
          question: "¿La prueba en ChatGPT es una medición exacta?",
          answer:
            "No. Las respuestas de los asistentes cambian según quién pregunta y cuándo. La prueba de 10 preguntas es una muestra para ver si apareces y cómo te describen, y el informe lo aclara.",
        },
        {
          question: "¿Necesito un archivo llms.txt?",
          answer:
            "Para Google, no: Google dice que su buscador no lo usa, y por eso no lo vendemos como solución. Revisamos lo que sí está en tus manos: que los rastreadores puedan entrar, que el sitio cargue rápido y que tu información sea clara y coherente.",
        },
      ],
    },
    en: {
      metaTitle: "SEO and GEO audit: why people can't find you",
      metaDescription:
        "We review your website and tell you, in order, what keeps it from showing up on Google and in AI assistants like ChatGPT. COP 1,200,000, in 3 business days.",
      problem: [
        "You have a website, but hardly anyone arrives from Google. And when someone asks ChatGPT about a business like yours, your name doesn't come up.",
        "SEO is the work that lets Google find your site, understand it and show it when someone searches for what you offer. GEO aims for the same with AI assistants such as ChatGPT, Gemini or Perplexity: they build their answer from a handful of web pages, and the idea is that yours can be one of them. Google says that for its own search this is still good SEO, so we review both together.",
        "It works for any website, even one we didn't build. It also helps if you're about to rebuild it and want to know what to keep.",
      ],
      includes: [
        "A review of the whole site with automated tools, plus a manual review of your 10 most important pages.",
        "Whether Google can find and store your pages, and which ones have errors.",
        "Speed on phones, measured with the metrics Google uses.",
        "The title and description of each page, which is what people see in search results.",
        "Structured data about your business, broken links and duplicate pages. If your site is in two languages, whether Google knows which one to show to whom.",
        "Your Google Business profile.",
        "Whether the search crawlers from ChatGPT, Perplexity and Claude can get into your site. Sometimes a configuration file or the firewall blocks them and nobody notices.",
        "Whether your name, address, phone, hours and services say the same thing on your site, your Google profile and your social accounts.",
        "Whether your content answers the specific questions customers ask you.",
        "A test with 10 questions someone looking for a business like yours would ask, in ChatGPT, Gemini, Perplexity and Google's AI features, to see whether you appear and how you're described.",
        "A PDF report with every finding ranked by impact and effort: what is happening, why it matters and how to fix it.",
        "Which findings you can fix yourself, which ones we fix, and the fixed price of the Fixes.",
        "A 30-minute meeting to walk you through the report.",
      ],
      excludes: [
        "Fixing what we find. That is the SEO and GEO fixes package.",
        "Writing new content or getting links from other sites.",
        "An in-depth study of your competitors or new keywords.",
        "Advertising.",
        "A guarantee of Google rankings or of showing up in an AI assistant.",
      ],
      payment:
        "You pay COP 360,000 to start (30%) and COP 840,000 on delivery (70%). You get the report with the second payment. If you sign a Starter or a Corporate website within the next 30 days, we take the full COP 1,200,000 off. Final prices, no VAT added.",
      faq: [
        {
          question: "What do you need from me?",
          answer:
            "Your website address. If you have Google Search Console and Google Analytics, read-only access to both; if not, we audit what is public and help you set up Search Console. And access to your Google profile, if you have one.",
        },
        {
          question: "Does it work if my site is on Wix, Shopify or WordPress?",
          answer:
            "Yes, the audit works on any platform. What changes is what can be fixed afterwards: on WordPress or Next.js we can fix almost everything; on Wix, Squarespace or Shopify, only what the platform lets us touch. The report tells you before we quote.",
        },
        {
          question: "Is the ChatGPT test an exact measurement?",
          answer:
            "No. Assistants give different answers depending on who asks and when. The 10-question test is a sample to see whether you appear and how you're described, and the report says so.",
        },
        {
          question: "Do I need an llms.txt file?",
          answer:
            "For Google, no: Google says its search doesn't use it, so we don't sell it as a fix. We review what is actually in your hands: that crawlers can get in, that the site loads fast and that your information is clear and consistent.",
        },
      ],
    },
  },
  "ajustes-seo-geo": {
    es: {
      metaTitle: "Ajustes SEO y GEO: arreglamos lo que encontró la auditoría",
      metaDescription:
        "Arreglamos los hallazgos de tu auditoría SEO y GEO a precio fijo, calculado a 120.000 COP la hora. Desde 480.000 COP y 2 días hábiles.",
      problem: [
        "Ya tienes el informe de la auditoría y sabes qué le impide a tu sitio aparecer en Google y en los asistentes de IA. Ahora toca arreglarlo. Algunos arreglos piden trabajar en el código, no solo en el panel donde editas tu sitio.",
        "Con los Ajustes arreglamos los puntos del informe que tú elijas, con un precio fijo que conoces antes de empezar. Al terminar te mostramos cómo estaba cada uno y cómo quedó.",
      ],
      includes: [
        "Los arreglos que elijas de la lista del informe, con precio fijo calculado a 120.000 COP la hora y un mínimo de 4 horas.",
        "Una copia de seguridad del sitio antes de empezar.",
        "Revisión de cada arreglo al terminar, con el antes y el después.",
        "Aviso a Google de los cambios desde Search Console.",
      ],
      excludes: [
        "Hallazgos que no estaban en el informe: se cotizan aparte.",
        "Rediseñar el sitio. Si el informe muestra que sale mejor rehacerlo, te lo decimos, y la auditoría se abona si contratas un Arranque o un Sitio corporativo en los 30 días siguientes.",
        "Escribir contenido nuevo.",
        "Cambios que la plataforma no permite. En Wix, Squarespace o Shopify hacemos lo que la plataforma deja, y el informe te dice antes qué no se puede.",
        "Una garantía de posiciones en Google o de aparecer en un asistente de IA.",
      ],
      payment:
        "El precio sale del informe: 120.000 COP por hora de trabajo, con un mínimo de 4 horas (480.000 COP). Pagas 30 % para empezar y 70 % contra entrega. El plazo es de un día hábil por cada 4 horas de trabajo, con un mínimo de 2 días. Precios finales, sin IVA.",
      faq: [
        {
          question: "¿Puedo contratar los Ajustes sin la auditoría?",
          answer:
            "No. El precio fijo sale del informe, y sin él no sabemos qué arreglar ni cuánto toma. La auditoría cuesta 1.200.000 COP y queda en 3 días hábiles.",
        },
        {
          question: "¿En qué sitios trabajan?",
          answer:
            "En WordPress, Next.js o cualquier sitio donde tengamos acceso al código o al administrador. En Wix, Squarespace o Shopify, en lo que la plataforma permita.",
        },
        {
          question: "¿Cuándo se ven los resultados?",
          answer:
            "Los arreglos quedan hechos y revisados el día de la entrega. Lo que toma tiempo es que Google y los asistentes de IA vuelvan a pasar por tu sitio y tengan en cuenta los cambios. Eso puede tardar días o semanas, y no depende de nosotros.",
        },
        {
          question: "¿Y si después quiero seguimiento?",
          answer:
            "Si mantenemos tu sitio con el Plan Cuidado, puedes pasar al Plan Visibilidad: 2 horas al mes de SEO y GEO, un informe de Search Console y la misma prueba de 10 preguntas cada mes.",
        },
      ],
    },
    en: {
      metaTitle: "SEO and GEO fixes: we fix what the audit found",
      metaDescription:
        "We fix the findings of your SEO and GEO audit at a fixed price, worked out at COP 120,000 an hour. From COP 480,000 and 2 business days.",
      problem: [
        "You have the audit report and you know what keeps your site from showing up on Google and in AI assistants. Now it needs fixing. Some fixes mean working in the code, not just in the panel where you edit your site.",
        "With the Fixes we work through the points from the report that you choose, at a fixed price you know before we start. When we finish, we show you how each one was and how it turned out.",
      ],
      includes: [
        "The fixes you pick from the report, at a fixed price worked out at COP 120,000 an hour, with a 4-hour minimum.",
        "A backup of your site before we start.",
        "A check of every fix when we finish, with the before and after.",
        "Telling Google about the changes through Search Console.",
      ],
      excludes: [
        "Findings that weren't in the report: quoted separately.",
        "Redesigning the site. If the report shows a rebuild makes more sense, we tell you, and the audit is credited if you sign a Starter or a Corporate website within the next 30 days.",
        "Writing new content.",
        "Changes the platform doesn't allow. On Wix, Squarespace or Shopify we do what the platform lets us, and the report tells you up front what can't be done.",
        "A guarantee of Google rankings or of showing up in an AI assistant.",
      ],
      payment:
        "The price comes from the report: COP 120,000 per hour of work, with a 4-hour minimum (COP 480,000). You pay 30% to start and 70% on delivery. It takes one business day for every 4 hours of work, 2 days minimum. Final prices, no VAT added.",
      faq: [
        {
          question: "Can I get the Fixes without the audit?",
          answer:
            "No. The fixed price comes from the report, and without it we don't know what to fix or how long it takes. The audit costs COP 1,200,000 and takes 3 business days.",
        },
        {
          question: "Which sites do you work on?",
          answer:
            "WordPress, Next.js or any site where we have access to the code or the admin. On Wix, Squarespace or Shopify, whatever the platform allows.",
        },
        {
          question: "When will I see results?",
          answer:
            "The fixes are done and checked on delivery day. What takes time is Google and AI assistants coming back to your site and picking up the changes. That can take days or weeks, and it isn't up to us.",
        },
        {
          question: "What if I want ongoing tracking afterwards?",
          answer:
            "If we maintain your site with the Care Plan, you can move up to the Visibility Plan: 2 hours a month of SEO and GEO work, a Search Console report and the same 10-question test every month.",
        },
      ],
    },
  },
  "plan-visibilidad": {
    es: {
      metaTitle: "Plan Visibilidad: seguimiento mensual de SEO y GEO",
      metaDescription:
        "El Plan Cuidado más 2 horas al mes de SEO y GEO, informe de Search Console y prueba mensual en asistentes de IA. Desde 590.000 COP al mes.",
      problem: [
        "Tu sitio funciona, pero no sabes si la gente lo encuentra. Google y los asistentes de IA cambian con frecuencia la forma de elegir qué mostrar, y un error nuevo puede sacarte de los resultados sin que te des cuenta.",
        "El Plan Visibilidad incluye todo lo del Plan Cuidado y, además, cada mes revisamos cómo te encuentran Google y los asistentes de IA y dedicamos 2 horas más a mejorar lo que haga falta. Está disponible para los sitios y tiendas que mantenemos nosotros.",
      ],
      includes: [
        "Todo lo del Plan Cuidado: hosting y dominio vigilados, copias de seguridad, actualizaciones, seguridad, 2 horas de cambios y el reporte mensual.",
        "2 horas más al mes para ajustes de SEO y GEO. Las horas que no uses no se acumulan.",
        "Un informe de Search Console (la herramienta gratuita de Google que muestra cómo ve tu sitio): qué buscan quienes llegan, cuántos hacen clic y qué páginas suben o bajan. Cuando haya datos, también cómo te va en las funciones de IA de Google.",
        "La misma prueba de 10 preguntas en ChatGPT, Gemini, Perplexity y Google con IA, cada mes, para ver si apareces y cómo te describen.",
        "Comprobamos que los rastreadores (los programas con los que Google y los asistentes de IA recorren tu sitio) sigan entrando y que no aparezcan errores nuevos.",
        "Tu perfil de Google al día, con los mismos datos del sitio.",
      ],
      excludes: [
        "Escribir artículos o contenido nuevo cada mes: se cotiza.",
        "Conseguir enlaces desde otros sitios.",
        "Publicidad y redes sociales.",
        "Sitios que no mantenemos. Para esos está la Auditoría SEO y GEO.",
        "Una garantía de posiciones. Los cambios en Google y en los asistentes toman tiempo y no dependen solo de nosotros.",
      ],
      payment:
        "590.000 COP al mes para un sitio y 790.000 COP al mes para una Tienda. Si lo contratas junto con la construcción del sitio o la tienda, tienes 10 % de descuento: 531.000 o 711.000 COP al mes. Es por mínimo 3 meses y se paga por adelantado, dentro de los primeros 5 días de cada mes. Precios finales, sin IVA.",
      faq: [
        {
          question: "¿En qué se diferencia del Plan Cuidado?",
          answer:
            "El Plan Cuidado mantiene tu sitio funcionando. El Plan Visibilidad hace eso y además revisa cada mes cómo te encuentran Google y los asistentes de IA, con 2 horas extra para mejorar lo que haga falta. Cuesta 300.000 COP más al mes.",
        },
        {
          question: "¿Por qué cuesta menos que el SEO mensual de una agencia?",
          answer:
            "Porque no incluye escribir contenido ni conseguir enlaces, que es lo que más tiempo toma. Nos dedicamos a la parte técnica y a medir. Si necesitas contenido, lo cotizamos aparte.",
        },
        {
          question: "¿Puedo tenerlo si otra persona mantiene mi sitio?",
          answer:
            "No. Para hacer ajustes cada mes necesitamos mantener el sitio con el Plan Cuidado. Si tu sitio lo mantiene alguien más, la Auditoría SEO y GEO te dice qué arreglar.",
        },
        {
          question: "¿Qué pasa con las horas que no uso?",
          answer:
            "No se acumulan al mes siguiente. Si un mes necesitas más, el resto se cotiza a 120.000 COP la hora antes de hacerlo.",
        },
      ],
    },
    en: {
      metaTitle: "Visibility Plan: monthly SEO and GEO tracking",
      metaDescription:
        "The Care Plan plus 2 hours a month of SEO and GEO, a Search Console report and a monthly test in AI assistants. From COP 590,000 a month.",
      problem: [
        "Your site works, but you don't know whether people find it. Google and AI assistants often change how they choose what to show, and a new error can drop you from the results without you noticing.",
        "The Visibility Plan includes everything in the Care Plan and, on top of that, every month we check how Google and AI assistants find you and spend 2 more hours improving whatever needs it. It is available for the sites and stores we maintain.",
      ],
      includes: [
        "Everything in the Care Plan: hosting and domain monitoring, backups, updates, security, 2 hours of changes and the monthly report.",
        "2 more hours a month for SEO and GEO work. Hours you don't use don't carry over.",
        "A Search Console report (Google's free tool that shows how it sees your site): what people search for before they arrive, how many click and which pages go up or down. Once there is data, also how you do in Google's AI features.",
        "The same 10-question test in ChatGPT, Gemini, Perplexity and Google's AI features, every month, to see whether you appear and how you're described.",
        "A check that search crawlers (the programs Google and AI assistants use to go through your site) can still get in and that no new errors have shown up.",
        "Your Google profile kept current, with the same details as your site.",
      ],
      excludes: [
        "Writing articles or new content every month: quoted separately.",
        "Getting links from other sites.",
        "Advertising and social media.",
        "Sites we don't maintain. For those there is the SEO and GEO audit.",
        "A guarantee of rankings. Changes on Google and in AI assistants take time and don't depend on us alone.",
      ],
      payment:
        "COP 590,000 a month for a website and COP 790,000 a month for a Store. If you sign it together with the build, you get 10% off: COP 531,000 or COP 711,000 a month. The minimum term is 3 months, paid monthly in advance within the first 5 days of each month. Final prices, no VAT added.",
      faq: [
        {
          question: "How is it different from the Care Plan?",
          answer:
            "The Care Plan keeps your site running. The Visibility Plan does that and also checks every month how Google and AI assistants find you, with 2 extra hours to improve whatever needs it. It costs COP 300,000 more a month.",
        },
        {
          question: "Why does it cost less than an agency's monthly SEO?",
          answer:
            "Because it doesn't include writing content or building links, which is what takes the most time. We focus on the technical side and on measuring. If you need content, we quote it separately.",
        },
        {
          question: "Can I have it if someone else maintains my site?",
          answer:
            "No. To make changes every month we need to maintain the site with the Care Plan. If someone else looks after your site, the SEO and GEO audit tells you what to fix.",
        },
        {
          question: "What happens to hours I don't use?",
          answer:
            "They don't carry over to the next month. If you need more in a given month, the rest is quoted at COP 120,000 an hour before we start.",
        },
      ],
    },
  },
};

export function getPackageSlugs(): PackageSlug[] {
  return Object.keys(PACKAGE_CONTENT) as PackageSlug[];
}

export function getPackageContent(
  slug: string,
  lang: string,
): PackageContent | null {
  if (!Object.hasOwn(PACKAGE_CONTENT, slug)) return null;
  return PACKAGE_CONTENT[slug as PackageSlug]?.[lang === "es" ? "es" : "en"] ?? null;
}
