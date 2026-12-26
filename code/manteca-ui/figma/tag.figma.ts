// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2030-1441
// source=src/components/ui/badge.tsx
// component=Badge
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const label = instance.getString("label")
const iconLeftNode = instance.getBoolean("showIconLeft") ? instance.getInstanceSwap("iconLeft") : undefined
const left = iconLeftNode && iconLeftNode.type === "INSTANCE" ? iconLeftNode.executeTemplate().example : undefined
const iconRightNode = instance.getBoolean("showIconRight") ? instance.getInstanceSwap("iconRight") : undefined
const right = iconRightNode && iconRightNode.type === "INSTANCE" ? iconRightNode.executeTemplate().example : undefined
const vVariant = instance.getEnum("type", {"primary":"primary","secondary":"secondary","outline":"outline","brand":"brand","success":"success","warning":"warning","info":"info","danger":"danger","brand-secondary":"brand-secondary"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "tag",
  example: figma.code`<Badge size="${vSize}" variant="${vVariant}">${left ?? ""}${label}${right ?? ""}</Badge>`,
  imports: ["import { Badge } from \"@/components/ui/badge\""],
  metadata: { nestable: true },
}
