import * as React from "react"
import { IconPlus } from "@tabler/icons-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataTable, type ColumnDef } from "@/components/ui/data-table"
import { FilterBar, type ActiveFilter } from "@/components/ui/filter-bar"
import { PageHeader } from "@/components/ui/page-header"
import { SearchField } from "@/components/ui/search-field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell } from "./app-shell"

type Status = "Programado" | "Atrasado" | "En espera" | "Hecho"
type Priority = "Urgente" | "Alta" | "Normal"
type Job = { id: string; title: string; client: string; technician: string; status: Status; priority: Priority; date: Date; total: number }

const titles = ["La máquina de hielo no produce", "La cámara frigorífica no enfría", "Revisión anual del horno", "Fuga en el lavavajillas", "La campana hace ruido", "Cambio de filtros"]
const clients = ["Bar La Parada", "Café Alameda", "Mesón del Puerto", "Panadería Sol"]
const technicians = ["Luis Camarena", "Marta León", "Iván Mora"]
const statuses: Status[] = ["Programado", "Atrasado", "En espera", "Hecho"]
const priorities: Priority[] = ["Urgente", "Alta", "Normal"]
const jobs: Job[] = Array.from({ length: 24 }, (_, i) => ({
  id: `T-${2146 - i}`,
  title: titles[i % titles.length],
  client: clients[(i * 3) % clients.length],
  technician: technicians[i % technicians.length],
  status: statuses[i % statuses.length],
  priority: priorities[(i + (i >> 2)) % priorities.length],
  date: new Date(2026, 11, 28 - i),
  total: 90 + ((i * 137) % 900),
}))

const tones = { Programado: "info", Atrasado: "danger", "En espera": "secondary", Hecho: "success" } as const
const priorityTones = { Urgente: "danger", Alta: "warning", Normal: "secondary" } as const
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("")

const euros = (n: number) => n.toLocaleString("es-ES", { style: "currency", currency: "EUR" })
const day = (d: Date) => d.toLocaleDateString("es-ES", { day: "numeric", month: "short" })

/** Panel con los datos de un trabajo, sin salir del listado. */
function JobSheet({ job }: { job: Job }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" aria-label={`Ver el trabajo ${job.id}`}>Ver</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetTitle>{job.title}</SheetTitle>
        <SheetDescription>Trabajo {job.id}</SheetDescription>
        <SheetBody>
          <DescriptionList orientation="vertical">
            <DescriptionItem term="Cliente">{job.client}</DescriptionItem>
            <DescriptionItem term="Técnico">{job.technician}</DescriptionItem>
            <DescriptionItem term="Estado"><Badge variant={tones[job.status]}>{job.status}</Badge></DescriptionItem>
            <DescriptionItem term="Prioridad"><Badge variant={priorityTones[job.priority]}>{job.priority}</Badge></DescriptionItem>
            <DescriptionItem term="Fecha">{day(job.date)}</DescriptionItem>
            <DescriptionItem term="Presupuesto">{euros(job.total)}</DescriptionItem>
          </DescriptionList>
        </SheetBody>
      </SheetContent>
    </Sheet>
  )
}

