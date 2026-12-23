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

function Examples() {
  return (
    <div className="flex w-[640px] max-w-full flex-col gap-10">
      <DataTable label="Facturas" columns={columns} data={data} rowLabel={(r) => r.client} filterLabel="Filtrar clientes" pageSize={3} />
      <DataTable label="Facturas cargando" columns={columns} data={[]} rowLabel={(r) => r.client} filterLabel="Filtrar cargando" loading />
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="DataTable"
        fixed='label="Facturas" columns={columnas} data={datos} rowLabel={(f) => f.cliente}'
        controls={{ pageSize: { value: 3, min: 1, max: 5 }, loading: false, filterLabel: "Filtrar" }}
        render={(args) => (
        <div className="w-full"><DataTable key={args.pageSize} label="Facturas de ejemplo" columns={columns} data={data} rowLabel={(r) => r.client} {...args} /></div>
        )}
      />
      <Examples />
    </>
  )
}
