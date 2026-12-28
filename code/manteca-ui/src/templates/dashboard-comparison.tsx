import * as React from "react"
import { IconDownload } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Chart } from "@/components/ui/chart"
import { PageHeader } from "@/components/ui/page-header"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StatCard } from "@/components/ui/stat-card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell, Section } from "./app-shell"

/** Cada cifra con su cambio frente al día, la semana, el mes y el año anteriores. */
const metrics = [
  { label: "Clientes activos", value: "12.840", change: [0.4, 2.1, 6.4, 18.2], series: [30, 32, 31, 35, 36, 39, 38, 42, 44, 47] },
  { label: "Clientes nuevos", value: "1.842", change: [1.2, 3.8, 9.1, 24.6], series: [20, 22, 25, 24, 28, 27, 31, 33, 36, 40] },
  { label: "Pedidos", value: "4.620", change: [0.2, 1.4, 5.2, 15.9], series: [40, 41, 40, 43, 42, 45, 44, 47, 46, 49] },
  { label: "Cesta media", value: "58,40 €", change: [-0.3, 0.8, 2.1, -4.3], series: [50, 49, 52, 48, 47, 49, 46, 48, 45, 46] },
  { label: "Conversión", value: "3,8 %", change: [-0.1, 0.9, 2.6, 11.2], series: [30, 31, 33, 32, 34, 33, 36, 35, 37, 38] },
  { label: "Abandono de cesta", value: "38,6 %", change: [-0.2, -1.1, -2.4, -6.8], good: "down", series: [48, 47, 45, 46, 44, 43, 41, 42, 40, 39] },
  { label: "Devoluciones", value: "4,7 %", change: [-0.1, -0.5, -1.3, -3.9], good: "down", series: [30, 29, 30, 28, 27, 28, 26, 25, 26, 24] },
  { label: "Tiempo de carga", value: "1,4 s", change: [0.2, 0.6, -2.2, -8.1], good: "down", series: [40, 38, 39, 36, 35, 37, 33, 34, 32, 33] },
]
const comparisons = { dia: "Frente a ayer", semana: "Frente a la semana anterior", mes: "Frente al mes anterior", año: "Frente al año anterior" }

const days = Array.from({ length: 13 }, (_, i) => ({
  Semana: `S${i + 1}`,
  movil: [640, 700, 680, 720, 760, 710, 790, 830, 800, 860, 820, 900, 880][i],
  escritorio: [510, 520, 480, 540, 530, 560, 520, 580, 600, 570, 610, 630, 600][i],
  tableta: [130, 140, 120, 150, 135, 145, 150, 140, 160, 150, 155, 165, 150][i],
}))

const audience = [
  { title: "Edad", rows: [["De 18 a 24", 14], ["De 25 a 34", 34], ["De 35 a 44", 29], ["De 45 a 54", 15], ["55 o más", 8]] },
  { title: "País", rows: [["España", 62], ["Francia", 18], ["Portugal", 11], ["Italia", 6], ["Otros", 3]] },
  { title: "Dispositivo", rows: [["Móvil", 58], ["Escritorio", 34], ["Tableta", 8]] },
] as const

const channels = [
  { name: "Buscadores", visits: 48620, share: 38, change: 4.2 },
  { name: "Directo", visits: 29540, share: 23, change: 1.1 },
  { name: "Redes sociales", visits: 21780, share: 17, change: 8.6 },
  { name: "Recomendaciones", visits: 14190, share: 11, change: -2.3 },
  { name: "Correo", visits: 8920, share: 7, change: 3.4 },
  { name: "Anuncios", visits: 5130, share: 4, change: -1.8 },
]

const number = new Intl.NumberFormat("es-ES", { useGrouping: "always" })
const percent = (n: number) => `${new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1, signDisplay: "exceptZero" }).format(n)} %`

/** Plantilla comparativa: las mismas cifras frente al día, la semana, el mes o el año anteriores. */
export default function DashboardComparisonTemplate() {
  const [against, setAgainst] = React.useState<keyof typeof comparisons>("mes")
  const index = Object.keys(comparisons).indexOf(against)
  return (
    <AppShell current="Resumen" wide>
      <PageHeader
        title="Comparativa"
        description="Toda la tienda, últimos 90 días."
        actions={
          <>
            <Select value={against} onValueChange={(v) => setAgainst(v as keyof typeof comparisons)}>
              <SelectTrigger aria-label="Comparar con" className="w-60"><SelectValue /></SelectTrigger>
              <SelectContent>
                {Object.entries(comparisons).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
              </SelectContent>
            </Select>
            <Button variant="secondary" onClick={() => toast.success("Informe exportado")}><IconDownload aria-hidden />Exportar</Button>
          </>
        }
      />
      <div className="@container flex flex-col gap-8">
        <section aria-label="Cifras clave" className="grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-4">
          {metrics.map((m) => {
            const change = m.change[index]
            const up = change > 0
            const good = up === (m.good !== "down")
            return <StatCard key={m.label} size="sm" label={m.label} value={m.value} series={m.series} trend={{ value: percent(Math.abs(change)).replace("+", ""), direction: up ? "up" : "down", tone: good ? "success" : "danger" }} description={comparisons[against].toLowerCase()} />
          })}
        </section>
        <Section divider title="Dispositivos" description="Personas activas cada semana.">
          <Chart label="Personas activas por dispositivo" type="line" category="Semana" data={days} series={[{ key: "movil", label: "Móvil" }, { key: "escritorio", label: "Escritorio" }, { key: "tableta", label: "Tableta" }]} />
        </Section>
        <Section divider title="Quién compra" description="Reparto de clientes activos.">
          <div className="grid gap-4 @3xl:grid-cols-3">
            {audience.map((a) => (
              <Card key={a.title} size="sm" className="min-w-0">
                <CardHeader><CardTitle>{a.title}</CardTitle></CardHeader>
                <ul className="flex flex-col gap-3 text-sm">
                  {a.rows.map(([name, value]) => (
                    <li key={name} className="flex flex-col gap-1.5">
                      <span className="flex justify-between gap-2"><span>{name}</span><span className="tabular-nums text-muted-foreground">{value} %</span></span>
                      <Progress size="sm" aria-label={name} value={value} />
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Section>
        <Section divider title="Cómo llegan" description="Visitas por canal y cambio frente a la semana anterior.">
          <Table label="Visitas por canal">
            <TableHeader>
              <TableRow>
                <TableHead>Canal</TableHead>
                <TableHead className="w-2/5 min-w-40"><span className="sr-only">Proporción</span></TableHead>
                <TableHead className="text-right">Visitas</TableHead>
                <TableHead className="text-right">Parte</TableHead>
                <TableHead className="text-right">Cambio</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {channels.map((c) => (
                <TableRow key={c.name}>
                  <TableCell className="whitespace-nowrap font-medium">{c.name}</TableCell>
                  <TableCell><Progress size="sm" aria-label={`Parte de ${c.name}`} value={c.share} max={channels[0].share} /></TableCell>
                  <TableCell className="text-right tabular-nums">{number.format(c.visits)}</TableCell>
                  <TableCell className="text-right tabular-nums">{c.share} %</TableCell>
                  <TableCell className="text-right"><Badge variant={c.change > 0 ? "success" : "danger"}>{percent(c.change)}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Section>
      </div>
      <Toaster />
    </AppShell>
  )
}
