// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2078-450
// source=src/components/ui/calendar.tsx
// component=Calendar
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})
const vMode = instance.getEnum("type", {"single":"single","range":"range"})
const vCaptionlayout = instance.getEnum("caption", {"label":"label","dropdown":"dropdown"})

export default {
  id: "calendar",
  example: figma.code`<Calendar captionLayout="${vCaptionlayout}" mode="${vMode}" size="${vSize}" />`,
  imports: ["import { Calendar } from \"@/components/ui/calendar\""],
  metadata: { nestable: true },
}
