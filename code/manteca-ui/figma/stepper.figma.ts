// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2083-196
// source=src/components/ui/stepper.tsx
// component=Stepper
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})
const vOrientation = instance.getEnum("orientation", {"horizontal":"horizontal","vertical":"vertical"})

export default {
  id: "stepper",
  example: figma.code`<Stepper orientation="${vOrientation}" size="${vSize}" current={1} steps={[{ label: "Datos" }, { label: "Pago" }, { label: "Resumen" }]} />`,
  imports: ["import { Stepper } from \"@/components/ui/stepper\""],
  metadata: { nestable: true },
}
