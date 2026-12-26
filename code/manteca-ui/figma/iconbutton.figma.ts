// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2016-737
// source=src/components/ui/button.tsx
// component=Button
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const iconNode = instance.getInstanceSwap("icon")
const glyph = iconNode && iconNode.type === "INSTANCE" ? iconNode.executeTemplate().example : undefined
const vVariant = instance.getEnum("type", {"primary":"primary","secondary":"secondary","ghost":"ghost","link":"link","destructive":"destructive"})
const vSize = instance.getEnum("size", {"sm":"icon-sm","md":"icon-md","lg":"icon-lg","field-sm":"icon-field-sm","field-md":"icon-field-md","field-lg":"icon-field-lg"})
const off = instance.getEnum("state", { disabled: " disabled" })

export default {
  id: "iconbutton",
  example: figma.code`<Button${off ?? ""} size="${vSize}" variant="${vVariant}" aria-label="Describe la acción">${glyph ?? ""}</Button>`,
  imports: ["import { Button } from \"@/components/ui/button\""],
  metadata: { nestable: true },
}
