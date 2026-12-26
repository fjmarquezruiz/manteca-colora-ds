// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2049-2002
// source=src/components/ui/switch.tsx
// component=Switch
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})
const off = instance.getEnum("state", { disabled: " disabled" })

export default {
  id: "switch",
  example: figma.code`<Label>
  <Switch${off ?? ""} size="${vSize}" />
  Modo oscuro
</Label>`,
  imports: ["import { Label } from \"@/components/ui/label\"","import { Switch } from \"@/components/ui/switch\""],
  metadata: { nestable: true },
}
