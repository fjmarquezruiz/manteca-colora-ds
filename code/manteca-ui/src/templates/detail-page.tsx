import * as React from "react"
import { IconArrowLeft, IconCheck, IconMessage, IconPackage, IconPhoto, IconShoppingCart } from "@tabler/icons-react"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Link } from "@/components/ui/link"
import { PageHeader } from "@/components/ui/page-header"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Timeline, TimelineItem } from "@/components/ui/timeline"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell } from "./app-shell"

const articles = [
  { name: "Taza Solsticio", detail: "Esmalte nieve, mate", units: 1, price: "89,00 €", total: "89,00 €" },
  { name: "Cuenco Brasa", detail: "Esmalte salvia, 15 cm", units: 2, price: "42,00 €", total: "84,00 €" },
  { name: "Vaso Terra", detail: "Esmalte avena, 35 cl", units: 1, price: "65,00 €", total: "65,00 €" },
  { name: "Plato Alba", detail: "Esmalte carbón, 27 cm", units: 3, price: "34,00 €", total: "102,00 €" },
]

/** Sección lateral que se puede plegar. */
function Aside({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Collapsible defaultOpen size="sm">
      <CollapsibleTrigger className="-mx-2 w-[calc(100%+--spacing(4))]">{title}</CollapsibleTrigger>
      <CollapsibleContent className="mt-1 border-0 px-0">{children}</CollapsibleContent>
    </Collapsible>
  )
}

function SectionTitle({ title, tag, children }: { title: string; tag?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <h2 className="text-lg font-bold">{title}</h2>
        {tag}
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

/** Plantilla de detalle de un registro: contenido a la izquierda y contexto a la derecha. */
export default function DetailPageTemplate() {
  const [active, setActive] = React.useState(true)
  const state = <Badge variant={active ? "warning" : "danger"}>{active ? "Pendiente" : "Cancelado"}</Badge>
  return (
    <AppShell current="Pedidos">
      <PageHeader
        breadcrumb={<Link href="?t=table-filter" size="sm" variant="neutral" className="min-h-6 self-start no-underline"><IconArrowLeft aria-hidden />Todos los pedidos</Link>}
        title="Pedido P-1048"
        description={
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>7 artículos</span>
            <span className="flex items-center gap-2"><Avatar size="sm" aria-hidden><AvatarFallback>LG</AvatarFallback></Avatar>Luis Gil</span>
            {state}
            <span>24 dic 2026</span>
          </span>
        }
        actions={
          <>
            <AlertDialog>
              <AlertDialogTrigger asChild><Button variant="secondary" size="sm" disabled={!active}>Cancelar pedido</Button></AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogTitle>¿Cancelar el pedido P-1048?</AlertDialogTitle>
                <AlertDialogDescription>Devolveremos 348,39 € al cliente. No se puede deshacer.</AlertDialogDescription>
                <AlertDialogFooter>
                  <AlertDialogCancel>Volver</AlertDialogCancel>
                  <AlertDialogAction variant="destructive" onClick={() => setActive(false)}>Cancelar pedido</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <Button size="sm" disabled={!active} onClick={() => toast.success("Pedido marcado como enviado")}>Marcar como enviado</Button>
          </>
        }
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <Tabs defaultValue="detail" variant="line" size="sm" className="min-w-0 gap-6 lg:col-span-2">
          <TabsList aria-label="Secciones del pedido">
            <TabsTrigger value="detail">Detalle</TabsTrigger>
            <TabsTrigger value="activity">Actividad</TabsTrigger>
          </TabsList>
          <TabsContent value="detail" className="flex flex-col gap-8">
            <section aria-label="Artículos" className="flex flex-col gap-2">
              <SectionTitle title="Artículos" tag={state}>
                <Button variant="secondary" size="sm" onClick={() => toast.success("Etiqueta creada")}>Crear etiqueta</Button>
              </SectionTitle>
              <ItemGroup>
                {articles.map((a) => (
                  <Item key={a.name} className="px-0">
                    <ItemMedia aria-hidden className="size-12 items-center justify-center rounded-lg bg-muted text-muted-foreground"><IconPhoto /></ItemMedia>
                    <ItemContent>
                      <ItemTitle className="text-sm">{a.name}</ItemTitle>
                      <ItemDescription className="text-xs">{a.detail}</ItemDescription>
                    </ItemContent>
                    <ItemActions className="flex-col items-end gap-0 text-sm">
                      <span className="font-medium">{a.total}</span>
                      <span className="text-xs text-foreground-subtle">{a.price} × {a.units}</span>
                    </ItemActions>
                  </Item>
                ))}
              </ItemGroup>
            </section>
            <section aria-label="Factura" className="flex flex-col gap-4 border-t pt-8">
              <SectionTitle title="Factura" tag={<Badge variant="success">Pagada</Badge>}>
                <Button variant="secondary" size="sm" onClick={() => toast.success("Factura enviada")}>Enviar factura</Button>
              </SectionTitle>
              <DescriptionList size="sm">
                <DescriptionItem term="Subtotal">340,00 €</DescriptionItem>
                <DescriptionItem term="Descuento">−52,07 € (BIENVENIDA)</DescriptionItem>
                <DescriptionItem term="Envío">0,00 €</DescriptionItem>
                <DescriptionItem term="IVA (21 %)">60,46 €</DescriptionItem>
                <DescriptionItem term="Total"><span className="font-bold">348,39 €</span></DescriptionItem>
                <DescriptionItem term="Pago">Tarjeta acabada en 4242</DescriptionItem>
              </DescriptionList>
            </section>
          </TabsContent>
          <TabsContent value="activity">
            <Timeline aria-label="Actividad del pedido">
              <TimelineItem icon={<IconCheck />} variant="success" title="Pago confirmado" time="24 dic, 10:26" dateTime="2026-12-24T10:26">Cobrados 348,39 €.</TimelineItem>
              <TimelineItem icon={<IconMessage />} title="Nota de Ana García" time="24 dic, 10:40" dateTime="2026-12-24T10:40">Pide envoltorio de regalo para las tazas.</TimelineItem>
              <TimelineItem icon={<IconPackage />} title="Preparando el pedido" time="24 dic, 11:05" dateTime="2026-12-24T11:05" />
              <TimelineItem icon={<IconShoppingCart />} title="Pedido creado" time="24 dic, 10:24" dateTime="2026-12-24T10:24">Desde la web.</TimelineItem>
            </Timeline>
          </TabsContent>
        </Tabs>
        <aside aria-label="Contexto del pedido" className="flex min-w-0 flex-col gap-4 text-sm">
          <Aside title="Notas">
            <p>Cliente habitual: tercer pedido este trimestre. Quiere envoltorio de regalo.</p>
          </Aside>
          <Aside title="Cliente">
            <DescriptionList size="sm">
              <DescriptionItem term="Nombre">Luis Gil</DescriptionItem>
              <DescriptionItem term="Correo">luis@ejemplo.com</DescriptionItem>
              <DescriptionItem term="Teléfono">600 123 456</DescriptionItem>
              <DescriptionItem term="Dirección">Calle Larios 4, 29005 Málaga</DescriptionItem>
            </DescriptionList>
          </Aside>
          <Aside title="Riesgo de fraude">
            <div className="flex flex-col gap-2">
              <Progress size="sm" variant="success" value={15} aria-label="Riesgo de fraude" />
              <p>Riesgo bajo. Puedes preparar el pedido.</p>
            </div>
          </Aside>
        </aside>
      </div>
      <Toaster />
    </AppShell>
  )
}
