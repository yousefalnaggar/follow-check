interface SummaryCardProps {
  value: number
  label: string
  variant: "danger" | "warning" | "success"
}

const variantClass: Record<SummaryCardProps["variant"], string> = {
  danger: "summary-card--danger",
  warning: "summary-card--warning",
  success: "summary-card--success",
}

export function SummaryCard({ value, label, variant }: SummaryCardProps) {
  return (
    <div className={`summary-card ${variantClass[variant]}`}>
      <span className="summary-card__value">{value.toLocaleString()}</span>
      <span className="summary-card__label">{label}</span>
    </div>
  )
}
