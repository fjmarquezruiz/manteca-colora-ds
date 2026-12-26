// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2086-32
// source=src/components/ui/drawer.tsx
// component=Drawer
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"


export default {
  id: "drawer",
  example: figma.code`<Drawer>
  <DrawerTrigger asChild><Button>Filtrar</Button></DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Filtros</DrawerTitle>
      <DrawerDescription>Elige qué ver.</DrawerDescription>
    </DrawerHeader>
  </DrawerContent>
</Drawer>`,
  imports: ["import { Button } from \"@/components/ui/button\"","import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from \"@/components/ui/drawer\""],
  metadata: { nestable: true },
}
