import { IconChartBar, IconPackage, IconRefresh, IconSettings, IconUsers } from "@tabler/icons-react"
import { AppHeader } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Chart } from "@/components/ui/chart"
import { PageHeader } from "@/components/ui/page-header"
import { Progress } from "@/components/ui/progress"
import { Sidebar, SidebarContent, SidebarGroup, SidebarInset, SidebarItem, SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import { StatCard } from "@/components/ui/stat-card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Toaster, toast } from "@/components/ui/toast"
import { AccountMenu } from "./app-shell"

const contentId = "contenido-plantilla"

const visits = Array.from({ length: 16 }, (_, i) => ({
  Hora: `${String((i * 90 + 840) / 60 % 24 | 0).padStart(2, "0")}:${i % 2 ? "30" : "00"}`,
  desktop: [62, 58, 51, 40, 31, 27, 29, 36, 40, 37, 33, 28, 39, 61, 76, 82][i],
  mobile: [38, 37, 40, 52, 50, 46, 30, 19, 14, 14, 15, 33, 40, 33, 35, 37][i],
}))

const stats = [
  { label: "Visitas al mes", value: "27,3 mil", trend: { value: "18 %", direction: "up" as const }, series: [32, 30, 25, 29, 27, 28, 24, 31, 34, 28, 36] },
  { label: "Páginas vistas", value: "48,2 mil", trend: { value: "12 %", direction: "up" as const }, series: [40, 41, 36, 42, 40, 39, 33, 44, 47, 38, 49] },
  { label: "Sesión media", value: "4,5 min", trend: { value: "14 %", direction: "down" as const }, series: [50, 49, 44, 51, 48, 46, 41, 45, 40, 38, 39] },
  { label: "Rebote", value: "42,3 %", trend: { value: "9 %", direction: "down" as const, tone: "success" as const }, series: [30, 33, 31, 34, 32, 33, 30, 29, 28, 29, 27] },
]

const audience = [
  { title: "Región", category: "Región", data: [{ Región: "Europa", users: 45 }, { Región: "América", users: 30 }, { Región: "Asia", users: 17 }, { Región: "Otras", users: 8 }] },
  { title: "Dispositivo", category: "Dispositivo", data: [{ Dispositivo: "Móvil", users: 58 }, { Dispositivo: "Escritorio", users: 34 }, { Dispositivo: "Tableta", users: 8 }] },
]

const engagement = [
  { title: "Páginas más vistas", first: "Página", second: "Visitas", rows: [["/inicio", 8420], ["/productos", 6150], ["/precios", 4830], ["/blog", 3920], ["/ayuda", 3410]] as const },
  { title: "Eventos más frecuentes", first: "Evento", second: "Veces", rows: [["Ver página", 18420], ["Iniciar sesión", 14850], ["Primera visita", 8230], ["Buscar", 6120], ["Comprar", 3540]] as const },
]

const number = new Intl.NumberFormat("es-ES")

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

/** Plantilla de panel: evolución, cifras clave, audiencia y actividad. */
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
            <PageHeader
              title="Resumen"
              description="Actividad de la web en las últimas 24 horas."
              actions={<Button variant="secondary" size="sm" onClick={() => toast.success("Datos actualizados")}><IconRefresh aria-hidden />Actualizar</Button>}
            />
            <Chart label="Usuarios activos" type="line" category="Hora" data={visits} series={[{ key: "desktop", label: "Escritorio" }, { key: "mobile", label: "Móvil" }]} />
            <section aria-label="Cifras clave" className="grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-4">
              {stats.map((s) => <StatCard key={s.label} size="sm" description="frente al mes anterior" {...s} />)}
            </section>
            <section aria-labelledby="audience" className="flex flex-col gap-4 border-t pt-8">
              <h2 id="audience" className="text-base font-bold">Audiencia</h2>
              <div className="grid gap-4 @3xl:grid-cols-2">
                {audience.map((a) => (
                  <Card key={a.title} size="sm" className="min-w-0">
                    <CardHeader><CardTitle>{a.title}</CardTitle></CardHeader>
                    <Chart label={`Usuarios por ${a.title.toLowerCase()}`} type="donut" category={a.category} data={a.data} series={[{ key: "users", label: "Usuarios" }]} />
                  </Card>
                ))}
              </div>
            </section>
            <section aria-labelledby="engagement" className="flex flex-col gap-4 border-t pt-8">
              <h2 id="engagement" className="text-base font-bold">Interacción</h2>
              <div className="grid gap-4 @3xl:grid-cols-2">
                {engagement.map((e) => (
                  <Card key={e.title} size="sm" className="min-w-0">
                    <CardHeader><CardTitle>{e.title}</CardTitle></CardHeader>
                    <Table label={e.title}>
                      <TableHeader>
                        <TableRow>
                          <TableHead>{e.first}</TableHead>
                          <TableHead className="w-2/5"><span className="sr-only">Proporción</span></TableHead>
                          <TableHead className="text-right">{e.second}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {e.rows.map(([name, count]) => (
                          <TableRow key={name}>
                            <TableCell>{name}</TableCell>
                            <TableCell><Progress size="sm" aria-label={`Proporción de ${name}`} value={count} max={e.rows[0][1]} /></TableCell>
                            <TableCell className="text-right tabular-nums">{number.format(count)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Card>
                ))}
              </div>
            </section>
          </main>
        </SidebarInset>
      </div>
      <Toaster />
    </SidebarProvider>
  )
}
