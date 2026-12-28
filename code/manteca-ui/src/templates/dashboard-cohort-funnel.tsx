import * as React from "react"
import { IconDownload } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Chart } from "@/components/ui/chart"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { PageHeader } from "@/components/ui/page-header"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StatCard } from "@/components/ui/stat-card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell, Section } from "./app-shell"

const stats = [
  { label: "De visita a cuenta", value: "32,1 %", trend: { value: "1,8 puntos", direction: "up" as const } },
  { label: "De cuenta a cesta", value: "54,9 %", trend: { value: "2,4 puntos", direction: "up" as const } },
  { label: "De cesta a compra", value: "40,3 %", trend: { value: "1,1 puntos", direction: "down" as const } },
  { label: "Repiten en 4 semanas", value: "43,2 %", trend: { value: "3,6 puntos", direction: "up" as const } },
]

const funnel = [
  { Paso: "Visitan", Personas: 128400 },
  { Paso: "Crean cuenta", Personas: 41200 },
  { Paso: "Llenan la cesta", Personas: 22620 },
  { Paso: "Compran", Personas: 9120 },
  { Paso: "Repiten", Personas: 3940 },
]
const steps = [["De visitar a crear cuenta", "32,1 %"], ["De cuenta a cesta", "54,9 %"], ["De cesta a compra", "40,3 %"], ["De comprar a repetir", "43,2 %"]]

const weeks = Array.from({ length: 12 }, (_, i) => ({
  Semana: `S${i + 1}`,
  cuenta: [30, 31, 29, 33, 30, 32, 31, 34, 30, 33, 32, 32][i],
  cesta: [52, 54, 51, 56, 54, 55, 49, 52, 56, 58, 55, 55][i],
  compra: [38, 37, 41, 40, 38, 44, 39, 42, 41, 43, 42, 40][i],
}))

const cohorts = [
  { week: "5 al 11 oct", users: 1820, kept: [100, 62, 48, 41, 37, 34, 32, 29] },
  { week: "12 al 18 oct", users: 1940, kept: [100, 64, 50, 43, 39, 36, 34] },
  { week: "19 al 25 oct", users: 2090, kept: [100, 66, 52, 45, 41, 38] },
  { week: "26 oct al 1 nov", users: 2210, kept: [100, 63, 49, 42, 38] },
  { week: "2 al 8 nov", users: 2380, kept: [100, 67, 54, 47] },
  { week: "9 al 15 nov", users: 2640, kept: [100, 69, 56] },
  { week: "16 al 22 nov", users: 2910, kept: [100, 71] },
]
const levels = [
  { min: 70, label: "70 % o más", variant: "success" },
  { min: 50, label: "De 50 a 69 %", variant: "info" },
  { min: 40, label: "De 40 a 49 %", variant: "secondary" },
  { min: 32, label: "De 32 a 39 %", variant: "warning" },
  { min: 0, label: "Menos de 32 %", variant: "danger" },
] as const

const number = new Intl.NumberFormat("es-ES", { useGrouping: "always" })
const periods = { "30": "últimos 30 días", "90": "últimos 90 días", "365": "último año" }

/** Plantilla de conversión: embudo de compra, su evolución y retención por semana de alta. */
export default function DashboardCohortFunnelTemplate() {
  const [period, setPeriod] = React.useState<keyof typeof periods>("30")
  return (
    <AppShell current="Resumen" wide>
      <PageHeader
        title="Embudo y retención"
        description={`128.400 visitas en los ${periods[period].replace("último año", "últimos 12 meses")}. El 7,1 % compra.`}
        actions={
          <>
            <Select value={period} onValueChange={(v) => setPeriod(v as keyof typeof periods)}>
              <SelectTrigger aria-label="Periodo" className="w-48"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="30">Últimos 30 días</SelectItem>
                <SelectItem value="90">Últimos 90 días</SelectItem>
                <SelectItem value="365">Último año</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="secondary" onClick={() => toast.success("Informe exportado")}><IconDownload aria-hidden />Exportar</Button>
          </>
        }
      />
      <div className="@container flex flex-col gap-8">
        <section aria-label="Cifras clave" className="grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-4">
          {stats.map((s) => <StatCard key={s.label} size="sm" description="frente al periodo anterior" {...s} />)}
        </section>
        <div className="grid gap-4 @4xl:grid-cols-2">
          <Card size="sm" className="min-w-0">
            <CardHeader><CardTitle>Embudo de compra</CardTitle><CardDescription>Personas en cada paso.</CardDescription></CardHeader>
            <Chart label="Personas por paso" type="bar-horizontal" category="Paso" data={funnel} series={[{ key: "Personas", label: "Personas" }]} />
            <DescriptionList size="sm" variant="divided">
              {steps.map(([term, value]) => <DescriptionItem key={term} term={term} className="tabular-nums">{value}</DescriptionItem>)}
            </DescriptionList>
          </Card>
          <Card size="sm" className="min-w-0">
            <CardHeader><CardTitle>Conversión por semana</CardTitle><CardDescription>Últimas 12 semanas, en porcentaje.</CardDescription></CardHeader>
            <Chart label="Conversión por semana" type="line" category="Semana" data={weeks} format={(v) => `${v} %`} series={[{ key: "cuenta", label: "Cuenta" }, { key: "cesta", label: "Cesta" }, { key: "compra", label: "Compra" }]} />
          </Card>
        </div>
        <Section divider title="Retención por semana de alta" description="Cuántas personas vuelven en las semanas siguientes.">
          <Table size="sm" label="Retención por semana de alta">
            <TableHeader>
              <TableRow>
                <TableHead>Alta</TableHead>
                <TableHead className="text-right">Personas</TableHead>
                {Array.from({ length: 8 }, (_, i) => <TableHead key={i} className="text-center">S{i}</TableHead>)}
              </TableRow>
            </TableHeader>
            <TableBody>
              {cohorts.map((c) => (
                <TableRow key={c.week}>
                  <TableCell className="whitespace-nowrap font-medium">{c.week}</TableCell>
                  <TableCell className="text-right tabular-nums">{number.format(c.users)}</TableCell>
                  {Array.from({ length: 8 }, (_, i) => {
                    const value = c.kept[i]
                    return (
                      <TableCell key={i} className="text-center tabular-nums">
                        {value === undefined ? <span className="text-muted-foreground"><span aria-hidden>·</span><span className="sr-only">Sin datos</span></span> : <Badge variant={levels.find((l) => value >= l.min)!.variant}>{value} %</Badge>}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <ul aria-label="Leyenda" className="flex flex-wrap gap-2">
            {levels.map((l) => <li key={l.label}><Badge variant={l.variant}>{l.label}</Badge></li>)}
          </ul>
        </Section>
      </div>
      <Toaster />
    </AppShell>
  )
}
