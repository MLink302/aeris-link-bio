import type { CruiseLine } from "../types";

/** Destinos / rutas sugeridas para Cruceros (basadas en Royal Caribbean). */
export const CRUISE_DESTINATIONS = [
  "Caribe",
  "Bahamas",
  "Caribe Este",
  "Caribe Sur",
  "Caribe Oeste",
  "Cruceros desde Cartagena (Caribe sin visa, 8 días)",
  "Alaska",
  "Europa",
  "Mediterráneo",
  "Suramérica",
  "Australia y Nueva Zelanda",
  "Sudeste Asiático",
  "China y Japón",
  "Fiordos Noruegos e Islandia",
  "No estoy seguro",
];

export const CRUISE_LINES: CruiseLine[] = ["Royal Caribbean", "Disney Cruise Line", "Celebrity Cruises"];

/** Puertos de salida por naviera. */
export const CRUISE_PORTS: Record<CruiseLine, string[]> = {
  "Royal Caribbean": [
    "Cartagena (Colombia)",
    "Miami",
    "Fort Lauderdale",
    "Port Canaveral (Orlando)",
    "Tampa",
    "Galveston",
    "Nueva Orleans",
    "San Juan (Puerto Rico)",
    "Bayonne / Cape Liberty (Nueva York)",
    "Colón (Panamá)",
  ],
  "Disney Cruise Line": ["Fort Lauderdale", "Port Canaveral (Orlando)", "Galveston"],
  "Celebrity Cruises": ["Miami", "Fort Lauderdale", "Port Canaveral (Orlando)", "San Juan (Puerto Rico)"],
};

export const ANY_PORT = "Cualquier puerto";
export const OTHER_PORT = "Otro puerto";

export interface Cabin {
  name: string;
  image: string;
}

const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=300&q=75`;

const INTERIOR: Cabin = { name: "Interior", image: unsplash("photo-1566665797739-1674de7a421a") };
const BALCONY: Cabin = { name: "Balcón", image: unsplash("photo-1618773928121-c32242e63f39") };
const SUITE: Cabin = { name: "Suite", image: unsplash("photo-1590490360182-c33d57733427") };
const OCEAN_VIEW: Cabin = { name: "Vista al mar", image: unsplash("photo-1611892440504-42a792e24d32") };

export function cabinsFor(line: CruiseLine): Cabin[] {
  return line === "Disney Cruise Line" ? [INTERIOR, OCEAN_VIEW, BALCONY, SUITE] : [INTERIOR, BALCONY, SUITE];
}
