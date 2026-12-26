// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2069-91
// source=src/components/ui/empty.tsx
// component=Empty
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const title = instance.getString("title")
const description = instance.getString("description")
const vVariant = instance.getEnum("type", {"default":"default","outline":"outline"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "empty",
  example: figma.code`<Empty size="${vSize}" variant="${vVariant}">
  <EmptyHeader>
    <EmptyTitle>${title}</EmptyTitle>
    <EmptyDescription>${description}</EmptyDescription>
  </EmptyHeader>
</Empty>`,
  imports: ["import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from \"@/components/ui/empty\""],
  metadata: { nestable: true },
}
