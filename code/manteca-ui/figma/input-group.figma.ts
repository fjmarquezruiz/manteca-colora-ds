// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2049-870
// source=src/components/ui/input-group.tsx
// component=InputGroup
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "input-group",
  example: figma.code`<Field>
  <Label>Fecha de nacimiento</Label>
  <InputGroup size="${vSize}">
    <IconCalendar aria-hidden />
    <InputGroupInput placeholder="dd/mm/aaaa" />
  </InputGroup>
</Field>`,
  imports: ["import { IconCalendar } from \"@tabler/icons-react\"","import { Field } from \"@/components/ui/field\"","import { InputGroup, InputGroupInput } from \"@/components/ui/input-group\"","import { Label } from \"@/components/ui/label\""],
  metadata: { nestable: true },
}
