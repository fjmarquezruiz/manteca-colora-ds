import * as React from "react"
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@/components/ui/menubar"

export default function Demo() {
  const [ruler, setRuler] = React.useState(true)
  const [zoom, setZoom] = React.useState("100")
  return (
    <div className="min-h-56">
      <Menubar aria-label="Editor">
        {[["Archivo", "Nuevo"], ["Edición", "Deshacer"], ["Ver", "Ampliar"]].map(([name, first]) => (
          <MenubarMenu key={name}>
            <MenubarTrigger>{name}</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>{first}<MenubarShortcut>Ctrl N</MenubarShortcut></MenubarItem>
              <MenubarItem disabled>No disponible</MenubarItem>
              <MenubarSeparator />
              <MenubarItem variant="destructive">Cerrar</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        ))}
        <MenubarMenu>
          <MenubarTrigger>Opciones</MenubarTrigger>
          <MenubarContent>
            <MenubarSub>
              <MenubarSubTrigger>Exportar</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem>PDF</MenubarItem>
                <MenubarItem>PNG</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarCheckboxItem checked={ruler} onCheckedChange={setRuler}>Mostrar regla<MenubarShortcut>Ctrl R</MenubarShortcut></MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarRadioGroup aria-label="Zoom" value={zoom} onValueChange={setZoom}>
              {["50", "100", "200"].map((z) => <MenubarRadioItem key={z} value={z}>{z} %</MenubarRadioItem>)}
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </div>
  )
}
