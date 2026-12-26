// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-235
// source=src/components/ui/card.tsx
// component=Card
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const title = instance.getString("title")
const description = instance.getString("description")
const content = instance.getString("content")
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "card",
  example: figma.code`<Card size="${vSize}">
  <CardHeader>
    <CardTitle>${title}</CardTitle>
    <CardDescription>${description}</CardDescription>
  </CardHeader>
  <CardContent>${content}</CardContent>
</Card>`,
  imports: ["import { Card, CardContent, CardDescription, CardHeader, CardTitle } from \"@/components/ui/card\""],
  metadata: { nestable: true },
}
