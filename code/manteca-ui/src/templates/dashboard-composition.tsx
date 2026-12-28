import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Chart } from "@/components/ui/chart"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Link } from "@/components/ui/link"
import { PageHeader } from "@/components/ui/page-header"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StatCard } from "@/components/ui/stat-card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { AppShell, Photo, Section } from "./app-shell"

const stats = [
  { label: "Ingresos", value: "294.200 €", trend: { value: "14,8 %", direction: "up" as const } },
  { label: "Margen", value: "46,2 %", trend: { value: "2,1 puntos", direction: "up" as const } },
  { label: "Cesta media", value: "58,40 €", trend: { value: "1,9 %", direction: "up" as const } },
  { label: "Referencias a la venta", value: "64", trend: { value: "4", direction: "up" as const, tone: "secondary" as const } },
]

const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]
const revenue = months.map((Mes, i) => ({ Mes, tazas: [8200, 7600, 8900, 9400, 10100, 9800, 8700, 7900, 10400, 11800, 13900, 16200][i], platos: [6100, 5900, 6400, 6800, 7200, 7000, 6200, 5600, 7500, 8100, 9600, 11400][i], otros: [4300, 4100, 4500, 4700, 5200, 5000, 4600, 4200, 5300, 5900, 7100, 8600][i] }))
const mix = [{ Colección: "Solsticio", Ingresos: 112400 }, { Colección: "Brasa", Ingresos: 78600 }, { Colección: "Alba", Ingresos: 56200 }, { Colección: "Terra", Ingresos: 31300 }, { Colección: "Luna", Ingresos: 15700 }]

const best = [
  { name: "Taza Solsticio", detail: "1.284 unidades", total: "87.200 €", photo: "mug", change: "18,4 %" },
  { name: "Cuenco Brasa", detail: "962 unidades", total: "72.500 €", photo: "bowl", change: "14,7 %" },
  { name: "Plato Alba", detail: "846 unidades", total: "63.800 €", photo: "plate", change: "31,2 %" },
  { name: "Jarrón Terra", detail: "410 unidades", total: "38.400 €", photo: "vase", change: "11,3 %" },
] as const

const collections = [
  { label: "Solsticio", value: "12.480 €", trend: { value: "4 %", direction: "up" as const }, series: [30, 32, 31, 35, 34, 38, 37, 41, 43] },
  { label: "Brasa", value: "8.920 €", trend: { value: "2 %", direction: "down" as const }, series: [40, 42, 39, 38, 40, 36, 37, 34, 35] },
  { label: "Alba", value: "6.310 €", trend: { value: "6 %", direction: "up" as const }, series: [20, 22, 24, 23, 27, 26, 30, 31, 34] },
]

const trending = [
  ["Taza Solsticio", "22,00 €", 86, 7.2, 22.4],
  ["Cuenco Brasa", "34,00 €", 61, 4.8, 18.6],
  ["Plato Alba", "28,00 €", 58, 9.3, 45.2],
  ["Vaso Terra", "16,00 €", 44, -4.3, 15.3],
  ["Jarra Luna", "48,00 €", 19, -5.4, -8.3],
  ["Fuente Brasa", "62,00 €", 17, 4.9, -12.5],
  ["Azucarero Alba", "24,00 €", 15, -0.7, 28.7],
] as const

const euros = (n: number) => `${new Intl.NumberFormat("es-ES", { useGrouping: "always" }).format(n)} €`
const percent = (n: number) => `${new Intl.NumberFormat("es-ES", { signDisplay: "exceptZero" }).format(n)} %`
const change = (n: number) => <Badge variant={n > 0 ? "success" : "danger"}>{percent(n)}</Badge>

/** Plantilla de composición de ingresos: de dónde sale el dinero y qué se mueve hoy. */
export default function DashboardCompositionTemplate() {
  const [year, setYear] = React.useState("2026")
  return (
    <AppShell current="Resumen" wide>
      <PageHeader
        title="Ingresos"
        description="De dónde salen las ventas de la tienda."
        actions={
          <Select value={year} onValueChange={setYear}>
            <SelectTrigger aria-label="Año" className="w-32"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="2026">2026</SelectItem>
              <SelectItem value="2025">2025</SelectItem>
            </SelectContent>
          </Select>
        }
      />
      <div className="@container flex flex-col gap-8">
        <section aria-label="Cifras clave" className="grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-4">
          {stats.map((s) => <StatCard key={s.label} size="sm" description="en el año" {...s} />)}
        </section>
        <div className="grid gap-4 @4xl:grid-cols-3">
          <Card size="sm" className="min-w-0 @4xl:col-span-2">
            <CardHeader><CardTitle>Ingresos por mes en {year}</CardTitle></CardHeader>
            <Chart label="Ingresos por mes" type="line" category="Mes" data={revenue} format={euros} series={[{ key: "tazas", label: "Tazas" }, { key: "platos", label: "Platos" }, { key: "otros", label: "Otros" }]} />
          </Card>
          <Card size="sm" className="min-w-0">
            <CardHeader><CardTitle>Por colección</CardTitle></CardHeader>
            <Chart label="Ingresos por colección" type="donut" category="Colección" data={mix} format={euros} series={[{ key: "Ingresos", label: "Total" }]} />
          </Card>
        </div>
        <Section divider title="Lo que más aporta" description="Ingresos del año y cambio frente al anterior." actions={<Link href="?t=table-filter">Ver pedidos</Link>}>
          <ItemGroup className="grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-4">
            {best.map((b) => (
              <Item key={b.name} variant="outline" size="sm">
                <ItemMedia aria-hidden className="size-12 overflow-hidden rounded-md"><Photo name={b.photo} ratio={1} /></ItemMedia>
                <ItemContent>
                  <ItemTitle>{b.name}</ItemTitle>
                  <ItemDescription>{b.total} · {b.detail}</ItemDescription>
                  <Badge variant="success" className="mt-1 self-start">+{b.change}</Badge>
                </ItemContent>
              </Item>
            ))}
          </ItemGroup>
        </Section>
        <Section divider title="Hoy" description="Ventas por colección en las últimas 24 horas.">
          <div className="grid gap-4 @3xl:grid-cols-3">
            {collections.map((c) => <StatCard key={c.label} size="sm" description="frente a ayer" {...c} />)}
          </div>
        </Section>
        <Section divider title="Productos en movimiento">
          <Table label="Productos en movimiento">
            <TableHeader>
              <TableRow>
                <TableHead>Producto</TableHead>
                <TableHead className="text-right">Precio</TableHead>
                <TableHead className="text-right">Unidades hoy</TableHead>
                <TableHead className="text-right">Frente a ayer</TableHead>
                <TableHead className="text-right">Frente a hace un año</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {trending.map(([name, price, units, day, yearly]) => (
                <TableRow key={name}>
                  <TableCell className="whitespace-nowrap font-medium">{name}</TableCell>
                  <TableCell className="whitespace-nowrap text-right tabular-nums">{price}</TableCell>
                  <TableCell className="text-right tabular-nums">{units}</TableCell>
                  <TableCell className="text-right">{change(day)}</TableCell>
                  <TableCell className="text-right">{change(yearly)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Section>
      </div>
    </AppShell>
  )
}
