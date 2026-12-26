// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2047-401
// source=src/components/ui/link.tsx
// component=Link
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const label = instance.getString("label")
const iconRightNode = instance.getBoolean("showIconRight") ? instance.getInstanceSwap("iconRight") : undefined
const right = iconRightNode && iconRightNode.type === "INSTANCE" ? iconRightNode.executeTemplate().example : undefined
const vVariant = instance.getEnum("type", {"default":"default","danger":"danger","neutral":"neutral"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "link",
  example: figma.code`<Link size="${vSize}" variant="${vVariant}" href="/ayuda">${label}${right ?? ""}</Link>`,
  imports: ["import { Link } from \"@/components/ui/link\""],
  metadata: { nestable: true },
}
