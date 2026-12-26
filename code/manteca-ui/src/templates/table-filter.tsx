import * as React from "react"
import { IconPlus } from "@tabler/icons-react"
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

type Order = { id: string; client: string; status: "Enviado" | "Pendiente" | "Cancelado"; channel: "Web" | "Tienda"; total: number }

const clients = ["Luis Gil", "Eva Soto", "Iván Mora", "Sara Pina", "Ana Ruiz", "Marta León"]
const statuses = ["Enviado", "Pendiente", "Enviado", "Cancelado"] as const
const orders: Order[] = Array.from({ length: 24 }, (_, i) => ({
  id: `P-${1048 - i}`,
  client: clients[i % clients.length],
  status: statuses[i % statuses.length],
  channel: i % 3 ? "Web" : "Tienda",
  total: 42 + ((i * 37) % 290),
}))

const tones = { Enviado: "success", Pendiente: "warning", Cancelado: "danger" } as const

const euros = (n: number) => n.toLocaleString("es-ES", { style: "currency", currency: "EUR" })

/** Panel con los datos de un pedido, sin salir del listado. */
function OrderSheet({ order }: { order: Order }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary" size="sm" aria-label={`Ver el pedido ${order.id}`}>Ver</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetTitle>Pedido {order.id}</SheetTitle>
        <SheetDescription>Resumen del pedido.</SheetDescription>
        <SheetBody>
          <DescriptionList orientation="vertical">
            <DescriptionItem term="Cliente">{order.client}</DescriptionItem>
            <DescriptionItem term="Estado"><Badge variant={tones[order.status]}>{order.status}</Badge></DescriptionItem>
            <DescriptionItem term="Canal">{order.channel}</DescriptionItem>
            <DescriptionItem term="Importe">{euros(order.total)}</DescriptionItem>
          </DescriptionList>
        </SheetBody>
      </SheetContent>
    </Sheet>
  )
}

const columns: ColumnDef<Order>[] = [
  { accessorKey: "id", header: "Pedido" },
  { accessorKey: "client", header: "Cliente" },
  { accessorKey: "status", header: "Estado", cell: ({ row }) => <Badge variant={tones[row.original.status]}>{row.original.status}</Badge> },
  { accessorKey: "channel", header: "Canal" },
  { accessorKey: "total", header: "Importe", meta: { align: "right" }, cell: ({ row }) => euros(row.original.total) },
]

/** Plantilla de listado: búsqueda, filtros, selección y acciones en lote. */
export default function TableFilterTemplate() {
  const [query, setQuery] = React.useState("")
  const [status, setStatus] = React.useState("")
  const [channel, setChannel] = React.useState("")
  const [loading, setLoading] = React.useState(true)
  // Sustituye esta espera por la carga de tus datos.
  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400)
    return () => clearTimeout(timer)
  }, [])
  const text = query.trim().toLowerCase()
  const rows = React.useMemo(
    () => orders.filter((o) => (!status || o.status === status) && (!channel || o.channel === channel) && `${o.id} ${o.client}`.toLowerCase().includes(text)),
    [text, status, channel]
  )
  const filters: ActiveFilter[] = []
  if (status) filters.push({ id: "status", label: `Estado: ${status}`, onRemove: () => setStatus("") })
  if (channel) filters.push({ id: "channel", label: `Canal: ${channel}`, onRemove: () => setChannel("") })

  return (
    <AppShell current="Pedidos">
      <PageHeader title="Pedidos" description="Todos los pedidos de la tienda y la web." actions={<Button><IconPlus aria-hidden />Nuevo pedido</Button>} />
      <div className="flex flex-col gap-4">
        <FilterBar
          aria-label="Filtrar pedidos"
          filters={filters}
          onClear={() => {
            setStatus("")
            setChannel("")
          }}
        >
          <SearchField className="sm:w-64" aria-label="Buscar por cliente o número" placeholder="Cliente o número…" value={query} onValueChange={setQuery} />
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="sm:w-44" aria-label="Estado"><SelectValue placeholder="Estado" /></SelectTrigger>
            <SelectContent>
              {Object.keys(tones).map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={channel} onValueChange={setChannel}>
            <SelectTrigger className="sm:w-44" aria-label="Canal"><SelectValue placeholder="Canal" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Web">Web</SelectItem>
              <SelectItem value="Tienda">Tienda</SelectItem>
            </SelectContent>
          </Select>
        </FilterBar>
        <DataTable
          label="Pedidos"
          columns={columns}
          data={rows}
          rowLabel={(o) => `el pedido ${o.id}`}
          getRowId={(o) => o.id}
          showSearch={false}
          loading={loading}
          rowActions={(o) => <OrderSheet order={o} />}
          bulkActions={(selected, clear) => (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                toast.success(`${selected.length} ${selected.length === 1 ? "pedido exportado" : "pedidos exportados"}`)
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
