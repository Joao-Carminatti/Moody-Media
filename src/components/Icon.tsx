const paths: Record<string, string> = {
  "social-media": "M4 5h16v11H9l-5 4V5z",
  "trafego-pago": "M3 17l6-6 4 4 8-9M15 6h6v6",
  websites: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
  check: "M5 12l5 5 9-10",
  arrow: "M5 12h14M13 6l6 6-6 6",
  "arrow-up-right": "M7 17L17 7M8 7h9v9",
  plus: "M12 5v14M5 12h14",
  chat: "M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5z",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  menu: "M4 8h16M4 16h16",
};
export function Icon({ name, className = "size-6", strokeWidth = 2 }: { name: string; className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
export const Arrow = ({ className = "arrow size-4" }: { className?: string }) => <Icon name="arrow" className={className} />;
