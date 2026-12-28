import * as React from "react"
import { IconExternalLink } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { CodeBlock } from "@/components/ui/code-block"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

const sources = import.meta.glob<string>(["../demos/*.tsx", "../templates/*.tsx"], { query: "?raw", import: "default" })

const widths = { full: ["Completo", "w-full"], tablet: ["768 px", "w-3xl"], mobile: ["360 px", "w-90"] } as const

/** El archivo de la demo sin el player del catálogo ni lo que solo él usaba: queda el código de uso. */
function usage(source: string) {
  const code = source
    .replace(/^ *<Playground\n[\s\S]*?\n {6}\/>\n/m, "")
    // El rótulo de cada grupo queda como comentario.
    .replace(/<Example title="[^"]*">(<\w+ \/>)<\/Example>/g, "$1")
    .replace(/^ *<Example title="([^"]*)">\n([\s\S]*?)^ *<\/Example>\n/gm, (_, title: string, inner: string) => `      {/* ${title} */}\n${inner.replace(/^ {2}/gm, "")}`)
    .replace(/^import \{ Example \} from "@\/docs\/example"\n/m, "")
    .replace(/^import \{ Playground \} from "@\/docs\/playground"\n/m, "")
    .replace(/<>\n\s*(<\w+ \/>)\n\s*<\/>/, "$1")
  // Si la demo solo monta `Examples`, esa función es el ejemplo.
  const alone = /\n*export default function Demo\(\) \{\n  return \(\n\s*<Examples \/>\n  \)\n\}\n?/
  const flat = alone.test(code) ? code.replace(alone, "\n").replace("function Examples()", "export default function Demo()") : code
  // Constantes que solo usaba el player.
  const clean = flat.replace(/^(?:\/\*\*.*\*\/\n)?const (\w+)\b.*(?:\n[ \t\]})].*)*\n\n?/gm, (block, name: string) => (flat.split(new RegExp(`\\b${name}\\b`)).length > 2 ? block : ""))
  const body = clean.replace(/^import [\s\S]*? from ".*"\n/gm, "")
  const used = (name: string) => new RegExp(`\\b${name}\\b`).test(body)
  return clean
    .replace(/^import \* as React from "react"\n/m, (line) => (used("React") ? line : ""))
    .replace(/^import \{([^}]*)\} from (".*")\n/gm, (line, names: string, from: string) => {
      const all = names.split(",").map((n) => n.trim()).filter(Boolean)
      const kept = all.filter((n) => used(n.replace(/^type /, "")))
      if (kept.length === all.length) return line
      return kept.length ? `import { ${kept.join(", ")} } from ${from}\n` : ""
    })
    .trim()
}

/**
 * Demo de un componente o plantilla en su propio marco: así responde al ancho elegido y sus capas y atajos no afectan al catálogo.
 * En las demos el alto sigue al contenido, con un mínimo para que quepan menús y diálogos. Una plantilla ocupa la ventana: su alto es fijo.
 */
export function Preview({ demo, title, dark, template }: { demo: string; title: string; dark: boolean; template?: boolean }) {
  const query = `${template ? "t" : "c"}=${demo}`
  const file = `../${template ? "templates" : "demos"}/${demo}.tsx`
  const [width, setWidth] = React.useState<keyof typeof widths>("full")
  const [height, setHeight] = React.useState(0)
  const [code, setCode] = React.useState("")
  const frame = React.useRef<HTMLIFrameElement>(null)
  const observer = React.useRef<ResizeObserver>(undefined)
  // La dirección no cambia con el modo: recargar borraría lo que se haya hecho en la demo.
  const [src] = React.useState(`?${query}&embed${dark ? "&dark" : ""}`)

  const applyMode = () => frame.current?.contentDocument?.documentElement.classList.toggle("dark", dark)
  React.useEffect(() => void applyMode(), [dark])
  React.useEffect(() => () => observer.current?.disconnect(), [])

  const onLoad = () => {
    applyMode()
    if (template) return
    const root = frame.current!.contentDocument!.getElementById("root")!
    observer.current?.disconnect()
    observer.current = new ResizeObserver(() => setHeight(root.offsetHeight))
    observer.current.observe(root)
  }

  return (
    <section aria-labelledby="demo" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="demo" className="text-lg font-bold">Demo</h2>
        <div className="flex items-center gap-2">
          <ToggleGroup className="max-md:hidden" type="single" variant="outline" size="sm" aria-label="Ancho del ejemplo" value={width} onValueChange={(v) => v && setWidth(v as typeof width)}>
            {Object.entries(widths).map(([key, [label]]) => <ToggleGroupItem key={key} value={key}>{label}</ToggleGroupItem>)}
          </ToggleGroup>
          <Button asChild variant="ghost" size="icon-sm" aria-label="Abrir el ejemplo en otra pestaña">
            <a href={`?${query}${dark ? "&dark" : ""}`} target="_blank" rel="noreferrer"><IconExternalLink aria-hidden /></a>
          </Button>
        </div>
      </div>
      {/* El marco gris solo hace falta para ver dónde acaba un ancho menor. */}
      {/* -m-1 compensa los 4 px que la demo deja para que no se recorte el anillo de foco. */}
      <div className={cn("-m-1 overflow-x-auto", width !== "full" && "rounded-lg border bg-layer-03")}>
        <iframe ref={frame} src={src} title={`Ejemplo de ${title}`} onLoad={onLoad} style={template ? undefined : { height }} className={cn("mx-auto block min-h-96 bg-background", template && "h-160 border", widths[width][1])} />
      </div>
      <Collapsible onOpenChange={(open) => open && !code && sources[file]().then((source) => setCode(template ? source.trim() : usage(source)))}>
        <CollapsibleTrigger>{template ? "Código de la plantilla" : "Código del ejemplo"}</CollapsibleTrigger>
        <CollapsibleContent className="border-0 p-0">{code && <CodeBlock code={code} language="tsx" title={`${demo}.tsx`} className="text-xs [&_pre]:whitespace-pre-wrap [&_pre]:wrap-break-word" />}</CollapsibleContent>
      </Collapsible>
    </section>
  )
}
