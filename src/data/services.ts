import { MEDIA } from "../config/site";
import type { IconName } from "../components/Icon";
import type { ServiceId } from "../types";

export interface ServiceInfo {
  name: string;
  shortName: string;
  subtitle: string;
  headline: string;
  copy: string;
  icon: IconName;
  /** Video promocional de la landing. */
  video: string;
  poster: string;
  /** true si el video es horizontal (16:9). */
  wide?: boolean;
}

const CRUISE_VIDEO = { video: `${MEDIA}/cruceros.mp4`, poster: `${MEDIA}/cruceros_poster.jpg` };

/**
 * Por ahora solo hay video propio de Cruceros y de Visas.
 * Hoteles, Parques y Viajes a la medida usan el video de Cruceros hasta que haya material propio.
 */
export const SERVICES: Record<ServiceId, ServiceInfo> = {
  hoteles: {
    name: "Hoteles",
    shortName: "Hoteles",
    subtitle: "Las mejores tarifas en Colombia y el mundo",
    headline: "Tu hotel ideal, al mejor precio",
    copy: "Encontramos el lugar perfecto para que solo te preocupes por disfrutar.",
    icon: "bed",
    ...CRUISE_VIDEO,
  },
  parques: {
    name: "Parques temáticos",
    shortName: "Parques",
    subtitle: "Disney, Universal y más",
    headline: "¡Vive la magia de los parques!",
    copy: "Planeamos una experiencia inolvidable para grandes y pequeños.",
    icon: "sparkle",
    ...CRUISE_VIDEO,
  },
  cruceros: {
    name: "Cruceros",
    shortName: "Cruceros",
    subtitle: "Elige tu cabina y zarpa con nosotros",
    headline: "Zarpa hacia tu próxima aventura",
    copy: "Despierta cada día en un destino nuevo con todo resuelto a bordo.",
    icon: "ship",
    ...CRUISE_VIDEO,
  },
  viajes: {
    name: "Viajes a la medida",
    shortName: "Viajes",
    subtitle: "Cuéntanos tu viaje soñado y lo armamos",
    headline: "Tu viaje, a tu medida",
    copy: "Diseñamos contigo una ruta tan única como la historia que quieres vivir.",
    icon: "map",
    ...CRUISE_VIDEO,
  },
  visas: {
    name: "Visas",
    shortName: "Visas",
    subtitle: "Asesoría migratoria estadounidense con Ameri.Pass",
    headline: "Tu viaje comienza con una estrategia",
    copy: "Analizamos tu caso y te acompañamos con una estrategia migratoria clara.",
    icon: "passport",
    video: `${MEDIA}/visas.mp4`,
    poster: `${MEDIA}/visas_poster.jpg`,
    wide: true,
  },
};
