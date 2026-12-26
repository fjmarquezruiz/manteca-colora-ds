// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2063-483
// source=src/components/ui/button-group.tsx
// component=ButtonGroup
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vOrientation = instance.getEnum("orientation", {"horizontal":"horizontal","vertical":"vertical"})

export default {
  id: "button-group",
  example: figma.code`<ButtonGroup orientation="${vOrientation}" aria-label="Historial">
  <Button variant="secondary">Deshacer</Button>
  <Button variant="secondary">Rehacer</Button>
</ButtonGroup>`,
  imports: ["import { Button } from \"@/components/ui/button\"","import { ButtonGroup } from \"@/components/ui/button-group\""],
  metadata: { nestable: true },
}
