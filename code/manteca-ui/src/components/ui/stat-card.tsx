import * as React from "react"
import { IconArrowDown, IconArrowUp } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

export interface StatCardProps extends Omit<React.ComponentProps<typeof Card>, "children" | "asChild"> {
  /** Qué mide la cifra. */
  label: string
  /** Cifra ya formateada, p. ej. «12.480 €». */
  value: string
  /**
   * Cambio frente al periodo anterior. Subir se pinta como bueno y bajar como malo;
   * si es al revés (p. ej. las bajas), indícalo con `tone`.
   */
  trend?: { value: string; direction: "up" | "down"; tone?: "success" | "danger" | "secondary" }
  /** Con qué se compara: «frente a noviembre». */
  description?: string
  /** Evolución, del dato más antiguo al más reciente. Decorativa: para leer valores, usa Chart. */
  series?: number[]
  /** Muestra el estado de carga. */
  loading?: boolean
}

/** Línea sin ejes. El trazo no se deforma al estirarla. */
function Sparkline({ data }: { data: number[] }) {
  const min = Math.min(...data)
  const range = Math.max(...data) - min || 1
  const points = data.map((n, i) => `${(i / (data.length - 1)) * 100},${100 - ((n - min) / range) * 100}`).join(" ")
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="my-px h-10 w-full overflow-visible text-muted-foreground">
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** Una cifra clave con su cambio. Para varias, ponlas en una cuadrícula. */
export function StatCard({ className, label, value, trend, description, series, loading, size = "md", ...props }: StatCardProps) {
  const sm = size === "sm"
  const up = trend?.direction === "up"
  return (
    <Card data-slot="stat-card" size={size} aria-busy={loading || undefined} className={cn("w-full min-w-0 gap-3", className)} {...props}>
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground">{label}</p>
        {loading ? (
          <>
            <span className="sr-only">Cargando</span>
            <span className={cn("flex items-center", sm ? "h-8" : "h-9")}><Skeleton size="lg" className="w-32" /></span>
          </>
        ) : (
          <p className={cn("font-bold wrap-break-word", sm ? "text-2xl" : "text-3xl")}>{value}</p>
        )}
      </div>
      {loading ? (
        <span className="flex h-5 items-center"><Skeleton size="sm" className="w-40" /></span>
      ) : (
        (trend || description) && (
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
            {trend && (
              <Badge variant={trend.tone ?? (up ? "success" : "danger")}>
                {up ? <IconArrowUp aria-hidden /> : <IconArrowDown aria-hidden />}
                <span className="sr-only">{up ? "Sube" : "Baja"} </span>
                {trend.value}
              </Badge>
            )}
            {description}
          </p>
        )
      )}
      {loading ? series && <Skeleton variant="block" className="h-10.5" /> : series && series.length > 1 && <Sparkline data={series} />}
    </Card>
  )
}
