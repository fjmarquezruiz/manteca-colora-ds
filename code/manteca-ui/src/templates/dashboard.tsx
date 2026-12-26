import { IconChartBar, IconPackage, IconSettings, IconUsers } from "@tabler/icons-react"
import { AppHeader } from "@/components/ui/app-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Chart } from "@/components/ui/chart"
import { PageHeader } from "@/components/ui/page-header"
import { Sidebar, SidebarContent, SidebarGroup, SidebarInset, SidebarItem, SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import { StatCard } from "@/components/ui/stat-card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { AccountMenu } from "./app-shell"

const contentId = "contenido-plantilla"

const sales = [
  { Mes: "Julio", web: 182, shop: 96 },
  { Mes: "Agosto", web: 164, shop: 88 },
  { Mes: "Sept.", web: 210, shop: 104 },
  { Mes: "Octubre", web: 246, shop: 112 },
  { Mes: "Nov.", web: 288, shop: 131 },
  { Mes: "Dic.", web: 342, shop: 150 },
]

const orders = [
  { id: "P-1048", client: "Luis Gil", status: "Enviado", tone: "success", total: "124,50 €" },
  { id: "P-1047", client: "Eva Soto", status: "Pendiente", tone: "warning", total: "89,00 €" },
  { id: "P-1046", client: "Iván Mora", status: "Enviado", tone: "success", total: "310,20 €" },
  { id: "P-1045", client: "Sara Pina", status: "Cancelado", tone: "danger", total: "42,00 €" },
] as const

function Header() {
  const { mobile } = useSidebar()
  return (
    <AppHeader
      contentId={contentId}
      brand={
        <div className="flex items-center gap-2">
          {mobile && <SidebarTrigger className="-ml-1" />}
          Manteca
        </div>
      }
      actions={<AccountMenu />}
    />
  )
}

/** Plantilla de panel: cifras clave, evolución y últimos pedidos. */
export default function DashboardTemplate() {
  return (
    <SidebarProvider className="flex-col bg-background text-foreground">
      <Header />
      <div className="flex">
        <Sidebar className="top-14 h-[calc(100svh-(--spacing(14)))]">
          <SidebarContent>
            <SidebarGroup label="Gestión">
              <SidebarItem href="?t=dashboard" icon={<IconChartBar />} label="Resumen" active />
              <SidebarItem href="?t=table-filter" icon={<IconPackage />} label="Pedidos" />
              <SidebarItem href="?t=detail-page" icon={<IconUsers />} label="Clientes" />
              <SidebarItem href="?t=settings" icon={<IconSettings />} label="Ajustes" />
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <main id={contentId} tabIndex={-1} className="@container mx-auto flex w-full max-w-7xl flex-col gap-8 p-4 outline-none md:p-8">
            <PageHeader title="Resumen" description="Ventas de diciembre de 2026." actions={<Button>Exportar informe</Button>} />
            <section aria-label="Cifras clave" className="grid gap-4 @xl:grid-cols-3 md:gap-8">
              <StatCard label="Ventas" value="24.380 €" trend={{ value: "12 %", direction: "up" }} description="frente a noviembre" />
              <StatCard label="Pedidos" value="492" trend={{ value: "8 %", direction: "up" }} description="frente a noviembre" />
              <StatCard label="Devoluciones" value="14" trend={{ value: "3 %", direction: "down", tone: "success" }} description="frente a noviembre" />
            </section>
            <div className="grid gap-4 md:gap-8 @4xl:grid-cols-2">
              <Card className="min-w-0">
                <CardHeader><CardTitle>Pedidos por canal</CardTitle></CardHeader>
                <Chart label="Pedidos por canal" category="Mes" data={sales} series={[{ key: "web", label: "Web" }, { key: "shop", label: "Tienda" }]} />
              </Card>
              <Card className="min-w-0">
                <CardHeader><CardTitle>Últimos pedidos</CardTitle></CardHeader>
                <Table label="Últimos pedidos">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Cliente</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead className="text-right">Importe</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((o) => (
                      <TableRow key={o.id}>
                        <TableCell>{o.client}</TableCell>
                        <TableCell><Badge variant={o.tone}>{o.status}</Badge></TableCell>
                        <TableCell className="text-right">{o.total}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
