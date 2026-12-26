// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2103-53
// source=src/components/ui/bubble.tsx
// component=Bubble
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vVariant = instance.getEnum("type", {"default":"default","muted":"muted","outline":"outline","ghost":"ghost","danger":"danger"})
const vAlign = instance.getEnum("align", {"start":"start","end":"end"})

export default {
  id: "bubble",
  example: figma.code`<Bubble align="${vAlign}" variant="${vVariant}">
  <BubbleContent>Listo, lo envío hoy.</BubbleContent>
</Bubble>`,
  imports: ["import { Bubble, BubbleContent } from \"@/components/ui/bubble\""],
  metadata: { nestable: true },
}
