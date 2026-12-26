// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2088-234
// source=src/components/ui/sidebar.tsx
// component=Sidebar
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"


export default {
  id: "sidebar",
  example: figma.code`<SidebarProvider>
  <Sidebar>
    <SidebarContent>
      <SidebarGroup label="General">
        <SidebarItem href="/" icon={<IconHome aria-hidden />} label="Inicio" active />
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
  <SidebarInset>Contenido</SidebarInset>
</SidebarProvider>`,
  imports: ["import { IconHome } from \"@tabler/icons-react\"","import { Sidebar, SidebarContent, SidebarGroup, SidebarInset, SidebarItem, SidebarProvider } from \"@/components/ui/sidebar\""],
  metadata: { nestable: true },
}
