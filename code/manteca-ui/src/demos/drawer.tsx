import { Button } from "@/components/ui/button"
import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <Drawer>
      <DrawerTrigger asChild><Button variant="secondary">Compartir</Button></DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Compartir informe</DrawerTitle>
          <DrawerDescription>Elige cómo quieres enviarlo.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <Field>
            <Label>Formato</Label>
            <Select defaultValue="pdf">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="pdf">PDF</SelectItem><SelectItem value="csv">CSV</SelectItem></SelectContent>
            </Select>
          </Field>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild><Button variant="secondary">Cancelar</Button></DrawerClose>
          <DrawerClose asChild><Button>Guardar</Button></DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Drawer"
        controls={{ modal: true, description: true, body: false, footer: true }}
        slots={["description", "body", "footer"]}
        code={({ description, body, footer }, props) => `<Drawer${props}>\n  <DrawerTrigger asChild><Button>Abrir</Button></DrawerTrigger>\n  <DrawerContent>\n    <DrawerHeader>\n      <DrawerTitle>Ordenar por</DrawerTitle>${description ? "\n      <DrawerDescription>Se aplica a toda la lista.</DrawerDescription>" : ""}\n    </DrawerHeader>${body ? "\n    <DrawerBody>Más recientes primero.</DrawerBody>" : ""}${footer ? '\n    <DrawerFooter>\n      <DrawerClose asChild><Button>Aplicar</Button></DrawerClose>\n    </DrawerFooter>' : ""}\n  </DrawerContent>\n</Drawer>`}
        render={({ description, body, footer, ...args }) => (
        <Drawer {...args}>
          <DrawerTrigger asChild><Button>Abrir</Button></DrawerTrigger>
          <DrawerContent {...(description ? {} : { "aria-describedby": undefined })}>
            <DrawerHeader><DrawerTitle>Ordenar por</DrawerTitle>{description && <DrawerDescription>Se aplica a toda la lista.</DrawerDescription>}</DrawerHeader>
            {body && <DrawerBody>Más recientes primero.</DrawerBody>}
            {footer && <DrawerFooter><DrawerClose asChild><Button>Aplicar</Button></DrawerClose></DrawerFooter>}
          </DrawerContent>
        </Drawer>
        )}
      />
      <Example title="Con un formulario"><Examples /></Example>
    </>
  )
}
