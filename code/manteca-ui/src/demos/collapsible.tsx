import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex w-80 flex-col gap-4">
      {(["sm", "lg"] as const).map((size) => (
        <Collapsible key={size} size={size} defaultOpen>
          <CollapsibleTrigger>Tamaño {size}</CollapsibleTrigger>
          <CollapsibleContent>Contenido que se muestra al desplegar.</CollapsibleContent>
        </Collapsible>
      ))}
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

export default function Demo() {
  return (
    <>
      <Playground
        name="Collapsible"
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, open: false, disabled: false }}
        body={'<CollapsibleTrigger>Más detalles</CollapsibleTrigger>\n  <CollapsibleContent>Contenido que se muestra al abrir.</CollapsibleContent>'}
        render={(args) => (
        <Collapsible className="w-72 max-w-full" {...args}><CollapsibleTrigger>Más detalles</CollapsibleTrigger><CollapsibleContent>Contenido que se muestra al abrir.</CollapsibleContent></Collapsible>
        )}
      />
      <Examples />
    </>
  )
}
