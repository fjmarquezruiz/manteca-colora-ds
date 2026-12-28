import * as React from "react"
import { IconDownload } from "@tabler/icons-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { DataTable, type ColumnDef } from "@/components/ui/data-table"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { FilterBar } from "@/components/ui/filter-bar"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Link } from "@/components/ui/link"
import { PageHeader } from "@/components/ui/page-header"
import { SearchField } from "@/components/ui/search-field"
import { Separator } from "@/components/ui/separator"
import { Toaster, toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { AppShell } from "./app-shell"

type Line = { id: string; concept: string; type: "Productos" | "Servicios"; units: number; price: number }
const data: [string, Line["type"], number, number][] = [
  ["Pan de masa madre, 1 kg", "Productos", 120, 4.8],
  ["Barra de hogaza", "Productos", 260, 1.6],
  ["Pan de centeno", "Productos", 45, 5.2],
  ["Cruasán de mantequilla", "Productos", 300, 1.9],
  ["Napolitana de chocolate", "Productos", 180, 2.1],
  ["Ensaimada", "Productos", 90, 2.4],
  ["Tarta de queso, 8 raciones", "Productos", 6, 28],
  ["Surtido de pastas, 1 kg", "Productos", 12, 22.5],
  ["Reparto diario", "Servicios", 22, 9],
  ["Reparto en festivo", "Servicios", 3, 18],
  ["Montaje de desayuno", "Servicios", 2, 65],
  ["Embalaje compostable", "Servicios", 22, 3.5],
]
const lines: Line[] = data.map(([concept, type, units, price]) => ({ id: concept, concept, type, units, price }))
const euros = (n: number) => n.toLocaleString("es-ES", { style: "currency", currency: "EUR" })
const amount = (l: Line) => l.units * l.price
const base = lines.reduce((sum, l) => sum + amount(l), 0)
const tax = base * 0.1

const right = (text: string) => <span className="whitespace-nowrap tabular-nums">{text}</span>
const columns: ColumnDef<Line>[] = [
  { accessorKey: "concept", header: "Concepto", cell: ({ row }) => <span className="font-medium whitespace-nowrap text-foreground">{row.original.concept}</span> },
  { accessorKey: "type", header: "Tipo" },
  { accessorKey: "units", header: "Uds.", meta: { align: "right" }, cell: ({ row }) => right(String(row.original.units)) },
  { accessorKey: "price", header: "Precio", meta: { align: "right" }, cell: ({ row }) => right(euros(row.original.price)) },
  { id: "amount", accessorFn: amount, header: "Importe", meta: { align: "right" }, cell: ({ row }) => right(euros(amount(row.original))) },
]

/** Plantilla de tabla a página completa: un documento con sus datos, sus líneas y el total. */
export default function TablePageTemplate() {
  const [type, setType] = React.useState("Todo")
  const [query, setQuery] = React.useState("")
  const rows = React.useMemo(
    () => lines.filter((l) => (type === "Todo" || l.type === type) && l.concept.toLowerCase().includes(query.trim().toLowerCase())),
    [type, query]
  )
  return (
    <AppShell current="">
      <PageHeader
        breadcrumb={
          <Breadcrumb size="sm">
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink href="?t=table-page">Facturas</BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage>F-2026-0481</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title="Factura F-2026-0481"
        tag={<Badge variant="warning">Pendiente de cobro</Badge>}
        actions={
          <>
            <Button variant="secondary" onClick={() => toast.success("PDF descargado")}><IconDownload aria-hidden />Descargar PDF</Button>
            <Button onClick={() => toast.success("Recordatorio enviado")}>Enviar recordatorio</Button>
          </>
        }
      />
      <DescriptionList className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" orientation="vertical">
        <DescriptionItem term="Cliente">
          <HoverCard>
            <HoverCardTrigger asChild><Link href="?t=detail-page">Café La Plaza</Link></HoverCardTrigger>
            <HoverCardContent>
              <div className="flex gap-3">
                <Avatar aria-hidden><AvatarFallback>CP</AvatarFallback></Avatar>
                <div className="flex flex-col gap-1 text-sm">
                  <p className="font-medium">Café La Plaza</p>
                  <p className="text-muted-foreground">Cliente desde 2023. Paga a 30 días.</p>
                  <p className="text-muted-foreground">compras@ejemplo.com</p>
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
        </DescriptionItem>
        <DescriptionItem term="Emitida">1 de diciembre de 2026</DescriptionItem>
        <DescriptionItem term="Vence">31 de diciembre de 2026</DescriptionItem>
        <DescriptionItem term="Pedido">PED-4471</DescriptionItem>
      </DescriptionList>
      <div className="flex flex-col gap-4">
        <FilterBar aria-label="Filtrar líneas">
          <ToggleGroup type="single" variant="outline" size="md" aria-label="Tipo de línea" value={type} onValueChange={(v) => v && setType(v)}>
            {["Todo", "Productos", "Servicios"].map((t) => <ToggleGroupItem key={t} value={t}>{t}</ToggleGroupItem>)}
          </ToggleGroup>
          <SearchField className="w-full sm:w-64" aria-label="Buscar concepto" placeholder="Buscar concepto…" value={query} onValueChange={setQuery} />
        </FilterBar>
        <DataTable label="Líneas de la factura" columns={columns} data={rows} rowLabel={(l) => l.concept} getRowId={(l) => l.id} showSearch={false} pageSize={20} />
      </div>
      <Separator />
      <dl className="grid w-full max-w-xs grid-cols-[1fr_auto] gap-x-6 gap-y-2 self-end text-sm tabular-nums">
        <dt className="text-muted-foreground">Base imponible</dt>
        <dd className="text-right">{euros(base)}</dd>
        <dt className="text-muted-foreground">IVA (10 %)</dt>
        <dd className="text-right">{euros(tax)}</dd>
        <dt className="text-base font-bold">Total</dt>
        <dd className="text-right text-base font-bold">{euros(base + tax)}</dd>
      </dl>
      <Toaster />
    </AppShell>
  )
}
