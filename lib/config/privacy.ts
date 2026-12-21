import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

// Datos del responsable del tratamiento que se publican en la política de datos.
// El decreto 1377 de 2013 (art. 13) pide nombre, domicilio, dirección, correo y
// teléfono. Cambia aquí, en un solo sitio, lo que haga falta.
export const PRIVACY_CONTROLLER = {
  name: "Andrés Camilo Pinzón Laverde",
  city: "Bogotá, Colombia",
  // Pendiente de confirmar: correo público del negocio (tarea 1.3 del plan de negocio).
  email: "hola@camilopinzon.dev",
  phone: WHATSAPP_NUMBER,
} as const;

// Sube la versión cada vez que cambie el texto de la política. Se guarda junto
// a cada autorización del formulario como prueba (art. 8 del decreto 1377).
export const PRIVACY_POLICY_VERSION = "1.0";
export const PRIVACY_POLICY_DATE = "2026-12-20";

export const PRIVACY_PATH = "privacy";
