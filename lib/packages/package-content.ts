/**
 * Contenido largo de las páginas de paquete (/[lang]/servicios/[paquete]).
 * Nombre, precio, plazo y mensaje de WhatsApp salen de `t.services.items`.
 * Una página existe solo cuando su paquete tiene contenido aquí, en los dos idiomas.
 */
export type PackageSlug =
  | "arranque"
  | "tienda"
  | "automatizacion-whatsapp"
  | "plan-cuidado";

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
      metaTitle: "Arranque: tu página web conectada a WhatsApp",
      metaDescription:
        "Página de una sola vista en español e inglés, con catálogo de WhatsApp y perfil de Google. 2.400.000 COP, lista en 7 días hábiles.",
      problem: [
        "Vendes por WhatsApp e Instagram, pero quien busca tu servicio en Google no te encuentra. O ya tienes una página y casi nadie la visita.",
        "Arranque es una página corta y clara que muestra qué haces, dónde estás y cómo escribirte. Al tocar el botón se abre tu WhatsApp con el mensaje ya escrito. Sirve sobre todo a negocios que atienden con cita, como peluquerías, barberías o spas.",
      ],
      includes: [
        "Una página con portada, tus servicios o productos, quiénes son, ubicación, preguntas frecuentes y contacto.",
        "Español e inglés, con un selector para cambiar de idioma.",
        "Diseño con tu logo y tus colores, que se ve bien en el celular.",
        "Los textos en los dos idiomas: los redactamos a partir de una conversación contigo y tú los apruebas.",
        "Botón de WhatsApp con el mensaje ya escrito.",
        "Catálogo de WhatsApp Business con hasta 20 productos o servicios, en el idioma que elijas.",
        "Perfil de Google Business creado o corregido, para que aparezcas en Google Maps.",
        "Google Analytics, para ver las visitas y los clics al botón de WhatsApp.",
        "Publicación en tu dominio (la dirección de tu página, como tunegocio.com) y política de tratamiento de datos.",
        "Dos rondas de ajustes antes de publicar.",
      ],
      excludes: [
        "Pagos en línea ni carrito. Para eso está la Tienda lista para vender.",
        "Más de una página.",
        "Logo o identidad de marca.",
        "Fotos profesionales: usamos las que tengas.",
        "Publicidad en Google o Instagram.",
        "Mensajes automáticos por WhatsApp. Eso es el paquete de Automatización.",
        "Otros idiomas además de español e inglés.",
        "Cambios después de publicar. La página no se edita sola: los hacemos nosotros, dentro de las 2 horas al mes del Plan Cuidado o cotizados a 120.000 COP la hora.",
      ],
      payment:
        "Pagas 720.000 COP para empezar (30 %) y 1.680.000 COP contra entrega (70 %), antes de publicar. El Plan Cuidado es voluntario: 290.000 COP al mes, o 261.000 COP (10 % de descuento) si lo contratas junto con la página, por mínimo 3 meses y desde el mes siguiente a la entrega. Precios finales, sin IVA.",
      faq: [
        {
          question: "¿Qué necesitan de mí para empezar?",
          answer:
            "El logo o el nombre del negocio, fotos, la lista de servicios con precios, tu número de WhatsApp Business y un correo de Google para el perfil. El dominio lo compras tú y queda a tu nombre; si no sabes cómo, te guiamos.",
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
      metaTitle: "Starter: a website connected to your WhatsApp",
      metaDescription:
        "A one-page website in Spanish and English, with a WhatsApp catalog and your Google profile. COP 2,400,000, ready in 7 business days.",
      problem: [
        "You sell through WhatsApp and Instagram, but people searching Google for what you do can't find you. Or you already have a website and hardly anyone visits it.",
        "Starter is a short, clear page that shows what you do, where you are and how to reach you. One tap on the button opens your WhatsApp with the message already written. It suits appointment businesses best, such as hair salons, barbershops and spas.",
      ],
      includes: [
        "One page with a cover, your services or products, who you are, location, frequently asked questions and contact.",
        "Spanish and English, with a language switcher.",
        "A design with your logo and colors that looks right on a phone.",
        "Copy in both languages: we write it after a conversation with you, and you approve it.",
        "A WhatsApp button with the message already written.",
        "A WhatsApp Business catalog with up to 20 products or services, in the language you choose.",
        "A Google Business profile, created or fixed, so you show up on Google Maps.",
        "Google Analytics, so you can see visits and clicks on the WhatsApp button.",
        "Publishing on your domain (your web address, like yourbusiness.com) and a data processing policy.",
        "Two rounds of adjustments before we publish.",
      ],
      excludes: [
        "Online payments or a cart. That is the Ready-to-sell store.",
        "More than one page.",
        "A logo or brand identity.",
        "Professional photography: we use the photos you have.",
        "Ads on Google or Instagram.",
        "Automated WhatsApp messages. That is the Automation package.",
        "Languages other than Spanish and English.",
        "Changes after publishing. You don't edit this page yourself: we make the changes, within the Care Plan's 2 hours a month or quoted at COP 120,000 an hour.",
      ],
      payment:
        "You pay COP 720,000 to start (30%) and COP 1,680,000 on delivery (70%), before we publish. The Care Plan is optional: COP 290,000 a month, or COP 261,000 (10% off) if you sign it together with the page, for at least 3 months starting the month after delivery. Final prices, no VAT added.",
      faq: [
        {
          question: "What do you need from me to get started?",
          answer:
            "Your logo or business name, photos, your list of services with prices, your WhatsApp Business number and a Google email for the profile. You buy the domain and it stays in your name; if you don't know how, we walk you through it.",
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
        "Con la tienda, tu cliente elige, paga y recibe la confirmación sin esperar a que le respondas. A ti te llega el aviso del pedido. Es para marcas de producto: café, cosmética, moda, alimentos y similares.",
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
        "With the store, your customer picks, pays and gets a confirmation without waiting for you to reply. You get a notice about the order. It is built for product brands: coffee, cosmetics, fashion, food and the like.",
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
        "La automatización responde lo de siempre y recuerda cada cita desde tu propio número, en el idioma que elija quien escribe. Lo que no entiende te lo pasa a ti. Es un adicional: se contrata con un Arranque o una Tienda, o sola si ya tienes una cuenta de WhatsApp Business verificada por Meta.",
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
        "The automation answers the usual questions and reminds people of each appointment from your own number, in the language the sender picks. Anything it can't handle comes to you. It is an add-on: you take it with a Starter or a Store, or on its own if you already have a WhatsApp Business account verified by Meta.",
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
        "Tu página se publicó y quedó funcionando. Pero un sitio no se cuida solo: los plugins se desactualizan, un vencimiento se pasa y cuando algo se rompe nadie sabe a quién llamar.",
        "El Plan Cuidado es el mantenimiento mensual de tu Arranque o tu Tienda. Nos encargamos de que siga en línea, al día y seguro, en español y en inglés, para que no tengas que pensar en eso. Es voluntario.",
        "Se parece a contratar un webmaster, pero no es igual. Un webmaster de mantenimiento cuida que el sitio funcione, y eso lo hacemos. Escribir contenido nuevo cada mes o trabajar para que Google te muestre más no va incluido.",
      ],
      includes: [
        "Administración del hosting (el servicio que mantiene tu sitio en internet) y del dominio: vigilamos que el sitio esté arriba y que nada se venza.",
        "Copias de seguridad: diarias en la Tienda y semanales en el sitio. Si algo se rompe, las restauramos.",
        "Actualizaciones de WordPress, WooCommerce y plugins, o de las piezas de tu página, probadas antes de publicarlas.",
        "El plugin de traducción de la Tienda al día, con la licencia que lo sostiene.",
        "Seguridad: vigilamos el sitio y, si hay un problema, lo atendemos.",
        "2 horas al mes para cambios: textos, fotos, banners, productos y la revisión de tus flujos de WhatsApp si los tienes. Cada cambio sale en español y en inglés, de esas mismas 2 horas. Las horas que no uses no se acumulan.",
        "Un reporte mensual: cuánto estuvo arriba el sitio, qué se actualizó, el estado de las copias, las visitas, los clics a WhatsApp y en qué usamos tus horas.",
        "Respuesta a tus mensajes en 1 día hábil.",
      ],
      excludes: [
        "La factura del hosting y del dominio. La pagas tú al proveedor, desde tu cuenta.",
        "Cambios que pasen de las 2 horas: 120.000 COP la hora, cotizados antes de hacerlos.",
        "Rediseños o funciones nuevas. Se cotizan aparte.",
        "Contenido nuevo cada mes, como blog o publicaciones. Se cotiza.",
        "Posicionamiento en Google (SEO). Se cotiza.",
        "Publicidad y redes sociales.",
        "Arreglar daños que vengan de cambios hechos por otra persona sin avisarnos.",
      ],
      payment:
        "290.000 COP al mes para un sitio de Arranque y 490.000 COP al mes para una Tienda. Si lo contratas junto con la página, tienes 10 % de descuento: 261.000 o 441.000 COP al mes. Es por mínimo 3 meses y se cobra desde el mes siguiente a la entrega. Se paga por adelantado, dentro de los primeros 5 días de cada mes. Precios finales, sin IVA.",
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
        "Your site went live and it works. But a website doesn't look after itself: plugins fall out of date, a renewal slips by, and when something breaks nobody knows who to call.",
        "The Care Plan is the monthly upkeep for your Starter or your Store. We make sure it stays online, updated and secure, in Spanish and English, so you don't have to think about it. It is optional.",
        "It is similar to hiring a webmaster, but not the same. A maintenance webmaster makes sure the site works, and that is what we do. Writing new content every month or working to get you more visibility on Google is not included.",
      ],
      includes: [
        "Management of your hosting (the service that keeps your site on the internet) and your domain: we check that the site is up and that nothing expires.",
        "Backups: daily for the Store and weekly for the site. If something breaks, we restore them.",
        "Updates to WordPress, WooCommerce and plugins, or to the pieces of your page, tested before we publish them.",
        "The Store's translation plugin kept up to date, along with the license behind it.",
        "Security: we monitor the site and, if there is a problem, we deal with it.",
        "2 hours a month for changes: text, photos, banners, products and a check of your WhatsApp flows if you have them. Every change goes out in Spanish and English, from those same 2 hours. Hours you don't use don't carry over.",
        "A monthly report: how long the site was up, what we updated, the state of the backups, visits, WhatsApp clicks and what we used your hours on.",
        "A reply to your messages within 1 business day.",
      ],
      excludes: [
        "The hosting and domain bills. You pay the provider directly, from your own account.",
        "Changes beyond the 2 hours: COP 120,000 an hour, quoted before we do them.",
        "Redesigns or new features. Those are quoted separately.",
        "New content every month, such as a blog or posts. Quoted separately.",
        "Google ranking work (SEO). Quoted separately.",
        "Advertising and social media.",
        "Fixing damage caused by changes someone else made without telling us.",
      ],
      payment:
        "COP 290,000 a month for a Starter site and COP 490,000 a month for a Store. If you sign it together with the page, you get 10% off: COP 261,000 or COP 441,000 a month. The minimum term is 3 months, billed from the month after delivery. You pay monthly in advance, within the first 5 days of each month. Final prices, no VAT added.",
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
