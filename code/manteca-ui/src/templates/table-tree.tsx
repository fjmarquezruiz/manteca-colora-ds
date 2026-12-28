import * as React from "react"
import { IconFileText, IconFolderFilled, IconUpload } from "@tabler/icons-react"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { PageHeader } from "@/components/ui/page-header"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Toaster, toast } from "@/components/ui/toast"
import { TreeView, type TreeNode } from "@/components/ui/tree-view"
import { AppShell } from "./app-shell"

type Entry = { id: string; name: string; note: string; author: string; date: string; size?: string; children?: Entry[] }
const file = (id: string, name: string, note: string, author: string, date: string, size: string): Entry => ({ id, name, note, author, date, size })
const folder = (id: string, name: string, note: string, author: string, date: string, children: Entry[]): Entry => ({ id, name, note, author, date, children })

const root = folder("root", "Recetario", "", "", "", [
  folder("panes", "Panes", "Hidratación de la hogaza al 76 %", "Luis Gil", "Hoy", [
    folder("masas", "Masas madre", "Refresco cada 12 horas", "Eva Soto", "Ayer", [
      file("trigo", "masa-madre-trigo.pdf", "Proporciones de refresco", "Eva Soto", "Ayer", "84 kB"),
      file("centeno", "masa-madre-centeno.pdf", "Nueva ficha", "Eva Soto", "22 dic", "91 kB"),
    ]),
    file("hogaza", "hogaza.pdf", "Hidratación al 76 %", "Luis Gil", "Hoy", "132 kB"),
    file("barra", "barra.pdf", "Fermentación en frío", "Luis Gil", "19 dic", "118 kB"),
    file("integral", "integral.pdf", "Ajuste de sal", "Luis Gil", "2 dic", "104 kB"),
  ]),
  folder("bolleria", "Bollería", "Laminado del cruasán", "Marta León", "Ayer", [
    file("cruasan", "cruasan.pdf", "Laminado en tres vueltas", "Marta León", "Ayer", "210 kB"),
    file("ensaimada", "ensaimada.pdf", "Peso por pieza", "Marta León", "14 dic", "96 kB"),
  ]),
  folder("temporada", "Temporada", "Roscón listo para pedidos", "Ana García", "20 dic", [
    file("roscon", "roscon-de-reyes.pdf", "Cantidades para 40 unidades", "Ana García", "20 dic", "187 kB"),
    file("torrijas", "torrijas.pdf", "Borrador", "Marta León", "3 mar", "66 kB"),
  ]),
  folder("plantillas", "Plantillas", "Sin recetas todavía", "Ana García", "1 dic", []),
  file("alergenos", "alergenos.xlsx", "Revisión de frutos secos", "Ana García", "23 dic", "42 kB"),
  file("leeme", "leeme.md", "Cómo nombrar las recetas", "Ana García", "1 dic", "3 kB"),
])

const toNodes = (entries: Entry[]): TreeNode[] => entries.filter((e) => e.children).map((e) => ({ id: e.id, label: e.name, ...(e.children!.some((c) => c.children) && { children: toNodes(e.children!) }) }))
/** Camino desde la raíz hasta una carpeta. */
function trail(entry: Entry, id: string): Entry[] | undefined {
  if (entry.id === id) return [entry]
  for (const child of entry.children ?? []) {
    const rest = trail(child, id)
    if (rest) return [entry, ...rest]
  }
}

/** Plantilla de tabla en árbol: carpetas a un lado y su contenido en una tabla. */
export default function TableTreeTemplate() {
  const [current, setCurrent] = React.useState("root")
  const path = trail(root, current)!
  const folderNow = path[path.length - 1]
  const entries = folderNow.children!
  const title = React.useRef<HTMLElement>(null)
  const open = (id: string) => {
    setCurrent(id)
    title.current?.focus()
  }
  const link = "inline-flex min-h-6 items-center gap-2 rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

  return (
    <AppShell current="" wide>
      <PageHeader title="Recetario" description="Las fichas del obrador, con su último cambio." actions={<Button onClick={() => toast.info("Abre aquí tu subida de archivos")}><IconUpload aria-hidden />Subir archivo</Button>} />
      <div className="grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-8 lg:grid-cols-12">
        <nav aria-label="Carpetas" className="col-span-4 hidden lg:col-span-3 lg:block">
          <TreeView aria-label="Carpetas" nodes={[{ id: "root", label: "Recetario", children: toNodes(root.children!) }]} defaultExpanded={["root", "panes"]} selected={current} onSelect={(n) => setCurrent(n.id)} />
        </nav>
        <div className="col-span-4 flex min-w-0 flex-col gap-4 md:col-span-8 lg:col-span-9">
          <Breadcrumb ref={title} tabIndex={-1} className="rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-ring">
            <BreadcrumbList>
              {path.map((e, i) => (
                <React.Fragment key={e.id}>
                  {i > 0 && <BreadcrumbSeparator />}
                  <BreadcrumbItem>
                    {i === path.length - 1 ? <BreadcrumbPage>{e.name}</BreadcrumbPage> : <button type="button" className={link} onClick={() => open(e.id)}>{e.name}</button>}
                  </BreadcrumbItem>
                </React.Fragment>
              ))}
            </BreadcrumbList>
          </Breadcrumb>
          {entries.length ? (
            <Table label={`Contenido de ${folderNow.name}`}>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Último cambio</TableHead>
                  <TableHead>Autor</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead className="text-right">Tamaño</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {entries.map((e) => {
                  const Icon = e.children ? IconFolderFilled : IconFileText
                  return (
                    <TableRow key={e.id}>
                      <TableCell className="whitespace-nowrap">
                        <button type="button" className={`${link} font-medium text-foreground`} onClick={() => (e.children ? open(e.id) : toast.info(`Abre aquí ${e.name}`))}>
                          <Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                          {e.name}
                        </button>
                      </TableCell>
                      <TableCell className="whitespace-nowrap">{e.note}</TableCell>
                      <TableCell className="whitespace-nowrap">{e.author}</TableCell>
                      <TableCell className="whitespace-nowrap">{e.date}</TableCell>
                      <TableCell className="text-right whitespace-nowrap tabular-nums">{e.size ?? `${e.children!.length} elementos`}</TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          ) : (
            <Empty variant="outline">
              <EmptyMedia><IconFolderFilled /></EmptyMedia>
              <EmptyHeader>
                <EmptyTitle>Carpeta vacía</EmptyTitle>
                <EmptyDescription>Sube la primera ficha.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
          {current === "root" && (
            <section aria-labelledby="leeme" className="flex flex-col gap-2 rounded-lg border p-6 text-sm">
              <h2 id="leeme" className="text-base font-bold">Cómo usar el recetario</h2>
              <ul className="flex list-disc flex-col gap-1 pl-5 text-muted-foreground">
                <li>Una ficha por producto, en PDF y con el nombre en minúsculas.</li>
                <li>Las cantidades van en gramos, para 10 kg de harina.</li>
                <li>Al cambiar una receta, escribe en una frase qué has cambiado.</li>
              </ul>
            </section>
          )}
        </div>
      </div>
      <Toaster />
    </AppShell>
  )
}
