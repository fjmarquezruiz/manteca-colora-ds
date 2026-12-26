// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2065-339
// source=src/components/ui/toggle-group.tsx
// component=ToggleGroup
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vVariant = instance.getEnum("type", {"default":"default","outline":"outline"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})
const vOrientation = instance.getEnum("orientation", {"horizontal":"horizontal","vertical":"vertical"})

export default {
  id: "toggle-group",
  example: figma.code`<ToggleGroup orientation="${vOrientation}" size="${vSize}" variant="${vVariant}" type="single" defaultValue="lista" aria-label="Vista">
  <ToggleGroupItem value="lista">Lista</ToggleGroupItem>
  <ToggleGroupItem value="tablero">Tablero</ToggleGroupItem>
</ToggleGroup>`,
  imports: ["import { ToggleGroup, ToggleGroupItem } from \"@/components/ui/toggle-group\""],
  metadata: { nestable: true },
}
