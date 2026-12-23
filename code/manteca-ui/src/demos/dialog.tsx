import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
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
