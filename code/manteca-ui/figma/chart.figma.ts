// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2098-190
// source=src/components/ui/chart.tsx
// component=Chart
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vType = instance.getEnum("type", {"bar":"bar","line":"line","bar-horizontal":"bar-horizontal","pie":"pie","donut":"donut"})

export default {
  id: "chart",
  example: figma.code`<Chart type="${vType}"
  label="Ventas por mes"
  category="mes"
  series={[{ key: "ventas", label: "Ventas" }]}
  data={[{ mes: "Ene", ventas: 120 }, { mes: "Feb", ventas: 180 }]}
/>`,
  imports: ["import { Chart } from \"@/components/ui/chart\""],
  metadata: { nestable: true },
}
