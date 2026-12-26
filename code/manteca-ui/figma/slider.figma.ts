// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2073-79
// source=src/components/ui/slider.tsx
// component=Slider
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "slider",
  example: figma.code`<Slider size="${vSize}" defaultValue={[40]} thumbLabels={["Volumen"]} />`,
  imports: ["import { Slider } from \"@/components/ui/slider\""],
  metadata: { nestable: true },
}
