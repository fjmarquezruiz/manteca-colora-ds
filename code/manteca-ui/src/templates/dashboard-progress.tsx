import * as React from "react"
import { IconDownload } from "@tabler/icons-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Chart } from "@/components/ui/chart"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { Link } from "@/components/ui/link"
import { PageHeader } from "@/components/ui/page-header"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell, Section } from "./app-shell"

const tones = { "En plazo": "success", "En riesgo": "warning", Bloqueado: "danger" } as const
type State = keyof typeof tones

const milestones: { name: string; dates: string; done: number; state: State }[] = [
  { name: "Bocetos y alcance", dates: "1 al 9 oct", done: 100, state: "En plazo" },
  { name: "Prototipos aprobados", dates: "10 al 23 oct", done: 100, state: "En plazo" },
  { name: "Pruebas de esmalte", dates: "24 oct al 20 nov", done: 100, state: "En riesgo" },
  { name: "Primera hornada", dates: "21 nov al 11 dic", done: 80, state: "En riesgo" },
  { name: "Control de calidad", dates: "12 al 30 dic", done: 35, state: "Bloqueado" },
  { name: "Fotos y fichas", dates: "31 dic al 15 ene", done: 0, state: "En plazo" },
  { name: "A la venta", dates: "22 ene", done: 0, state: "En plazo" },
]

const tasks = [{ Estado: "Hechas", Tareas: 86 }, { Estado: "En marcha", Tareas: 27 }, { Estado: "En revisión", Tareas: 12 }, { Estado: "Bloqueadas", Tareas: 9 }, { Estado: "Sin empezar", Tareas: 14 }]
const burndown = Array.from({ length: 13 }, (_, i) => ({ Semana: `S${i + 1}`, real: [320, 301, 288, 262, 240, 228, 210, 182, 150, 132, 101, 62, 34][i], ideal: Math.round(320 - (320 / 12) * i) }))

const blockers = [
  { title: "El horno grande falla a 1.260 °C", area: "Producción", owner: "Dana Vidal", state: "Bloqueado" as State, detail: "El técnico llega el 4 de enero. Mientras tanto, hornadas pequeñas." },
  { title: "El esmalte salvia tarda en llegar", area: "Diseño", owner: "Marcos Gil", state: "En riesgo" as State, detail: "El proveedor confirma la entrega para el 8 de enero." },
  { title: "Cajas sin medida definitiva", area: "Venta", owner: "Eva Soto", state: "En riesgo" as State, detail: "Faltan las medidas de la jarra para encargar el embalaje." },
]

const workstreams: { name: string; phase: string; owner: string; done: number; due: string; state: State }[] = [
  { name: "Formas y moldes", phase: "Diseño", owner: "Priya Ramos", done: 100, due: "23 oct", state: "En plazo" },
  { name: "Esmaltes", phase: "Diseño", owner: "Marcos Gil", done: 88, due: "8 ene", state: "En riesgo" },
  { name: "Hornadas", phase: "Producción", owner: "Dana Vidal", done: 62, due: "15 ene", state: "Bloqueado" },
  { name: "Control de calidad", phase: "Producción", owner: "Luis Mora", done: 38, due: "30 dic", state: "Bloqueado" },
  { name: "Embalaje", phase: "Venta", owner: "Eva Soto", done: 55, due: "12 ene", state: "En riesgo" },
  { name: "Fotos y fichas", phase: "Venta", owner: "Ana García", done: 30, due: "15 ene", state: "En plazo" },
  { name: "Campaña de lanzamiento", phase: "Venta", owner: "Nadia Ruiz", done: 20, due: "20 ene", state: "En plazo" },
]
const phases = ["Todo", "Diseño", "Producción", "Venta"]
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("")

