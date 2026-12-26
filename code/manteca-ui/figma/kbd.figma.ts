// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2067-11
// source=src/components/ui/kbd.tsx
// component=Kbd
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vVariant = instance.getEnum("type", {"default":"default","outline":"outline"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "kbd",
  example: figma.code`<KbdGroup>
  <Kbd size="${vSize}" variant="${vVariant}">Ctrl</Kbd>
  <Kbd>K</Kbd>
</KbdGroup>`,
  imports: ["import { Kbd, KbdGroup } from \"@/components/ui/kbd\""],
  metadata: { nestable: true },
}
