/** One line-icon set: 24px grid, 1.5 stroke, round caps. */
type P = { className?: string };
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const ArrowRight = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const Phone = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden="true">
    <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);
export const Plus = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const Menu = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden="true">
    <path d="M4 8h16M4 16h16" />
  </svg>
);
export const Close = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
