// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2085-133
// source=src/components/ui/sheet.tsx
// component=Sheet
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSide = instance.getEnum("side", {"right":"right","left":"left","top":"top","bottom":"bottom"})

export default {
  id: "sheet",
  example: figma.code`<Sheet>
  <SheetTrigger asChild><Button variant="secondary">Ver detalle</Button></SheetTrigger>
  <SheetContent side="${vSide}">
    <SheetTitle>Pedido 1042</SheetTitle>
    <SheetDescription>Enviado ayer.</SheetDescription>
  </SheetContent>
</Sheet>`,
  imports: ["import { Button } from \"@/components/ui/button\"","import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from \"@/components/ui/sheet\""],
  metadata: { nestable: true },
}
