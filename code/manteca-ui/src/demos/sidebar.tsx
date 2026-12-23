import { IconCalendar, IconHome, IconSettings, IconUsers } from "@tabler/icons-react"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarInset, SidebarItem, SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar"

function Bar() {
  const { mobile } = useSidebar()
  return <div className="p-3">{mobile && <SidebarTrigger />}<p className="p-3 text-base">Contenido de la aplicación.</p></div>
}

export default function Demo() {
  return (
    <SidebarProvider className="h-[480px] min-h-0 w-[640px] max-w-full border">
      <Sidebar className="h-full">
        <SidebarHeader>Manteca</SidebarHeader>
        <SidebarContent>
          <SidebarGroup label="Gestión">
            <SidebarItem href="#inicio" icon={<IconHome />} label="Inicio" active />
            <SidebarItem href="#equipo" icon={<IconUsers />} label="Equipo" />
            <SidebarItem href="#calendario" icon={<IconCalendar />} label="Calendario" />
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
