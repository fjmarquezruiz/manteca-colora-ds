import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Estados">
        <div className="flex w-80 max-w-full flex-col gap-4">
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
      </Example>
      <Example title="Tamaños">
        <div className="flex w-80 max-w-full flex-col gap-4">
          {(["sm", "md", "lg"] as const).map((size) => (
            <Collapsible key={size} size={size}>
              <CollapsibleTrigger>Tamaño {size}</CollapsibleTrigger>
              <CollapsibleContent>Contenido que se muestra al desplegar.</CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </Example>
    </>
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
