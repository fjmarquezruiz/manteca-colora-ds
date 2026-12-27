import * as React from "react"
import { IconDots, IconFile } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { DataTable, type ColumnDef, type DataTableQuery } from "@/components/ui/data-table"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

type Invoice = { client: string; status: string; amount: number }
const names = ["Ana Ruiz", "Luis Gil", "Eva Soto", "Iván Mora", "Sara Pina"]
const data: Invoice[] = names.map((client, i) => ({ client, status: i % 2 ? "Pendiente" : "Pagado", amount: [120, 75.5, 310, 42, 99][i] }))
const columns: ColumnDef<Invoice>[] = [
  { accessorKey: "client", header: "Cliente" },
  { accessorKey: "status", header: "Estado" },
  { accessorKey: "amount", header: "Importe", meta: { align: "right" }, cell: ({ getValue }) => (getValue() as number).toLocaleString("es-ES", { style: "currency", currency: "EUR" }) },
]

const rowActions = (r: Invoice) => (
  <>
    <Button variant="secondary" size="sm">Ver</Button>
    <Button variant="ghost" size="icon-sm" aria-label={`Más acciones de ${r.client}`}><IconDots /></Button>
  </>
)

const editableColumns: ColumnDef<Invoice>[] = columns.map((c) => ({ ...c, meta: { ...c.meta, editable: true } }))

function Editable() {
  const [rows, setRows] = React.useState(data)
  const save = (row: Invoice, column: string, value: string) => {
    const next = column === "amount" ? Number(value.replace(",", ".")) : value.trim()
    if (next === "" || Number.isNaN(next)) return
    setRows((all) => all.map((r) => (r === row ? { ...r, [column]: next } : r)))
  }
  return <DataTable label="Facturas editables" columns={editableColumns} data={rows} rowLabel={(r) => r.client} filterLabel="Filtrar editables" pageSize={3} onCellEdit={save} rowActions={rowActions} pinActions />
}

/** Servidor simulado: filtra, ordena y corta la página, y tarda un poco. */
const all: Invoice[] = Array.from({ length: 24 }, (_, i) => ({ ...data[i % 5], client: `${names[i % 5]} ${i + 1}`, amount: 40 + ((i * 37) % 300) }))
function ask({ page, pageSize, search, sort }: DataTableQuery) {
  const found = all.filter((r) => r.client.toLowerCase().includes(search.toLowerCase()))
  const key = sort?.id as keyof Invoice | undefined
  if (key) found.sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0) * (sort?.desc ? -1 : 1))
  return { rows: found.slice((page - 1) * pageSize, page * pageSize), total: found.length }
}

function Server() {
  const [result, setResult] = React.useState(() => ask({ page: 1, pageSize: 3, search: "" }))
  const [loading, setLoading] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const load = (query: DataTableQuery) => {
    setLoading(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setResult(ask(query))
      setLoading(false)
    }, 400)
  }
  return <DataTable label="Facturas del servidor" columns={columns} data={result.rows} rowLabel={(r) => r.client} getRowId={(r) => r.client} filterLabel="Buscar en el servidor" pageSize={3} loading={loading} server={{ rowCount: result.total, onQueryChange: load }} onSelectionChange={() => {}} />
}

function Failing() {
  const [state, setState] = React.useState<"error" | "loading" | "ready">("error")
  const retry = () => {
    setState("loading")
    setTimeout(() => setState("ready"), 600)
  }
  return <DataTable label="Facturas con error" columns={columns} data={state === "ready" ? data : []} rowLabel={(r) => r.client} showSearch={false} pageSize={3} loading={state === "loading"} error={state === "error" && "Comprueba la conexión y vuelve a intentarlo."} onRetry={retry} />
}

const empty = (
  <Empty size="sm">
    <EmptyMedia><IconFile /></EmptyMedia>
    <EmptyHeader><EmptyTitle as="h3">Todavía no hay facturas</EmptyTitle><EmptyDescription>Crea la primera y saldrá aquí.</EmptyDescription></EmptyHeader>
    <EmptyContent><Button variant="secondary" size="sm">Crear factura</Button></EmptyContent>
  </Empty>
)

function Examples() {
  return (
    <>
      <Example title="Buscar, ordenar y paginar">
        <div className="w-[640px] max-w-full">
          <DataTable label="Facturas" columns={columns} data={data} rowLabel={(r) => r.client} filterLabel="Filtrar clientes" pageSize={3} />
        </div>
      </Example>
      <Example title="Cargando">
        <div className="w-[640px] max-w-full">
          <DataTable label="Facturas cargando" columns={columns} data={[]} rowLabel={(r) => r.client} filterLabel="Filtrar cargando" loading />
        </div>
      </Example>
      <Example title="Celdas editables y acciones fijas">
        <div className="w-[640px] max-w-full">
          <Editable />
        </div>
      </Example>
      <Example title="Datos del servidor">
        <div className="w-[640px] max-w-full">
          <Server />
        </div>
      </Example>
      <Example title="Error al cargar">
        <div className="w-[640px] max-w-full">
          <Failing />
        </div>
      </Example>
      <Example title="Sin datos">
        <div className="w-[640px] max-w-full">
          <DataTable label="Sin facturas" columns={columns} data={[]} rowLabel={(r) => r.client} showSearch={false} empty={empty} />
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="DataTable"
        controls={{ pageSize: { value: 3, min: 1, max: 5 }, loading: false, filterLabel: "Filtrar", pinActions: false, rowActions: true, bulkActions: false, editable: false }}
        slots={["rowActions", "bulkActions", "editable"]}
        fixed={({ rowActions, bulkActions, editable }) => ['label="Facturas" columns={columnas} data={datos} rowLabel={(f) => f.cliente}', rowActions && "rowActions={acciones}", bulkActions && "bulkActions={accionesEnLote}", editable && "onCellEdit={guardar}"].filter(Boolean).join(" ")}
        render={({ rowActions: actions, bulkActions, editable, ...args }) => (
        <div className="w-full"><DataTable key={`${args.pageSize}${bulkActions}`} label="Facturas de ejemplo" columns={editable ? editableColumns : columns} data={data} rowLabel={(r) => r.client} rowActions={actions ? rowActions : undefined} bulkActions={bulkActions ? () => <Button variant="ghost" size="sm">Exportar</Button> : undefined} onCellEdit={editable ? () => {} : undefined} {...args} /></div>
        )}
      />
      <Examples />
    </>
  )
}