const columns: ColumnDef<Job>[] = [
  {
    accessorKey: "title",
    header: "Trabajo",
    cell: ({ row }) => (
      <span className="flex min-w-40 flex-col py-2 sm:min-w-56">
        <span className="text-foreground">{row.original.title}</span>
        <span className="text-xs">{row.original.id}</span>
      </span>
    ),
  },
  { accessorKey: "client", header: "Cliente", cell: ({ row }) => <span className="whitespace-nowrap">{row.original.client}</span> },
  {
    accessorKey: "technician",
    header: "Técnico",
    cell: ({ row }) => (
      <span className="flex items-center gap-2 whitespace-nowrap">
        <Avatar size="sm" aria-hidden><AvatarFallback>{initials(row.original.technician)}</AvatarFallback></Avatar>
        {row.original.technician}
      </span>
    ),
  },
  { accessorKey: "status", header: "Estado", cell: ({ row }) => <Badge variant={tones[row.original.status]}>{row.original.status}</Badge> },
  { accessorKey: "priority", header: "Prioridad", sortingFn: (a, b) => priorities.indexOf(a.original.priority) - priorities.indexOf(b.original.priority), cell: ({ row }) => <Badge variant={priorityTones[row.original.priority]}>{row.original.priority}</Badge> },
  { accessorKey: "date", header: "Fecha", sortingFn: "datetime", cell: ({ row }) => <span className="whitespace-nowrap">{day(row.original.date)}</span> },
  { accessorKey: "total", header: "Presupuesto", meta: { align: "right" }, cell: ({ row }) => <span className="whitespace-nowrap">{euros(row.original.total)}</span> },
]

/** Un filtro de lista: nombre, opciones y valor elegido. */
function Filter({ label, options, value, onValueChange }: { label: string; options: readonly string[]; value: string; onValueChange: (v: string) => void }) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger size="sm" className="sm:w-40" aria-label={label}><SelectValue placeholder={label} /></SelectTrigger>
      <SelectContent>
        {options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
      </SelectContent>
    </Select>
  )
}

const filterNames = { status: "Estado", client: "Cliente", technician: "Técnico", priority: "Prioridad" } as const
const filterOptions = { status: statuses, client: clients, technician: technicians, priority: priorities }
type FilterKey = keyof typeof filterNames
const none: Record<FilterKey, string> = { status: "", client: "", technician: "", priority: "" }
const keys = Object.keys(filterNames) as FilterKey[]

/** Plantilla de listado: búsqueda, filtros, selección, detalle lateral y acciones en lote. */
export default function TableFilterTemplate() {
  const [query, setQuery] = React.useState("")
  const [values, setValues] = React.useState(none)
  const [loading, setLoading] = React.useState(true)
  // Sustituye esta espera por la carga de tus datos.
  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400)
    return () => clearTimeout(timer)
  }, [])
  const set = (key: FilterKey) => (value: string) => setValues((v) => ({ ...v, [key]: value }))
  const text = query.trim().toLowerCase()
  const rows = React.useMemo(
    () => jobs.filter((j) => keys.every((k) => !values[k] || j[k] === values[k]) && `${j.id} ${j.title}`.toLowerCase().includes(text)),
    [text, values]
  )
  const filters: ActiveFilter[] = keys.filter((k) => values[k]).map((k) => ({ id: k, label: `${filterNames[k]}: ${values[k]}`, onRemove: () => set(k)("") }))

  return (
    <AppShell current="Pedidos" wide>
      <PageHeader title="Trabajos" actions={<Button><IconPlus aria-hidden />Nuevo trabajo</Button>} />
      <div className="flex flex-col gap-3">
        <FilterBar aria-label="Filtrar trabajos" filters={filters} onClear={() => setValues(none)}>
          <SearchField size="sm" className="sm:w-56" aria-label="Buscar por trabajo o número" placeholder="Trabajo o número…" value={query} onValueChange={setQuery} />
          {keys.map((k) => <Filter key={k} label={filterNames[k]} options={filterOptions[k]} value={values[k]} onValueChange={set(k)} />)}
        </FilterBar>
        <DataTable
          label="Trabajos"
          columns={columns}
          data={rows}
          rowLabel={(j) => `el trabajo ${j.id}`}
          getRowId={(j) => j.id}
          showSearch={false}
          pageSize={8}
          loading={loading}
          rowActions={(j) => <JobSheet job={j} />}
          bulkActions={(selected, clear) => (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                toast.success(`${selected.length} ${selected.length === 1 ? "trabajo exportado" : "trabajos exportados"}`)
                clear()
              }}
            >
              Exportar
            </Button>
          )}
        />
      </div>
      <Toaster />
    </AppShell>
  )
}
