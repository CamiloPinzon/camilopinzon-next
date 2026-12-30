"use server";

import { adminDb } from "@/lib/firebase/admin";
import { Resend } from "resend";
import {
  contactSchema,
  CONTACT_CHANNELS,
  CONTACT_PACKAGES,
} from "@/lib/validation/schemas";
import { getTranslations } from "@/lib/i18n/translations";
import { PRIVACY_POLICY_VERSION } from "@/lib/config/privacy";
import {
  renderContactAutoReplyHtml,
  renderAdminContactNotificationHtml,
} from "@/lib/emails/templates";

const resend = new Resend(process.env.RESEND_API_KEY);

// El aviso interno siempre va en español, sin importar el idioma del visitante.
const CHANNEL_LABELS_ES: Record<(typeof CONTACT_CHANNELS)[number], string> = {
  referrals: "Recomendaciones",
  website: "Su sitio web",
  instagram: "Instagram",
  whatsapp: "WhatsApp",
  physical: "Tienda o local",
  marketplace: "Marketplace (Mercado Libre, Rappi, etc.)",
  none: "Está empezando",
  other: "Otro",
};

const PACKAGE_LABELS_ES: Record<(typeof CONTACT_PACKAGES)[number], string> = {
  starter: "Arranque",
  corporate: "Sitio corporativo",
  audit: "Auditoría SEO y GEO",
  fixes: "Ajustes SEO y GEO",
  store: "Tienda lista para vender",
  automation: "Automatización de WhatsApp",
  care: "Plan Cuidado",
  visibility: "Plan Visibilidad",
  unsure: "No sabe, quiere que le recomendemos",
};

export async function submitContact(formData: FormData) {
  try {
    const raw = {
      name: formData.get("name"),
      email: formData.get("email"),
      sells: formData.get("sells"),
      channel: formData.get("channel"),
      package: formData.get("package"),
      whatsapp: formData.get("whatsapp") ?? "",
      privacy: formData.get("privacy"),
    };
    const recaptchaToken = formData.get("recaptchaToken") as string | null;
    const lang = (formData.get("lang") as string) || "en";

    const t = getTranslations(lang);
    const isDevelopment = process.env.NODE_ENV === "development";

    // 1. Validar con Zod
    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? t.contact.errorDefault;
      return { success: false, error: firstError };
    }

    const { name, email, sells, channel, package: pkg, whatsapp } = parsed.data;

    // 2. Validar reCAPTCHA (Solo en Producción)
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;

    if (!isDevelopment) {
      if (!recaptchaToken || !secretKey) {
        return {
          success: false,
          error: "Security validation unavailable. Please reload the page.",
        };
      }

      const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${recaptchaToken}`;
      const recaptchaRes = await fetch(verifyUrl, { method: "POST" });
      const recaptchaData = await recaptchaRes.json();

      if (!recaptchaData.success || recaptchaData.score < 0.5) {
        console.error("reCAPTCHA falló:", recaptchaData);
        return {
          success: false,
          error: "Security validation failed. Please try again.",
        };
      }
    }

    // 3. Guardar en Firestore
    const contactRef = adminDb.collection("contacts").doc();
    await contactRef.set({
      name,
      email,
      sells,
      channel,
      package: pkg,
      whatsapp: whatsapp ?? null,
      lang,
      // Prueba de la autorización (art. 8 del decreto 1377 de 2013).
      privacyAccepted: true,
      privacyVersion: PRIVACY_POLICY_VERSION,
      privacyAcceptedAt: new Date(),
      createdAt: new Date(),
      status: "new",
    });

    // 4. Enviar Correos
    const senderEmail = process.env.RESEND_SENDER_EMAIL || "hola@camilopinzon.com";
    const myEmail = process.env.CONTACT_EMAIL || "hola@camilopinzon.com";

    if (process.env.RESEND_API_KEY) {
      // a) Notificación al admin
      await resend.emails.send({
        from: `Website <${senderEmail}>`,
        to: myEmail,
        subject: `Nueva solicitud de diagnóstico (${lang.toUpperCase()}): ${name}`,
        replyTo: email,
        html: renderAdminContactNotificationHtml({
          name,
          email,
          lang,
          sells,
          channel: CHANNEL_LABELS_ES[channel],
          packageName: PACKAGE_LABELS_ES[pkg],
          whatsapp,
        }),
      });

      // b) Auto-respuesta al usuario usando el template HTML independiente y los textos del diccionario
      const greeting = t.emails.contactGreeting.replace("{name}", name);

      await resend.emails.send({
        from: `Camilo Pinzón <${senderEmail}>`,
        to: email,
        subject: t.emails.contactSubject,
        html: renderContactAutoReplyHtml({
          greeting,
          thanks: t.emails.contactThanks,
          followUp: t.emails.contactFollowUp,
          signOff: t.emails.contactSignOff,
        }),
      });
    } else {
      console.warn("Falta RESEND_API_KEY. Contacto guardado en Firestore sin enviar correos.");
    }

    return { success: true };
  } catch (error) {
    console.error("Error submitting contact:", error);
    return {
      success: false,
      error: "Unexpected error processing your request.",
    };
  }
}
