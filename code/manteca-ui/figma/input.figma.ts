// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2041-1774
// source=src/components/ui/input.tsx
// component=Input
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vStatus = instance.getEnum("type", {"default":"default","error":"error","success":"success","warning":"warning"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})
const off = instance.getEnum("state", { disabled: " disabled" })

export default {
  id: "input",
  example: figma.code`<Field>
  <Label>Nombre</Label>
  <Input${off ?? ""} size="${vSize}" status="${vStatus}" />
</Field>`,
  imports: ["import { Field } from \"@/components/ui/field\"","import { Input } from \"@/components/ui/input\"","import { Label } from \"@/components/ui/label\""],
  metadata: { nestable: true },
}
