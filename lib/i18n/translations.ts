export type Lang = "en" | "es";

const translations = {
  en: {
    nav: {
      home: "Home",
      experience: "Experience",
      services: "Services",
      portfolio: "Success Stories",
      news: "Updates",
      blog: "Blog",
      contact: "Contact",
    },
    hero: {
      profileLabel: "Profile information",
      aboutLabel: "About us",
      bio: "A dedicated engineering team. We design, build, and scale premium digital products with high performance, accessibility, and clean code at their core.",
      contactLabel: "Contact",
      emailLink: "Send us an email",
      contactBtn: "Contact us",
      eyebrow: "Websites and online stores for businesses that sell on WhatsApp and Instagram",
      headline1: "Your website,",
      headlineEm: "ready to sell",
      headline2: "through WhatsApp.",
      subtext:
        "We build websites and online stores in Spanish and English for businesses that already sell on WhatsApp and Instagram. From 7 business days, at a fixed price.",
      btnDiagnostic: "Book your free assessment",
      btnPackages: "See packages and prices",
      whatsappMessage: "Hi, I'd like to book a free assessment for my business.",
      statYears: "Years of experience",
    },
    techStack: {
      sectionLabel: "Tools & Infrastructure",
      sectionTitle: "Our",
      sectionTitleEm: "Toolset",
      ariaLabel: "Technologies we use",
    },
    blog: {
      sectionLabel: "Content & Learning",
      sectionTitle: "Latest",
      sectionTitleEm: "blog posts",
      filterAll: "All",
      emptyState: "No articles in this category yet",
      viewAll: "View all",
      pageTitle: "The Blog",
      pageSubtitle:
        "Explore our thoughts, tutorials, and experiences on frontend development, UI/UX design, and industry insights.",
      noArticles: "No published articles yet.",
      readTime: "{time} read",
      readArticle: "Read full article",
      featuredBadge: "⭐ Featured",
    },
    news: {
      sectionLabel: "Announcements & Updates",
      sectionTitle: "Latest",
      sectionTitleEm: "News",
      emptyState: "No news announcements posted yet",
    },
    experience: {
      pageTitle: "Our Corporate Track Record",
      pageSubtitle:
        "A detailed look at the professional journey and the organizations our team members have collaborated with.",
    },
    footer: {
      role: "Tech Services",
      navLabel: "Footer navigation",
      links: ["Home", "Experience", "Services", "Blog", "Contact"],
      newsletterLabel: "Subscribe for updates",
      newsletterSub: "Stay updated with the latest blog posts.",
      newsletterBtn: "Subscribe",
      newsletterPlaceholder: "your@email.com",
      newsletterSuccess: "Subscribed!",
      newsletterError: "Error subscribing. Please try again.",
    },
    brands: {
      title: "Brands that trust our work",
      subtitle:
        "We have helped companies create powerful digital experiences. Yours could be next.",
      ariaLabel: "Client brands",
    },
    blogPost: {
      backLink: "← Back to Home",
      faqTitle: "Frequently Asked Questions",
    },
    services: {
      ariaLabel: "Services offered",
      sectionLabel: "Our Services",
      title: "Packages",
      titleEm: "and prices",
      learnMore: "Learn more →",
      subtitle:
        "Four packages with a fixed price and a clear deadline. Everything comes in Spanish and English.",
      fromLabel: "From",
      footnote:
        "Prices are in Colombian pesos, final and without VAT. You pay 30% to start and 70% on delivery, before we publish. Deadlines count from the day we receive all the material we need. Every Starter and every Store is signed with a Care Plan for at least 6 months, billed from the month after delivery.",
      items: [
        {
          title: "Starter",
          description:
            "A website in Spanish and English that sends customers to your WhatsApp. It includes a catalog and your Google profile.",
          price: "COP 2,400,000",
          priceSuffix: "",
          termLabel: "Delivery",
          term: "7 business days",
          note: "Two rounds of adjustments before we publish.",
          cta: "Message us on WhatsApp",
          ctaAria: "Message us on WhatsApp about the Starter package",
          whatsappMessage:
            "Hi, I'm interested in the Starter package for my business. How do we get started?",
        },
        {
          title: "Ready-to-sell store",
          description:
            "An online store in Spanish and English that takes payments on its own and notifies you of every order on WhatsApp.",
          price: "COP 7,900,000",
          priceSuffix: "",
          termLabel: "Delivery",
          term: "15 business days",
          note: "If it isn't taking payments in that time, we refund your deposit. The deadline counts from the day we receive all the material we need.",
          cta: "Message us on WhatsApp",
          ctaAria: "Message us on WhatsApp about the Ready-to-sell store package",
          whatsappMessage:
            "Hi, I'm interested in the Ready-to-sell store package. Can we talk about my products?",
        },
        {
          title: "WhatsApp automation",
          description:
            "Your WhatsApp answers the usual questions and reminds people of their appointments, in Spanish or English.",
          price: "COP 1,800,000",
          priceSuffix: "",
          termLabel: "Delivery",
          term: "5 business days",
          note: "You add it to a Starter or a Store, or on its own if you already have a WhatsApp Business account verified by Meta.",
          cta: "Message us on WhatsApp",
          ctaAria: "Message us on WhatsApp about the WhatsApp automation package",
          whatsappMessage:
            "Hi, I'm interested in the WhatsApp automation package. Can you tell me what I need to get started?",
        },
        {
          title: "Care Plan",
          description:
            "We keep your site up, updated and secure, with 2 hours a month for changes.",
          price: "COP 290,000",
          priceSuffix: "a month",
          termLabel: "Commitment",
          term: "6 months minimum",
          note: "COP 290,000 a month for a Starter site, COP 490,000 a month for a Store.",
          cta: "Message us on WhatsApp",
          ctaAria: "Message us on WhatsApp about the Care Plan",
          whatsappMessage:
            "Hi, I'd like to know more about the Care Plan for my website.",
        },
      ],
    },
    portfolio: {
      ariaLabel: "Success Stories",
      sectionLabel: "Success Stories",
      title: "Success",
      titleEm: "Stories",
      viewProject: "View Case Study",
      items: [
        {
          title: "AI-Powered Platform & CMS",
          description:
            "Designed and engineered a high-performance custom web application and CMS using Next.js, React 19, and TypeScript. Implemented an autonomous business assistant powered by Google Gemini Flash and live RAG context.",
          tags: ["Next.js", "React 19", "Gemini AI", "TypeScript", "SCSS"],
        },
        {
          title: "Google Wallet / Pay Forms",
          description:
            "We engineered frontend forms and managed CMS content for the global Google Wallet platform. We resolved complex architectural challenges like full RTL (Right-to-Left) and LTR layout support.",
          tags: ["TypeScript", "Frontend Forms", "RTL/LTR", "CMS"],
        },
        {
          title: "Disney Cruise Line UI",
          description:
            "We developed critical UI components for the official cruise booking platform. Led the migration of legacy JavaScript codebases into a modern, robust React and TypeScript architecture.",
          tags: ["React", "TypeScript", "UI Components", "Migration"],
        },
        {
          title: "Interactive Experience — Chocolates Jet",
          description:
            "We digitized Colombia's most iconic sticker album into an interactive web experience. Engineered gamification mechanics, virtual transactions, and user engagement loops.",
          tags: ["PHP", "JavaScript", "Gamification", "MySQL"],
        },
      ],
    },
    contact: {
      ariaLabel: "Contact form",
      sectionLabel: "Get In Touch",
      title: "Let's",
      titleEm: "Work Together",
      description:
        "We are currently available for corporate contracts, freelance development, and dedicated team hiring. If you have a project that needs specialized software engineering, we'd love to hear about it.",
      nameLabel: "Your Name",
      namePlaceholder: "John Doe",
      emailLabel: "Your Email",
      emailPlaceholder: "john@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Tell us about your project...",
      submitBtn: "Send Message",
      successMsg: "Message sent successfully! We will contact you soon.",
      successSub: "Check your inbox for a confirmation email.",
      sending: "Sending...",
      errorDefault: "Error sending message.",
      errorUnexpected: "Unexpected error sending message.",
    },
    emails: {
      contactSubject: "We have received your message",
      contactGreeting: "Hello, {name}!",
      contactThanks: "Thanks for reaching out. This email is to confirm that we have successfully received your message.",
      contactFollowUp: "We will review your inquiry and get back to you as soon as possible.",
      contactSignOff: "Best regards,",
      newsletterSubject: "Welcome to our Newsletter!",
      newsletterGreeting: "Hello!",
      newsletterThanks: "Thank you for subscribing to our Newsletter.",
      newsletterFollowUp: "From now on, you will receive our latest articles and exclusive content directly in your inbox.",
      newsletterSignOff: "Best regards,",
      newPostSubject: "New Post: {title}",
      newPostGreeting: "Hello!",
      newPostMessage: "We just published a new article on our blog: '{title}'.",
      newPostCta: "Read the full article",
      unsubscribe: "Unsubscribe from these emails",
    },
    blogNewsletter: {
      title: "Did you like the content?",
      subtitle: "Receive new articles directly in your inbox. No spam, only learning.",
      placeholder: "your@email.com",
      btn: "Subscribe",
      successTitle: "Subscription successful!",
      successSub: "Check your inbox for a welcome email.",
      errorDefault: "Error subscribing.",
      errorUnexpected: "Unexpected error.",
      ariaLabel: "Blog subscription",
    },
    seo: {
      title: "Camilo Pinzón — Tech Services & Web Development",
      description: "Custom web development agency specializing in React, Next.js, and high-impact digital solutions. Explore our success stories, services, and corporate expertise.",
      keywords: ["Camilo Pinzon", "Web Development Agency", "Software Development Company", "React", "Next.js", "JavaScript", "TypeScript", "Colombia", "Remote"],
      ogTitle: "Camilo Pinzón — High-Performance Web Services",
      ogDescription: "Creating robust software architectures and stunning visual interfaces. Available for dedicated hiring and corporate contracts worldwide.",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      experience: "Trayectoria",
      services: "Servicios",
      portfolio: "Casos de Éxito",
      news: "Novedades",
      blog: "Blogs",
      contact: "Contacto",
    },
    hero: {
      profileLabel: "Información de perfil",
      aboutLabel: "Sobre nosotros",
      bio: "Equipo dedicado al desarrollo web premium. Diseñamos, construimos y escalamos productos digitales de alto rendimiento con código limpio y accesibilidad nativa.",
      contactLabel: "Contacto",
      emailLink: "Envíanos un correo",
      contactBtn: "Contáctanos",
      eyebrow: "Páginas y tiendas para negocios que venden por WhatsApp e Instagram",
      headline1: "Tu web,",
      headlineEm: "lista para vender",
      headline2: "por WhatsApp.",
      subtext:
        "Hacemos páginas y tiendas en español e inglés para negocios que ya venden por WhatsApp e Instagram. Desde 7 días hábiles, con precio cerrado.",
      btnDiagnostic: "Agenda tu diagnóstico gratis",
      btnPackages: "Ver paquetes y precios",
      whatsappMessage: "Hola, quiero agendar un diagnóstico gratis para mi negocio.",
      statYears: "Años de experiencia",
    },
    techStack: {
      sectionLabel: "Herramientas & Infraestructura",
      sectionTitle: "Nuestras",
      sectionTitleEm: "Herramientas",
      ariaLabel: "Tecnologías que utilizamos",
    },
    blog: {
      sectionLabel: "Contenido & Aprendizaje",
      sectionTitle: "Últimas publicaciones",
      sectionTitleEm: "del blog",
      filterAll: "Todos",
      emptyState: "No hay artículos en esta categoría aún",
      viewAll: "Ver todos",
      pageTitle: "El Blog",
      pageSubtitle:
        "Explora nuestros pensamientos, tutoriales y experiencias sobre desarrollo frontend, diseño UI/UX y novedades del sector.",
      noArticles: "No hay artículos publicados aún.",
      readTime: "{time} lectura",
      readArticle: "Leer artículo completo",
      featuredBadge: "⭐ Destacado",
    },
    news: {
      sectionLabel: "Anuncios & Novedades",
      sectionTitle: "Últimas",
      sectionTitleEm: "Noticias",
      emptyState: "No hay noticias publicadas aún",
    },
    experience: {
      pageTitle: "Nuestra Trayectoria Corporativa",
      pageSubtitle:
        "Un vistazo detallado a la trayectoria profesional y las organizaciones con las que nuestro equipo ha colaborado.",
    },
    footer: {
      role: "Servicios Tecnológicos",
      navLabel: "Pie de página",
      links: ["Inicio", "Experiencia", "Servicios", "Blog", "Contacto"],
      newsletterLabel: "Suscríbete para actualizaciones",
      newsletterSub: "Manténte al tanto con los últimos blogs.",
      newsletterBtn: "Suscribir",
      newsletterPlaceholder: "tu@correo.com",
      newsletterSuccess: "¡Suscrito!",
      newsletterError: "Error al suscribirse. Intenta de nuevo.",
    },
    brands: {
      title: "Marcas que confían en nuestro trabajo",
      subtitle:
        "Hemos ayudado a empresas a crear experiencias digitales poderosas. La tuya podría ser la siguiente.",
      ariaLabel: "Marcas clientes",
    },
    blogPost: {
      backLink: "← Volver al Inicio",
      faqTitle: "Preguntas Frecuentes",
    },
    services: {
      ariaLabel: "Servicios ofrecidos",
      sectionLabel: "Nuestros Servicios",
      title: "Paquetes",
      titleEm: "y precios",
      learnMore: "Ver detalles →",
      subtitle:
        "Cuatro paquetes con precio fijo y plazo claro. Todo viene en español e inglés.",
      fromLabel: "Desde",
      footnote:
        "Precios en pesos colombianos, finales y sin IVA. Pagas 30 % para empezar y 70 % contra entrega, antes de publicar. Los plazos cuentan desde que recibimos todo el material necesario. Cada Arranque y cada Tienda se firma con Plan Cuidado por mínimo 6 meses, cobrado desde el mes siguiente a la entrega.",
      items: [
        {
          title: "Arranque",
          description:
            "Una página en español e inglés que lleva clientes a tu WhatsApp. Incluye catálogo y tu perfil de Google.",
          price: "2.400.000 COP",
          priceSuffix: "",
          termLabel: "Plazo",
          term: "7 días hábiles",
          note: "Dos rondas de ajustes antes de publicar.",
          cta: "Escríbenos por WhatsApp",
          ctaAria: "Escríbenos por WhatsApp sobre el paquete Arranque",
          whatsappMessage:
            "Hola, me interesa el paquete Arranque para mi negocio. ¿Cómo empezamos?",
        },
        {
          title: "Tienda lista para vender",
          description:
            "Una tienda en español e inglés que cobra sola y te avisa de cada pedido por WhatsApp.",
          price: "7.900.000 COP",
          priceSuffix: "",
          termLabel: "Plazo",
          term: "15 días hábiles",
          note: "Si no está cobrando en ese plazo, te devolvemos el anticipo. El plazo cuenta desde que recibimos todo el material necesario.",
          cta: "Escríbenos por WhatsApp",
          ctaAria:
            "Escríbenos por WhatsApp sobre el paquete Tienda lista para vender",
          whatsappMessage:
            "Hola, me interesa el paquete Tienda lista para vender. ¿Podemos hablar de mis productos?",
        },
        {
          title: "Automatización de WhatsApp",
          description:
            "Tu WhatsApp responde lo de siempre y recuerda las citas, en español o en inglés.",
          price: "1.800.000 COP",
          priceSuffix: "",
          termLabel: "Plazo",
          term: "5 días hábiles",
          note: "Se suma a un Arranque o a una Tienda, o va sola si ya tienes una cuenta de WhatsApp Business verificada en Meta.",
          cta: "Escríbenos por WhatsApp",
          ctaAria:
            "Escríbenos por WhatsApp sobre el paquete Automatización de WhatsApp",
          whatsappMessage:
            "Hola, me interesa el paquete Automatización de WhatsApp. ¿Qué necesito para empezar?",
        },
        {
          title: "Plan Cuidado",
          description:
            "Nos encargamos de que tu sitio siga arriba, actualizado y seguro, con 2 horas al mes para cambios.",
          price: "290.000 COP",
          priceSuffix: "al mes",
          termLabel: "Compromiso",
          term: "Mínimo 6 meses",
          note: "290.000 COP al mes para un sitio de Arranque, 490.000 COP al mes para una Tienda.",
          cta: "Escríbenos por WhatsApp",
          ctaAria: "Escríbenos por WhatsApp sobre el Plan Cuidado",
          whatsappMessage:
            "Hola, quiero saber más del Plan Cuidado para mi sitio web.",
        },
      ],
    },
    portfolio: {
      ariaLabel: "Casos de Éxito",
      sectionLabel: "Casos de Éxito",
      title: "Casos de",
      titleEm: "Éxito",
      viewProject: "Ver Caso de Éxito",
      items: [
        {
          title: "Google Wallet / Pay Forms",
          description:
            "Maquetación de formularios frontend y administración en CMS propio para la plataforma global de Google Wallet. Resolución de retos complejos de accesibilidad y diseño como el soporte integral para layouts RTL y LTR.",
          tags: ["TypeScript", "Formularios UI", "RTL/LTR", "CMS"],
        },
        {
          title: "Disney Cruise Line UI",
          description:
            "Desarrollo de componentes UI críticos para la plataforma oficial de reservas de Disney Cruise Line. Lideramos la migración de bases de código JavaScript legacy hacia una arquitectura moderna con React y TypeScript.",
          tags: ["React", "TypeScript", "Componentes UI", "Migración"],
        },
        {
          title: "Experiencia Interactiva — Chocolates Jet",
          description:
            "Digitalización del icónico álbum de cromos de Chocolates Jet a una experiencia web interactiva. Implementamos mecánicas de gamificación, ludificación y un sistema de transacciones virtuales.",
          tags: ["PHP", "JavaScript", "Gamification", "MySQL"],
        },
      ],
    },
    contact: {
      ariaLabel: "Formulario de contacto",
      sectionLabel: "Contáctanos",
      title: "Trabajemos",
      titleEm: "Juntos",
      description:
        "Estamos disponibles para contratos corporativos, desarrollo de proyectos y contratación dedicada. Si tienes una iniciativa que requiere de ingeniería especializada, nos encantaría conocerla.",
      nameLabel: "Tu Nombre",
      namePlaceholder: "Juan Pérez",
      emailLabel: "Tu Correo",
      emailPlaceholder: "juan@ejemplo.com",
      messageLabel: "Mensaje",
      messagePlaceholder: "Cuéntanos sobre tu proyecto...",
      submitBtn: "Enviar Mensaje",
      successMsg: "¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.",
      successSub: "Revisa tu bandeja de entrada para el correo de confirmación.",
      sending: "Enviando...",
      errorDefault: "Error al enviar el mensaje.",
      errorUnexpected: "Error inesperado al enviar el mensaje.",
    },
    emails: {
      contactSubject: "Hemos recibido tu mensaje",
      contactGreeting: "¡Hola, {name}!",
      contactThanks: "Gracias por escribirnos. Este correo es para confirmarte que hemos recibido tu mensaje correctamente.",
      contactFollowUp: "Estaremos revisando tu consulta y nos pondremos en contacto contigo lo más pronto posible.",
      contactSignOff: "Un saludo,",
      newsletterSubject: "¡Bienvenido a nuestro Newsletter!",
      newsletterGreeting: "¡Hola!",
      newsletterThanks: "Gracias por suscribirte a nuestro Newsletter.",
      newsletterFollowUp: "De ahora en adelante, recibirás nuestros nuevos artículos y contenido exclusivo directamente en tu bandeja de entrada.",
      newsletterSignOff: "Un saludo,",
      newPostSubject: "Nuevo Artículo: {title}",
      newPostGreeting: "¡Hola!",
      newPostMessage: "Acabamos de publicar un nuevo artículo en nuestro blog: '{title}'.",
      newPostCta: "Leer el artículo completo",
      unsubscribe: "Darse de baja de estos correos",
    },
    blogNewsletter: {
      title: "¿Te gustó el contenido?",
      subtitle: "Recibe los nuevos artículos directo en tu correo. Sin spam, solo aprendizaje.",
      placeholder: "tu@correo.com",
      btn: "Suscribirme",
      successTitle: "¡Suscripción exitosa!",
      successSub: "Revisa tu correo para el mensaje de bienvenida.",
      errorDefault: "Error al suscribirte.",
      errorUnexpected: "Error inesperado.",
      ariaLabel: "Suscripción al blog",
    },
    seo: {
      title: "Camilo Pinzón — Servicios Tecnológicos & Desarrollo Web",
      description: "Empresa de desarrollo web y soluciones de software de alto impacto. Nos especializamos en React, Next.js y experiencias digitales premium.",
      keywords: ["Camilo Pinzon", "Agencia de Desarrollo Web", "Empresa de Software", "React", "Next.js", "JavaScript", "TypeScript", "Colombia", "Remoto"],
      ogTitle: "Camilo Pinzón — Servicios Tecnológicos Premium",
      ogDescription: "Creando arquitecturas de software robustas e interfaces visuales deslumbrantes. Disponibles para contratación dedicada y proyectos corporativos.",
    },
  },
};

// Helper: retorna las traducciones del idioma pedido, con fallback a 'en'
export function getTranslations(lang: string) {
  return translations[lang as Lang] ?? translations["en"];
}
