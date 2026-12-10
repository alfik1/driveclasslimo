import type { ReactNode, SVGProps } from "react";

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const ICONS = {
  arrowLeft: <path d="m15 6-6 6 6 6" {...line} />,
  arrowRight: <path d="m9 6 6 6-6 6" {...line} />,
  bag: <path d="M5 8h14v12H5zM9 8V5h6v3" {...line} />,
  briefcase: <path d="M3 8h18v12H3zM9 8V5h6v3M3 13h18" {...line} />,
  calendar: <path d="M4 6h16v15H4zM4 11h16M8 3v5M16 3v5" {...line} />,
  car: (
    <path
      d="M5 16h14M4 17v-5l2.2-5.2A1.3 1.3 0 0 1 7.4 6h9.2c.5 0 1 .3 1.2.8L20 12v5M4 12h16M6 17v2M18 17v2M7.5 14.5h.01M16.5 14.5h.01"
      {...line}
    />
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7" {...line} />,
  clock: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4.5V12l3 2" {...line} />,
  close: <path d="M6 6l12 12M18 6 6 18" {...line} />,
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" {...line} />,
  help: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-2.5 6.5a2.5 2.5 0 1 1 3.500 2.300c-.7.3-1 .9-1 1.700M12 17h.01" {...line} />,
  instagram: <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.2-1.2h.01" {...line} />,
  linkedin: <path d="M5 9.5V19M5 5.5v.01M10 19V9.5M10 13.5c0-2.4 1.5-4 3.7-4S19 11 19 14v5" {...line} strokeWidth={2.4} />,
  search: <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 4.500 4.500" {...line} />,
  mail: <path d="M3 6h18v12H3zM3 7l9 7 9-7" {...line} />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" {...line} />,
  phone: (
    <path
      d="M6.5 3.5 9.5 3l2 4.8-2.2 1.7a12 12 0 0 0 5.2 5.2l1.7-2.2 4.8 2-.5 3c-.2 1.6-1.6 2.9-3.2 2.7C9.8 19.4 4.6 14.2 3.8 6.7c-.2-1.6 1.1-3 2.7-3.2Z"
      {...line}
    />
  ),
  pin: <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.800 12 21 12 21Zm0-14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" {...line} />,
  plane: <path d="M10.5 13.5 3 11l1.5-2 6.5.5L15 5c1.2-1.3 3.4-2 4.3-1.1S19.6 7 18.300 8.200l-4.500 4 .5 6.500-2 1.5-2.500-7.500L7 15.500V18l-1.500 1-1-3.5L1 14.500l1-1.5h2.5" {...line} />,
  route: <path d="M6 21a2.5 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5ZM18 8a2.5 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5ZM8.500 18.500H16a3.5 3.500 0 0 0 0-7H8a3.500 3.500 0 0 1 0-7h7.5" {...line} />,
  shield: <path d="M12 3 4.500 6v5c0 5 3.200 8.500 7.500 10 4.300-1.500 7.500-5 7.500-10V6L12 3Zm-3.500 9 2.500 2.500 4.500-5" {...line} />,
  star: <path d="m12 3 2.7 5.700 6.300.8-4.600 4.300 1.2 6.200L12 17l-5.600 3 1.2-6.200L3 9.500l6.300-.8L12 3Z" {...line} />,
  user: <path d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4.500 21c.6-4 3.600-6 7.500-6s6.900 2 7.500 6" {...line} />,
  whatsapp: (
    <path
      d="M4 20l1.3-4A8.5 8.5 0 1 1 8.200 18.800L4 20Zm5-12c-.7.2-1.200 1-1.100 1.900.4 3 3.200 5.800 6.200 6.200.9.1 1.700-.4 1.900-1.100l.1-.9-2.300-1.100-.9 1c-1.500-.6-2.700-1.800-3.300-3.300l1-.9L9.900 7.900 9 8Z"
      {...line}
    />
  ),
  x: <path d="m4 4 16 16M20 4 4 20" {...line} strokeWidth={2.4} />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICONS;

type IconProps = SVGProps<SVGSVGElement> & { name: IconName; size?: number };

export default function Icon({ name, size = 22, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      {ICONS[name]}
    </svg>
  );
}
