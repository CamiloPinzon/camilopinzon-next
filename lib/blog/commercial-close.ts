/**
 * Cierre comercial al final de cada entrada del blog.
 * El paquete se elige por la categoría (tag) de la entrada. El tag viene siempre
 * en español, sea cual sea el idioma de la página. Sin coincidencia, el cierre
 * ofrece el diagnóstico gratis en lugar de empujar un paquete que no viene al caso.
 */
export type CloseLang = "en" | "es";

export interface CloseCopy {
  title: string;
  text: string;
}

export interface CommercialClose {
  /** Slug del paquete relacionado, o null para el cierre general */
  packageSlug: string | null;
  copy: Record<CloseLang, CloseCopy>;
}

const CARE_PLAN: CommercialClose = {
  packageSlug: "plan-cuidado",
  copy: {
    es: {
      title: "¿Tu sitio necesita este tipo de revisiones?",
      text: "Con el Plan Cuidado actualizamos tu sitio, hacemos copias de seguridad y vigilamos que siga en línea. Incluye 2 horas al mes para tus cambios y es voluntario.",
    },
    en: {
      title: "Does your site need this kind of upkeep?",
      text: "With the Care Plan we update your site, keep backups and check that it stays online. It includes 2 hours a month for your changes and it is optional.",
    },
  },
};

const STORE: CommercialClose = {
  packageSlug: "tienda",
  copy: {
    es: {
      title: "¿Todavía cobras por transferencia y chat?",
      text: "Armamos una tienda en español e inglés que cobra con Wompi o Mercado Pago y te avisa de cada pedido. Si en 15 días hábiles no está cobrando, te devolvemos el anticipo.",
    },
    en: {
      title: "Still getting paid by bank transfer and chat?",
      text: "We build a Spanish and English store that takes payments with Wompi or Mercado Pago and notifies you of every order. If it isn't taking payments in 15 business days, we refund your deposit.",
    },
  },
};

const STARTER: CommercialClose = {
  packageSlug: "arranque",
  copy: {
    es: {
      title: "¿Tus clientes te encuentran en Google?",
      text: "Arranque es una página en español e inglés para que te encuentren y te escriban por WhatsApp, un formulario o tu agenda. Trae SEO y GEO de base y queda lista en 7 días hábiles.",
    },
    en: {
      title: "Can your customers find you on Google?",
      text: "Starter is a Spanish and English page that gets you found and lets people reach you by WhatsApp, a form or your booking calendar. It comes with basic SEO and GEO and is ready in 7 business days.",
    },
  },
};

const AUDIT: CommercialClose = {
  packageSlug: "auditoria-seo-geo",
  copy: {
    es: {
      title: "¿Tu sitio aparece cuando te buscan?",
      text: "En la auditoría SEO y GEO revisamos tu sitio, aunque no lo hayamos hecho nosotros, y te decimos en orden qué le impide aparecer en Google y en asistentes de IA como ChatGPT. Recibes el informe en 3 días hábiles.",
    },
    en: {
      title: "Does your site show up when people search for you?",
      text: "In the SEO and GEO audit we review your website, even if we didn't build it, and tell you in order what keeps it from showing up on Google and in AI assistants like ChatGPT. You get the report in 3 business days.",
    },
  },
};

const GENERAL: CommercialClose = {
  packageSlug: null,
  copy: {
    es: {
      title: "¿Hablamos de tu negocio?",
      text: "Cuéntanos a qué se dedica tu negocio y cómo te llegan clientes hoy. En 20 minutos, sin costo, te decimos qué paquete te sirve.",
    },
    en: {
      title: "Shall we talk about your business?",
      text: "Tell us what your business does and how customers reach you today. In 20 minutes, at no cost, we tell you which package fits.",
    },
  },
};

/** Clave del tag sin tildes ni mayúsculas, para que "Next.js" y "next.js" coincidan. */
function normalizeTag(tag: string): string {
  return tag
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

const CLOSE_BY_TAG: Record<string, CommercialClose> = {
  wordpress: CARE_PLAN,
  "next.js": CARE_PLAN,
  "ia y pagos": STORE,
  "rendimiento y seo tecnico": AUDIT,
  "frontend y ui": STARTER,
};

export function getCommercialClose(tag: string | undefined): CommercialClose {
  if (!tag) return GENERAL;
  return CLOSE_BY_TAG[normalizeTag(tag)] ?? GENERAL;
}
