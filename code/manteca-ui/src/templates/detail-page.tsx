import * as React from "react"
import { IconCheck, IconPackage, IconUser } from "@tabler/icons-react"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { PageHeader } from "@/components/ui/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Timeline, TimelineItem } from "@/components/ui/timeline"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell } from "./app-shell"

/** Plantilla de detalle de un registro: datos, actividad y acciones. */
export default function DetailPageTemplate() {
  const [active, setActive] = React.useState(true)
  return (
    <AppShell current="Pedidos">
      <PageHeader
        breadcrumb={
          <Breadcrumb size="sm">
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink href="?t=dashboard">Inicio</BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbLink href="?t=table-filter">Pedidos</BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage>P-1048</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title="Pedido P-1048"
        tag={<Badge variant={active ? "warning" : "danger"}>{active ? "Pendiente" : "Cancelado"}</Badge>}
        description="Creado el 24 de diciembre de 2026 en la web."
        actions={
          <>
            <AlertDialog>
              <AlertDialogTrigger asChild><Button variant="secondary" disabled={!active}>Cancelar pedido</Button></AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogTitle>¿Cancelar el pedido P-1048?</AlertDialogTitle>
                <AlertDialogDescription>Devolveremos 124,50 € al cliente. No se puede deshacer.</AlertDialogDescription>
                <AlertDialogFooter>
                  <AlertDialogCancel>Volver</AlertDialogCancel>
                  <AlertDialogAction variant="destructive" onClick={() => setActive(false)}>Cancelar pedido</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <Button disabled={!active} onClick={() => toast.success("Pedido marcado como enviado")}>Marcar como enviado</Button>
          </>
        }
      />
      <Tabs defaultValue="data" variant="line" className="gap-8">
        <TabsList aria-label="Secciones del pedido">
          <TabsTrigger value="data">Datos</TabsTrigger>
          <TabsTrigger value="activity">Actividad</TabsTrigger>
        </TabsList>
        <TabsContent value="data">
          <DescriptionList variant="divided" className="max-w-2xl">
            <DescriptionItem term="Cliente">Luis Gil</DescriptionItem>
            <DescriptionItem term="Correo">luis@ejemplo.com</DescriptionItem>
            <DescriptionItem term="Dirección de envío">Calle Larios 4, 29005 Málaga</DescriptionItem>
            <DescriptionItem term="Forma de pago">Tarjeta acabada en 4242</DescriptionItem>
            <DescriptionItem term="Importe">124,50 €</DescriptionItem>
            <DescriptionItem term="Nota" />
          </DescriptionList>
        </TabsContent>
        <TabsContent value="activity">
          <Timeline aria-label="Actividad del pedido" className="max-w-2xl">
            <TimelineItem icon={<IconCheck />} variant="success" title="Pago confirmado" time="24 dic, 10:26" dateTime="2026-12-24T10:26">Cobrados 124,50 €.</TimelineItem>
            <TimelineItem icon={<IconPackage />} title="Pedido creado" time="24 dic, 10:24" dateTime="2026-12-24T10:24">Dos artículos.</TimelineItem>
            <TimelineItem icon={<IconUser />} title="Cuenta creada" time="20 dic" dateTime="2026-12-20" />
          </Timeline>
        </TabsContent>
      </Tabs>
      <Toaster />
    </AppShell>
  )
}
