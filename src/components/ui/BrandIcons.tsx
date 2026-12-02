import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function InstagramIcon(props: P) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M14 9h3V5.500h-3c-2.200 0-3.500 1.500-3.500 3.700v2.300H8V15h2.500v6H14v-6h2.800l.7-3.500H14V9.600c0-.400.300-.600.600-.600z" />
    </svg>
  );
}

export function YoutubeIcon(props: P) {
  return (
    <svg {...base} {...props}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.200 9.400v5.200l4.500-2.600-4.500-2.600z" fill="currentColor" stroke="none" />
    </svg>
  );
}
