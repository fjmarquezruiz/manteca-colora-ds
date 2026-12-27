import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/ui/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const trail = (
  <Breadcrumb size="sm">
    <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink href="#clientes">Clientes</BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbPage>Ana García</BreadcrumbPage></BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
)

function Examples() {
  return (
    <>
      <Example title="Completa, con pestañas">
        <div className="w-full max-w-4xl">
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
        </div>
      </Example>
      <Example title="Tamaño sm">
        <div className="w-full max-w-4xl">
          <PageHeader as="h2" size="sm" title="Facturas" description="Emitidas en los últimos 12 meses." actions={<Button size="sm">Nueva factura</Button>} />
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="PageHeader"
        controls={{ as: { options: ["h1", "h2"], value: "h1" }, size: { options: ["sm", "md"], value: "md" }, title: "Clientes", description: "Quién te compra y cuánto.", breadcrumb: false, tag: false, actions: true }}
        slots={["breadcrumb", "tag", "actions"]}
        fixed={({ breadcrumb, tag, actions }) => [breadcrumb && "breadcrumb={ruta}", tag && "tag={<Badge>Nuevo</Badge>}", actions && 'actions={<Button size="sm">Añadir</Button>}'].filter(Boolean).join(" ")}
        render={({ breadcrumb, tag, actions, ...args }) => (
        <PageHeader {...args} breadcrumb={breadcrumb && trail} tag={tag && <Badge>Nuevo</Badge>} actions={actions && <Button size="sm">Añadir</Button>} />
        )}
      />
      <Examples />
    </>
  )
}
