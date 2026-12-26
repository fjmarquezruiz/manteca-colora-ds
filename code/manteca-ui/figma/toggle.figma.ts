// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2064-934
// source=src/components/ui/toggle.tsx
// component=Toggle
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vVariant = instance.getEnum("type", {"default":"default","outline":"outline","joined":"outline","grouped":"default"})
const vSize = instance.getEnum("size", {"sm":"icon-sm","md":"icon-md","lg":"icon-lg"})
const off = instance.getEnum("state", { disabled: " disabled" })

export default {
  id: "toggle",
  example: figma.code`<Toggle${off ?? ""} size="${vSize}" variant="${vVariant}" aria-label="Favorito"><IconHeart aria-hidden /></Toggle>`,
  imports: ["import { IconHeart } from \"@tabler/icons-react\"","import { Toggle } from \"@/components/ui/toggle\""],
  metadata: { nestable: true },
}
