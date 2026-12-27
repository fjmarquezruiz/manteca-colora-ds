import { Button } from "@/components/ui/button"
import { Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Example } from "@/docs/example"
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
              <SheetClose asChild><Button variant="secondary">Cancelar</Button></SheetClose>
              <SheetClose asChild><Button>Guardar</Button></SheetClose>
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
        controls={{ side: { options: ["right", "left", "top", "bottom"], value: "right" }, description: true, body: false, footer: false }}
        slots={["description", "body", "footer"]}
        code={({ description, body, footer }, props) => `<Sheet>\n  <SheetTrigger asChild><Button>Abrir</Button></SheetTrigger>\n  <SheetContent${props}${description ? "" : " aria-describedby={undefined}"}>\n    <SheetTitle>Detalle</SheetTitle>${description ? "\n    <SheetDescription>Entra desde el borde que elijas.</SheetDescription>" : ""}${body ? "\n    <SheetBody>Pedido 1042</SheetBody>" : ""}${footer ? '\n    <SheetFooter>\n      <SheetClose asChild><Button>Cerrar</Button></SheetClose>\n    </SheetFooter>' : ""}\n  </SheetContent>\n</Sheet>`}
        render={({ side, description, body, footer }) => (
        <Sheet>
          <SheetTrigger asChild><Button>Abrir</Button></SheetTrigger>
          <SheetContent side={side} {...(description ? {} : { "aria-describedby": undefined })}>
            <SheetTitle>Detalle</SheetTitle>
            {description && <SheetDescription>Entra desde el borde que elijas.</SheetDescription>}
            {body && <SheetBody>Pedido 1042</SheetBody>}
            {footer && <SheetFooter><SheetClose asChild><Button>Cerrar</Button></SheetClose></SheetFooter>}
          </SheetContent>
        </Sheet>
        )}
      />
      <Example title="Lados"><Examples /></Example>
    </>
  )
}
