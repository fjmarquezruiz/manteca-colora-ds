// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2079-159
// source=src/components/ui/date-picker.tsx
// component=DatePicker
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "date-picker",
  example: figma.code`<DatePicker size="${vSize}" aria-label="Fecha de entrega" />`,
  imports: ["import { DatePicker } from \"@/components/ui/date-picker\""],
  metadata: { nestable: true },
}
