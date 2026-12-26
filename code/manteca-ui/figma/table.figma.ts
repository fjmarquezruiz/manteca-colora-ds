// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2090-215
// source=src/components/ui/table.tsx
// component=Table
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "table",
  example: figma.code`<Table size="${vSize}" label="Facturas">
  <TableHeader>
    <TableRow><TableHead>Factura</TableHead><TableHead>Importe</TableHead></TableRow>
  </TableHeader>
  <TableBody>
    <TableRow><TableCell>F-102</TableCell><TableCell>40 €</TableCell></TableRow>
  </TableBody>
</Table>`,
  imports: ["import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from \"@/components/ui/table\""],
  metadata: { nestable: true },
}
