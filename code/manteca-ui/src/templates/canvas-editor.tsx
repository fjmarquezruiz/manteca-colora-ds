import * as React from "react"
import { IconAdjustments, IconAlignCenter, IconAlignLeft, IconAlignRight, IconDownload, IconMinus, IconPhoto, IconPlus, IconStack2, IconTypography } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerBody, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Toaster, toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toolbar, ToolbarButton, ToolbarIconButton, ToolbarSeparator } from "@/components/ui/toolbar"
import { TreeView, type TreeNode } from "@/components/ui/tree-view"
import { cn } from "@/lib/utils"
import { Photo, TopBar, contentId, useMedia } from "./app-shell"

type Id = "fecha" | "titulo" | "foto"
type Layer = { text: string; size: number; align: "left" | "center" | "right" }

const names: Record<Id, string> = { fecha: "Fecha", titulo: "Titular", foto: "Foto" }
const tree: TreeNode[] = [
  { id: "texto", label: "Texto", children: [{ id: "fecha", label: "Fecha", icon: <IconTypography /> }, { id: "titulo", label: "Titular", icon: <IconTypography /> }] },
  { id: "foto", label: "Foto", icon: <IconPhoto /> },
]
const sizes = ["text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl", "text-3xl", "text-4xl"]
const aligns = { left: "text-left", center: "text-center", right: "text-right" }

