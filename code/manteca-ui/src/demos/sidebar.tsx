import { IconCalendar, IconHome, IconPackage, IconSettings, IconUsers } from "@tabler/icons-react"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarInset, SidebarItem, SidebarProvider, SidebarSubItem, SidebarSubmenu, SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Bar() {
  const { mobile } = useSidebar()
  return <div className="p-3">{mobile && <SidebarTrigger />}<p className="p-3 text-base">Contenido de la aplicación.</p></div>
}

function Examples() {
  return (
    <SidebarProvider className="h-[480px] min-h-0 w-[640px] max-w-full border">
      <Sidebar className="h-full">
        <SidebarHeader>Manteca</SidebarHeader>
        <SidebarContent>
          <SidebarGroup label="Gestión">
            <SidebarItem href="#inicio" icon={<IconHome />} label="Inicio" active />
            <SidebarItem href="#equipo" icon={<IconUsers />} label="Equipo" />
            <SidebarItem href="#calendario" icon={<IconCalendar />} label="Calendario" />
            <SidebarSubmenu icon={<IconPackage />} label="Productos">
              <SidebarSubItem href="#cuencos">Cuencos</SidebarSubItem>
              <SidebarSubItem href="#platos">Platos</SidebarSubItem>
            </SidebarSubmenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarGroup><SidebarItem href="#ajustes" icon={<IconSettings />} label="Ajustes" /></SidebarGroup>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset><Bar /></SidebarInset>
    </SidebarProvider>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="SidebarProvider"
        controls={{ collapsed: false, header: false, footer: false, groupLabel: true }}
        slots={["header", "footer", "groupLabel"]}
        code={({ header, footer, groupLabel }, props) => `<SidebarProvider${props}>\n  <Sidebar>${header ? "\n    <SidebarHeader>Manteca</SidebarHeader>" : ""}\n    <SidebarContent>\n      <SidebarGroup${groupLabel ? ' label="Gestión"' : ""}>\n        <SidebarItem href="/inicio" icon={<IconHome />} label="Inicio" active />\n        <SidebarItem href="/equipo" icon={<IconUsers />} label="Equipo" />\n      </SidebarGroup>\n    </SidebarContent>${footer ? '\n    <SidebarFooter>\n      <SidebarGroup>\n        <SidebarItem href="/ajustes" icon={<IconSettings />} label="Ajustes" />\n      </SidebarGroup>\n    </SidebarFooter>' : ""}\n  </Sidebar>\n  <SidebarInset>\n    <SidebarTrigger />\n  </SidebarInset>\n</SidebarProvider>`}
        render={({ collapsed, header, footer, groupLabel }) => (
        <SidebarProvider className="h-64 min-h-0 w-full max-w-md border" collapsed={collapsed}>
          <Sidebar className="h-full" label="Menú de ejemplo">
            {header && <SidebarHeader>Manteca</SidebarHeader>}
            <SidebarContent><SidebarGroup label={groupLabel ? "Gestión" : undefined}><SidebarItem href="#inicio" icon={<IconHome />} label="Inicio" active /><SidebarItem href="#equipo" icon={<IconUsers />} label="Equipo" /></SidebarGroup></SidebarContent>
            {footer && <SidebarFooter><SidebarGroup><SidebarItem href="#ajustes" icon={<IconSettings />} label="Ajustes" /></SidebarGroup></SidebarFooter>}
          </Sidebar>
          <SidebarInset><Bar /></SidebarInset>
        </SidebarProvider>
        )}
      />
      <Example title="En una aplicación"><Examples /></Example>
    </>
  )
}
