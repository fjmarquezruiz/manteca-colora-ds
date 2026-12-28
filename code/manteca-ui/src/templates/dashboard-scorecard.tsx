import * as React from "react"
import { IconAlertTriangle, IconCircleCheck, IconDownload, IconInfoCircle } from "@tabler/icons-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Chart } from "@/components/ui/chart"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { PageHeader } from "@/components/ui/page-header"
import { Progress } from "@/components/ui/progress"
import { StatCard } from "@/components/ui/stat-card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell, Section } from "./app-shell"

const scores = [
  { label: "Ingresos netos", value: "48.200 €", trend: { value: "2,4 %", direction: "up" as const } },
  { label: "Pedidos", value: "826", trend: { value: "1,1 %", direction: "up" as const } },
  { label: "Clientes que repiten", value: "43 %", trend: { value: "0,3 puntos", direction: "up" as const } },
  { label: "Devoluciones", value: "1,9 %", trend: { value: "0,4 puntos", direction: "up" as const, tone: "danger" as const } },
  { label: "Coste por cliente", value: "14,20 €", trend: { value: "0,2 €", direction: "down" as const, tone: "success" as const } },
  { label: "Valoración media", value: "4,8 de 5", trend: { value: "0,1", direction: "up" as const } },
]

const goals = [
  { title: "Facturar 600.000 € en el año", owner: "Dana Vidal", current: "582.000 de 600.000 €", done: 97, variant: "success" },
  { title: "Abrir 3 puntos de venta", owner: "Marcos Gil", current: "2 de 3", done: 67, variant: "danger" },
  { title: "Lanzar la colección Brasa", owner: "Priya Ramos", current: "82 de 100 %", done: 82, variant: "warning" },
  { title: "Subir el margen al 48 %", owner: "Tomás Ríos", current: "46,2 de 48 %", done: 96, variant: "success" },
] as const

const weeks = (current: number[], prior: number[]) => current.map((actual, i) => ({ Semana: `S${i + 1}`, actual, anterior: prior[i] }))
const trends = [
  { title: "Ingresos en miles de euros", data: weeks([36, 38, 38, 37, 39, 42, 42, 41, 43, 45, 46, 48], [31, 33, 33, 32, 34, 36, 36, 35, 37, 39, 40, 41]) },
  { title: "Pedidos", data: weeks([640, 660, 655, 648, 690, 720, 715, 700, 735, 790, 805, 826], [520, 560, 555, 540, 580, 600, 590, 585, 610, 640, 660, 676]) },
  { title: "Visitas en miles", data: weeks([42, 44, 45, 43, 47, 50, 50, 48, 50, 52, 54, 55], [38, 41, 40, 40, 42, 45, 45, 44, 45, 47, 49, 50]) },
  { title: "Respuestas en menos de un día, %", data: weeks([89, 91, 91, 90, 90, 93, 94, 93, 92, 93, 95, 95], [86, 87, 88, 86, 87, 89, 90, 89, 89, 90, 91, 92]) },
]

const changes = [
  { title: "Los ingresos suben un 2,4 %", detail: "Tres pedidos grandes para restaurantes. Explican el 60 % de la subida.", icon: IconCircleCheck, tone: "text-success-foreground" },
  { title: "Las devoluciones suben 0,4 puntos", detail: "Dos envíos llegaron rotos. Ya se prueba un embalaje nuevo.", icon: IconAlertTriangle, tone: "text-warning-foreground" },
  { title: "El coste por cliente se mantiene", detail: "Las recomendaciones empiezan a compensar los anuncios.", icon: IconInfoCircle, tone: "text-info-foreground" },
]

const comparisons = { semana: "la semana anterior", mes: "el mes anterior", trimestre: "el trimestre anterior" }
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("")

/** Plantilla de revisión semanal: indicadores, objetivos, tendencias y qué ha cambiado. */
export default function DashboardScorecardTemplate() {
  const [against, setAgainst] = React.useState<keyof typeof comparisons>("semana")
  return (
    <AppShell current="Resumen" wide>
      <PageHeader
        title="Revisión semanal"
        description="Semana del 21 al 27 de diciembre de 2026."
        actions={
          <>
            <ToggleGroup type="single" variant="outline" aria-label="Comparar con" value={against} onValueChange={(v) => v && setAgainst(v as keyof typeof comparisons)}>
              <ToggleGroupItem value="semana">Semana</ToggleGroupItem>
              <ToggleGroupItem value="mes">Mes</ToggleGroupItem>
              <ToggleGroupItem value="trimestre">Trimestre</ToggleGroupItem>
            </ToggleGroup>
            <Button variant="secondary" onClick={() => toast.success("Revisión exportada")}><IconDownload aria-hidden />Exportar</Button>
          </>
        }
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <aside aria-label="Resumen de la semana" className="flex min-w-0 flex-col border-b pb-8 lg:order-last lg:border-b-0 lg:border-l lg:pb-0 lg:pl-8">
          <Section title="Qué ha cambiado y por qué">
            <ItemGroup>
              {changes.map((c) => (
                <Item key={c.title} variant="outline" size="sm" className="items-start">
                  <ItemMedia aria-hidden className={c.tone}><c.icon /></ItemMedia>
                  <ItemContent>
                    <ItemTitle>{c.title}</ItemTitle>
                    <ItemDescription>{c.detail}</ItemDescription>
                  </ItemContent>
                </Item>
              ))}
            </ItemGroup>
          </Section>
        </aside>
        <div className="@container flex min-w-0 flex-col gap-8 lg:col-span-2">
          <Section title="Indicadores">
            <div className="grid gap-4 @xl:grid-cols-2 @2xl:grid-cols-3">
              {scores.map((s) => <StatCard key={s.label} size="sm" description={`frente a ${comparisons[against]}`} {...s} />)}
            </div>
          </Section>
          <Section divider title="Objetivos del año" description="2 de 4 en plazo.">
            <ul className="flex flex-col gap-6">
              {goals.map((g) => (
                <li key={g.title} className="flex flex-col gap-2 text-sm">
                  <span className="flex justify-between gap-4"><span className="font-medium">{g.title}</span><span className="tabular-nums">{g.done} %</span></span>
                  <Progress aria-label={g.title} value={g.done} variant={g.variant} />
                  <span className="flex flex-wrap items-center justify-between gap-2 text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <Avatar size="sm" aria-hidden><AvatarFallback>{initials(g.owner)}</AvatarFallback></Avatar>
                      {g.owner}
                    </span>
                    <span className="tabular-nums">{g.current}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Section>
          <Section divider title="Tendencias" description="Últimas 12 semanas frente al año anterior.">
            <div className="grid gap-4 @2xl:grid-cols-2">
              {trends.map((t) => (
                <Card key={t.title} size="sm" className="min-w-0">
                  <Chart showLabel label={t.title} type="line" category="Semana" data={t.data} series={[{ key: "actual", label: "Este año" }, { key: "anterior", label: "Año anterior" }]} />
                </Card>
              ))}
            </div>
          </Section>
        </div>
      </div>
      <Toaster />
    </AppShell>
  )
}
