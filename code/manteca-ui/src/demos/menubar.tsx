import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from "@/components/ui/menubar"

export default function Demo() {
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
      </Menubar>
    </div>
  )
}
