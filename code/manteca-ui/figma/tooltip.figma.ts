// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2051-524
// source=src/components/ui/tooltip.tsx
// component=Tooltip
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const label = instance.getString("label")
const vSide = instance.getEnum("side", {"top":"top","bottom":"bottom","left":"left","right":"right"})

export default {
  id: "tooltip",
  example: figma.code`<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="ghost" size="icon-md" aria-label="Descargar"><IconDownload aria-hidden /></Button>
    </TooltipTrigger>
    <TooltipContent side="${vSide}">${label}</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
  imports: ["import { IconDownload } from \"@tabler/icons-react\"","import { Button } from \"@/components/ui/button\"","import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from \"@/components/ui/tooltip\""],
  metadata: { nestable: true },
}
