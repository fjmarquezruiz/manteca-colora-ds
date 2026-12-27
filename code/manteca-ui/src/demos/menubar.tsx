import * as React from "react"
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@/components/ui/menubar"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Sizes() {
  return (
    <div className="flex flex-col items-start gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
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
    <div>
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
        controls={{ size: { options: ["sm", "md", "lg"], value: "sm" }, item: { options: ["item", "checkbox", "radio", "submenu"], value: "item" }, variant: { options: ["default", "destructive"], value: "default" }, shortcut: false, disabled: false }}
        slots={["item", "variant", "shortcut", "disabled"]}
        code={({ item, variant, shortcut, disabled }, props) => {
          const off = disabled ? " disabled" : ""
          const key = shortcut ? "<MenubarShortcut>Ctrl N</MenubarShortcut>" : ""
          const inner = {
            item: `<MenubarItem${variant === "destructive" ? ' variant="destructive"' : ""}${off}>Nuevo${key}</MenubarItem>`,
            checkbox: `<MenubarCheckboxItem defaultChecked${off}>Mostrar regla${key}</MenubarCheckboxItem>`,
            radio: `<MenubarRadioGroup defaultValue="a">\n        <MenubarRadioItem value="a"${off}>Claro</MenubarRadioItem>\n        <MenubarRadioItem value="b"${off}>Oscuro</MenubarRadioItem>\n      </MenubarRadioGroup>`,
            submenu: `<MenubarSub>\n        <MenubarSubTrigger${off}>Exportar</MenubarSubTrigger>\n        <MenubarSubContent><MenubarItem>PDF</MenubarItem></MenubarSubContent>\n      </MenubarSub>`,
          }[item]
          return `<Menubar aria-label="Editor"${props}>\n  <MenubarMenu>\n    <MenubarTrigger>Archivo</MenubarTrigger>\n    <MenubarContent>\n      ${inner}\n    </MenubarContent>\n  </MenubarMenu>\n</Menubar>`
        }}
        render={({ size, item, variant, shortcut, disabled }) => {
          const key = shortcut && <MenubarShortcut>Ctrl N</MenubarShortcut>
          return (
            <Menubar aria-label="Menú de ejemplo" size={size}>
              <MenubarMenu>
                <MenubarTrigger>Archivo</MenubarTrigger>
                <MenubarContent>
                  {item === "item" && <MenubarItem variant={variant} disabled={disabled}>Nuevo{key}</MenubarItem>}
                  {item === "checkbox" && <MenubarCheckboxItem defaultChecked disabled={disabled}>Mostrar regla{key}</MenubarCheckboxItem>}
                  {item === "radio" && <MenubarRadioGroup defaultValue="a"><MenubarRadioItem value="a" disabled={disabled}>Claro</MenubarRadioItem><MenubarRadioItem value="b" disabled={disabled}>Oscuro</MenubarRadioItem></MenubarRadioGroup>}
                  {item === "submenu" && <MenubarSub><MenubarSubTrigger disabled={disabled}>Exportar</MenubarSubTrigger><MenubarSubContent><MenubarItem>PDF</MenubarItem></MenubarSubContent></MenubarSub>}
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          )
        }}
      />
      <Example title="Todas las opciones"><Examples /></Example>
      <Example title="Tamaños"><Sizes /></Example>
    </>
  )
}
