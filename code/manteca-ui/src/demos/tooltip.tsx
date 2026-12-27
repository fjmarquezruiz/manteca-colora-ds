import { IconCopy } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const sides = { top: "Arriba", right: "Derecha", bottom: "Abajo", left: "Izquierda" } as const

function Examples() {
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

export default function Demo() {
  return (
    <>
      <Playground
        name="TooltipContent"
        controls={{ side: { options: ["top", "right", "bottom", "left"], value: "top" }, children: "Guardar cambios" }}
        code={({ children }, props) => `<TooltipProvider>\n  <Tooltip>\n    <TooltipTrigger asChild><Button variant="secondary">Pasa por aquí</Button></TooltipTrigger>\n    <TooltipContent${props}>${children}</TooltipContent>\n  </Tooltip>\n</TooltipProvider>`}
        render={(args) => (
        <TooltipProvider><Tooltip><TooltipTrigger asChild><Button variant="secondary">Pasa por aquí</Button></TooltipTrigger><TooltipContent {...args} /></Tooltip></TooltipProvider>
        )}
      />
      <Example title="Posiciones"><Examples /></Example>
    </>
  )
}
