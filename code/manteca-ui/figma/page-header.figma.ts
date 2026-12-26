// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-308
// source=src/components/ui/page-header.tsx
// component=PageHeader
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const title = instance.getString("title")
const description = instance.getString("description")
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "page-header",
  example: figma.code`<PageHeader size="${vSize}" title="${title}" description="${description}" actions={<Button>Nuevo proyecto</Button>} />`,
  imports: ["import { Button } from \"@/components/ui/button\"","import { PageHeader } from \"@/components/ui/page-header\""],
  metadata: { nestable: true },
}
