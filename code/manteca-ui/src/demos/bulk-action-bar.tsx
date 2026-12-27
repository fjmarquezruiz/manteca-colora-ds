import * as React from "react"
import { IconDots, IconDownload, IconTrash } from "@tabler/icons-react"
import { BulkActionBar } from "@/components/ui/bulk-action-bar"
import { Button } from "@/components/ui/button"
import { DataTable, type ColumnDef } from "@/components/ui/data-table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

type Invoice = { client: string; status: string }
const start: Invoice[] = ["Ana Ruiz", "Luis Gil", "Eva Soto", "Iván Mora", "Sara Pina"].map((client, i) => ({ client, status: i % 2 ? "Pendiente" : "Pagado" }))
const columns: ColumnDef<Invoice>[] = [{ accessorKey: "client", header: "Cliente" }, { accessorKey: "status", header: "Estado" }]

function Actions({ onDelete }: { onDelete?: () => void }) {
  return (
    <>
      <Button variant="ghost" size="sm"><IconDownload aria-hidden />Exportar</Button>
      <Button variant="ghost" size="sm" onClick={onDelete}><IconTrash aria-hidden />Eliminar</Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild><Button variant="ghost" size="icon-sm" aria-label="Más acciones"><IconDots aria-hidden /></Button></DropdownMenuTrigger>
        <DropdownMenuContent><DropdownMenuItem>Marcar como pagadas</DropdownMenuItem><DropdownMenuItem>Enviar recordatorio</DropdownMenuItem></DropdownMenuContent>
      </DropdownMenu>
    </>
  )
}

function Examples() {
  const [count, setCount] = React.useState(3)
  const [data, setData] = React.useState(start)
  return (
    <>
      <Example title="Barra">
        <div className="w-[640px] max-w-full">
          <BulkActionBar count={count} total={24} label={`${count} de 24 seleccionadas`} onSelectAll={() => setCount(24)} onClear={() => setCount(0)}><Actions /></BulkActionBar>
        </div>
      </Example>
      <Example title="En una tabla: selecciona una fila">
        <div className="w-[640px] max-w-full">
          <DataTable
            label="Facturas"
            columns={columns}
            data={data}
            rowLabel={(r) => r.client}
            filterLabel="Filtrar facturas"
            pageSize={3}
            bulkActions={(rows, clear) => (
              <Actions
                onDelete={() => {
                  setData((d) => d.filter((r) => !rows.includes(r)))
                  clear()
                }}
              />
            )}
          />
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="BulkActionBar"
        fixed='total={24} onSelectAll={elegirTodo} onClear={limpiar}'
        controls={{ count: { value: 3, min: 0, max: 24 }, label: "" }}
        body={'<Button variant="ghost" size="sm">Exportar</Button>'}
        render={(args) => (
        <BulkActionBar aria-label="Acciones de ejemplo" total={24} onSelectAll={() => {}} onClear={() => {}} {...args} label={args.label || undefined}><Button variant="ghost" size="sm">Exportar</Button></BulkActionBar>
        )}
      />
      <Examples />
    </>
  )
}
