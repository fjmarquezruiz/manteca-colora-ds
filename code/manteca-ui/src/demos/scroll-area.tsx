import { ScrollArea } from "@/components/ui/scroll-area"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex w-[360px] max-w-full flex-col gap-4">
      <ScrollArea aria-label="Versiones" className="h-48 rounded-lg border">
        <ul className="px-4 py-2 text-sm">
          {Array.from({ length: 20 }, (_, i) => <li key={i} className="py-1">Versión 1.{20 - i}</li>)}
        </ul>
      </ScrollArea>
      <ScrollArea aria-label="Versiones con barra suave que aparece al desplazar" variant="soft" visibility="scroll" className="h-48 rounded-lg border">
        <ul className="px-4 py-2 text-sm">
          {Array.from({ length: 20 }, (_, i) => <li key={i} className="py-1">Versión 2.{20 - i}</li>)}
        </ul>
      </ScrollArea>
      <ScrollArea aria-label="Etiquetas" orientation="horizontal" className="rounded-lg border">
        <ul className="flex w-max gap-2 p-4 text-sm">
          {Array.from({ length: 12 }, (_, i) => <li key={i} className="rounded-md bg-layer-02 px-3 py-1">Etiqueta {i + 1}</li>)}
        </ul>
      </ScrollArea>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="ScrollArea"
        fixed='aria-label="Notas"'
        controls={{ orientation: { options: ["vertical", "horizontal", "both"], value: "vertical" }, variant: { options: ["default", "soft"], value: "default" }, visibility: { options: ["always", "scroll"], value: "always" } }}
        body={'{lineas.map((l) => <p key={l}>{l}</p>)}'}
        render={(args) => (
        <ScrollArea aria-label="Ejemplo con desplazamiento" className="h-32 w-64 max-w-full rounded-lg border" {...args}><div className={args.orientation === "vertical" ? "p-4 text-sm" : "w-max p-4 text-sm"}>{Array.from({ length: 12 }, (_, i) => <p key={i}>Línea {i + 1} de un texto que ocupa más que su caja visible</p>)}</div></ScrollArea>
        )}
      />
      <Examples />
    </>
  )
}
