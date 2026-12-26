// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2091-305
// source=src/components/ui/data-table.tsx
// component=DataTable
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"


export default {
  id: "data-table",
  example: figma.code`<DataTable
  label="Personas"
  rowLabel={(row: { nombre: string }) => row.nombre}
  columns={[{ accessorKey: "nombre", header: "Nombre" }]}
  data={[{ nombre: "Ana" }, { nombre: "Luis" }]}
/>`,
  imports: ["import { DataTable } from \"@/components/ui/data-table\""],
  metadata: { nestable: true },
}
