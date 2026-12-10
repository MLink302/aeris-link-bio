import { MEDIA } from "../config/site";
import type { ServiceId } from "../types";

export interface Testimonial {
  src: string;
  poster: string;
  /** Servicio al que pertenece; null = testimonio general de Aeris. */
  service: ServiceId | null;
  label: string;
}

const t = (n: number, service: ServiceId | null, label: string): Testimonial => ({
  src: `${MEDIA}/testimonio_${n}.mp4`,
  poster: `${MEDIA}/testimonio_${n}_poster.jpg`,
  service,
  label,
});

export const TESTIMONIALS: Testimonial[] = [
  t(1, "visas", "Visas · Ameri.Pass"),
  t(2, null, "Experiencia Aeris"),
  t(3, "cruceros", "Cruceros"),
  t(4, "cruceros", "Cruceros"),
  t(5, "visas", "Visas · Ameri.Pass"),
  t(6, "visas", "Visas · Ameri.Pass"),
];

/**
 * Testimonios para un servicio. Si el servicio no tiene propios (o se pide null),
 * se muestran todos.
 */
export function testimonialsFor(service: ServiceId | null): Testimonial[] {
  if (!service) return TESTIMONIALS;
  const own = TESTIMONIALS.filter((item) => item.service === service);
  return own.length ? own : TESTIMONIALS;
}
