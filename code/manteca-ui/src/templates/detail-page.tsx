import * as React from "react"
import { IconArrowLeft, IconCheck, IconDownload, IconFileText, IconPackage, IconPhoto, IconTag, IconTruck, IconUser, IconX } from "@tabler/icons-react"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Field, FieldDescription } from "@/components/ui/field"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { PageHeader } from "@/components/ui/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Timeline, TimelineItem } from "@/components/ui/timeline"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell, contentId, Section } from "./app-shell"

const articles = [
  { name: "Taza Solsticio", detail: "Esmalte nieve, mate", units: 1, price: "89,00 €", total: "89,00 €" },
  { name: "Cuenco Brasa", detail: "Esmalte salvia, 15 cm", units: 2, price: "42,00 €", total: "84,00 €" },
  { name: "Vaso Terra", detail: "Esmalte avena, 35 cl", units: 1, price: "65,00 €", total: "65,00 €" },
  { name: "Plato Alba", detail: "Esmalte carbón, 27 cm", units: 3, price: "34,00 €", total: "102,00 €" },
]

const invoice = [
  ["Subtotal", "340,00 €"],
  ["Descuento (BIENVENIDA)", "−52,07 €"],
  ["Envío", "0,00 €"],
  ["IVA (21 %)", "60,46 €"],
]

const previous = [
  { id: "P-1041", detail: "21 dic, 210,50 €", status: "Cancelado" },
  { id: "P-1034", detail: "17 dic, 393,00 €", status: "Enviado" },
  { id: "P-1027", detail: "14 dic, 185,50 €", status: "Preparando" },
] as const

const statuses = {
  Pendiente: "warning",
  Preparando: "info",
  Enviado: "success",
  Cancelado: "danger",
} as const

/** Concepto a la izquierda e importe a la derecha, también en móvil. */
const amountRow = "flex justify-between text-right tabular-nums [&>dt]:text-left"

