import type { ReactNode } from "react";

export type IconName =
  | "arrow"
  | "bed"
  | "check"
  | "chevron"
  | "close"
  | "instagram"
  | "map"
  | "muted"
  | "passport"
  | "pause"
  | "play"
  | "share"
  | "ship"
  | "sound"
  | "sparkle"
  | "tiktok"
  | "whatsapp";

const PATHS: Record<IconName, ReactNode> = {
  arrow: <path d="m15 18-6-6 6-6" />,
  bed: <path d="M3 19v-7h18v7M3 15h18M6 12V7h5a3 3 0 0 1 3 3v2M3 19v2M21 19v2" />,
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </>
  ),
  map: <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6ZM9 3v15M15 6v15" />,
  muted: <path d="M11 5 6 9H3v6h3l5 4V5ZM16 10l5 5M21 10l-5 5" />,
  passport: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <circle cx="12" cy="11" r="3" />
      <path d="M9 11h6M12 8c1 1.8 1 4.2 0 6" />
    </>
  ),
  pause: <path d="M9 7v10M15 7v10" />,
  play: <path d="m9 7 8 5-8 5V7Z" />,
  share: (
    <>
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5" />
    </>
  ),
  ship: <path d="M3 16h18l-3 4H6l-3-4ZM7 16V8h10v8M10 8V4h4v4M3 12h4M17 12h4" />,
  sound: <path d="M11 5 6 9H3v6h3l5 4V5ZM15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12" />,
  sparkle: (
    <>
      <path d="m12 3 1.4 4.2L18 9l-4.6 1.8L12 15l-1.4-4.2L6 9l4.6-1.8L12 3Z" />
      <path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z" />
    </>
  ),
  tiktok: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.3 5 4.5" />,
  whatsapp: (
    <>
      <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.6 9.6 0 0 1-3.8-.9L3 20.5l1.5-5a8.5 8.5 0 1 1 16.5-4Z" />
      <path d="M8.4 8.2c.2 3.2 2.7 5.6 5.8 6.1l1.4-1.4-2.1-1-1 1c-1.4-.6-2.5-1.7-3.1-3.1l1-1-1.1-2.1-.9 1.5Z" />
    </>
  ),
};

interface IconProps {
  name: IconName;
  size?: number;
  strokeWidth?: number;
}

export function Icon({ name, size = 22, strokeWidth = 2 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
