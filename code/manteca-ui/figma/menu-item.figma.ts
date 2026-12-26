// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2051-131
// source=src/components/ui/dropdown-menu.tsx
// component=DropdownMenu
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vVariant = instance.getEnum("type", {"default":"default","destructive":"destructive"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "menu-item",
  example: figma.code`<DropdownMenu>
  <DropdownMenuTrigger asChild><Button variant="secondary">Acciones</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem size="${vSize}" variant="${vVariant}">Duplicar</DropdownMenuItem>
    <DropdownMenuItem variant="destructive">Borrar</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
  imports: ["import { Button } from \"@/components/ui/button\"","import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from \"@/components/ui/dropdown-menu\""],
  metadata: { nestable: true },
}
