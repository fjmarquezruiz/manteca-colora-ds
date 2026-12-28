import * as React from "react"
import { IconAdjustmentsHorizontal, IconChevronDown, IconChevronRight, IconPlus, IconSearch } from "@tabler/icons-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogBody, DialogClose, DialogContent, DialogFooter, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PageHeader } from "@/components/ui/page-header"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { SearchField } from "@/components/ui/search-field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell } from "./app-shell"

const groups = {
  status: { label: "Estado", values: ["En curso", "Por hacer", "Hecha"] },
  priority: { label: "Prioridad", values: ["Alta", "Media", "Baja"] },
  owner: { label: "Responsable", values: ["Ana García", "Luis Gil", "Marta León", "Eva Soto"] },
}
type GroupBy = keyof typeof groups
type Task = { id: string; title: string; status: string; priority: string; owner: string; due: string }
const tones = { Alta: "danger", Media: "warning", Baja: "secondary" } as const

const data: [string, number, number, number, string][] = [
  ["Ajustar la receta de la hogaza de centeno", 0, 0, 1, "29 dic"],
  ["Revisar el horno 2: no alcanza temperatura", 0, 0, 0, "28 dic"],
  ["Cambiar el proveedor de mantequilla", 0, 1, 0, "8 ene"],
  ["Preparar el pedido de roscones", 0, 0, 3, "3 ene"],
  ["Actualizar los alérgenos del escaparate", 1, 1, 2, "5 ene"],
  ["Contratar refuerzo para el día 5", 1, 0, 0, "30 dic"],
  ["Inventario de harinas", 1, 1, 3, "31 dic"],
  ["Pedir cajas compostables", 1, 2, 2, "12 ene"],
  ["Renovar el carné de manipulador", 1, 2, 1, "20 ene"],
  ["Fotos del catálogo de primavera", 1, 2, 2, "15 feb"],
  ["Calibrar la báscula de la tienda", 2, 1, 3, "22 dic"],
  ["Publicar el horario de Navidad", 2, 0, 2, "18 dic"],
  ["Limpiar la cámara de fermentación", 2, 1, 1, "20 dic"],
]
const tasks: Task[] = data.map(([title, s, p, o, due], i) => ({ id: `T-${201 + i}`, title, status: groups.status.values[s], priority: groups.priority.values[p], owner: groups.owner.values[o], due }))
const columns = [["status", "Estado"], ["priority", "Prioridad"], ["owner", "Responsable"]] as const

