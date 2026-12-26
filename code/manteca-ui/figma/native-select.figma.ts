// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2092-645
// source=src/components/ui/native-select.tsx
// component=NativeSelect
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "native-select",
  example: figma.code`<NativeSelect size="${vSize}" aria-label="Idioma">
  <option value="es">Español</option>
  <option value="en">Inglés</option>
</NativeSelect>`,
  imports: ["import { NativeSelect } from \"@/components/ui/native-select\""],
  metadata: { nestable: true },
}
