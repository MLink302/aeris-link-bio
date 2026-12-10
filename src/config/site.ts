/**
 * Configuración central del sitio.
 * Todo lo que el cliente puede cambiar (teléfono, redes, datos legales) vive aquí.
 */

/** Número de WhatsApp de la agencia, solo dígitos con indicativo (sin "+"). */
export const WHATSAPP_NUMBER = "573052851304";

/** Número formateado para mostrar: +57 305 285 1304 */
export const WHATSAPP_DISPLAY = `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 5)} ${WHATSAPP_NUMBER.slice(5, 8)} ${WHATSAPP_NUMBER.slice(8)}`;

/** Ruta pública de los medios (videos, logos, fondos). */
export const MEDIA = `${import.meta.env.BASE_URL}media`;

export type SocialNetwork = "instagram" | "tiktok";

export interface SocialLink {
  network: SocialNetwork;
  handle: string;
  url: string;
  label: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    network: "instagram",
    handle: "@aeris_viajes",
    url: "https://www.instagram.com/aeris_viajes/",
    label: "Instagram de Aeris",
  },
  {
    network: "instagram",
    handle: "@ameri.pass",
    url: "https://www.instagram.com/ameri.pass/",
    label: "Instagram de Ameri.Pass",
  },
  {
    network: "tiktok",
    handle: "@ameri.pass",
    url: "https://www.tiktok.com/@ameri.pass",
    label: "TikTok de Ameri.Pass",
  },
];

/**
 * Datos legales.
 * PENDIENTE: el cliente debe enviar razón social, NIT, correo de habeas data y RNT.
 * Mientras tanto se muestran los marcadores de abajo.
 */
export const LEGAL = {
  companyName: "[Razón social de Aeris]",
  nit: "[NIT]",
  email: "[correo de contacto para datos personales]",
  rnt: "[número RNT]",
};

/** Mensaje de WhatsApp por defecto (botón principal del hub). */
export const DEFAULT_WHATSAPP_MESSAGE = "¡Hola Aeris! Quiero cotizar mi próximo viaje.";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
