import * as React from "react"
import { IconCheck } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Chart } from "@/components/ui/chart"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { PageHeader } from "@/components/ui/page-header"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell, Section, TrendBadge } from "./app-shell"

const stats = [
  { label: "Disponibilidad", value: "99,98 %", trend: { value: "0,01 %", direction: "up" as const } },
  { label: "Errores", value: "1,84 %", trend: { value: "0,9 %", direction: "up" as const, tone: "danger" as const } },
  { label: "Tiempo de respuesta", value: "512 ms", trend: { value: "84 ms", direction: "up" as const, tone: "danger" as const } },
  { label: "Pagos aceptados", value: "97,6 %", trend: { value: "0,4 %", direction: "down" as const } },
]

const hours = ["00:00", "03:00", "06:00", "09:00", "12:00", "15:00", "18:00", "21:00"]
const latency = hours.map((Hora, i) => ({ Hora, web: [210, 190, 230, 340, 420, 610, 480, 390][i], pago: [320, 300, 310, 460, 520, 780, 640, 512][i] }))
const traffic = hours.map((Hora, i) => ({ Hora, es: [220, 90, 140, 620, 940, 810, 1120, 880][i], fr: [60, 30, 80, 240, 310, 290, 420, 300][i], pt: [40, 20, 50, 160, 220, 180, 260, 210][i] }))

const alerts = [
  { title: "Pagos con tarjeta rechazados por encima del 5 %", detail: "Pasarela de pago, hace 12 min", state: "Activo" },
  { title: "La página de pago tarda más de 500 ms", detail: "Tienda web, hace 26 min", state: "Activo" },
  { title: "Cola de correos de envío creciendo", detail: "Avisos, hace 1 h", state: "Activo" },
  { title: "Fotos de producto lentas", detail: "Imágenes, hace 3 h", state: "Revisando" },
  { title: "Copia de seguridad nocturna sin terminar", detail: "Base de datos, hace 9 h", state: "Resuelto" },
] as const
const tones = { Activo: "danger", Revisando: "warning", Resuelto: "success" } as const

const services = [
  { name: "Pasarela de pago", detail: "780 ms de máximo", errors: "5,8 %", variant: "danger" },
  { name: "Tienda web", detail: "610 ms de máximo", errors: "2,1 %", variant: "warning" },
  { name: "Buscador", detail: "180 ms de máximo", errors: "0,9 %", variant: "success" },
  { name: "Imágenes", detail: "240 ms de máximo", errors: "0,5 %", variant: "success" },
] as const

const ranges = { "1h": "la hora anterior", "24h": "ayer", "7d": "la semana anterior" }

/** Plantilla de estado de un servicio: cifras y gráficos, con los avisos siempre a la vista. */
export default function DashboardAlertRailTemplate() {
  const [range, setRange] = React.useState<keyof typeof ranges>("24h")
  const [filter, setFilter] = React.useState("todos")
  const [solved, setSolved] = React.useState<string[]>([])
  const list = alerts.map((a) => (solved.includes(a.title) ? { ...a, state: "Resuelto" as const } : a))
  const shown = list.filter((a) => filter === "todos" || (filter === "abiertos" ? a.state !== "Resuelto" : a.state === "Resuelto"))
  return (
    <AppShell current="Resumen" wide>
      <PageHeader
        title="Estado de la tienda"
        description="Actualizado hace 2 minutos."
        actions={
          <ToggleGroup type="single" variant="outline" aria-label="Periodo" value={range} onValueChange={(v) => v && setRange(v as keyof typeof ranges)}>
            <ToggleGroupItem value="1h">1 h</ToggleGroupItem>
            <ToggleGroupItem value="24h">24 h</ToggleGroupItem>
            <ToggleGroupItem value="7d">7 días</ToggleGroupItem>
          </ToggleGroup>
        }
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <aside aria-label="Avisos y servicios" className="flex min-w-0 flex-col gap-8 border-b pb-8 lg:order-last lg:border-b-0 lg:border-l lg:pb-0 lg:pl-8">
          <Section title="Avisos" description={`${list.filter((a) => a.state !== "Resuelto").length} abiertos, lo último primero.`}>
            <ToggleGroup type="single" size="sm" variant="outline" aria-label="Filtrar avisos" value={filter} onValueChange={(v) => v && setFilter(v)} className="self-start">
              <ToggleGroupItem value="todos">Todos</ToggleGroupItem>
              <ToggleGroupItem value="abiertos">Abiertos</ToggleGroupItem>
              <ToggleGroupItem value="resueltos">Resueltos</ToggleGroupItem>
            </ToggleGroup>
            {shown.length ? (
              <ItemGroup>
                {shown.map((a) => (
                  <Item key={a.title} size="sm" variant="outline">
                    <ItemContent>
                      <ItemTitle>{a.title}</ItemTitle>
                      <ItemDescription>{a.detail}</ItemDescription>
                      <Badge variant={tones[a.state]} className="mt-1 self-start">{a.state}</Badge>
                    </ItemContent>
                    {a.state !== "Resuelto" && (
                      <ItemActions>
                        <Button variant="ghost" aria-label={`Resolver: ${a.title}`} onClick={() => { setSolved((s) => [...s, a.title]); toast.success("Aviso resuelto") }}>Resolver</Button>
                      </ItemActions>
                    )}
                  </Item>
                ))}
              </ItemGroup>
            ) : (
              <Empty size="sm" variant="outline">
                <EmptyMedia><IconCheck aria-hidden /></EmptyMedia>
                <EmptyHeader>
                  <EmptyTitle as="h3">Nada por aquí</EmptyTitle>
                  <EmptyDescription>No hay avisos en este filtro.</EmptyDescription>
                </EmptyHeader>
              </Empty>
            )}
          </Section>
          <Section divider title="Servicios" description="Errores de cada uno.">
            <ItemGroup>
              {services.map((s) => (
                <Item key={s.name} size="sm" className="px-0">
                  <ItemContent>
                    <ItemTitle>{s.name}</ItemTitle>
                    <ItemDescription>{s.detail}</ItemDescription>
                  </ItemContent>
                  <Badge variant={s.variant}>{s.errors}</Badge>
                </Item>
              ))}
            </ItemGroup>
          </Section>
        </aside>
        <div className="@container flex min-w-0 flex-col gap-4 lg:col-span-2">
          <Section title="Ahora" description={`Cambio frente a ${ranges[range]}.`}>
            <DescriptionList variant="divided">
              {stats.map((s) => (
                <DescriptionItem key={s.label} term={s.label}>
                  <span className="flex items-center justify-between gap-4"><span className="font-medium tabular-nums">{s.value}</span><TrendBadge {...s.trend} /></span>
                </DescriptionItem>
              ))}
            </DescriptionList>
          </Section>
          <Card size="sm" className="min-w-0">
            <Chart showLabel label="Tiempo de respuesta en milisegundos" type="line" category="Hora" data={latency} series={[{ key: "web", label: "Tienda web" }, { key: "pago", label: "Pago" }]} />
          </Card>
          <Card size="sm" className="min-w-0">
            <Chart showLabel label="Visitas por país" type="line" category="Hora" data={traffic} series={[{ key: "es", label: "España" }, { key: "fr", label: "Francia" }, { key: "pt", label: "Portugal" }]} />
          </Card>
        </div>
      </div>
      <Toaster />
    </AppShell>
  )
}
