// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2169-1521
// source=src/components/ui/description-list.tsx
// component=DescriptionList
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vVariant = instance.getEnum("type", {"default":"default","divided":"divided"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})
const vOrientation = instance.getEnum("orientation", {"horizontal":"horizontal","vertical":"vertical"})

export default {
  id: "description-list",
  example: figma.code`<DescriptionList orientation="${vOrientation}" size="${vSize}" variant="${vVariant}">
  <DescriptionItem term="Correo">ana@ejemplo.com</DescriptionItem>
  <DescriptionItem term="Plan">Pro</DescriptionItem>
</DescriptionList>`,
  imports: ["import { DescriptionItem, DescriptionList } from \"@/components/ui/description-list\""],
  metadata: { nestable: true },
}
