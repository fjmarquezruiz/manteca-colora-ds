import * as React from "react"
import { IconAdjustments, IconChevronDown, IconChevronUp, IconDeviceDesktop, IconDeviceMobile, IconDeviceTablet, IconLayoutGrid, IconPhoto, IconSquare, IconTable, IconTrash, IconTypography } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Toaster, toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"
import { Photo, TopBar, contentId, useMedia } from "./app-shell"

type Kind = "portada" | "texto" | "imagen" | "tabla" | "boton"
type Block = { id: number; kind: Kind; title: string; body: string }

const kinds: Record<Kind, { label: string; icon: typeof IconPhoto; title: string; body: string }> = {
  portada: { label: "Portada", icon: IconLayoutGrid, title: "Invierno, a fuego lento", body: "Doce piezas de gres torneadas y esmaltadas a mano." },
  texto: { label: "Texto", icon: IconTypography, title: "Hecho en el taller", body: "Cada hornada es limitada: el esmalte nunca cae dos veces igual." },
  imagen: { label: "Imagen", icon: IconPhoto, title: "Jarrón Duna", body: "" },
  tabla: { label: "Tabla", icon: IconTable, title: "Piezas y precios", body: "" },
  boton: { label: "Botón", icon: IconSquare, title: "Ver la colección", body: "" },
}
const widths = { escritorio: "max-w-3xl", tableta: "max-w-xl", movil: "max-w-xs" }
const prices = [["Cuenco Alba", "Nata", "24 €"], ["Plato Duna", "Arena", "38 €"], ["Taza Niebla", "Ceniza", "18 €"]]
const make = (id: number, kind: Kind): Block => ({ id, kind, title: kinds[kind].title, body: kinds[kind].body })

function Preview({ block }: { block: Block }) {
  if (block.kind === "portada") return (
    <div className="flex flex-col items-start gap-3">
      <h2 className="text-2xl font-bold text-balance">{block.title}</h2>
      <p className="text-base text-muted-foreground">{block.body}</p>
    </div>
  )
  if (block.kind === "texto") return <div className="flex flex-col gap-1"><h2 className="text-base font-bold">{block.title}</h2><p className="text-sm text-muted-foreground">{block.body}</p></div>
  if (block.kind === "imagen") return <figure className="flex flex-col gap-2"><div className="aspect-video overflow-hidden rounded-md"><Photo name="vase" ratio={16 / 9} /></div><figcaption className="text-sm text-muted-foreground">{block.title}</figcaption></figure>
  if (block.kind === "tabla") return (
    <div className="flex flex-col gap-2">
      <h2 className="text-base font-bold">{block.title}</h2>
      <Table label={block.title}>
        <TableHeader><TableRow><TableHead>Pieza</TableHead><TableHead>Esmalte</TableHead><TableHead className="text-right">Precio</TableHead></TableRow></TableHeader>
        <TableBody>{prices.map(([a, b, c]) => <TableRow key={a}><TableCell className="whitespace-nowrap">{a}</TableCell><TableCell>{b}</TableCell><TableCell className="text-right whitespace-nowrap">{c}</TableCell></TableRow>)}</TableBody>
      </Table>
    </div>
  )
  return <div><Button variant="secondary" tabIndex={-1}>{block.title}</Button></div>
}

