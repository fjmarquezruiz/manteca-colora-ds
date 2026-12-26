// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2087-71
// source=src/components/ui/collapsible.tsx
// component=Collapsible
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","lg":"lg","md":"md"})

export default {
  id: "collapsible",
  example: figma.code`<Collapsible size="${vSize}">
  <CollapsibleTrigger>Opciones avanzadas</CollapsibleTrigger>
  <CollapsibleContent>Zona horaria e idioma.</CollapsibleContent>
</Collapsible>`,
  imports: ["import { Collapsible, CollapsibleContent, CollapsibleTrigger } from \"@/components/ui/collapsible\""],
  metadata: { nestable: true },
}
