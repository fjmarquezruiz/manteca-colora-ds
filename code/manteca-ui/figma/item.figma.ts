// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2066-397
// source=src/components/ui/item.tsx
// component=Item
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const title = instance.getString("title")
const description = instance.getString("description")
const vVariant = instance.getEnum("type", {"default":"default","outline":"outline","muted":"muted"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "item",
  example: figma.code`<Item size="${vSize}" variant="${vVariant}">
  <ItemContent>
    <ItemTitle>${title}</ItemTitle>
    <ItemDescription>${description}</ItemDescription>
  </ItemContent>
</Item>`,
  imports: ["import { Item, ItemContent, ItemDescription, ItemTitle } from \"@/components/ui/item\""],
  metadata: { nestable: true },
}
