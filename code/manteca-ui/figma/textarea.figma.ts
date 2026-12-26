// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2041-2279
// source=src/components/ui/textarea.tsx
// component=Textarea
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vStatus = instance.getEnum("type", {"default":"default","error":"error","success":"success","warning":"warning"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})
const off = instance.getEnum("state", { disabled: " disabled" })

export default {
  id: "textarea",
  example: figma.code`<Field>
  <Label>Comentario</Label>
  <Textarea${off ?? ""} size="${vSize}" status="${vStatus}" />
</Field>`,
  imports: ["import { Field } from \"@/components/ui/field\"","import { Label } from \"@/components/ui/label\"","import { Textarea } from \"@/components/ui/textarea\""],
  metadata: { nestable: true },
}
