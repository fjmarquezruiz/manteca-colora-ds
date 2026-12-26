// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2047-643
// source=src/components/ui/avatar.tsx
// component=Avatar
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "avatar",
  example: figma.code`<Avatar size="${vSize}">
  <AvatarImage src="/ana.jpg" alt="Ana Ruiz" />
  <AvatarFallback>AR</AvatarFallback>
</Avatar>`,
  imports: ["import { Avatar, AvatarFallback, AvatarImage } from \"@/components/ui/avatar\""],
  metadata: { nestable: true },
}
