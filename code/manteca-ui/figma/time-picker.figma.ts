// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2080-413
// source=src/components/ui/time-picker.tsx
// component=TimePicker
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "time-picker",
  example: figma.code`<TimePicker size="${vSize}" aria-label="Hora de inicio" step={15 * 60} />`,
  imports: ["import { TimePicker } from \"@/components/ui/time-picker\""],
  metadata: { nestable: true },
}
