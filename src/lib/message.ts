import { ANY_PORT, OTHER_PORT } from "../data/cruises";
import type { QuoteForm, ServiceId } from "../types";
import { formatDate, plural } from "./text";

export const INITIAL_FORM: QuoteForm = {
  destination: "",
  cruiseDestination: "",
  cruiseLine: "Royal Caribbean",
  departurePort: ANY_PORT,
  otherPort: "",
  startDate: "",
  endDate: "",
  adults: 2,
  children: 0,
  childAges: [],
  rooms: 1,
  budget: "",
  idea: "",
  parks: ["Disney"],
  cabin: "Balcón",
  visaType: "Primera vez",
  people: 1,
  city: "",
  name: "",
  countryCode: "+57",
  phone: "",
};

/** Arma el mensaje de WhatsApp a partir de los datos del formulario. */
export function buildMessage(service: ServiceId, data: QuoteForm): string {
  const name = data.name.trim();
  const ages = data.childAges.filter(Boolean);
  const children = data.children
    ? ` y ${plural(data.children, "niño", "niños")}${ages.length ? ` (${ages.join(", ")} años)` : ""}`
    : "";
  const party = `${plural(data.adults, "adulto", "adultos")}${children}`;
  const dates =
    data.startDate || data.endDate
      ? `, del ${formatDate(data.startDate) || "día por definir"} al ${formatDate(data.endDate) || "día por definir"}`
      : "";
  const rooms = `, en ${plural(data.rooms, "habitación", "habitaciones")}`;
  const budget = data.budget ? ` Presupuesto aproximado: ${data.budget}.` : "";
  const ideaText = data.idea.trim().replace(/[.\s]+$/, "");
  const idea = ideaText ? ` ${service === "visas" ? "Mi caso" : "Mi idea"}: ${ideaText}.` : "";
  const phone = ` Mi celular: ${data.countryCode} ${data.phone}.`;
  const hello = `¡Hola ${service === "visas" ? "Ameri.Pass" : "Aeris"}! 👋 Soy ${name}.`;

  switch (service) {
    case "visas":
      return `${hello} Necesito asesoría para visa americana: trámite de ${data.visaType} para ${plural(data.people, "persona", "personas")}${data.city.trim() ? `, desde ${data.city.trim()}` : ""}.${idea}${phone}`;
    case "cruceros": {
      const port = data.departurePort === OTHER_PORT ? data.otherPort.trim() : data.departurePort;
      const departure =
        !port || port === ANY_PORT ? ", con puerto de salida por definir" : `, saliendo de ${port}`;
      const destination = data.cruiseDestination.trim() ? ` a ${data.cruiseDestination.trim()}` : "";
      return `${hello} Me interesa un crucero${destination} con ${data.cruiseLine}${departure}${dates}, en cabina ${data.cabin} para ${party}.${budget}${idea}${phone}`;
    }
    case "parques":
      return `${hello} Me interesa un plan a parques temáticos 🎢. Quiero ir a ${data.parks.join(", ") || "parques por definir"}. Viajamos ${party}${dates}${rooms}.${budget}${idea}${phone}`;
    case "hoteles":
      return `${hello} Busco hotel${data.destination.trim() ? ` en ${data.destination.trim()}` : ""} para ${party}${dates}${rooms}.${budget}${idea}${phone}`;
    case "viajes":
      return `${hello} Quiero un viaje a la medida${data.destination.trim() ? ` a ${data.destination.trim()}` : ""} para ${party}${dates}${rooms}.${budget}${idea}${phone}`;
  }
}

/** Valida el paso 3. Devuelve el mensaje de error o null si todo está bien. */
export function validateContact(data: QuoteForm, consent: boolean): string | null {
  if (!data.name.trim()) return "Escribe tu nombre para continuar.";
  if (!/^\+\d{1,4}$/.test(data.countryCode)) return "Revisa el código de país de tu celular.";
  if (!/^\d{7,15}$/.test(data.phone)) return "Escribe un número de celular válido.";
  if (!consent) return "Autoriza el tratamiento de datos para continuar.";
  return null;
}