/** Plantilla de editor de lienzo: capas, mesa de trabajo y propiedades. En móvil, capas y propiedades se abren en un panel inferior. */
export default function CanvasEditorTemplate() {
  const desktop = useMedia("(min-width: 1024px)")
  const [layers, setLayers] = React.useState<Record<"fecha" | "titulo", Layer>>({
    fecha: { text: "14 y 15 de enero · Taller abierto", size: 2, align: "left" },
    titulo: { text: "Barro, fuego y café", size: 6, align: "left" },
  })
  const [selected, setSelected] = React.useState<Id>("titulo")
  const [zoom, setZoom] = React.useState(100)
  const [radius, setRadius] = React.useState(12)
  const [panel, setPanel] = React.useState<"capas" | "propiedades" | null>(null)
  const layer = selected === "foto" ? null : layers[selected]
  const update = (patch: Partial<Layer>) => selected !== "foto" && setLayers({ ...layers, [selected]: { ...layers[selected], ...patch } })

  const explorer = <TreeView aria-label="Capas" size="sm" nodes={tree} defaultExpanded={["texto"]} selected={selected} onSelect={(n) => n.id in names && setSelected(n.id as Id)} />
  const properties = (
    <div className="flex flex-col gap-4">
      {layer ? (
        <>
          <Field><Label>Contenido</Label><Input size="sm" value={layer.text} onChange={(e) => update({ text: e.target.value })} /></Field>
          <Field><Label>Tamaño del texto</Label><Slider size="sm" min={0} max={sizes.length - 1} value={[layer.size]} onValueChange={([v]) => update({ size: v })} thumbLabels={["Tamaño del texto"]} /></Field>
          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium">Alineación</span>
            <ToggleGroup type="single" variant="outline" size="icon-sm" value={layer.align} onValueChange={(v) => v && update({ align: v as Layer["align"] })} aria-label="Alineación">
              <ToggleGroupItem value="left" aria-label="Izquierda"><IconAlignLeft aria-hidden /></ToggleGroupItem>
              <ToggleGroupItem value="center" aria-label="Centro"><IconAlignCenter aria-hidden /></ToggleGroupItem>
              <ToggleGroupItem value="right" aria-label="Derecha"><IconAlignRight aria-hidden /></ToggleGroupItem>
            </ToggleGroup>
          </div>
        </>
      ) : (
        <Field><Label>Radio de las esquinas</Label><Slider size="sm" min={0} max={32} step={4} value={[radius]} onValueChange={([v]) => setRadius(v)} thumbLabels={["Radio de las esquinas"]} getValueText={(v) => `${v} píxeles`} /></Field>
      )}
    </div>
  )
  const text = (id: "fecha" | "titulo", className: string) => (
    <button type="button" aria-pressed={selected === id} aria-label={`${names[id]}: ${layers[id].text}`} onClick={() => setSelected(id)} className={cn("w-full cursor-pointer rounded-sm outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring", selected === id && "outline-2 outline-ring", sizes[layers[id].size], aligns[layers[id].align], className)}>
      {layers[id].text}
    </button>
  )

  return (
    <div className="flex h-svh flex-col bg-background text-foreground">
      <TopBar title={<span className="truncate">Cartel de enero</span>}>
        {!desktop && (
          <>
            <Button variant="ghost" size="icon-sm" aria-label="Capas" onClick={() => setPanel("capas")}><IconStack2 aria-hidden /></Button>
            <Button variant="ghost" size="icon-sm" aria-label="Propiedades" onClick={() => setPanel("propiedades")}><IconAdjustments aria-hidden /></Button>
          </>
        )}
        <Button size="sm" onClick={() => toast.success("Cartel exportado")}><IconDownload aria-hidden />Exportar</Button>
      </TopBar>
      <div className="flex min-h-0 flex-1">
        {desktop && <aside aria-label="Capas" className="w-60 shrink-0 overflow-y-auto border-r p-2">{explorer}</aside>}
        <main id={contentId} tabIndex={-1} className="relative flex min-w-0 flex-1 flex-col bg-layer-02 outline-none">
          <div className="flex min-h-0 flex-1 overflow-auto p-4 pb-20">
            <div className="m-auto flex w-80 shrink-0 flex-col gap-4 rounded-lg border bg-card p-6" style={{ zoom: zoom / 100 }}>
              {text("fecha", "text-muted-foreground")}
              {text("titulo", "font-bold text-balance")}
              <button type="button" aria-pressed={selected === "foto"} aria-label="Foto del cartel" onClick={() => setSelected("foto")} style={{ borderRadius: radius }} className={cn("aspect-4/5 cursor-pointer overflow-hidden outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring", selected === "foto" && "outline-2 outline-ring")}>
                <Photo name="bowl" ratio={4 / 5} />
              </button>
            </div>
          </div>
          <Toolbar aria-label="Herramientas del lienzo" className="absolute bottom-4 left-1/2 -translate-x-1/2 flex-nowrap shadow-md">
            <ToolbarIconButton aria-label="Alejar" disabled={zoom <= 50} onClick={() => setZoom(zoom - 25)}><IconMinus aria-hidden /></ToolbarIconButton>
            <ToolbarButton aria-label={`Ampliación ${zoom} %. Volver al 100 %`} onClick={() => setZoom(100)}>{zoom} %</ToolbarButton>
            <ToolbarIconButton aria-label="Acercar" disabled={zoom >= 200} onClick={() => setZoom(zoom + 25)}><IconPlus aria-hidden /></ToolbarIconButton>
            <ToolbarSeparator />
            <ToolbarIconButton aria-label="Elegir titular" onClick={() => setSelected("titulo")}><IconTypography aria-hidden /></ToolbarIconButton>
            <ToolbarIconButton aria-label="Elegir foto" onClick={() => setSelected("foto")}><IconPhoto aria-hidden /></ToolbarIconButton>
          </Toolbar>
        </main>
        {desktop && <aside aria-label="Propiedades" className="w-72 shrink-0 overflow-y-auto border-l p-4"><h2 className="mb-4 text-sm font-bold">{names[selected]}</h2>{properties}</aside>}
      </div>
      <Drawer open={panel !== null && !desktop} onOpenChange={(v) => !v && setPanel(null)}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{panel === "capas" ? "Capas" : names[selected]}</DrawerTitle>
            <DrawerDescription className="sr-only">{panel === "capas" ? "Elige una capa" : "Propiedades de la capa elegida"}</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>{panel === "capas" ? explorer : properties}</DrawerBody>
        </DrawerContent>
      </Drawer>
      <Toaster />
    </div>
  )
}
