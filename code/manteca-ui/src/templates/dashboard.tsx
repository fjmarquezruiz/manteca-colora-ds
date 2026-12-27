import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Chart } from "@/components/ui/chart"
import { PageHeader } from "@/components/ui/page-header"
import { Progress } from "@/components/ui/progress"
import { StatCard } from "@/components/ui/stat-card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell, Section } from "./app-shell"

const visits = Array.from({ length: 16 }, (_, i) => ({
  Hora: `${String((i * 90 + 840) / 60 % 24 | 0).padStart(2, "0")}:${i % 2 ? "30" : "00"}`,
  desktop: [62, 58, 51, 40, 31, 27, 29, 36, 40, 37, 33, 28, 39, 61, 76, 82][i],
  mobile: [38, 37, 40, 52, 50, 46, 30, 19, 14, 14, 15, 33, 40, 33, 35, 37][i],
}))

const stats = [
  { label: "Ventas", value: "12,4 mil €", trend: { value: "18 %", direction: "up" as const }, series: [32, 30, 25, 29, 27, 28, 24, 31, 34, 28, 36] },
  { label: "Pedidos", value: "214", trend: { value: "12 %", direction: "up" as const }, series: [40, 41, 36, 42, 40, 39, 33, 44, 47, 38, 49] },
  { label: "Visitas", value: "27,3 mil", trend: { value: "14 %", direction: "down" as const }, series: [50, 49, 44, 51, 48, 46, 41, 45, 40, 38, 39] },
  { label: "Devoluciones", value: "2,3 %", trend: { value: "9 %", direction: "down" as const, tone: "success" as const }, series: [30, 33, 31, 34, 32, 33, 30, 29, 28, 29, 27] },
]

const audience = [
  { title: "Región", category: "Región", data: [{ Región: "Europa", visits: 12285 }, { Región: "América", visits: 8190 }, { Región: "Asia", visits: 4641 }, { Región: "Otras", visits: 2184 }] },
  { title: "Dispositivo", category: "Dispositivo", data: [{ Dispositivo: "Móvil", visits: 15834 }, { Dispositivo: "Escritorio", visits: 9282 }, { Dispositivo: "Tableta", visits: 2184 }] },
]

const rankings = [
  { title: "Productos más vendidos", first: "Producto", second: "Unidades", rows: [["Taza Solsticio", 96], ["Cuenco Brasa", 74], ["Plato Alba", 61], ["Vaso Terra", 48], ["Jarra Luna", 22]] as const },
  { title: "Páginas más vistas", first: "Página", second: "Visitas", rows: [["/inicio", 8420], ["/tazas", 6150], ["/cuencos", 4830], ["/taller", 3920], ["/envios", 3410]] as const },
]

const number = new Intl.NumberFormat("es-ES")

/** Plantilla de panel: evolución, cifras clave, visitas y listas de lo más vendido y visto. */
export default function DashboardTemplate() {
  return (
    <AppShell current="Resumen" wide>
      <PageHeader
        title="Resumen"
        description="Cómo va tu tienda este mes."
        actions={<Button variant="secondary" onClick={() => toast.success("Datos actualizados")}>Actualizar</Button>}
      />
      <div className="@container flex flex-col gap-8">
        <section aria-label="Cifras clave" className="grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-4">
          {stats.map((s) => <StatCard key={s.label} size="sm" description="frente al mes anterior" {...s} />)}
        </section>
        <Section divider title="Visitas de hoy" description="Cada hora y media, en las últimas 24 horas.">
          <Chart label="Visitas de hoy" type="line" category="Hora" data={visits} series={[{ key: "desktop", label: "Escritorio" }, { key: "mobile", label: "Móvil" }]} />
        </Section>
        <Section divider title="De dónde vienen" description="Visitas de este mes.">
          <div className="grid gap-4 @3xl:grid-cols-2">
            {audience.map((a) => (
              <Card key={a.title} size="sm" className="min-w-0">
                <CardHeader><CardTitle>{a.title}</CardTitle></CardHeader>
                <Chart label={`Visitas por ${a.title.toLowerCase()}`} type="donut" category={a.category} data={a.data} series={[{ key: "visits", label: "Visitas" }]} />
              </Card>
            ))}
          </div>
        </Section>
        <Section divider title="Lo que más interesa" description="Este mes.">
          <div className="grid gap-4 @3xl:grid-cols-2">
            {rankings.map((r) => (
              <Card key={r.title} size="sm" className="min-w-0">
                <CardHeader><CardTitle>{r.title}</CardTitle></CardHeader>
                <Table label={r.title}>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{r.first}</TableHead>
                      <TableHead className="w-2/5"><span className="sr-only">Proporción</span></TableHead>
                      <TableHead className="text-right">{r.second}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {r.rows.map(([name, count]) => (
                      <TableRow key={name}>
                        <TableCell>{name}</TableCell>
                        <TableCell><Progress size="sm" aria-label={`Proporción de ${name}`} value={count} max={r.rows[0][1]} /></TableCell>
                        <TableCell className="text-right tabular-nums">{number.format(count)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            ))}
          </div>
        </Section>
      </div>
      <Toaster />
    </AppShell>
  )
}
