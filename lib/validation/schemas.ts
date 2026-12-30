import { z } from "zod";

export const CONTACT_CHANNELS = [
  "referrals",
  "website",
  "instagram",
  "whatsapp",
  "physical",
  "marketplace",
  "none",
  "other",
] as const;

export const CONTACT_PACKAGES = [
  "starter",
  "corporate",
  "audit",
  "fixes",
  "store",
  "automation",
  "care",
  "visibility",
  "unsure",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(100, "El nombre no puede superar 100 caracteres.")
    .regex(/^[\p{L}\s'-]+$/u, "El nombre solo puede contener letras."),

  email: z
    .string()
    .email("El correo electrónico no es válido.")
    .max(254, "El correo no puede superar 254 caracteres."),

  sells: z
    .string()
    .trim()
    .min(5, "Cuéntanos a qué se dedica tu negocio (mínimo 5 caracteres).")
    .max(1000, "La descripción de tu negocio no puede superar 1000 caracteres."),

  channel: z.enum(CONTACT_CHANNELS, {
    message: "Elige cómo te llegan clientes hoy.",
  }),

  package: z.enum(CONTACT_PACKAGES, {
    message: "Elige un paquete de interés.",
  }),

  // Opcional: cadena vacía = no lo dio. Se normaliza a undefined.
  whatsapp: z
    .string()
    .trim()
    .max(25, "El número de WhatsApp es demasiado largo.")
    .regex(/^(\+?[\d\s()-]{7,25})?$/, "El número de WhatsApp no es válido.")
    .transform((v) => (v === "" ? undefined : v))
    .optional(),

  // Casilla de la política de datos (Ley 1581). Sin ella no se guarda nada.
  privacy: z.literal("on", {
    message: "Debes aceptar la política de datos para enviar la solicitud.",
  }),
});

export const newsletterSchema = z.object({
  email: z
    .string()
    .email("El correo electrónico no es válido.")
    .max(254, "El correo no puede superar 254 caracteres."),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
