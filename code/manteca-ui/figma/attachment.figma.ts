// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2106-129
// source=src/components/ui/attachment.tsx
// component=Attachment
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "attachment",
  example: figma.code`<Attachment size="${vSize}" name="informe.pdf" description="PDF · 240 KB" onRemove={() => {}} />`,
  imports: ["import { Attachment } from \"@/components/ui/attachment\""],
  metadata: { nestable: true },
}
