import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/ui/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const trail = (
  <Breadcrumb size="sm">
    <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink href="#clientes">Clientes</BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbPage>Ana García</BreadcrumbPage></BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
)

export default function Demo() {
  return (
    <div className="flex w-full max-w-4xl flex-col gap-12">
      <Tabs variant="line" defaultValue="resumen">
        <PageHeader
          breadcrumb={trail}
          title="Ana García"
          tag={<Badge variant="success" size="md">Activa</Badge>}
          description="Clienta desde marzo de 2024."
          actions={<><Button variant="secondary">Exportar</Button><Button>Editar</Button></>}
        >
          <TabsList><TabsTrigger value="resumen">Resumen</TabsTrigger><TabsTrigger value="facturas">Facturas</TabsTrigger><TabsTrigger value="actividad">Actividad</TabsTrigger></TabsList>
        </PageHeader>
        <TabsContent value="resumen">Resumen de la clienta.</TabsContent>
        <TabsContent value="facturas">Facturas.</TabsContent>
        <TabsContent value="actividad">Actividad.</TabsContent>
      </Tabs>
      <PageHeader as="h2" size="sm" title="Facturas" description="Emitidas en los últimos 12 meses." actions={<Button size="sm">Nueva factura</Button>} />
    </div>
  )
}
