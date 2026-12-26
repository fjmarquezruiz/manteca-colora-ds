// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2169-1733
// source=src/components/ui/timeline.tsx
// component=Timeline
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vVariant = instance.getEnum("type", {"default":"default","info":"info","success":"success","warning":"warning","danger":"danger"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "timeline-item",
  example: figma.code`<Timeline size="${vSize}">
  <TimelineItem variant="${vVariant}" title="Pedido enviado" time="10:32" />
  <TimelineItem title="Pedido creado" time="Ayer" />
</Timeline>`,
  imports: ["import { Timeline, TimelineItem } from \"@/components/ui/timeline\""],
  metadata: { nestable: true },
}
