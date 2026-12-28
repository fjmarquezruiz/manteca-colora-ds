import * as React from "react"
import { IconDots, IconPlus } from "@tabler/icons-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { SearchField } from "@/components/ui/search-field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Toaster, toast } from "@/components/ui/toast"
import { AccountMenu, Brand, TopBar, contentId } from "./app-shell"

const columns = ["Por hacer", "En marcha", "En revisión", "Hecho"] as const
type Column = (typeof columns)[number]
type Priority = "Alta" | "Media" | "Baja"
type Task = { id: number; title: string; detail: string; column: Column; priority: Priority; owner: string; due: string }

const tones = { Alta: "danger", Media: "warning", Baja: "secondary" } as const
const initial: Task[] = [
  { id: 101, title: "Fotografiar la colección", detail: "Doce piezas sobre fondo claro, con luz de mañana.", column: "Por hacer", priority: "Alta", owner: "Marta León", due: "8 ene" },
  { id: 102, title: "Pedir barro de gres", detail: "Dos palés. Confirmar plazo con el proveedor.", column: "Por hacer", priority: "Media", owner: "Luis Gil", due: "11 ene" },
  { id: 103, title: "Escribir las fichas", detail: "Medidas, cuidados y precio de cada pieza.", column: "En marcha", priority: "Media", owner: "Ana García", due: "9 ene" },
  { id: 104, title: "Hornada del jueves", detail: "Cuencos y platos en Arena y Nata.", column: "En marcha", priority: "Alta", owner: "Luis Gil", due: "7 ene" },
  { id: 105, title: "Revisar envíos frágiles", detail: "Probar el nuevo relleno de cartón.", column: "Hecho", priority: "Baja", owner: "Eva Soto", due: "2 ene" },
  { id: 106, title: "Cartel del taller abierto", detail: "Versión para imprimir y para redes.", column: "Hecho", priority: "Baja", owner: "Marta León", due: "28 dic" },
]
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("")

/** Plantilla de tablero Kanban: columnas con tarjetas que se arrastran o se mueven desde su menú. */
export default function KanbanBoardTemplate() {
  const [tasks, setTasks] = React.useState(initial)
  const [query, setQuery] = React.useState("")
  const [owner, setOwner] = React.useState("todas")
  const shown = tasks.filter((t) => (owner === "todas" || t.owner === owner) && `${t.title} ${t.detail}`.toLowerCase().includes(query.toLowerCase()))
  const move = (id: number, column: Column) => {
    setTasks((list) => list.map((t) => (t.id === id ? { ...t, column } : t)))
  }
  const add = (column: Column) => {
    setTasks((list) => [...list, { id: Math.max(...list.map((t) => t.id)) + 1, title: "Tarea nueva", detail: "Describe qué hay que hacer.", column, priority: "Baja", owner: "Ana García", due: "Sin fecha" }])
    toast.success(`Tarea añadida a ${column}`)
  }

  return (
    <div className="flex h-svh flex-col bg-background text-foreground">
      <TopBar level={2} title={<Brand />}><AccountMenu /></TopBar>
      <main id={contentId} tabIndex={-1} className="flex min-h-0 flex-1 flex-col gap-4 py-4 outline-none md:gap-6 md:py-6">
        <div className="flex flex-wrap items-center gap-2 px-4 md:px-8">
          <h1 className="mr-auto text-2xl font-bold max-sm:w-full">Colección de invierno</h1>
          <SearchField size="sm" aria-label="Buscar tareas" placeholder="Buscar tareas" value={query} onValueChange={setQuery} className="w-full sm:w-56" />
          <Select value={owner} onValueChange={setOwner}>
            <SelectTrigger size="sm" aria-label="Responsable" className="w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="todas">Todo el equipo</SelectItem>
              {[...new Set(tasks.map((t) => t.owner))].map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button size="sm" onClick={() => add("Por hacer")}><IconPlus aria-hidden />Añadir tarea</Button>
        </div>
        <div tabIndex={0} role="region" aria-label="Tablero" className="flex min-h-0 flex-1 snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring md:scroll-px-8 md:px-8">
          {columns.map((column) => {
            const list = shown.filter((t) => t.column === column)
            return (
              <section key={column} aria-label={column} className="flex min-h-0 w-72 shrink-0 snap-start flex-col gap-2 rounded-xl bg-layer-02 p-2 lg:w-auto lg:flex-1"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => move(Number(e.dataTransfer.getData("text")), column)}>
                <div className="flex items-center gap-2 pl-2">
                  <h2 className="text-sm font-bold">{column}</h2>
                  <Badge variant="secondary">{list.length}</Badge>
                  <Button variant="ghost" size="icon-sm" className="ml-auto" aria-label={`Añadir tarea a ${column}`} onClick={() => add(column)}><IconPlus aria-hidden /></Button>
                </div>
                <ul className="-m-1 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-1">
                  {list.map((t) => (
                    <li key={t.id} draggable onDragStart={(e) => e.dataTransfer.setData("text", String(t.id))} className="cursor-grab">
                      <Card size="sm">
                        <CardHeader className="flex-row items-start gap-2">
                          <CardTitle className="mr-auto">{t.title}</CardTitle>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild><Button variant="ghost" size="icon-sm" className="-mt-1 -mr-1" aria-label={`Opciones de ${t.title}`}><IconDots aria-hidden /></Button></DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Mover a</DropdownMenuLabel>
                              {columns.filter((c) => c !== t.column).map((c) => <DropdownMenuItem key={c} onSelect={() => move(t.id, c)}>{c}</DropdownMenuItem>)}
                              <DropdownMenuSeparator />
                              <DropdownMenuItem variant="destructive" onSelect={() => { setTasks((all) => all.filter((x) => x.id !== t.id)); toast.success("Tarea borrada", { action: { label: "Deshacer", altText: "Deshacer el borrado", onClick: () => setTasks((all) => [...all, t]) } }) }}>Borrar tarea</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </CardHeader>
                        <CardContent className="text-muted-foreground">{t.detail}</CardContent>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Badge variant={tones[t.priority]}>{t.priority}</Badge>
                          <span className="ml-auto">{t.due}</span>
                          <Avatar size="sm" aria-label={t.owner}><AvatarFallback>{initials(t.owner)}</AvatarFallback></Avatar>
                        </div>
                      </Card>
                    </li>
                  ))}
                </ul>
                {!list.length && <Empty size="sm" variant="outline"><EmptyHeader><EmptyTitle as="h3">Nada aquí</EmptyTitle><EmptyDescription>Arrastra una tarjeta a esta columna.</EmptyDescription></EmptyHeader></Empty>}
              </section>
            )
          })}
        </div>
      </main>
      <Toaster />
    </div>
  )
}
