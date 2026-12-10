import { MEDIA } from "../config/site";

export type Brand = "aeris" | "ameripass";

interface BrandLogoProps {
  brand?: Brand;
  compact?: boolean;
}

export function BrandLogo({ brand = "aeris", compact = false }: BrandLogoProps) {
  return (
    <img
      className={`brand-logo brand-logo--${brand} ${compact ? "brand-logo--compact" : ""}`}
      src={`${MEDIA}/logo_${brand}.jpg`}
      alt={brand === "aeris" ? "Aeris" : "Ameri.Pass"}
    />
  );
}
