import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface SummaryCardProps {
  value: number
  label: string
  variant: "danger" | "warning" | "success"
}

const styles = {
  danger:  { border: "border-t-red-500",   value: "text-red-500"   },
  warning: { border: "border-t-amber-500", value: "text-amber-500" },
  success: { border: "border-t-green-500", value: "text-green-500" },
}

export function SummaryCard({ value, label, variant }: SummaryCardProps) {
  const s = styles[variant]
  return (
    <Card className={cn("border-t-[3px] bg-card shadow-none", s.border)}>
      <CardContent className="pt-4 pb-4">
        <div className={cn("text-xl min-[400px]:text-3xl font-bold tracking-tight tabular-nums", s.value)}>
          {value.toLocaleString()}
        </div>
        <div className="text-xs text-muted-foreground font-medium mt-1 leading-snug">{label}</div>
      </CardContent>
    </Card>
  )
}
