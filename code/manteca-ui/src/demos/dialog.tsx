import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["sm", "md", "lg", "xl", "fullscreen"] as const).map((size) => (
        <Dialog key={size}>
          <DialogTrigger asChild><Button variant="secondary">Editar perfil ({size})</Button></DialogTrigger>
          <DialogContent size={size}>
            <DialogTitle>Editar perfil</DialogTitle>
            <DialogDescription>El nombre es visible para tu equipo.</DialogDescription>
            <Field><Label>Nombre</Label><Input defaultValue="Ana García" /></Field>
            <DialogFooter>
              <DialogClose asChild><Button size="sm" variant="secondary">Cancelar</Button></DialogClose>
              <DialogClose asChild><Button size="sm">Guardar</Button></DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="DialogContent"
        controls={{ size: { options: ["sm", "md", "lg", "xl", "fullscreen"], value: "md" }, showClose: true }}
        body={'<DialogTitle>Invitar al equipo</DialogTitle>\n  …'}
        render={(args) => (
        <Dialog>
          <DialogTrigger asChild><Button>Abrir</Button></DialogTrigger>
          <DialogContent {...args}>
            <DialogTitle>Invitar al equipo</DialogTitle>
            <DialogDescription>Recibirán un correo con el enlace.</DialogDescription>
            <Field><Label>Correo</Label><Input type="email" /></Field>
            <DialogFooter>
              <DialogClose asChild><Button size="sm" variant="secondary">Cancelar</Button></DialogClose>
              <DialogClose asChild><Button size="sm">Invitar</Button></DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        )}
      />
      <Examples />
    </>
  )
}
