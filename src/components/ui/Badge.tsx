interface BadgeProps {
  variant: string
  label: string
}

/** Colores en base.css: .badge-<estado>, legibles en modo claro y oscuro. */
export default function Badge({ variant, label }: BadgeProps) {
  return <span className={`badge badge-${variant}`}>{label}</span>
}
