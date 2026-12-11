/** Minúsculas y sin tildes, para búsquedas tolerantes ("bogota" encuentra "Bogotá"). */
export function normalize(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLocaleLowerCase("es");
}

/** "2026-12-24" -> "24 de diciembre" */
export function formatDate(value: string): string {
  if (!value) return "";
  return new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long" }).format(new Date(`${value}T12:00:00`));
}

export function plural(count: number, one: string, many: string): string {
  return `${count} ${count === 1 ? one : many}`;
}
