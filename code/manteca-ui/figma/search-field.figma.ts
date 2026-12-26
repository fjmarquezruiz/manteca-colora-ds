// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2071-147
// source=src/components/ui/search-field.tsx
// component=SearchField
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "search-field",
  example: figma.code`<SearchField size="${vSize}" aria-label="Buscar proyectos" onSearch={(value) => console.log(value)} />`,
  imports: ["import { SearchField } from \"@/components/ui/search-field\""],
  metadata: { nestable: true },
}
