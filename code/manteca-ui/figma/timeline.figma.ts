// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2169-1906
// source=src/components/ui/timeline.tsx
// component=Timeline
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "timeline",
  example: figma.code`<Timeline size="${vSize}">
  <TimelineItem title="Pedido enviado" time="10:32" />
  <TimelineItem title="Pedido creado" time="Ayer" />
</Timeline>`,
  imports: ["import { Timeline, TimelineItem } from \"@/components/ui/timeline\""],
  metadata: { nestable: true },
}
