// Número de WhatsApp del estudio, con indicativo de país y solo dígitos o con
// formato libre (por ejemplo "+57 300 000 0000"). Mientras esté vacío, los
// botones de WhatsApp caen al formulario de contacto.
export const WHATSAPP_NUMBER = "+57 317 664 4185";

/**
 * Enlace de WhatsApp con un mensaje ya escrito.
 * Devuelve null si todavía no hay número configurado.
 */
export function getWhatsAppUrl(message: string): string | null {
  const digits = WHATSAPP_NUMBER.replace(/\D/g, "");
  if (digits.length === 0) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
