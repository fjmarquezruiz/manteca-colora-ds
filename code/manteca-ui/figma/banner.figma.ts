// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2070-83
// source=src/components/ui/banner.tsx
// component=Banner
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const message = instance.getString("message")
const vVariant = instance.getEnum("type", {"default":"default","info":"info","success":"success","warning":"warning","danger":"danger"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "banner",
  example: figma.code`<Banner size="${vSize}" variant="${vVariant}" onDismiss={() => {}}>${message}</Banner>`,
  imports: ["import { Banner } from \"@/components/ui/banner\""],
  metadata: { nestable: true },
}
