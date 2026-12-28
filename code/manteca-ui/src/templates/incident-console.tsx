import * as React from "react"
import { IconArrowUpRight, IconCheck, IconPlus } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Drawer, DrawerBody, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { SearchField } from "@/components/ui/search-field"
import { Timeline, TimelineItem } from "@/components/ui/timeline"
import { Toaster, toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"
import { TopBar, contentId, useMedia } from "./app-shell"

const states = ["Abierta", "En seguimiento", "Resuelta"] as const
type State = (typeof states)[number]
const tones = { Abierta: "danger", "En seguimiento": "warning", Resuelta: "success" } as const
const severities = { Crítica: "danger", Alta: "warning", Media: "secondary" } as const
type Event = { time: string; title: string; detail: string }
type Incident = { id: string; title: string; service: string; impact: string; severity: "Crítica" | "Alta" | "Media"; owner: string; state: State; since: string; events: Event[] }

const ev = (time: string, title: string, detail: string): Event => ({ time, title, detail })
const initial: Incident[] = [
  { id: "INC-241", title: "El pago falla al confirmar", service: "Tienda en línea", impact: "1 de cada 8 pagos se rechaza", severity: "Crítica", owner: "Ana García", state: "Abierta", since: "Hoy, 9:14", events: [ev("9:31", "Causa probable", "Coincide con el cambio de pasarela de las 9:00."), ev("9:19", "Responsable asignada", "Ana García toma el mando."), ev("9:14", "Incidencia declarada", "Aviso automático: pagos rechazados.")] },
  { id: "INC-240", title: "Correos de pedido con retraso", service: "Notificaciones", impact: "Llegan unos 30 minutos tarde", severity: "Media", owner: "Luis Gil", state: "Abierta", since: "Hoy, 7:42", events: [ev("7:42", "Incidencia declarada", "Dos clientes avisan por chat.")] },
  { id: "INC-239", title: "Existencias desfasadas", service: "Inventario", impact: "3 productos agotados se pueden comprar", severity: "Alta", owner: "Eva Soto", state: "En seguimiento", since: "Ayer, 18:20", events: [ev("19:05", "Corrección aplicada", "Se sincroniza cada 5 minutos."), ev("18:20", "Incidencia declarada", "Pedido de una pieza agotada.")] },
  { id: "INC-238", title: "Fotos lentas en el catálogo", service: "Catálogo", impact: "Las fichas tardan 4 s en cargar", severity: "Media", owner: "Marta León", state: "Resuelta", since: "22 dic, 11:47", events: [ev("12:30", "Resuelta", "Imágenes reducidas y en caché."), ev("11:47", "Incidencia declarada", "Alerta de rendimiento.")] },
  { id: "INC-237", title: "Acceso bloqueado por error", service: "Cuentas", impact: "Algunos clientes no podían entrar", severity: "Alta", owner: "Luis Gil", state: "Resuelta", since: "20 dic, 22:31", events: [ev("23:10", "Resuelta", "Límite de intentos corregido.")] },
]

/** Plantilla de consola de incidencias: lista agrupada por estado y detalle con cronología. En móvil, el detalle sale desde abajo. */
export default function IncidentConsoleTemplate() {
  const desktop = useMedia("(min-width: 1024px)")
  const [incidents, setIncidents] = React.useState(initial)
  const [filter, setFilter] = React.useState("Todas")
  const [query, setQuery] = React.useState("")
  const [selected, setSelected] = React.useState(initial[0].id)
  const [drawer, setDrawer] = React.useState(false)
  const current = incidents.find((i) => i.id === selected)!
  const shown = incidents.filter((i) => (filter === "Todas" || i.state === filter) && `${i.id} ${i.title} ${i.service}`.toLowerCase().includes(query.toLowerCase()))
  const open = incidents.filter((i) => i.state === "Abierta").length

  const change = (state: State, title: string) => {
    const time = new Date().toLocaleTimeString("es-ES", { hour: "numeric", minute: "2-digit" })
    setIncidents((list) => list.map((i) => (i.id === selected ? { ...i, state, events: [ev(time, title, "Cambio hecho desde la consola."), ...i.events] } : i)))
    toast.success(`${current.id}: ${title.toLowerCase()}`)
  }
  const declare = () => {
    const id = `INC-${242 + incidents.length - initial.length}`
    setIncidents((list) => [{ id, title: "Incidencia sin título", service: "Sin asignar", impact: "Por valorar", severity: "Media", owner: "Ana García", state: "Abierta", since: "Ahora", events: [ev("Ahora", "Incidencia declarada", "Completa los datos.")] }, ...list])
    setSelected(id)
    setDrawer(true)
  }

  const detail = (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        {current.state === "Resuelta" ? <Button variant="secondary" onClick={() => change("Abierta", "Reabierta")}>Reabrir</Button> : (
          <>
            <Button variant="secondary" onClick={() => change("Resuelta", "Resuelta")}><IconCheck aria-hidden />Marcar resuelta</Button>
            <Button variant="ghost" onClick={() => change("En seguimiento", "En seguimiento")}><IconArrowUpRight aria-hidden />Seguir de cerca</Button>
          </>
        )}
      </div>
      <DescriptionList size="sm">
        <DescriptionItem term="Estado"><Badge variant={tones[current.state]}>{current.state}</Badge></DescriptionItem>
        <DescriptionItem term="Gravedad">{current.severity}</DescriptionItem>
        <DescriptionItem term="Servicio">{current.service}</DescriptionItem>
        <DescriptionItem term="Impacto">{current.impact}</DescriptionItem>
        <DescriptionItem term="Responsable">{current.owner}</DescriptionItem>
        <DescriptionItem term="Desde">{current.since}</DescriptionItem>
      </DescriptionList>
      <section aria-labelledby="cronologia" className="flex flex-col gap-3">
        <h3 id="cronologia" className="text-sm font-bold">Cronología</h3>
        <Timeline size="sm">
          {current.events.map((e, i) => <TimelineItem key={i} title={e.title} time={e.time}>{e.detail}</TimelineItem>)}
        </Timeline>
      </section>
    </div>
  )
  const list = (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-wrap items-center gap-2 p-4">
        <ToggleGroup type="single" size="sm" variant="outline" value={filter} onValueChange={(v) => v && setFilter(v)} aria-label="Filtrar por estado" className="max-w-full overflow-x-auto p-1">
          {["Todas", ...states].map((s) => <ToggleGroupItem key={s} value={s}>{s}</ToggleGroupItem>)}
        </ToggleGroup>
        <SearchField size="sm" aria-label="Buscar incidencias" placeholder="Buscar por título, servicio o código" value={query} onValueChange={setQuery} className="min-w-48 flex-1" />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
        {states.map((state) => {
          const group = shown.filter((i) => i.state === state)
          if (!group.length) return null
          return (
            <section key={state} className="flex flex-col gap-1">
              <h2 className="px-3 pt-3 text-xs font-medium text-muted-foreground">{state} · {group.length}</h2>
              <ItemGroup aria-label={state}>
                {group.map((i) => (
                  <Item key={i.id} asChild size="sm" className={cn("w-full items-center text-left", i.id === selected && "bg-accent")}>
                      <button type="button" aria-current={i.id === selected || undefined} onClick={() => { setSelected(i.id); setDrawer(true) }}>
                        <ItemContent>
                          <ItemTitle className="text-sm">{i.title}</ItemTitle>
                          <ItemDescription>{i.id} · {i.service} · {i.since}</ItemDescription>
                        </ItemContent>
                        <ItemActions><Badge variant={severities[i.severity]}>{i.severity}</Badge></ItemActions>
                      </button>
                    </Item>
                ))}
              </ItemGroup>
            </section>
          )
        })}
        {!shown.length && <Empty size="sm"><EmptyHeader><EmptyTitle>Sin resultados</EmptyTitle><EmptyDescription>Prueba con otro texto o filtro.</EmptyDescription></EmptyHeader></Empty>}
      </div>
    </div>
  )

  return (
    <div className="flex h-svh flex-col bg-background text-foreground">
      <TopBar title={<>Incidencias<Badge variant={open ? "danger" : "success"}>{open} {open === 1 ? "abierta" : "abiertas"}</Badge></>}>
        <Button size="sm" onClick={declare}><IconPlus aria-hidden />Declarar incidencia</Button>
      </TopBar>
      <main id={contentId} tabIndex={-1} className="min-h-0 flex-1 outline-none">
        {desktop ? (
          <ResizablePanelGroup>
            <ResizablePanel defaultSize="62%" minSize="40%">{list}</ResizablePanel>
            <ResizableHandle withHandle aria-label="Ancho de la lista" />
            <ResizablePanel minSize="28%">
              <div className="flex h-full flex-col gap-4 overflow-y-auto p-6">
                <div className="flex flex-col gap-1"><p className="text-sm text-muted-foreground">{current.id}</p><h2 className="text-xl font-bold">{current.title}</h2></div>
                {detail}
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        ) : list}
      </main>
      <Drawer open={drawer && !desktop} onOpenChange={setDrawer}>
        <DrawerContent>
          <DrawerHeader><DrawerTitle>{current.title}</DrawerTitle><DrawerDescription>{current.id}</DrawerDescription></DrawerHeader>
          <DrawerBody>{detail}</DrawerBody>
        </DrawerContent>
      </Drawer>
      <Toaster />
    </div>
  )
}
