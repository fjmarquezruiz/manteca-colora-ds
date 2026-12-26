// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2094-109
// source=src/components/ui/context-menu.tsx
// component=ContextMenu
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "context-menu",
  example: figma.code`<ContextMenu>
  <ContextMenuTrigger>informe.pdf</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem size="${vSize}">Descargar</ContextMenuItem>
    <ContextMenuItem variant="destructive">Borrar</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
  imports: ["import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from \"@/components/ui/context-menu\""],
  metadata: { nestable: true },
}