/** Plantilla de seguimiento de un lanzamiento: hitos, avance, bloqueos y líneas de trabajo. */
export default function DashboardProgressTemplate() {
  const [phase, setPhase] = React.useState("Todo")
  const rows = workstreams.filter((w) => phase === "Todo" || w.phase === phase)
  return (
    <AppShell current="Resumen" wide>
      <PageHeader
        title="Colección Brasa"
        tag={<Badge variant="danger">Bloqueado</Badge>}
        description="A la venta el 22 de enero de 2027."
        actions={<Button variant="secondary" onClick={() => toast.success("Estado exportado")}><IconDownload aria-hidden />Exportar estado</Button>}
      />
      <div className="@container flex flex-col gap-8">
        <div className="grid gap-4 @4xl:grid-cols-3">
          <Card size="sm" className="min-w-0">
            <CardHeader><CardTitle>Avance total</CardTitle><CardDescription>148 tareas.</CardDescription></CardHeader>
            <Chart label="Tareas por estado" type="donut" category="Estado" data={tasks} series={[{ key: "Tareas", label: "Tareas" }]} />
          </Card>
          <Card size="sm" className="min-w-0">
            <CardHeader><CardTitle>Trabajo pendiente</CardTitle><CardDescription>Puntos que quedan, por semana.</CardDescription></CardHeader>
            <Chart label="Puntos pendientes" type="line" category="Semana" data={burndown} series={[{ key: "real", label: "Real" }, { key: "ideal", label: "Previsto" }]} />
          </Card>
          <Card size="sm" className="min-w-0">
            <CardHeader><CardTitle>Bloqueos y riesgos</CardTitle><CardDescription>Pasa por encima o enfoca para ver más.</CardDescription></CardHeader>
            <ItemGroup>
              {blockers.map((b) => (
                <Item key={b.title} size="sm" className="items-start px-0">
                  <ItemContent>
                    <HoverCard>
                      <HoverCardTrigger asChild><Link href="?t=work-item-detail" variant="neutral" className="self-start">{b.title}</Link></HoverCardTrigger>
                      <HoverCardContent size="sm">
                        <p className="text-sm font-medium">{b.owner}</p>
                        <p className="text-sm text-muted-foreground">{b.detail}</p>
                      </HoverCardContent>
                    </HoverCard>
                    <ItemDescription>{b.area}, {b.owner}</ItemDescription>
                  </ItemContent>
                  <Badge variant={tones[b.state]}>{b.state}</Badge>
                </Item>
              ))}
            </ItemGroup>
          </Card>
        </div>
        <Section divider title="Hitos">
          <Table label="Hitos del lanzamiento">
            <TableHeader>
              <TableRow>
                <TableHead>Hito</TableHead>
                <TableHead>Fechas</TableHead>
                <TableHead className="w-2/5 min-w-40">Avance</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {milestones.map((m) => (
                <TableRow key={m.name}>
                  <TableCell className="whitespace-nowrap font-medium">{m.name}</TableCell>
                  <TableCell className="whitespace-nowrap">{m.dates}</TableCell>
                  <TableCell>
                    <span className="flex items-center gap-3">
                      <Progress aria-label={`Avance de ${m.name}`} value={m.done} variant={tones[m.state]} />
                      <span className="w-12 shrink-0 text-right tabular-nums text-muted-foreground">{m.done} %</span>
                    </span>
                  </TableCell>
                  <TableCell><Badge variant={tones[m.state]}>{m.state}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Section>
        <Section
          divider
          title="Líneas de trabajo"
          description={`${rows.length} de ${workstreams.length}.`}
          actions={
            <ToggleGroup type="single" variant="outline" size="sm" aria-label="Fase" value={phase} onValueChange={(v) => v && setPhase(v)}>
              {phases.map((p) => <ToggleGroupItem key={p} value={p}>{p}</ToggleGroupItem>)}
            </ToggleGroup>
          }
        >
          <Table label="Líneas de trabajo">
            <TableHeader>
              <TableRow>
                <TableHead>Línea</TableHead>
                <TableHead>Responsable</TableHead>
                <TableHead className="w-1/3 min-w-40">Avance</TableHead>
                <TableHead>Entrega</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((w) => (
                <TableRow key={w.name}>
                  <TableCell className="whitespace-nowrap font-medium">{w.name}</TableCell>
                  <TableCell>
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <Avatar size="sm" aria-hidden><AvatarFallback>{initials(w.owner)}</AvatarFallback></Avatar>
                      {w.owner}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="flex items-center gap-3">
                      <Progress aria-label={`Avance de ${w.name}`} value={w.done} />
                      <span className="w-12 shrink-0 text-right tabular-nums text-muted-foreground">{w.done} %</span>
                    </span>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{w.due}</TableCell>
                  <TableCell><Badge variant={tones[w.state]}>{w.state}</Badge></TableCell>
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
