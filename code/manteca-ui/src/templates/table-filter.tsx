import * as React from "react"
import { IconSearch } from "@tabler/icons-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataTable, type ColumnDef } from "@/components/ui/data-table"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field } from "@/components/ui/field"
import { FilterBar, type ActiveFilter } from "@/components/ui/filter-bar"
import { Label } from "@/components/ui/label"
import { PageHeader } from "@/components/ui/page-header"
import { SearchField } from "@/components/ui/search-field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetFooter, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell } from "./app-shell"

type Status = "Pendiente" | "Preparando" | "Enviado" | "Cancelado"
type Payment = "Pagado" | "Sin pagar" | "Devuelto"
type Order = { id: string; client: string; units: number; status: Status; payment: Payment; delivery: string; date: Date; total: number }

const clients = ["Luis Gil", "Marta León", "Iván Mora", "Eva Soto", "Nadia Ruiz", "Pablo Ríos", "Sara Vidal"]
const statuses: Status[] = ["Pendiente", "Preparando", "Enviado", "Cancelado"]
const payments: Payment[] = ["Pagado", "Sin pagar", "Devuelto"]
const deliveries = ["A domicilio", "Recogida en taller"]
const orders: Order[] = Array.from({ length: 24 }, (_, i) => {
  const status = statuses[[0, 1, 0, 2, 2, 1, 2, 3][i % 8]]
  return {
    id: `P-${1048 - i}`,
    client: clients[i % clients.length],
    units: i ? 1 + ((i * 5) % 6) : 7,
    status,
    payment: status === "Cancelado" ? "Devuelto" : i % 8 === 2 ? "Sin pagar" : "Pagado",
    delivery: deliveries[i % 5 === 3 ? 1 : 0],
    date: new Date(2026, 11, 24 - Math.floor(i / 2)),
    total: i ? 28 + ((i * 137.5) % 390) : 348.39,
  }
})

const tones = { Pendiente: "warning", Preparando: "info", Enviado: "success", Cancelado: "danger" } as const
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("")
const euros = (n: number) => n.toLocaleString("es-ES", { style: "currency", currency: "EUR" })
const day = (d: Date) => d.toLocaleDateString("es-ES", { day: "numeric", month: "short" })
const items = (n: number) => `${n} ${n === 1 ? "artículo" : "artículos"}`
const count = (n: number) => `${n} ${n === 1 ? "pedido" : "pedidos"}`
const exportOrders = (n: number) => toast.success(`${count(n)} ${n === 1 ? "exportado" : "exportados"}`)

