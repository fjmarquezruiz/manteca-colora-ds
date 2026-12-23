import { IconCopy } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const sides = { top: "Arriba", right: "Derecha", bottom: "Abajo", left: "Izquierda" } as const

export default function Demo() {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap gap-3 p-8">
        {Object.entries(sides).map(([side, label]) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild><Button variant="secondary">{label}</Button></TooltipTrigger>
            <TooltipContent side={side as keyof typeof sides}>Guardar cambios</TooltipContent>
          </Tooltip>
        ))}
        <Tooltip>
          <TooltipTrigger asChild><Button variant="ghost" size="icon-md" aria-label="Copiar enlace"><IconCopy aria-hidden /></Button></TooltipTrigger>
          <TooltipContent>Copiar enlace</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}
