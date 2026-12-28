import * as React from "react"
import { IconChartBar, IconChevronRight, IconHelp, IconHome, IconPackage, IconPlus, IconReceipt, IconSettings, IconUsers } from "@tabler/icons-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { PageHeader } from "@/components/ui/page-header"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarInset, SidebarItem, SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import { Toaster, toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { UserMenu } from "@/components/ui/user-menu"
import { Brand, Section, contentId } from "./app-shell"

const orders = [
  { id: "1048", name: "Lucía Ortega", initials: "LO", detail: "2 cuencos Alba", total: "48 €", state: "pending", day: "Hoy" },
  { id: "1047", name: "Pablo Serrano", initials: "PS", detail: "Jarrón Duna", total: "68 €", state: "pending", day: "Hoy" },
  { id: "1046", name: "Nora Vidal", initials: "NV", detail: "6 tazas Niebla", total: "108 €", state: "ready", day: "Hoy" },
  { id: "1045", name: "Hugo Martín", initials: "HM", detail: "4 platos Sol", total: "88 €", state: "sent", day: "Ayer" },
  { id: "1044", name: "Sara Gil", initials: "SG", detail: "Taza Niebla y cuenco Alba", total: "42 €", state: "sent", day: "Ayer" },
  { id: "1043", name: "Diego Ramos", initials: "DR", detail: "2 jarrones Duna", total: "136 €", state: "ready", day: "Ayer" },
]

const states = {
  pending: { label: "Por preparar", variant: "warning" },
  ready: { label: "Para recoger", variant: "info" },
  sent: { label: "Enviado", variant: "secondary" },
} as const

/** Cuenta al pie: con nombre si la barra está abierta, solo el avatar si está plegada. */
function Account() {
  const { collapsed } = useSidebar()
  return (
    <UserMenu name="Ana García" detail="Cerámica Alba" variant={collapsed ? "avatar" : "full"} onSignOut={() => {}}>
      <DropdownMenuItem><IconSettings aria-hidden />Ajustes</DropdownMenuItem>
    </UserMenu>
  )
}

/** Plantilla de navegación lateral: barra plegable (Ctrl + B), que en móvil se abre como panel, y la lista de pedidos. */
export default function ShellSideNavTemplate() {
  const [filter, setFilter] = React.useState("all")
  const shown = orders.filter((o) => filter === "all" || o.state === filter)
  return (
    <SidebarProvider className="bg-background text-foreground">
      <a href={`#${contentId}`} className="sr-only rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-2">Saltar al contenido</a>
      <Sidebar>
        <SidebarHeader><Brand /></SidebarHeader>
        <SidebarContent>
          <SidebarGroup label="Tienda">
            <SidebarItem href="#inicio" icon={<IconHome />} label="Inicio" />
            <SidebarItem href="#pedidos" icon={<IconReceipt />} label="Pedidos" active />
            <SidebarItem href="#productos" icon={<IconPackage />} label="Productos" />
            <SidebarItem href="#clientes" icon={<IconUsers />} label="Clientes" />
            <SidebarItem href="#informes" icon={<IconChartBar />} label="Informes" />
          </SidebarGroup>
          <SidebarGroup label="Soporte">
            <SidebarItem href="#ajustes" icon={<IconSettings />} label="Ajustes" />
            <SidebarItem href="#ayuda" icon={<IconHelp />} label="Ayuda" />
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter><Account /></SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="flex h-14 items-center gap-2 border-b px-4 md:hidden">
          <SidebarTrigger />
          <p className="font-medium"><Brand /></p>
        </div>
        <main id={contentId} tabIndex={-1} className="mx-auto flex w-full max-w-4xl flex-col gap-8 p-4 outline-none md:p-8">
          <PageHeader
            title="Pedidos"
            description="Lo que hay que preparar, recoger y enviar."
            actions={<Button onClick={() => toast.info("Abre aquí tu formulario de pedido")}><IconPlus aria-hidden />Nuevo pedido</Button>}
          />
          <ToggleGroup type="single" variant="outline" size="sm" className="flex-wrap" aria-label="Filtrar pedidos por estado" value={filter} onValueChange={(v) => v && setFilter(v)}>
            <ToggleGroupItem value="all">Todos</ToggleGroupItem>
            {Object.entries(states).map(([key, s]) => <ToggleGroupItem key={key} value={key}>{s.label}</ToggleGroupItem>)}
          </ToggleGroup>
          {["Hoy", "Ayer"].map((day) => {
            const list = shown.filter((o) => o.day === day)
            return (
              list.length > 0 && (
                <Section key={day} title={day}>
                  <ItemGroup>
                    {list.map((o) => (
                      <Item key={o.id} asChild variant="outline">
                        <a href={`#pedido-${o.id}`}>
                          <ItemMedia aria-hidden><Avatar size="sm"><AvatarFallback>{o.initials}</AvatarFallback></Avatar></ItemMedia>
                          <ItemContent>
                            <ItemTitle>{o.name}</ItemTitle>
                            <ItemDescription>Pedido {o.id} · {o.detail}</ItemDescription>
                            <span className="flex flex-wrap items-center gap-2 sm:hidden">
                              <Badge variant={states[o.state as keyof typeof states].variant}>{states[o.state as keyof typeof states].label}</Badge>
                              <span className="font-medium">{o.total}</span>
                            </span>
                          </ItemContent>
                          <ItemActions>
                            <span className="hidden items-center gap-4 sm:flex">
                              <Badge variant={states[o.state as keyof typeof states].variant}>{states[o.state as keyof typeof states].label}</Badge>
                              <span className="w-14 text-right font-medium">{o.total}</span>
                            </span>
                            <IconChevronRight aria-hidden className="size-4 text-muted-foreground" />
                          </ItemActions>
                        </a>
                      </Item>
                    ))}
                  </ItemGroup>
                </Section>
              )
            )
          })}
        </main>
      </SidebarInset>
      <Toaster />
    </SidebarProvider>
  )
}
