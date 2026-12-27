import * as React from "react"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { templates, type Page } from "./content"

const categories = [...new Set(templates.map((t) => t.category!))]

/** Se conserva al entrar en una plantilla y volver. */
let remembered: string[] = []

/** La plantilla en marcha, a un cuarto de su tamaño. Es solo una imagen: ni foco ni clics. */
function Thumbnail({ template, dark }: { template: string; dark: boolean }) {
  const frame = React.useRef<HTMLIFrameElement>(null)
  // Como en la demo: cambiar de modo no recarga el marco.
  const [src] = React.useState(`?t=${template}${dark ? "&dark" : ""}`)
  const applyMode = () => frame.current?.contentDocument?.documentElement.classList.toggle("dark", dark)
  React.useEffect(() => void applyMode(), [dark])
  return (
    <div aria-hidden inert className="border-b">
      <AspectRatio ratio={4 / 3}>
        <div className="size-full overflow-hidden">
          <iframe ref={frame} src={src} title="" loading="lazy" tabIndex={-1} onLoad={applyMode} className="pointer-events-none size-[400%] origin-top-left scale-25 bg-background" />
        </div>
      </AspectRatio>
    </div>
  )
}

function TemplateCard({ page, dark }: { page: Page; dark: boolean }) {
  return (
    // El enlace del título se estira sobre toda la tarjeta: un marco no puede ir dentro de un enlace.
    <Card size="sm" className="relative h-full gap-0 overflow-hidden p-0 has-[a:hover]:bg-layer-02 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ring">
      <Thumbnail template={page.template!} dark={dark} />
      <CardHeader className="p-4">
        <CardTitle><a href={`#/${page.path}`} className="outline-none after:absolute after:inset-0">{page.title}</a></CardTitle>
        <CardDescription>{page.category}</CardDescription>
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
      <ToggleGroup type="multiple" size="sm" aria-label="Filtrar por categoría" className="w-full flex-wrap" value={selected} onValueChange={filter}>
        {categories.map((c) => <ToggleGroupItem key={c} value={c}>{c}</ToggleGroupItem>)}
      </ToggleGroup>
      <div className="flex min-h-8 items-center justify-between gap-2">
        <p role="status" className="text-sm text-muted-foreground">
          {selected.length ? `${shown.length} de ${templates.length}` : templates.length} {templates.length === 1 ? "plantilla" : "plantillas"}
        </p>
        {selected.length > 0 && <Button variant="ghost" size="sm" onClick={() => filter([])}>Quitar filtros</Button>}
      </div>
      <ul className="grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-3">
        {shown.map((page) => <li key={page.path}><TemplateCard page={page} dark={dark} /></li>)}
      </ul>
    </section>
  )
}
