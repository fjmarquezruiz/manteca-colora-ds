import { Button } from "@/components/ui/button"
import { Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["right", "left", "top", "bottom"] as const).map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild><Button variant="secondary">Abrir {side}</Button></SheetTrigger>
          <SheetContent side={side}>
            <SheetTitle>Filtros</SheetTitle>
            <SheetDescription>Ajusta los resultados de la lista.</SheetDescription>
            <SheetBody tabIndex={0} aria-label="Contenido" role="region">
              {Array.from({ length: 20 }, (_, i) => <p key={i} className="py-1 text-base">Opción {i + 1}</p>)}
            </SheetBody>
            <SheetFooter>
              <SheetClose asChild><Button size="sm" variant="secondary">Cancelar</Button></SheetClose>
              <SheetClose asChild><Button size="sm">Guardar</Button></SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="SheetContent"
        controls={{ side: { options: ["right", "left", "top", "bottom"], value: "right" } }}
        body={'<SheetTitle>Detalle</SheetTitle>\n  …'}
        render={(args) => (
        <Sheet><SheetTrigger asChild><Button>Abrir</Button></SheetTrigger><SheetContent {...args}><SheetTitle>Detalle</SheetTitle><SheetDescription>Entra desde el borde que elijas.</SheetDescription></SheetContent></Sheet>
        )}
      />
      <Examples />
    </>
  )
}
