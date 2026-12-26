// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2047-137
// source=src/components/ui/separator.tsx
// component=Separator
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vOrientation = instance.getEnum("orientation", {"horizontal":"horizontal","vertical":"vertical"})

export default {
  id: "separator",
  example: figma.code`<Separator orientation="${vOrientation}">o</Separator>`,
  imports: ["import { Separator } from \"@/components/ui/separator\""],
  metadata: { nestable: true },
}
