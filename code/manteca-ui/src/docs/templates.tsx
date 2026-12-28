import * as React from "react"
import { IconExternalLink } from "@tabler/icons-react"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { templates, type Page } from "./content"

const categories = [...new Set(templates.map((t) => t.category!))]

/** Se conserva al entrar en una plantilla y volver. */
let remembered: string[] = []

/** La plantilla en marcha, reducida para que se vea su versión de escritorio. Es solo una imagen: ni foco ni clics. */
function Thumbnail({ template, dark }: { template: string; dark: boolean }) {
  const frame = React.useRef<HTMLIFrameElement>(null)
  // Como en la demo: cambiar de modo no recarga el marco.
  const [src] = React.useState(`?t=${template}${dark ? "&dark" : ""}`)
  const applyMode = () => frame.current?.contentDocument?.documentElement.classList.toggle("dark", dark)
  React.useEffect(() => void applyMode(), [dark])
  // `loading="lazy"` carga con mucho margen y cada marco es una app entera: se monta al acercarse a la vista.
  const box = React.useRef<HTMLDivElement>(null)
  const [near, setNear] = React.useState(false)
  React.useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "200px" })
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={box} aria-hidden inert className="border-b">
      <AspectRatio ratio={4 / 3}>
        <div className="size-full overflow-hidden">
          {near && <iframe ref={frame} src={src} title="" tabIndex={-1} onLoad={applyMode} className="pointer-events-none size-[400%] origin-top-left scale-25 bg-background @2xl:size-[500%] @2xl:scale-20" />}
        </div>
      </AspectRatio>
    </div>
  )
}

function TemplateCard({ page, dark }: { page: Page; dark: boolean }) {
  return (
    // El enlace del título se estira sobre toda la tarjeta: un marco no puede ir dentro de un enlace.
    <Card size="sm" className="relative h-full gap-0 overflow-hidden p-0 has-[a:hover]:bg-layer-02 has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-2 has-[h3_a:focus-visible]:outline-ring">
      <Thumbnail template={page.template!} dark={dark} />
      <CardHeader className="flex-row items-center justify-between gap-2 p-4">
        <div className="flex min-w-0 flex-col gap-1">
          <CardTitle><a href={`#/${page.path}`} className="outline-none after:absolute after:inset-0">{page.title}</a></CardTitle>
          <CardDescription>{page.category}</CardDescription>
        </div>
        {/* Por encima del enlace estirado. Como en la demo, abre la plantilla sola en otra pestaña. */}
        <Button asChild variant="ghost" size="icon-sm" className="relative shrink-0" aria-label={`Abrir ${page.title} a pantalla completa`}>
          <a href={`?t=${page.template}${dark ? "&dark" : ""}`} target="_blank" rel="noreferrer"><IconExternalLink aria-hidden /></a>
        </Button>
      </CardHeader>
    </Card>
  )
}

/** Índice de plantillas: vista previa, enlace y filtro por categorías. Sin ninguna marcada, se ven todas. */
export function TemplateGallery({ dark }: { dark: boolean }) {
  const [selected, setSelected] = React.useState(remembered)
  const filter = (value: string[]) => setSelected((remembered = value))
  const shown = selected.length ? templates.filter((t) => selected.includes(t.category!)) : templates
  return (
    <section aria-label="Plantillas" className="@container flex flex-col gap-4">
      {/* Unido no parte en filas: en pantallas estrechas se desplaza. -m-1 y p-1 dejan sitio al anillo de foco. */}
      <div className="-m-1 overflow-x-auto p-1">
        <ToggleGroup type="multiple" variant="outline" size="sm" aria-label="Filtrar por categoría" value={selected} onValueChange={filter}>
          {categories.map((c) => <ToggleGroupItem key={c} value={c}>{c}</ToggleGroupItem>)}
        </ToggleGroup>
      </div>
      <div className="flex min-h-8 items-center justify-between gap-2">
        <p role="status" className="text-sm text-muted-foreground">
          {selected.length ? `${shown.length} de ${templates.length}` : templates.length} {templates.length === 1 ? "plantilla" : "plantillas"}
        </p>
        {selected.length > 0 && <Button variant="ghost" size="sm" onClick={() => filter([])}>Quitar filtros</Button>}
      </div>
      <ul className="grid gap-4 @xl:grid-cols-2 @2xl:grid-cols-3 @4xl:grid-cols-4">
        {shown.map((page) => <li key={page.path}><TemplateCard page={page} dark={dark} /></li>)}
      </ul>
    </section>
  )
}
