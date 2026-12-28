import * as React from "react"
import { IconChevronLeft, IconChevronRight, IconDownload, IconFile, IconFileText, IconFolderFilled, IconInfoCircle, IconList, IconColumns3, IconPhoto, IconUpload } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Toaster, toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"
import { TopBar, contentId, useMedia } from "./app-shell"

type Entry = { name: string; size?: string; modified: string; children?: Entry[] }

const file = (name: string, size: string, modified: string): Entry => ({ name, size, modified })
const folder = (name: string, modified: string, children: Entry[]): Entry => ({ name, modified, children })
const root = folder("Taller", "Hoy", [
  folder("Catálogo", "Hoy", [
    folder("Invierno 2026", "Hoy", [file("cuenco-alba.jpg", "1,8 MB", "Hoy, 9:12"), file("plato-duna.jpg", "2,1 MB", "Hoy, 9:12"), file("fichas.pdf", "340 KB", "Ayer")]),
    folder("Verano 2026", "12 jun", [file("jarron-sol.jpg", "1,4 MB", "12 jun")]),
    file("precios.csv", "4 KB", "Ayer"),
  ]),
  folder("Pedidos", "Ayer", [file("albaranes-diciembre.pdf", "620 KB", "Ayer"), file("envios.csv", "18 KB", "22 dic")]),
  folder("Plantillas de correo", "3 nov", []),
  file("horario-hornadas.pdf", "96 KB", "20 dic"),
  file("presupuesto-2027.xlsx", "52 KB", "18 dic"),
])

const icon = (e: Entry) => e.children ? <IconFolderFilled aria-hidden /> : /\.(jpg|png)$/.test(e.name) ? <IconPhoto aria-hidden /> : /\.(pdf)$/.test(e.name) ? <IconFileText aria-hidden /> : <IconFile aria-hidden />
const meta = (e: Entry) => (e.children ? `${e.children.length} ${e.children.length === 1 ? "elemento" : "elementos"}` : e.size!)

function Column({ entries, label, selected, detailed, onPick }: { entries: Entry[]; label: string; selected?: Entry; detailed?: boolean; onPick: (e: Entry) => void }) {
  if (!entries.length) return <Empty size="sm"><EmptyHeader><EmptyTitle>Carpeta vacía</EmptyTitle><EmptyDescription>Sube un archivo para empezar.</EmptyDescription></EmptyHeader></Empty>
  return (
    <ItemGroup aria-label={label}>
      {entries.map((e) => (
        <Item key={e.name} asChild size="sm" className={cn("w-full items-center text-left", e === selected && "bg-accent")}>
            <button type="button" aria-current={e === selected || undefined} onClick={() => onPick(e)}>
              <ItemMedia>{icon(e)}</ItemMedia>
              <ItemContent><ItemTitle className="truncate">{e.name}</ItemTitle>{detailed && <ItemDescription>{meta(e)} · {e.modified}</ItemDescription>}</ItemContent>
              {e.children && <ItemActions><IconChevronRight aria-hidden className="size-4 text-muted-foreground" /></ItemActions>}
            </button>
          </Item>
      ))}
    </ItemGroup>
  )
}

/** Plantilla de explorador de archivos: columnas o lista, y los datos de lo elegido. En móvil, una carpeta cada vez. */
export default function FileExplorerTemplate() {
  const desktop = useMedia("(min-width: 768px)")
  const [path, setPath] = React.useState<Entry[]>(() => {
    const catalog = root.children![0]
    const winter = catalog.children![0]
    return [catalog, winter, winter.children![0]]
  })
  const [view, setView] = React.useState("columnas")
  const [sheet, setSheet] = React.useState(false)
  const current = path.at(-1) ?? root
  const folders = [root, ...path.filter((e) => e.children)]
  const here = folders.at(-1)!
  const columns = desktop && view === "columnas"
  const pick = (depth: number, e: Entry) => {
    setPath([...path.slice(0, depth), e])
    if (!e.children && !desktop) setSheet(true)
  }

  const details = current === root ? <p className="text-sm text-muted-foreground">Elige un archivo para ver sus datos.</p> : (
    <div className="flex flex-col gap-4">
      <div className="flex aspect-4/3 items-center justify-center rounded-lg bg-layer-02 [&>svg]:size-12 [&>svg]:text-muted-foreground">{icon(current)}</div>
      <h2 className="text-base font-bold wrap-break-word">{current.name}</h2>
      <DescriptionList size="sm">
        <DescriptionItem term={current.children ? "Contiene" : "Tamaño"}>{meta(current)}</DescriptionItem>
        <DescriptionItem term="Modificado">{current.modified}</DescriptionItem>
        <DescriptionItem term="Ubicación">{["Taller", ...path.slice(0, -1).map((e) => e.name)].join(" / ")}</DescriptionItem>
      </DescriptionList>
      {!current.children && <div><Button variant="secondary" onClick={() => toast.success(`Descargando ${current.name}`)}><IconDownload aria-hidden />Descargar</Button></div>}
    </div>
  )

  return (
    <div className="flex h-svh flex-col bg-background text-foreground">
      <TopBar title={<>
        <Button variant="ghost" size="icon-sm" aria-label="Carpeta anterior" disabled={folders.length === 1} onClick={() => setPath(path.slice(0, path.lastIndexOf(here)))}><IconChevronLeft aria-hidden /></Button>
        <span className="truncate">{here.name}</span>
      </>}>
        <ToggleGroup type="single" size="icon-sm" value={view} onValueChange={(v) => v && setView(v)} aria-label="Vista" className="max-md:hidden">
          <ToggleGroupItem value="columnas" aria-label="Columnas"><IconColumns3 aria-hidden /></ToggleGroupItem>
          <ToggleGroupItem value="lista" aria-label="Lista"><IconList aria-hidden /></ToggleGroupItem>
        </ToggleGroup>
        {!desktop && <Button variant="ghost" size="icon-sm" aria-label="Datos" disabled={current === root} onClick={() => setSheet(true)}><IconInfoCircle aria-hidden /></Button>}
        <Button size="sm" onClick={() => toast.info("Elige aquí tu archivo")}><IconUpload aria-hidden />Subir</Button>
      </TopBar>
      <div className="flex min-h-0 flex-1">
        <main id={contentId} tabIndex={-1} className="flex min-w-0 flex-1 overflow-x-auto outline-none">
          {columns ? folders.map((f, depth) => (
            <div key={f.name} className="w-60 shrink-0 overflow-y-auto border-r p-2">
              <Column label={f.name} entries={f.children!} selected={path[depth]} onPick={(e) => pick(depth, e)} />
            </div>
          )) : (
            <div className="w-full overflow-y-auto p-2">
              <Column label={here.name} entries={here.children!} selected={current} detailed onPick={(e) => pick(folders.length - 1, e)} />
            </div>
          )}
        </main>
        {desktop && <aside aria-label="Datos" className="w-72 shrink-0 overflow-y-auto border-l p-4">{details}</aside>}
      </div>
      <Sheet open={sheet && !desktop} onOpenChange={setSheet}>
        <SheetContent className="pt-14">
          <SheetTitle className="sr-only">Datos</SheetTitle>
          <SheetDescription className="sr-only">Datos del elemento elegido</SheetDescription>
          {details}
        </SheetContent>
      </Sheet>
      <Toaster />
    </div>
  )
}
