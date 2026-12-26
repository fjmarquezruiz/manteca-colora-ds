// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-4951
// source=src/components/ui/user-menu.tsx
// component=UserMenu
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const name = instance.getString("name")
const detail = instance.getString("detail")
const vVariant = instance.getEnum("type", {"avatar":"avatar","full":"full"})

export default {
  id: "user-menu",
  example: figma.code`<UserMenu variant="${vVariant}" name="${name}" detail="${detail}" onSignOut={() => {}} />`,
  imports: ["import { UserMenu } from \"@/components/ui/user-menu\""],
  metadata: { nestable: true },
}
