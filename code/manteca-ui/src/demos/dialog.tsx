import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger, DialogBody } from "@/components/ui/dialog"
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
              <DialogClose asChild><Button size={size === "sm" ? "sm" : "md"} variant="secondary">Cancelar</Button></DialogClose>
              <DialogClose asChild><Button size={size === "sm" ? "sm" : "md"}>Guardar</Button></DialogClose>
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
        controls={{ size: { options: ["sm", "md", "lg", "xl", "fullscreen"], value: "md" }, showClose: true, description: true, body: true, footer: true }}
        slots={["description", "body", "footer"]}
        code={({ description, body, footer }, props) => `<Dialog>\n  <DialogTrigger asChild><Button>Abrir</Button></DialogTrigger>\n  <DialogContent${props}${description ? "" : " aria-describedby={undefined}"}>\n    <DialogTitle>Invitar al equipo</DialogTitle>${description ? "\n    <DialogDescription>Recibirán un correo con el enlace.</DialogDescription>" : ""}${body ? '\n    <DialogBody>\n      <Field><Label>Correo</Label><Input type="email" /></Field>\n    </DialogBody>' : ""}${footer ? `\n    <DialogFooter>\n      <DialogClose asChild><Button${props.includes('size="sm"') ? ' size="sm"' : ""} variant="secondary">Cancelar</Button></DialogClose>\n      <DialogClose asChild><Button${props.includes('size="sm"') ? ' size="sm"' : ""}>Invitar</Button></DialogClose>\n    </DialogFooter>` : ""}\n  </DialogContent>\n</Dialog>`}
        render={({ description, body, footer, ...args }) => (
        <Dialog>
          <DialogTrigger asChild><Button>Abrir</Button></DialogTrigger>
          <DialogContent {...args} {...(description ? {} : { "aria-describedby": undefined })}>
            <DialogTitle>Invitar al equipo</DialogTitle>
            {description && <DialogDescription>Recibirán un correo con el enlace.</DialogDescription>}
            {body && <DialogBody><Field><Label>Correo</Label><Input type="email" /></Field></DialogBody>}
            {footer && (
              <DialogFooter>
                <DialogClose asChild><Button size={args.size === "sm" ? "sm" : "md"} variant="secondary">Cancelar</Button></DialogClose>
                <DialogClose asChild><Button size={args.size === "sm" ? "sm" : "md"}>Invitar</Button></DialogClose>
              </DialogFooter>
            )}
          </DialogContent>
        </Dialog>
        )}
      />
      <Examples />
    </>
  )
}
