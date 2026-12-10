export type ServiceId = "hoteles" | "parques" | "cruceros" | "viajes" | "visas";

export const SERVICE_IDS: ServiceId[] = ["hoteles", "parques", "cruceros", "viajes", "visas"];

export function isServiceId(value: unknown): value is ServiceId {
  return typeof value === "string" && (SERVICE_IDS as string[]).includes(value);
}

export type CruiseLine = "Royal Caribbean" | "Disney Cruise Line" | "Celebrity Cruises";

export interface QuoteForm {
  destination: string;
  cruiseDestination: string;
  cruiseLine: CruiseLine;
  departurePort: string;
  otherPort: string;
  startDate: string;
  endDate: string;
  adults: number;
  children: number;
  childAges: string[];
  rooms: number;
  budget: string;
  idea: string;
  parks: string[];
  cabin: string;
  visaType: string;
  people: number;
  city: string;
  name: string;
  countryCode: string;
  phone: string;
}
