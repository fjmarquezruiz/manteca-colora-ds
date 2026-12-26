// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2049-251
// source=src/components/ui/field.tsx
// component=Field
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vStatus = instance.getEnum("type", {"default":"default","error":"error","success":"success","warning":"warning"})
const vOrientation = instance.getEnum("orientation", {"vertical":"vertical","horizontal":"horizontal"})

export default {
  id: "field",
  example: figma.code`<Field orientation="${vOrientation}" status="${vStatus}">
  <Label>Correo</Label>
  <FieldDescription>Lo usaremos para avisarte</FieldDescription>
  <Input type="email" />
  <FieldMessage>Escribe un correo válido</FieldMessage>
</Field>`,
  imports: ["import { Field, FieldDescription, FieldMessage } from \"@/components/ui/field\"","import { Input } from \"@/components/ui/input\"","import { Label } from \"@/components/ui/label\""],
  metadata: { nestable: true },
}
