// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2072-245
// source=src/components/ui/number-input.tsx
// component=NumberInput
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "number-input",
  example: figma.code`<NumberInput size="${vSize}" aria-label="Unidades" min={1} max={10} defaultValue={1} />`,
  imports: ["import { NumberInput } from \"@/components/ui/number-input\""],
  metadata: { nestable: true },
}
