// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2077-123
// source=src/components/ui/combobox.tsx
// component=Combobox
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "combobox",
  example: figma.code`<Combobox size="${vSize}" aria-label="País" options={[{ value: "es", label: "España" }, { value: "pt", label: "Portugal" }]} />`,
  imports: ["import { Combobox } from \"@/components/ui/combobox\""],
  metadata: { nestable: true },
}
