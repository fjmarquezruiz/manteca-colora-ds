import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export default function Demo() {
  return (
    <div className="flex w-80 flex-col gap-4">
      {[false, true].map((open) => (
        <Collapsible key={String(open)} defaultOpen={open}>
          <CollapsibleTrigger>Opciones avanzadas {open ? "abiertas" : ""}</CollapsibleTrigger>
          <CollapsibleContent>Contenido que se muestra al desplegar.</CollapsibleContent>
        </Collapsible>
      ))}
      <Collapsible disabled>
        <CollapsibleTrigger>Opciones desactivadas</CollapsibleTrigger>
        <CollapsibleContent>Nada</CollapsibleContent>
      </Collapsible>
    </div>
  )
}
