import * as React from "react"
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { cn } from "@/lib/utils"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table"

type Series = { key: string; label: string }

export interface ChartProps extends Omit<React.ComponentProps<"figure">, "children"> {
  /** Nombre del gráfico: se usa en el SVG y en la tabla. */
  label: string
  type?: "bar" | "line"
  data: Record<string, string | number>[]
  /** Clave de la categoría (eje X). */
  category: string
  /** De una a cinco series. Con más, agrupa en «Otros» o usa varios gráficos. */
  series: [Series] | [Series, Series] | [Series, Series, Series] | [Series, Series, Series, Series] | [Series, Series, Series, Series, Series]
}

const colors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"]
const swatches = ["bg-chart-1", "bg-chart-2", "bg-chart-3", "bg-chart-4", "bg-chart-5"]
const tick = { fill: "var(--foreground-subtle)", fontSize: 12 }

/** Gráfico de barras o líneas (Recharts) con un eje, leyenda y tabla equivalente. */
export function Chart({ label, type = "bar", data, category, series, className, ...props }: ChartProps) {
  const axes = (
    <>
      <CartesianGrid vertical={false} stroke="var(--border)" />
      <XAxis dataKey={category} tick={tick} tickLine={false} axisLine={false} />
      <YAxis tick={tick} tickLine={false} axisLine={false} width={40} />
      <Tooltip
        cursor={type === "bar" ? { fill: "var(--accent)" } : { stroke: "var(--border)" }}
        isAnimationActive={false}
        content={({ active, payload, label: title }) =>
          active && payload?.length ? (
            <div className="rounded-md border bg-popover px-3 py-2 text-sm text-popover-foreground shadow-md">
              <p className="font-medium">{title}</p>
              {series.map((s, i) => (
                <p key={s.key} className="flex items-center gap-1">
                  <span aria-hidden className={cn("size-2.5 rounded-sm", swatches[i])} />
                  {s.label}: {payload.find((p) => p.dataKey === s.key)?.value}
                </p>
              ))}
            </div>
          ) : null
        }
      />
    </>
  )

  return (
    <figure data-slot="chart" className={cn("flex w-full flex-col gap-2", className)} {...props}>
      <div className="h-56 w-full [&_svg]:outline-none [&_svg:focus-visible]:ring-2 [&_svg:focus-visible]:ring-ring">
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 480, height: 224 }}>
          {type === "bar" ? (
            <BarChart data={data} barGap={2} title={label}>
              {axes}
              {series.map((s, i) => (
                <Bar key={s.key} dataKey={s.key} name={s.label} fill={colors[i]} radius={[4, 4, 0, 0]} maxBarSize={20} isAnimationActive="auto" />
              ))}
            </BarChart>
          ) : (
            <LineChart data={data} title={label}>
              {axes}
              {series.map((s, i) => (
                <Line key={s.key} dataKey={s.key} name={s.label} stroke={colors[i]} strokeWidth={2} dot={{ r: 4, fill: colors[i], strokeWidth: 0 }} isAnimationActive="auto" />
              ))}
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
      {series.length > 1 && (
        <ul className="flex flex-wrap justify-center gap-4 text-sm">
          {series.map((s, i) => (
            <li key={s.key} className="flex items-center gap-1">
              <span aria-hidden className={cn("size-2.5 rounded-sm", swatches[i])} />
              {s.label}
            </li>
          ))}
        </ul>
      )}
      <details className="text-sm">
        <summary className="w-fit cursor-pointer rounded-sm py-1 text-foreground-subtle outline-none focus-visible:ring-2 focus-visible:ring-ring">Ver datos</summary>
        <Table size="sm" label={label}>
          <TableHeader>
            <TableRow>
              <TableHead>{category}</TableHead>
              {series.map((s) => (
                <TableHead key={s.key} className="text-right">{s.label}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
              <TableRow key={row[category]}>
                <TableCell>{row[category]}</TableCell>
                {series.map((s) => (
                  <TableCell key={s.key} className="text-right">{row[s.key]}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </details>
    </figure>
  )
}
