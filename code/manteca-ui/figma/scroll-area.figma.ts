// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2101-29
// source=src/components/ui/scroll-area.tsx
// component=ScrollArea
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vVariant = instance.getEnum("type", {"default":"default","soft":"soft"})
const vOrientation = instance.getEnum("orientation", {"vertical":"vertical","horizontal":"horizontal"})

export default {
  id: "scroll-area",
  example: figma.code`<ScrollArea orientation="${vOrientation}" variant="${vVariant}" aria-label="Versiones" className="h-48">
  <p>v1.0</p>
</ScrollArea>`,
  imports: ["import { ScrollArea } from \"@/components/ui/scroll-area\""],
  metadata: { nestable: true },
}
