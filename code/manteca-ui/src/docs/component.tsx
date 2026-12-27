import * as React from "react"
import data from "virtual:props"
import { cn } from "@/lib/utils"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { read, sections, slug, type Page } from "./content"
import { Markdown } from "./markdown"
import { Preview } from "./preview"
import { Toc } from "./toc"

const tabs = { resumen: "Resumen", propiedades: "Propiedades", accesibilidad: "Accesibilidad" }
type Tab = keyof typeof tabs

/** Pestaña de cada sección de la ficha. Las que no están aquí van en «Resumen». */
const tabOf = (title: string): Tab =>
  /^(Variantes|Tokens)/.test(title) ? "propiedades" : title === "Comportamiento y accesibilidad" ? "accesibilidad" : "resumen"

/** Los bloques de una pestaña se separan como las secciones de la ficha: aire y un filete. */
const blocks = "flex flex-col [&>*+*]:mt-12 [&>*+*]:border-t [&>*+*]:pt-8"

const Code = ({ children }: { children: React.ReactNode }) => (
  <code className="rounded-sm bg-muted px-1 font-mono text-sm wrap-break-word text-foreground">{children}</code>
)

/** Las descripciones marcan el código con `acentos graves`, como en el editor. */
const inline = (text: string) => text.split("`").map((part, i) => (i % 2 ? <Code key={i}>{part}</Code> : part))

/** Props de cada componente del archivo, leídas de sus tipos. */
function Props({ files }: { files: string[] }) {
  const components = files.flatMap((file) => data[file] ?? []).filter((c) => c.props.length)
  if (!components.length) return null
  return (
    <section aria-labelledby="props" className="flex min-w-0 flex-col gap-4">
      <h2 id="props" data-toc="" className="scroll-mt-20 rounded-sm text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Props</h2>
      <p className="max-w-prose">Además, cada pieza admite <Code>className</Code> y los atributos de su elemento.</p>
      {components.map(({ name, props }) => (
        <React.Fragment key={name}>
          <h3 id={`props-${name.toLowerCase()}`} data-toc="" className="mt-4 scroll-mt-20 rounded-sm text-base font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{name}</h3>
          <Table label={`Props de ${name}`}>
            <TableHeader>
              <TableRow>
                <TableHead>Prop</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Por defecto</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {props.map((p) => (
                <TableRow key={p.name}>
                  <TableCell className="py-2 align-top">
                    <Code>{p.name}</Code>
                    {p.required && <span className="block text-foreground-subtle">obligatoria</span>}
                  </TableCell>
                  <TableCell className="min-w-56 py-2 align-top whitespace-normal text-foreground">{inline(p.description)}</TableCell>
                  <TableCell className="min-w-48 py-2 align-top font-mono whitespace-normal wrap-anywhere">{p.type}</TableCell>
                  <TableCell className="py-2 align-top">{p.default ? <Code>{p.default}</Code> : "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </React.Fragment>
      ))}
    </section>
  )
}

/** Ficha de un componente en pestañas. La dirección guarda la pestaña: `#/componentes/button/propiedades`. */
export function ComponentSheet({ page, section, dark }: { page: Page; section?: string; dark: boolean }) {
  const { links, body } = read(page)
  const files = [...links!.matchAll(/components\/ui\/([\w-]+)\.tsx/g)].map((m) => m[1])
  const part = (tab: Tab) => sections(body, (title) => tabOf(title) === tab && title !== "")
  // Un enlace a un apartado abre la pestaña que lo contiene.
  const find = (anchor?: string): Tab => {
    if (!anchor) return "resumen"
    if (anchor in tabs) return anchor as Tab
    if (anchor === "props" || anchor.startsWith("props-")) return "propiedades"
    const heading = (tab: Tab) => [...part(tab).matchAll(/^##+ (.+)$/gm)].some((m) => slug(m[1]) === anchor)
    return (Object.keys(tabs) as Tab[]).find(heading) ?? "resumen"
  }
  const [tab, setTab] = React.useState(() => find(section))
  const [seen, setSeen] = React.useState(section)
  if (section !== seen) {
    setSeen(section)
    setTab(find(section))
  }
  const change = (value: string) => {
    setTab(value as Tab)
    // Sin `hashchange`: la página no salta arriba ni se lleva el foco.
    history.replaceState(null, "", `#/${page.path}${value === "resumen" ? "" : `/${value}`}`)
  }
  const root = React.useRef<HTMLDivElement>(null)
  const tokens = sections(body, (title) => title === "Tokens")

  return (
    <Tabs variant="line" ref={root} value={tab} onValueChange={change} className="gap-10">
      <TabsList aria-label={`Apartados de ${page.title}`}>
        {Object.entries(tabs).map(([value, label]) => <TabsTrigger key={value} value={value}>{label}</TabsTrigger>)}
      </TabsList>
      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_--spacing(44)] xl:gap-x-8">
        <Toc root={root} tab={tab} base={page.path} />
        <div className="min-w-0 xl:col-start-1 xl:row-start-1">
          {/* Siempre montado: cambiar de pestaña no reinicia la demo. */}
          <TabsContent value="resumen" forceMount className={cn(blocks, "data-[state=inactive]:hidden")}>
            <div id="demo" data-toc="Demo" className="scroll-mt-20 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <Preview demo={page.demo!} title={page.title} dark={dark} />
            </div>
            <Markdown file={page.file}>{part("resumen")}</Markdown>
          </TabsContent>
          <TabsContent value="propiedades" className={blocks}>
            <Markdown file={page.file}>{sections(body, (title) => title.startsWith("Variantes"))}</Markdown>
            <Props files={files} />
            <Markdown file={page.file}>{tokens}</Markdown>
          </TabsContent>
          <TabsContent value="accesibilidad">
            <Markdown file={page.file}>{part("accesibilidad")}</Markdown>
          </TabsContent>
        </div>
      </div>
    </Tabs>
  )
}
