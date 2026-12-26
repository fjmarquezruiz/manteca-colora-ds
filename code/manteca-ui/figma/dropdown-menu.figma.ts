// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2051-196
// source=src/components/ui/dropdown-menu.tsx
// component=DropdownMenu
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "dropdown-menu",
  example: figma.code`<DropdownMenu>
  <DropdownMenuTrigger asChild><Button variant="secondary">Acciones</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem size="${vSize}">Duplicar</DropdownMenuItem>
    <DropdownMenuItem variant="destructive">Borrar</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
  imports: ["import { Button } from \"@/components/ui/button\"","import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from \"@/components/ui/dropdown-menu\""],
  metadata: { nestable: true },
}
