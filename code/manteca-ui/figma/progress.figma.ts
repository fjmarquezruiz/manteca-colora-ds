// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2068-111
// source=src/components/ui/progress.tsx
// component=Progress
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vVariant = instance.getEnum("type", {"default":"default","success":"success","danger":"danger","info":"info","warning":"warning"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "progress",
  example: figma.code`<Progress size="${vSize}" variant="${vVariant}" value={40} aria-label="Subiendo archivo" />`,
  imports: ["import { Progress } from \"@/components/ui/progress\""],
  metadata: { nestable: true },
}
