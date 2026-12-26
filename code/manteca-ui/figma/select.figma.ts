// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2051-781
// source=src/components/ui/select.tsx
// component=Select
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "select",
  example: figma.code`<Select>
  <SelectTrigger size="${vSize}" aria-label="Rol"><SelectValue placeholder="Elige un rol" /></SelectTrigger>
  <SelectContent>
    <SelectItem value="admin">Admin</SelectItem>
    <SelectItem value="editor">Editor</SelectItem>
  </SelectContent>
</Select>`,
  imports: ["import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from \"@/components/ui/select\""],
  metadata: { nestable: true },
}
