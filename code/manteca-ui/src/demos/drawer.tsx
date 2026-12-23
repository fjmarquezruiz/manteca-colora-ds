import { Button } from "@/components/ui/button"
import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
          <Field className="text-left">
            <Label>Formato</Label>
            <Select defaultValue="pdf">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="pdf">PDF</SelectItem><SelectItem value="csv">CSV</SelectItem></SelectContent>
            </Select>
          </Field>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild><Button size="sm" variant="secondary">Cancelar</Button></DrawerClose>
          <DrawerClose asChild><Button size="sm">Guardar</Button></DrawerClose>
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
        controls={{ modal: true }}
        body={'<DrawerTrigger asChild>…</DrawerTrigger>\n  <DrawerContent>…</DrawerContent>'}
        render={(args) => (
        <Drawer {...args}>
          <DrawerTrigger asChild><Button>Abrir</Button></DrawerTrigger>
          <DrawerContent>
            <DrawerHeader><DrawerTitle>Ordenar por</DrawerTitle><DrawerDescription>Se aplica a toda la lista.</DrawerDescription></DrawerHeader>
            <DrawerFooter><DrawerClose asChild><Button size="sm">Aplicar</Button></DrawerClose></DrawerFooter>
          </DrawerContent>
        </Drawer>
        )}
      />
      <Examples />
    </>
  )
}