/** Plantilla de detalle de un registro: contenido a la izquierda y contexto a la derecha. */
export default function DetailPageTemplate() {
  const [status, setStatus] = React.useState<keyof typeof statuses>("Pendiente")
  const [label, setLabel] = React.useState(false)
  const [notes, setNotes] = React.useState<string[]>([])
  const [note, setNote] = React.useState("")
  const documents = ["Factura", "Albarán", ...(label ? ["Etiqueta de envío"] : [])]
  const sent = status === "Enviado"
  const cancelled = status === "Cancelado"
  return (
    <AppShell current="Pedidos">
      <PageHeader
        breadcrumb={<Link href="?t=table-filter" variant="neutral" className="min-h-6 self-start no-underline"><IconArrowLeft aria-hidden />Pedidos</Link>}
        title="Pedido P-1048"
        tag={<Badge variant={statuses[status]}>{status}</Badge>}
        description="Luis Gil, 24 dic 2026"
        actions={
          !cancelled && (
            <>
              <AlertDialog>
                <AlertDialogTrigger asChild><Button variant="secondary" disabled={sent}>Cancelar pedido</Button></AlertDialogTrigger>
                <AlertDialogContent
                  onCloseAutoFocus={(e) => {
                    // Al cancelar, el botón que abrió el diálogo ya no está.
                    if (document.querySelector("[data-cancelled]")) {
                      e.preventDefault()
                      document.getElementById(contentId)?.focus({ preventScroll: true })
                    }
                  }}
                >
                  <AlertDialogTitle>¿Cancelar el pedido P-1048?</AlertDialogTitle>
                  <AlertDialogDescription>Devolveremos 348,39 € al cliente. No se puede deshacer.</AlertDialogDescription>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Volver</AlertDialogCancel>
                    <AlertDialogAction variant="destructive" onClick={() => setStatus("Cancelado")}>Cancelar pedido</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
              <Button variant={sent ? "secondary" : "primary"} onClick={() => setStatus(sent ? "Pendiente" : "Enviado")}>{sent ? "Deshacer envío" : "Marcar enviado"}</Button>
            </>
          )
        }
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <Tabs defaultValue="detail" variant="line" className="min-w-0 gap-6 lg:col-span-2">
          <TabsList aria-label="Secciones del pedido">
            <TabsTrigger value="detail">Detalle</TabsTrigger>
            <TabsTrigger value="activity">Actividad</TabsTrigger>
          </TabsList>
          <TabsContent value="detail" className="flex flex-col gap-8">
            <Section title="7 artículos">
              <ItemGroup>
                {articles.map((a) => (
                  <Item key={a.name} className="px-0 py-2">
                    <ItemMedia aria-hidden className="size-12 items-center justify-center rounded-lg bg-muted text-muted-foreground"><IconPhoto /></ItemMedia>
                    <ItemContent>
                      <ItemTitle>{a.name}</ItemTitle>
                      <ItemDescription>{a.detail}</ItemDescription>
                    </ItemContent>
                    <ItemActions className="flex-col items-end gap-0.5 tabular-nums">
                      <span className="font-medium">{a.total}</span>
                      <span className="text-foreground-subtle">{a.units} × {a.price}</span>
                    </ItemActions>
                  </Item>
                ))}
              </ItemGroup>
            </Section>
            <Section
              divider
              title="Envío"
              description="A domicilio."
              actions={
                <Button
                  variant="secondary"
                  disabled={cancelled}
                  onClick={() => {
                    if (!label) setLabel(true)
                    toast.success(label ? "Etiqueta descargada" : "Etiqueta creada")
                  }}
                >
                  {label ? "Descargar etiqueta" : "Crear etiqueta"}
                </Button>
              }
            >
              <DescriptionList className="gap-3">
                <DescriptionItem term="Dirección">Calle Larios 4, 29005 Málaga</DescriptionItem>
                <DescriptionItem term="Entrega prevista">{cancelled ? undefined : "29 dic 2026"}</DescriptionItem>
                <DescriptionItem term="Paquete">1 caja, 4,2 kg</DescriptionItem>
                <DescriptionItem term="Seguimiento">{label ? "MC-2026-1048" : "Al crear la etiqueta"}</DescriptionItem>
              </DescriptionList>
            </Section>
            <Section
              divider
              title="Factura"
              tag={<Badge variant={cancelled ? "secondary" : "success"}>{cancelled ? "Devuelta" : "Pagada"}</Badge>}
              description="Tarjeta acabada en 4242."
              actions={<Button variant="secondary" onClick={() => toast.success("Factura enviada")}>Enviar factura</Button>}
            >
              <DescriptionList className="gap-3">
                {invoice.map(([term, amount]) => <DescriptionItem key={term} term={term} className={amountRow}>{amount}</DescriptionItem>)}
                <DescriptionItem term={<span className="font-bold text-foreground">Total</span>} className={`${amountRow} border-t pt-3 text-base`}><span className="font-bold">348,39 €</span></DescriptionItem>
              </DescriptionList>
            </Section>
          </TabsContent>
          <TabsContent value="activity" className="flex flex-col gap-8">
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault()
                if (!note.trim()) return
                setNotes((list) => [note.trim(), ...list])
                setNote("")
                toast.success("Nota añadida")
              }}
            >
              <Field>
                <Label>Nota para el equipo</Label>
                <FieldDescription>Quien compra no la ve.</FieldDescription>
                <Textarea required value={note} onChange={(e) => setNote(e.target.value)} />
              </Field>
              <Button type="submit" variant="secondary" className="self-start">Añadir nota</Button>
            </form>
            <Timeline aria-label="Actividad del pedido, de lo último a lo primero">
              {sent && <TimelineItem icon={<IconTruck />} variant="success" title="Pedido enviado" time="Ahora">Hemos avisado al cliente.</TimelineItem>}
              {cancelled && <TimelineItem icon={<IconX />} variant="danger" title="Pedido cancelado" time="Ahora">Devueltos 348,39 €.</TimelineItem>}
              {notes.map((text, i) => <TimelineItem key={notes.length - i} icon={<IconUser />} title="Nota de Ana García" time="Ahora">{text}</TimelineItem>)}
              {label && <TimelineItem icon={<IconTag />} title="Etiqueta creada" time="Ahora">Seguimiento MC-2026-1048.</TimelineItem>}
              <TimelineItem icon={<IconFileText />} title="Factura enviada" time="24 dic, 11:05" dateTime="2026-12-24T11:05" />
              <TimelineItem icon={<IconUser />} title="Nota de Ana García" time="24 dic, 10:40" dateTime="2026-12-24T10:40">Pide envoltorio de regalo para la taza.</TimelineItem>
              <TimelineItem icon={<IconCheck />} variant="success" title="Pago confirmado" time="24 dic, 10:26" dateTime="2026-12-24T10:26">Cobrados 348,39 €.</TimelineItem>
              <TimelineItem icon={<IconPackage />} title="Pedido creado" time="24 dic, 10:24" dateTime="2026-12-24T10:24">Desde la web.</TimelineItem>
            </Timeline>
          </TabsContent>
        </Tabs>
        <aside aria-label="Contexto del pedido" data-cancelled={cancelled || undefined} className="flex min-w-0 flex-col gap-8 border-t pt-8 text-sm lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <Section title="Cliente">
            <DescriptionList orientation="vertical">
              <DescriptionItem term="Nombre">Luis Gil</DescriptionItem>
              <DescriptionItem term="Correo"><Link href="mailto:luis@ejemplo.com">luis@ejemplo.com</Link></DescriptionItem>
              <DescriptionItem term="Teléfono"><Link href="tel:+34600123456">600 123 456</Link></DescriptionItem>
              <DescriptionItem term="Facturación">La misma dirección que la de envío</DescriptionItem>
            </DescriptionList>
          </Section>
          <Section title="Notas" divider>
            <p>Cuarto pedido este mes. Quiere envoltorio de regalo para la taza.</p>
          </Section>
          <Section title="Pedidos anteriores" divider>
            <ItemGroup>
              {previous.map((p) => (
                <Item key={p.id} className="px-0 py-2">
                  <ItemContent>
                    <Link href="?t=detail-page" className="self-start">{p.id}</Link>
                    <ItemDescription>{p.detail}</ItemDescription>
                  </ItemContent>
                  <Badge variant={statuses[p.status]}>{p.status}</Badge>
                </Item>
              ))}
            </ItemGroup>
          </Section>
          <Section title="Documentos" divider>
            <ItemGroup>
              {documents.map((d) => (
                <Item key={d} className="px-0 py-1">
                  <ItemMedia aria-hidden className="text-muted-foreground"><IconFileText /></ItemMedia>
                  <ItemContent><ItemTitle>{d}</ItemTitle></ItemContent>
                  <Button variant="ghost" size="icon-md" className="-mr-2.5" aria-label={`Descargar ${d.toLowerCase()}`} onClick={() => toast.success(`${d}: descarga lista`)}><IconDownload /></Button>
                </Item>
              ))}
            </ItemGroup>
          </Section>
        </aside>
      </div>
      <Toaster />
    </AppShell>
  )
}
