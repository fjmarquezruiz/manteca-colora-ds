// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2082-156
// source=src/components/ui/pagination.tsx
// component=Pagination
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})
const vLayout = instance.getEnum("layout", {"numbers":"numbers","compact":"compact"})

export default {
  id: "pagination",
  example: figma.code`<Pagination layout="${vLayout}" size="${vSize}" page={1} pageCount={8} onPageChange={() => {}} />`,
  imports: ["import { Pagination } from \"@/components/ui/pagination\""],
  metadata: { nestable: true },
}
