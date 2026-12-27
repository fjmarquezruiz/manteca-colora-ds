"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { cn } from "@/lib/utils"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table"

type Series = { key: string; label: string }

export interface ChartProps extends Omit<React.ComponentProps<"figure">, "children"> {
  /** Nombre del gráfico: qué se mide y en qué unidad. Se usa en el SVG y en la tabla. */
  label: string
  /** Enseña `label` como título. Actívalo si el gráfico no va en una Card que ya lo diga. */
  showLabel?: boolean
  /** Escribe los valores en ejes, ayuda, tabla y total, p. ej. con moneda. Por defecto, número en español. */
  format?: (value: number) => string
  /** `pie` y `donut` reparten un total: cada fila es un sector y solo usan la primera serie. Con más de cinco filas, agrupan el resto en «Otros». */
  type?: "bar" | "bar-horizontal" | "line" | "pie" | "donut"
  /** Filas de datos: una por categoría. */
  data: Record<string, string | number>[]
  /** Clave de la categoría (eje X). */
  category: string
  /** De una a cinco series. Con más, agrupa en «Otros» o usa varios gráficos. */
  series: [Series] | [Series, Series] | [Series, Series, Series] | [Series, Series, Series, Series] | [Series, Series, Series, Series, Series]
}

const colors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"]
const swatches = ["bg-chart-1", "bg-chart-2", "bg-chart-3", "bg-chart-4", "bg-chart-5"]
const tick = { fill: "var(--foreground-subtle)", fontSize: 12 }

/** Entrada de las series: `slow` del sistema (300 ms) con `ease-enter`. Recharts no lee las variables CSS. */
const motion = { animationDuration: 300, animationBegin: 0, animationEasing: "cubic-bezier(0, 0, 0.2, 1)" } as const

const number = new Intl.NumberFormat("es-ES", { useGrouping: "always" })
const plainNumber = (value: number) => number.format(value)

/** Como mucho cinco sectores: con más filas, las cuatro primeras y «Otros». */
function toSlices(data: ChartProps["data"], category: string, key: string) {
  const rows = data.map((row) => ({ name: String(row[category]), value: Number(row[key]) }))
  const shown = rows.length > colors.length ? [...rows.slice(0, 4), { name: "Otros", value: rows.slice(4).reduce((sum, r) => sum + r.value, 0) }] : rows
  return shown.map((r, i) => ({ ...r, fill: colors[i], swatch: swatches[i] }))
}

/** Gráfico de barras (verticales u horizontales), líneas, sectores o dónut (Recharts), con leyenda y tabla equivalente. */
export function Chart({ label, showLabel = false, format = plainNumber, type = "bar", data, category, series, className, ...props }: ChartProps) {
  const round = type === "pie" || type === "donut"
  const horizontal = type === "bar-horizontal"
  const slices = round ? toSlices(data, category, series[0].key) : []
  const total = slices.reduce((sum, s) => sum + s.value, 0)
  const percent = (value: number) => `${total ? Math.round((value / total) * 100) : 0} %`
  const write = (value: unknown) => (typeof value === "number" ? format(value) : (value as React.ReactNode))
  const axes = (
    <>
      <CartesianGrid vertical={horizontal} horizontal={!horizontal} stroke="var(--border)" />
      {horizontal ? <XAxis type="number" tick={tick} tickFormatter={format} tickLine={false} axisLine={false} /> : <XAxis dataKey={category} tick={tick} tickLine={false} axisLine={false} />}
      {horizontal ? <YAxis type="category" dataKey={category} tick={tick} tickLine={false} axisLine={false} width="auto" /> : <YAxis tick={tick} tickFormatter={format} tickLine={false} axisLine={false} width="auto" />}
      <Tooltip
        cursor={type !== "line" ? { fill: "var(--accent)" } : { stroke: "var(--border)" }}
        isAnimationActive={false}
        content={({ active, payload, label: title }) =>
          active && payload?.length ? (
            <div className="rounded-md border bg-popover px-3 py-2 text-sm text-popover-foreground shadow-md">
              <p className="font-medium">{title}</p>
              {series.map((s, i) => (
                <p key={s.key} className="flex items-center gap-1">
                  <span aria-hidden className={cn("size-2.5 rounded-sm", swatches[i])} />
                  {s.label}: {write(payload.find((p) => p.dataKey === s.key)?.value)}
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
      {showLabel && <figcaption className="text-sm font-medium">{label}</figcaption>}
      <div className="relative h-56 w-full [&_svg:focus-visible]:outline-2 [&_svg:focus-visible]:outline-offset-2 [&_svg:focus-visible]:outline-ring">
        {type === "donut" && (
          <p className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-medium">{format(total)}</span>
            <span className="text-xs text-foreground-subtle">{series[0].label}</span>
          </p>
        )}
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 480, height: 224 }}>
          {round ? (
            <PieChart title={label}>
              <Pie data={slices} dataKey="value" nameKey="name" startAngle={90} endAngle={-270} innerRadius={type === "donut" ? "64%" : 0} outerRadius="96%" stroke="var(--background)" strokeWidth={2} rootTabIndex={-1} isAnimationActive="auto" {...motion} />
              <Tooltip
                isAnimationActive={false}
                content={({ active, payload }) =>
                  active && payload?.length ? (
                    <div className="rounded-md border bg-popover px-3 py-2 text-sm text-popover-foreground shadow-md">
                      <p className="font-medium">{payload[0].name}</p>
                      <p>{series[0].label}: {format(Number(payload[0].value))} ({percent(Number(payload[0].value))})</p>
                    </div>
                  ) : null
                }
              />
            </PieChart>
          ) : type === "line" ? (
            <LineChart data={data} title={label}>
              {axes}
              {series.map((s, i) => (
                <Line key={s.key} dataKey={s.key} name={s.label} stroke={colors[i]} strokeWidth={2} dot={{ r: 4, fill: colors[i], strokeWidth: 0 }} isAnimationActive="auto" {...motion} />
              ))}
            </LineChart>
          ) : (
            <BarChart data={data} layout={horizontal ? "vertical" : "horizontal"} barGap={2} title={label}>
              {axes}
              {series.map((s, i) => (
                <Bar key={s.key} dataKey={s.key} name={s.label} fill={colors[i]} radius={horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]} maxBarSize={20} isAnimationActive="auto" {...motion} />
              ))}
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
      {round && (
        <ul className="flex flex-wrap justify-center gap-4 text-sm">
          {slices.map((s) => (
            <li key={s.name} className="flex items-center gap-1">
              <span aria-hidden className={cn("size-2.5 rounded-sm", s.swatch)} />
              {s.name} <span className="text-foreground-subtle">{percent(s.value)}</span>
            </li>
          ))}
        </ul>
      )}
      {!round && series.length > 1 && (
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
        <summary className="w-fit cursor-pointer rounded-sm py-1 text-foreground-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Ver datos</summary>
        <Table size="sm" label={label}>
          <TableHeader>
            <TableRow>
              <TableHead>{category}</TableHead>
              {(round ? series.slice(0, 1) : series).map((s) => (
                <TableHead key={s.key} className="text-right">{s.label}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
              <TableRow key={row[category]}>
                <TableCell>{row[category]}</TableCell>
                {(round ? series.slice(0, 1) : series).map((s) => (
                  <TableCell key={s.key} className="text-right tabular-nums">{write(row[s.key])}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </details>
    </figure>
  )
}
