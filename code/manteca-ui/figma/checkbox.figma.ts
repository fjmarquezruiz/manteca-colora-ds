// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2049-1350
// source=src/components/ui/checkbox.tsx
// component=Checkbox
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})
const off = instance.getEnum("state", { disabled: " disabled" })

export default {
  id: "checkbox",
  example: figma.code`<Label>
  <Checkbox${off ?? ""} size="${vSize}" />
  Acepto las condiciones
</Label>`,
  imports: ["import { Checkbox } from \"@/components/ui/checkbox\"","import { Label } from \"@/components/ui/label\""],
  metadata: { nestable: true },
}
