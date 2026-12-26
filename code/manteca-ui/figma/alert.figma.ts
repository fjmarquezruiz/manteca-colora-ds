// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-750
// source=src/components/ui/alert.tsx
// component=Alert
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const title = instance.getString("title")
const description = instance.getString("description")
const vVariant = instance.getEnum("type", {"default":"default","info":"info","success":"success","warning":"warning","danger":"danger"})

export default {
  id: "alert",
  example: figma.code`<Alert variant="${vVariant}" title="${title}">${description}</Alert>`,
  imports: ["import { Alert } from \"@/components/ui/alert\""],
  metadata: { nestable: true },
}
