// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2049-1714
// source=src/components/ui/radio-group.tsx
// component=RadioGroup
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "radio-group-item",
  example: figma.code`<RadioGroup defaultValue="mensual" aria-label="Pago">
  <Label>
    <RadioGroupItem size="${vSize}" value="mensual" />
    Mensual
  </Label>
</RadioGroup>`,
  imports: ["import { Label } from \"@/components/ui/label\"","import { RadioGroup, RadioGroupItem } from \"@/components/ui/radio-group\""],
  metadata: { nestable: true },
}
