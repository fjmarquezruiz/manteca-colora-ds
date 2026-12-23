import { Button } from "@/components/ui/button"
import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"

export default function Demo() {
  return (
    <Drawer>
      <DrawerTrigger asChild><Button variant="secondary">Compartir</Button></DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Compartir informe</DrawerTitle>
          <DrawerDescription>Elige cómo quieres enviarlo.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>Contenido del panel.</DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild><Button size="sm" variant="secondary">Cancelar</Button></DrawerClose>
          <DrawerClose asChild><Button size="sm">Guardar</Button></DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
