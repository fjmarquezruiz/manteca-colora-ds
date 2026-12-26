// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2170-1265
// source=src/components/ui/toolbar.tsx
// component=Toolbar
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})
const vOrientation = instance.getEnum("orientation", {"horizontal":"horizontal","vertical":"vertical"})

export default {
  id: "toolbar",
  example: figma.code`<Toolbar orientation="${vOrientation}" size="${vSize}" aria-label="Documento">
  <ToolbarIconButton aria-label="Copiar"><IconCopy aria-hidden /></ToolbarIconButton>
  <ToolbarSeparator />
  <ToolbarButton>Publicar</ToolbarButton>
</Toolbar>`,
  imports: ["import { IconCopy } from \"@tabler/icons-react\"","import { Toolbar, ToolbarButton, ToolbarIconButton, ToolbarSeparator } from \"@/components/ui/toolbar\""],
  metadata: { nestable: true },
}
