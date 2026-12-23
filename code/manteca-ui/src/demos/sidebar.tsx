import { IconCalendar, IconHome, IconSettings, IconUsers } from "@tabler/icons-react"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarInset, SidebarItem, SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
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
        controls={{ collapsed: false }}
        body={'<Sidebar>…</Sidebar>\n  <SidebarInset>…</SidebarInset>'}
        render={(args) => (
        <SidebarProvider className="h-64 min-h-0 w-full max-w-md border" {...args}>
          <Sidebar className="h-full" label="Menú de ejemplo"><SidebarContent><SidebarGroup label="Gestión"><SidebarItem href="#inicio" icon={<IconHome />} label="Inicio" active /><SidebarItem href="#equipo" icon={<IconUsers />} label="Equipo" /></SidebarGroup></SidebarContent></Sidebar>
          <SidebarInset><Bar /></SidebarInset>
        </SidebarProvider>
        )}
      />
      <Examples />
    </>
  )
}
