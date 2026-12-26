// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2067-132
// source=src/components/ui/skeleton.tsx
// component=Skeleton
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vVariant = instance.getEnum("type", {"text":"text","circle":"circle","block":"block"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "skeleton",
  example: figma.code`<div aria-busy="true" aria-label="Cargando">
  <Skeleton size="${vSize}" variant="${vVariant}" />
</div>`,
  imports: ["import { Skeleton } from \"@/components/ui/skeleton\""],
  metadata: { nestable: true },
}
