const TRAZOS = {
  inicio: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  personas: "M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-7 7-7s7 3 7 7M16 4a4 4 0 010 7M18 14c2 1 4 3 4 7",
  medico: "M12 11a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3-7 8-7s8 3 8 7M12 16v4M10 18h4",
  turno: "M4 6h16v15H4zM4 11h16M8 3v5M16 3v5",
  horario: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  alerta: "M12 3l10 18H2zM12 10v5M12 18v.01",
  campana: "M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4",
  luna: "M20 14A8 8 0 0110 4a8 8 0 1010 10z",
  sol: "M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19",
  cerrar: "M5 5l14 14M19 5L5 19",
} as const;

export type IconName = keyof typeof TRAZOS;

export default function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={TRAZOS[name]} />
    </svg>
  );
}
