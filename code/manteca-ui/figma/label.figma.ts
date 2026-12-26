// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2047-27
// source=src/components/ui/label.tsx
// component=Label
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "label",
  example: figma.code`<Field>
  <Label size="${vSize}" optional>Empresa</Label>
  <Input />
</Field>`,
  imports: ["import { Field } from \"@/components/ui/field\"","import { Input } from \"@/components/ui/input\"","import { Label } from \"@/components/ui/label\""],
  metadata: { nestable: true },
}