/** Plantilla de editor de páginas: bloques y capas a un lado y la vista previa al otro. */
export default function EditorTemplate() {
  const desktop = useMedia("(min-width: 1024px)")
  const [blocks, setBlocks] = React.useState<Block[]>(() => (["portada", "imagen", "tabla", "boton"] as Kind[]).map((k, i) => make(i + 1, k)))
  const [selected, setSelected] = React.useState(1)
  const [device, setDevice] = React.useState<keyof typeof widths>("escritorio")
  const [tab, setTab] = React.useState("bloques")
  const [sheet, setSheet] = React.useState(false)
  const block = blocks.find((b) => b.id === selected)

  const add = (kind: Kind) => {
    const id = Math.max(0, ...blocks.map((b) => b.id)) + 1
    setBlocks([...blocks, make(id, kind)])
    setSelected(id)
  }
  const move = (i: number, by: number) => {
    const next = [...blocks]
    ;[next[i], next[i + by]] = [next[i + by], next[i]]
    setBlocks(next)
  }
  const update = (patch: Partial<Block>) => setBlocks(blocks.map((b) => (b.id === selected ? { ...b, ...patch } : b)))

  const panel = (
    <Tabs value={tab} onValueChange={setTab} size="sm" variant="line" className="min-h-0 flex-1">
      <TabsList><TabsTrigger value="bloques">Bloques</TabsTrigger><TabsTrigger value="propiedades">Propiedades</TabsTrigger></TabsList>
      <TabsContent value="bloques" className="flex flex-col gap-6">
        <section aria-labelledby="anadir" className="flex flex-col gap-2">
          <h2 id="anadir" className="text-sm font-bold">Añadir bloque</h2>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(kinds) as Kind[]).map((k) => {
              const Icon = kinds[k].icon
              return <Button key={k} variant="secondary" size="sm" className="justify-start" onClick={() => add(k)}><Icon aria-hidden />{kinds[k].label}</Button>
            })}
          </div>
        </section>
        <section aria-labelledby="capas" className="flex flex-col gap-2">
          <h2 id="capas" className="text-sm font-bold">Capas</h2>
          <ul className="flex flex-col gap-1">
            {blocks.map((b, i) => (
              <li key={b.id} className={cn("flex items-center gap-1 rounded-sm", b.id === selected && "bg-accent")}>
                <Button variant="ghost" size="sm" className="min-w-0 flex-1 justify-start" aria-pressed={b.id === selected} onClick={() => setSelected(b.id)}>
                  <span className="truncate">{kinds[b.kind].label}: {b.title}</span>
                </Button>
                <Button variant="ghost" size="icon-sm" aria-label={`Subir ${kinds[b.kind].label}`} disabled={!i} onClick={() => move(i, -1)}><IconChevronUp aria-hidden /></Button>
                <Button variant="ghost" size="icon-sm" aria-label={`Bajar ${kinds[b.kind].label}`} disabled={i === blocks.length - 1} onClick={() => move(i, 1)}><IconChevronDown aria-hidden /></Button>
                <Button variant="ghost" size="icon-sm" aria-label={`Borrar ${kinds[b.kind].label}`} onClick={() => setBlocks(blocks.filter((x) => x !== b))}><IconTrash aria-hidden /></Button>
              </li>
            ))}
          </ul>
        </section>
      </TabsContent>
      <TabsContent value="propiedades" className="flex flex-col gap-4">
        {block ? (
          <>
            <Field><Label>Título</Label><Input size="sm" value={block.title} onChange={(e) => update({ title: e.target.value })} /></Field>
            {block.body !== "" && <Field><Label>Texto</Label><Textarea size="sm" value={block.body} onChange={(e) => update({ body: e.target.value })} /></Field>}
          </>
        ) : <p className="text-muted-foreground">Elige una capa para editarla.</p>}
      </TabsContent>
    </Tabs>
  )

  return (
    <div className="flex h-svh flex-col bg-background text-foreground">
      <TopBar title={<span className="truncate">Editor de página</span>}>
        <ToggleGroup type="single" size="icon-sm" value={device} onValueChange={(v) => v && setDevice(v as keyof typeof widths)} aria-label="Ancho de la vista previa" className="max-sm:hidden">
          <ToggleGroupItem value="escritorio" aria-label="Escritorio"><IconDeviceDesktop aria-hidden /></ToggleGroupItem>
          <ToggleGroupItem value="tableta" aria-label="Tableta"><IconDeviceTablet aria-hidden /></ToggleGroupItem>
          <ToggleGroupItem value="movil" aria-label="Móvil"><IconDeviceMobile aria-hidden /></ToggleGroupItem>
        </ToggleGroup>
        <Button variant="secondary" size="icon-sm" className="lg:hidden" aria-label="Bloques y propiedades" onClick={() => setSheet(true)}><IconAdjustments aria-hidden /></Button>
        <Button size="sm" onClick={() => toast.success("Página publicada")}>Publicar</Button>
      </TopBar>
      <div className="flex min-h-0 flex-1">
        {desktop && <aside aria-label="Bloques y propiedades" className="flex w-80 shrink-0 flex-col overflow-y-auto border-r p-4">{panel}</aside>}
        <main id={contentId} tabIndex={-1} className="min-w-0 flex-1 bg-layer-02 outline-none">
          <ScrollArea aria-label="Vista previa" className="h-full" viewportProps={{ className: "[&>div]:block!" }}>
            <Card className={cn("mx-auto my-4 w-[calc(100%-var(--spacing)*8)] gap-8 md:my-8", widths[device])}>
              {blocks.length ? blocks.map((b) => (
                <div key={b.id} onClick={() => setSelected(b.id)} className={cn("rounded-md outline-offset-8", b.id === selected && "outline-2 outline-ring")}>
                  <Preview block={b} />
                </div>
              )) : (
                <Empty><EmptyHeader><EmptyTitle>La página está vacía</EmptyTitle><EmptyDescription>Añade un bloque para empezar.</EmptyDescription></EmptyHeader></Empty>
              )}
            </Card>
          </ScrollArea>
        </main>
      </div>
      <Sheet open={sheet && !desktop} onOpenChange={setSheet}>
        <SheetContent className="pt-14">
          <SheetTitle className="sr-only">Bloques y propiedades</SheetTitle>
          <SheetDescription className="sr-only">Añade, ordena y edita los bloques</SheetDescription>
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-1">{panel}</div>
        </SheetContent>
      </Sheet>
      <Toaster />
    </div>
  )
}