/** Panel con los datos de un pedido, sin salir del listado. `children` es el botón que lo abre. */
function OrderSheet({ order, children }: { order: Order; children: React.ReactNode }) {
  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent>
        <SheetTitle>Pedido {order.id}</SheetTitle>
        <SheetDescription>{order.client}, {day(order.date)}</SheetDescription>
        <SheetBody>
          <DescriptionList orientation="vertical">
            <DescriptionItem term="Estado"><Badge variant={tones[order.status]}>{order.status}</Badge></DescriptionItem>
            <DescriptionItem term="Pago">{order.payment}</DescriptionItem>
            <DescriptionItem term="Entrega">{order.delivery}</DescriptionItem>
            <DescriptionItem term="Contenido">{items(order.units)}</DescriptionItem>
            <DescriptionItem term="Total">{euros(order.total)}</DescriptionItem>
          </DescriptionList>
        </SheetBody>
        <SheetFooter><Button asChild><a href="?t=detail-page">Abrir pedido</a></Button></SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

const columns: ColumnDef<Order>[] = [
  {
    accessorKey: "id",
    header: "Pedido",
    cell: ({ row }) => (
      <span className="flex flex-col py-2 whitespace-nowrap">
        <span className="font-medium text-foreground">{row.original.id}</span>
        <span>{items(row.original.units)}</span>
      </span>
    ),
  },
  {
    accessorKey: "client",
    header: "Cliente",
    cell: ({ row }) => (
      <span className="flex items-center gap-2 whitespace-nowrap">
        <Avatar size="sm" aria-hidden><AvatarFallback>{initials(row.original.client)}</AvatarFallback></Avatar>
        {row.original.client}
      </span>
    ),
  },
  { accessorKey: "status", header: "Estado", sortingFn: (a, b) => statuses.indexOf(a.original.status) - statuses.indexOf(b.original.status), cell: ({ row }) => <Badge variant={tones[row.original.status]}>{row.original.status}</Badge> },
  { accessorKey: "payment", header: "Pago", cell: ({ row }) => <span className="whitespace-nowrap">{row.original.payment}</span> },
  { accessorKey: "delivery", header: "Entrega", cell: ({ row }) => <span className="whitespace-nowrap">{row.original.delivery}</span> },
  { accessorKey: "date", header: "Fecha", sortingFn: "datetime", cell: ({ row }) => <span className="whitespace-nowrap">{day(row.original.date)}</span> },
  { accessorKey: "total", header: "Total", meta: { align: "right" }, cell: ({ row }) => <span className="whitespace-nowrap tabular-nums">{euros(row.original.total)}</span> },
]

const names = { status: "Estado", payment: "Pago", delivery: "Entrega" } as const
const options = { status: statuses, payment: payments, delivery: deliveries }
type FilterKey = keyof typeof names
const none: Record<FilterKey, string> = { status: "", payment: "", delivery: "" }
const keys = Object.keys(names) as FilterKey[]

function Choice({ options, className, ...props }: { options: readonly string[]; className?: string; placeholder?: string; value: string; onValueChange: (v: string) => void; "aria-label"?: string }) {
  const { placeholder, "aria-label": label, ...select } = props
  return (
    <Select {...select}>
      <SelectTrigger className={className} aria-label={label}><SelectValue placeholder={placeholder} /></SelectTrigger>
      <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
    </Select>
  )
}

/** Plantilla de listado: búsqueda, filtros, selección, detalle lateral y acciones en lote. Si no cabe, la tabla se desplaza en horizontal; en móvil, los filtros van en un Drawer. */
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
    () => orders.filter((o) => keys.every((k) => !values[k] || o[k] === values[k]) && `${o.id} ${o.client}`.toLowerCase().includes(text)),
    [text, values]
  )
  const filters: ActiveFilter[] = keys.filter((k) => values[k]).map((k) => ({ id: k, label: `${names[k]}: ${values[k]}`, onRemove: () => set(k)("") }))

  return (
    <AppShell current="Pedidos" wide>
      <PageHeader
        title="Pedidos"
        actions={
          <>
            <Button variant="secondary" disabled={loading || !rows.length} onClick={() => exportOrders(rows.length)}>Exportar</Button>
            <Button onClick={() => toast.info("Abre aquí tu formulario de pedido")}>Crear pedido</Button>
          </>
        }
      />
      <div className="flex flex-col gap-4">
        <FilterBar aria-label="Filtrar pedidos" filters={filters} onClear={() => setValues(none)}>
          <SearchField className="w-auto min-w-0 flex-1 md:max-w-72" aria-label="Buscar por pedido o cliente" placeholder="Pedido o cliente…" value={query} onValueChange={setQuery} />
          <div className="hidden gap-2 md:flex">
            {keys.map((k) => <Choice key={k} className="w-40" aria-label={names[k]} placeholder={names[k]} options={options[k]} value={values[k]} onValueChange={set(k)} />)}
          </div>
          <Drawer>
            <DrawerTrigger asChild><Button variant="secondary" className="md:hidden">Filtros{filters.length > 0 && ` (${filters.length})`}</Button></DrawerTrigger>
            <DrawerContent>
              <DrawerHeader><DrawerTitle>Filtros</DrawerTitle></DrawerHeader>
              <DrawerBody className="flex flex-col gap-4">
                {keys.map((k) => (
                  <Field key={k}>
                    <Label>{names[k]}</Label>
                    <Choice placeholder="Cualquiera" options={options[k]} value={values[k]} onValueChange={set(k)} />
                  </Field>
                ))}
              </DrawerBody>
              <DrawerFooter>
                <Button variant="ghost" disabled={!filters.length} onClick={() => setValues(none)}>Quitar filtros</Button>
                <DrawerClose asChild><Button>Ver {count(rows.length)}</Button></DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </FilterBar>
        <DataTable
          label="Pedidos"
          columns={columns}
          data={rows}
          rowLabel={(o) => `el pedido ${o.id}`}
          getRowId={(o) => o.id}
          showSearch={false}
          pageSize={8}
          loading={loading}
          empty={
            <Empty size="sm">
              <EmptyMedia><IconSearch /></EmptyMedia>
              <EmptyHeader>
                <EmptyTitle as="h2">Ningún pedido coincide</EmptyTitle>
                <EmptyDescription>Prueba con otra búsqueda o quita algún filtro.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          }
          rowActions={(o) => <OrderSheet order={o}><Button variant="ghost" size="sm" aria-label={`Ver el pedido ${o.id}`}>Ver</Button></OrderSheet>}
          bulkActions={(selected, clear) => (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                exportOrders(selected.length)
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
