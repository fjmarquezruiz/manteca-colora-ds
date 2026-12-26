// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-5708
// source=src/components/ui/stat-card.tsx
// component=StatCard
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const label = instance.getString("label")
const value = instance.getString("value")
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "stat-card",
  example: figma.code`<StatCard size="${vSize}" label="${label}" value="${value}" trend={{ value: "8 %", direction: "up", tone: "success" }} />`,
  imports: ["import { StatCard } from \"@/components/ui/stat-card\""],
  metadata: { nestable: true },
}
