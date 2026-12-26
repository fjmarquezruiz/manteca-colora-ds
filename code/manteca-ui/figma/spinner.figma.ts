// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2047-538
// source=src/components/ui/spinner.tsx
// component=Spinner
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg","xl":"xl"})

export default {
  id: "spinner",
  example: figma.code`<Spinner size="${vSize}" />`,
  imports: ["import { Spinner } from \"@/components/ui/spinner\""],
  metadata: { nestable: true },
}
