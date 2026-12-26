// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2107-73
// source=src/components/ui/marker.tsx
// component=Marker
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vVariant = instance.getEnum("type", {"default":"default","separator":"separator","border":"border"})

export default {
  id: "marker",
  example: figma.code`<Marker variant="${vVariant}">Hoy</Marker>`,
  imports: ["import { Marker } from \"@/components/ui/marker\""],
  metadata: { nestable: true },
}
