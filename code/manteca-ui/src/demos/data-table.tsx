import * as React from "react"
import { IconDots } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { DataTable, type ColumnDef } from "@/components/ui/data-table"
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

function Examples() {
  return (
    <div className="flex w-[640px] max-w-full flex-col gap-10">
      <DataTable label="Facturas" columns={columns} data={data} rowLabel={(r) => r.client} filterLabel="Filtrar clientes" pageSize={3} />
      <DataTable label="Facturas cargando" columns={columns} data={[]} rowLabel={(r) => r.client} filterLabel="Filtrar cargando" loading />
      <Editable />
    </div>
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
