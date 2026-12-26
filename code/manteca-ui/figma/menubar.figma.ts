// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2095-65
// source=src/components/ui/menubar.tsx
// component=Menubar
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"md":"md","sm":"sm","lg":"lg"})

export default {
  id: "menubar",
  example: figma.code`<Menubar size="${vSize}">
  <MenubarMenu>
    <MenubarTrigger>Archivo</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>Nuevo</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
  imports: ["import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from \"@/components/ui/menubar\""],
  metadata: { nestable: true },
}
