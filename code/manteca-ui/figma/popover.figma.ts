// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2051-399
// source=src/components/ui/popover.tsx
// component=Popover
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "popover",
  example: figma.code`<Popover>
  <PopoverTrigger asChild><Button variant="secondary">Compartir</Button></PopoverTrigger>
  <PopoverContent size="${vSize}" aria-label="Compartir">Copia el enlace del proyecto.</PopoverContent>
</Popover>`,
  imports: ["import { Button } from \"@/components/ui/button\"","import { Popover, PopoverContent, PopoverTrigger } from \"@/components/ui/popover\""],
  metadata: { nestable: true },
}
