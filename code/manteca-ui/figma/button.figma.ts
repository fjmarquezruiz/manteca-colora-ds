// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2016-452
// source=src/components/ui/button.tsx
// component=Button
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const label = instance.getString("label")
const iconLeftNode = instance.getBoolean("showIconLeft") ? instance.getInstanceSwap("iconLeft") : undefined
const left = iconLeftNode && iconLeftNode.type === "INSTANCE" ? iconLeftNode.executeTemplate().example : undefined
const iconRightNode = instance.getBoolean("showIconRight") ? instance.getInstanceSwap("iconRight") : undefined
const right = iconRightNode && iconRightNode.type === "INSTANCE" ? iconRightNode.executeTemplate().example : undefined
const vVariant = instance.getEnum("type", {"primary":"primary","secondary":"secondary","ghost":"ghost","link":"link","destructive":"destructive","joined":"secondary"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg","field-sm":"field-sm","field-md":"field-md","field-lg":"field-lg"})
const off = instance.getEnum("state", { disabled: " disabled" })

export default {
  id: "button",
  example: figma.code`<Button${off ?? ""} size="${vSize}" variant="${vVariant}">${left ?? ""}${label}${right ?? ""}</Button>`,
  imports: ["import { Button } from \"@/components/ui/button\""],
  metadata: { nestable: true },
}