/** Plantilla de tabla agrupada: grupos que se pliegan, búsqueda y agrupación a elegir. */
export default function TableGroupedTemplate() {
  const [rows, setRows] = React.useState(tasks)
  const [query, setQuery] = React.useState("")
  const [by, setBy] = React.useState<GroupBy>("status")
  const [closed, setClosed] = React.useState<string[]>([])
  const [open, setOpen] = React.useState(false)
  const text = query.trim().toLowerCase()
  const shown = rows.filter((t) => `${t.id} ${t.title}`.toLowerCase().includes(text))
  const toggle = (name: string) => setClosed((c) => (c.includes(name) ? c.filter((n) => n !== name) : [...c, name]))
  const visible = columns.filter(([key]) => key !== by)

  const create = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const title = String(form.get("title")).trim()
    setRows((r) => [{ id: `T-${201 + r.length}`, title, status: "Por hacer", priority: String(form.get("priority")), owner: "Ana García", due: "Sin fecha" }, ...r])
    setOpen(false)
    toast.success("Tarea creada")
  }

  return (
    <AppShell current="" wide>
      <PageHeader
        title="Tareas"
        description={`${rows.filter((t) => t.status !== "Hecha").length} sin terminar`}
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild><Button><IconPlus aria-hidden />Crear tarea</Button></DialogTrigger>
            <DialogContent aria-describedby={undefined}>
              <DialogTitle>Crear tarea</DialogTitle>
              <form onSubmit={create} className="contents">
                <DialogBody className="flex flex-col gap-4">
                  <Field>
                    <Label>Título</Label>
                    <Input name="title" required pattern=".*\S.*" />
                  </Field>
                  <Field>
                    <Label>Prioridad</Label>
                    <Select name="priority" defaultValue="Media">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{groups.priority.values.map((v) => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent>
                    </Select>
                  </Field>
                </DialogBody>
                <DialogFooter>
                  <DialogClose asChild><Button variant="secondary">Cancelar</Button></DialogClose>
                  <Button type="submit">Crear tarea</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        }
      />
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <SearchField className="min-w-0 flex-1 sm:max-w-72" aria-label="Buscar tareas" placeholder="Buscar tareas…" value={query} onValueChange={setQuery} />
          <Popover>
            <PopoverTrigger asChild><Button variant="secondary" className="sm:ml-auto"><IconAdjustmentsHorizontal aria-hidden />Vista</Button></PopoverTrigger>
            <PopoverContent size="sm" align="end" aria-label="Vista">
              <p id="agrupar" className="mb-2 text-sm font-medium">Agrupar por</p>
              <RadioGroup aria-labelledby="agrupar" value={by} onValueChange={(v) => { setBy(v as GroupBy); setClosed([]) }}>
                {(Object.keys(groups) as GroupBy[]).map((key) => (
                  <div key={key} className="flex items-center gap-2">
                    <RadioGroupItem id={`por-${key}`} value={key} />
                    <Label htmlFor={`por-${key}`}>{groups[key].label}</Label>
                  </div>
                ))}
              </RadioGroup>
            </PopoverContent>
          </Popover>
        </div>
        {shown.length === 0 ? (
          <Empty size="sm">
            <EmptyMedia><IconSearch /></EmptyMedia>
            <EmptyHeader>
              <EmptyTitle>Sin resultados</EmptyTitle>
              <EmptyDescription>Prueba con otra búsqueda.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <Table label="Tareas">
            <TableHeader>
              <TableRow>
                <TableHead>Tarea</TableHead>
                {visible.map(([key, label]) => <TableHead key={key}>{label}</TableHead>)}
                <TableHead>Vence</TableHead>
              </TableRow>
            </TableHeader>
            {groups[by].values.map((name) => {
              const items = shown.filter((t) => t[by] === name)
              if (!items.length) return null
              const expanded = !closed.includes(name)
              const Icon = expanded ? IconChevronDown : IconChevronRight
              return (
                <TableBody key={name}>
                  <TableRow className="bg-layer-02">
                    <th scope="rowgroup" colSpan={visible.length + 2} className="px-3 text-left font-medium">
                      <button type="button" aria-expanded={expanded} onClick={() => toggle(name)} className="sticky left-3 inline-flex min-h-8 items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                        <Icon aria-hidden className="size-4" />
                        {name}
                        <Badge variant="secondary">{items.length}</Badge>
                      </button>
                    </th>
                  </TableRow>
                  {expanded && items.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell>
                        <span className="flex items-center gap-3 whitespace-nowrap">
                          <span className="w-12 tabular-nums">{t.id}</span>
                          <span className="text-foreground">{t.title}</span>
                        </span>
                      </TableCell>
                      {visible.map(([key]) => (
                        <TableCell key={key} className="whitespace-nowrap">
                          {key === "priority" ? (
                            <Badge variant={tones[t.priority as keyof typeof tones]}>{t.priority}</Badge>
                          ) : key === "owner" ? (
                            <span className="flex items-center gap-2">
                              <Avatar size="sm" aria-hidden><AvatarFallback>{t.owner.split(" ").map((w) => w[0]).join("")}</AvatarFallback></Avatar>
                              {t.owner}
                            </span>
                          ) : (
                            t[key]
                          )}
                        </TableCell>
                      ))}
                      <TableCell className="whitespace-nowrap">{t.due}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              )
            })}
          </Table>
        )}
      </div>
      <Toaster />
    </AppShell>
  )
}
