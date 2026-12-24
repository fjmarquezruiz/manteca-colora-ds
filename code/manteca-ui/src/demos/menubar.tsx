import * as React from "react"
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@/components/ui/menubar"
import { Playground } from "@/docs/playground"

function Sizes() {
  return (
    <div className="mb-4 flex flex-col items-start gap-4">
      {(["md", "lg"] as const).map((size) => (
        <Menubar key={size} size={size} aria-label={`Editor ${size}`}>
          {["Archivo", "Edición", "Ver"].map((name) => (
            <MenubarMenu key={name}>
              <MenubarTrigger>{name}</MenubarTrigger>
              <MenubarContent><MenubarItem>Nuevo<MenubarShortcut>Ctrl N</MenubarShortcut></MenubarItem></MenubarContent>
            </MenubarMenu>
          ))}
        </Menubar>
      ))}
    </div>
  )
}

function Examples() {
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

export default function Demo() {
  return (
    <>
      <Playground
        name="Menubar"
        fixed='aria-label="Menú de ejemplo"'
        controls={{ size: { options: ["sm", "md", "lg"], value: "sm" } }}
        body={'<MenubarMenu><MenubarTrigger>Archivo</MenubarTrigger>…</MenubarMenu>'}
        render={(args) => (
        <Menubar aria-label="Menú de ejemplo" {...args}><MenubarMenu><MenubarTrigger>Archivo</MenubarTrigger><MenubarContent><MenubarItem>Nuevo</MenubarItem></MenubarContent></MenubarMenu></Menubar>
        )}
      />
      <Sizes />
      <Examples />
    </>
  )
}
