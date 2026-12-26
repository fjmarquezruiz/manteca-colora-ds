// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2168-10021
// source=src/components/ui/multi-select.tsx
// component=MultiSelect
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "multi-select",
  example: figma.code`<MultiSelect size="${vSize}" aria-label="Etiquetas" options={[{ value: "ux", label: "UX" }, { value: "ui", label: "UI" }]} />`,
  imports: ["import { MultiSelect } from \"@/components/ui/multi-select\""],
  metadata: { nestable: true },
}
