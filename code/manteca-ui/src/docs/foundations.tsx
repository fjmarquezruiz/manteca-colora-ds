import * as React from "react"
import {
  IconAlertTriangle, IconArrowDown, IconArrowLeft, IconArrowNarrowLeft, IconArrowNarrowRight, IconArrowRight, IconArrowsSort, IconArrowUp, IconBell, IconBoxMargin, IconBraces, IconCalendar, IconCheck, IconChevronDown, IconChevronRight, IconChevronUp, IconCircleCheck, IconCircleDashed, IconCircleX, IconClock, IconCopy, IconDots, IconDownload, IconFile, IconFileText, IconFolderFilled, IconFolderOpenFilled, IconHeart, IconHome, IconInfoCircle, IconLayoutSidebar, IconLoader2, IconLogout, IconMail, IconMarkdown, IconMenu2, IconMinus, IconPaperclip, IconPlayerStopFilled, IconPlus, IconSearch, IconSettings, IconTrash, IconUpload, IconUser, IconUsers, IconX,
} from "@tabler/icons-react"
import { Card } from "@/components/ui/card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import tokens from "../../../tokens.figma.json"
import { read, sections, type Page } from "./content"
import { Markdown } from "./markdown"
import { useRoute } from "./router"

const colors = Object.entries(tokens.colors).map(([token, [name, light, dark]]) => ({ token, name, light, dark }))
/** Colores semánticos, para el buscador. */
export const colorNames = colors.map(({ token, name }) => ({ token, name }))

const titles: Record<string, string> = { background: "Fondos", text: "Textos", border: "Bordes", icon: "Iconos", chart: "Gráficos", syntax: "Sintaxis", overlay: "Capa de fondo" }
const states = ["default", "hover", "pressed", "disabled"]
const rank = (token: string) => states.indexOf(token.split("/").at(-1)!)
/** Por nombre y, dentro de cada uno, en el orden en que se usan los estados. */
const sorted = colors.toSorted((a, b) => {
  const [x, y] = [a, b].map((c) => c.token.slice(0, c.token.lastIndexOf("/")))
  return x.localeCompare(y) || rank(a.token) - rank(b.token)
})
const byKind = [...Map.groupBy(sorted, (c) => c.token.split("/")[0])]

const heading = "scroll-mt-20 text-xl font-bold"

const surface = tokens.colors["background/default/layer-01"]

/** `#0C0C0D/0.5` separa la opacidad del color. */
function css(value: string) {
  const [color, opacity] = value.split("/")
  return opacity ? `rgb(from ${color} r g b / ${opacity})` : color
}
/** En las opacidades basta el porcentaje: el color es el de la escala. */
const short = (value: string) => (value.includes("/") ? `${Math.round(Number(value.split("/")[1]) * 100)} %` : value)
/** Ajedrezado para que se vean las transparencias. */
const checker = "bg-background bg-[conic-gradient(var(--layer-04)_25%,transparent_0_50%,var(--layer-04)_0_75%,transparent_0)] bg-size-[12px_12px]"
const tile = "flex w-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-lg border bg-card text-left outline-none hover:border-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"

function useCopy() {
  const [copied, setCopied] = React.useState("")
  const timer = React.useRef(0)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  const copy = async (text: string) => {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(text)
    } catch {
      setCopied("")
    }
    timer.current = window.setTimeout(() => setCopied(""), 2000)
  }
  return [copied, copy] as const
}
type Copy = ReturnType<typeof useCopy>

type Mode = "light" | "dark"

/** Muestra del modo elegido sobre su propio fondo. Al pulsarla copia la variable CSS. */
function Semantic({ color: c, state, mode, copy: [copied, copy] }: { color: (typeof colors)[number]; state: string; mode: Mode; copy: Copy }) {
  const value = c[mode]
  return (
    <li id={c.token} className="scroll-mt-20">
      <button type="button" className={tile} onClick={() => copy(c.name)} title={`${c.token}: copiar ${c.name}`}>
        <span aria-hidden className="flex h-16 w-full border-b" style={{ background: surface[mode === "light" ? 1 : 2] }}>
          <span className="flex-1" style={{ background: css(value) }} />
        </span>
        <span className="flex min-w-0 flex-col p-2">
          <span className="flex items-center justify-between gap-2 text-sm font-medium">{state}{copied === c.name && <IconCheck aria-hidden className="size-4" />}</span>
          <span className="truncate font-mono text-xs text-foreground-subtle">{c.name}</span>
          <span className="truncate font-mono text-xs text-foreground-subtle">{value}</span>
        </span>
      </button>
    </li>
  )
}

/** Los tokens que solo cambian en el estado van juntos; el resto, por carpeta. */
const groups = (list: typeof colors) => [...Map.groupBy(list, (c) => c.token.split("/").slice(1, -1).join("/"))]

function Semantics({ copy, dark }: { copy: Copy; dark: boolean }) {
  // Sigue el modo de la página hasta que se elige otro.
  const [chosen, setChosen] = React.useState<Mode>()
  const mode = chosen ?? (dark ? "dark" : "light")
  return (
    <>
      <ToggleGroup className="w-fit" type="single" size="sm" variant="outline" aria-label="Modo de las muestras" value={mode} onValueChange={(v) => v && setChosen(v as Mode)}>
        <ToggleGroupItem value="light">Claro</ToggleGroupItem>
        <ToggleGroupItem value="dark">Oscuro</ToggleGroupItem>
      </ToggleGroup>
      {byKind.map(([kind, list]) => (
        <section key={kind} aria-labelledby={kind} className="flex flex-col gap-6">
          <h2 id={kind} className={heading}>{titles[kind] ?? kind}</h2>
          {groups(list).map(([group, tokens]) => (
            <div key={group} className="flex flex-col gap-3">
              {group && <h3 className="text-sm font-medium">{group}</h3>}
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(--spacing(52),1fr))] gap-2">
                {tokens.map((c) => <Semantic key={c.token} color={c} state={c.token.split("/").at(-1)!} mode={mode} copy={copy} />)}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </>
  )
}

/** Las escalas de `color primitives`, de donde salen los semánticos. Tienen un solo modo. */
function Primitives({ copy: [copied, copy] }: { copy: Copy }) {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-foreground-subtle">Colección <code className="font-mono">color primitives</code> de Figma. No se aplican directamente: usa los colores semánticos.</p>
      {Object.entries(tokens.primitives).map(([scale, steps]) => (
        <section key={scale} aria-labelledby={`escala-${scale}`} className="flex flex-col gap-3">
          <h2 id={`escala-${scale}`} className="text-base font-medium">{scale}</h2>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(--spacing(22),1fr))] gap-2">
            {Object.entries(steps).map(([step, value]) => (
              <li key={step}>
                <button type="button" className={tile} onClick={() => copy(value)} title={`${scale}/${step}: copiar ${value}`}>
                  {/* Los blancos con opacidad solo se ven sobre oscuro. */}
                  <span aria-hidden className={cn("flex h-16 w-full border-b", scale === "white" && "dark", checker)}>
                    <span className="flex-1" style={{ background: css(value) }} />
                  </span>
                  <span className="flex flex-col p-2">
                    <span className="flex items-center justify-between text-sm font-medium">{step}{copied === value && <IconCheck aria-hidden className="size-4" />}</span>
                    <span className="truncate font-mono text-xs text-foreground-subtle">{short(value)}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

function Colors({ page, dark }: { page: Page; dark: boolean }) {
  const isColor = (title: string) => /^(Colecciones|Color|Gráficos|Sintaxis)/.test(title)
  const { section } = useRoute()
  const [view, setView] = React.useState({ tab: "semanticos", section })
  // El buscador lleva a un token: hay que estar en la pestaña de semánticos antes de desplazarse a él.
  if (view.section !== section) setView({ tab: section ? "semanticos" : view.tab, section })
  const copy = useCopy()
  return (
    <>
      <Tabs value={view.tab} onValueChange={(tab) => setView({ tab, section })}>
        <TabsList aria-label="Tipo de color">
          <TabsTrigger value="semanticos">Semánticos</TabsTrigger>
          <TabsTrigger value="primitivos">Primitivos</TabsTrigger>
        </TabsList>
        <p className="text-sm text-foreground-subtle">Pulsa un color para copiarlo.</p>
        <TabsContent value="semanticos" className="flex flex-col gap-8"><Semantics copy={copy} dark={dark} /></TabsContent>
        <TabsContent value="primitivos"><Primitives copy={copy} /></TabsContent>
      </Tabs>
      <span role="status" className="sr-only">{copy[0] && `${copy[0]} copiado`}</span>
      <Markdown file={page.file}>{sections(read(page).body, isColor)}</Markdown>
    </>
  )
}

const radii = [["xs", "rounded-xs"], ["sm", "rounded-sm"], ["md", "rounded-md"], ["lg", "rounded-lg"], ["xl", "rounded-xl"], ["2xl", "rounded-2xl"], ["3xl", "rounded-3xl"], ["4xl", "rounded-4xl"], ["full", "rounded-full"]]
const shadows = [["2xs", "shadow-2xs"], ["xs", "shadow-xs"], ["sm", "shadow-sm"], ["md", "shadow-md"], ["lg", "shadow-lg"], ["xl", "shadow-xl"], ["2xl", "shadow-2xl"]]
const borders = [["1", "border"], ["2", "border-2"], ["4", "border-4"], ["6", "border-6"], ["8", "border-8"]]
const spaces = [["0,5", "2 px", "w-0.5"], ["1", "4 px", "w-1"], ["2", "8 px", "w-2"], ["3", "12 px", "w-3"], ["4", "16 px", "w-4"], ["6", "24 px", "w-6"], ["8", "32 px", "w-8"], ["12", "48 px", "w-12"], ["16", "64 px", "w-16"], ["24", "96 px", "w-24"], ["48", "192 px", "w-48"]]

function Samples({ id, title, token, list, className }: { id: string; title: string; token: string; list: string[][]; className: string }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <h2 id={id} className={heading}>{title}</h2>
      <ul className="flex flex-wrap gap-6">
        {list.map(([name, sample]) => (
          <li key={name} className="flex flex-col items-center gap-2 text-sm">
            <span aria-hidden className={`size-20 ${className} ${sample}`} />
            <span className="font-medium">{token}{name}</span>
            <span className="font-mono text-foreground-subtle">{sample}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Measures({ page }: { page: Page }) {
  const isMeasure = (title: string) => /^(Medidas|Animación|Estilos)/.test(title)
  return (
    <>
      <section aria-labelledby="espaciado" className="flex flex-col gap-4">
        <h2 id="espaciado" className={heading}>Espaciado</h2>
        <ul className="flex flex-col gap-2 text-sm">
          {spaces.map(([name, px, sample]) => (
            <li key={name} className="flex items-center gap-4">
              <span className="w-20 font-medium">space/{name}</span>
              <span className="w-14 text-foreground-subtle">{px}</span>
              <span aria-hidden className={`h-4 bg-primary ${sample}`} />
            </li>
          ))}
        </ul>
      </section>
      <Samples id="radios" title="Radios" token="" list={radii} className="border border-outline-border bg-layer-03" />
      <Samples id="bordes" title="Bordes" token="" list={borders} className="border-outline-border" />
      <Samples id="sombras" title="Sombras" token="" list={shadows} className="rounded-lg border bg-popover" />
      <Markdown file={page.file}>{sections(read(page).body, isMeasure)}</Markdown>
    </>
  )
}

const families = [["Sans", "font-sans"], ["Mono", "font-mono"]]
const sizes = [["xs", "text-xs"], ["sm", "text-sm"], ["base", "text-base"], ["lg", "text-lg"], ["xl", "text-xl"], ["2xl", "text-2xl"], ["3xl", "text-3xl"], ["4xl", "text-4xl"], ["5xl", "text-5xl"], ["6xl", "text-6xl"], ["7xl", "text-7xl"], ["8xl", "text-8xl"], ["9xl", "text-9xl"]]

const catalog = {
  IconAlertTriangle, IconArrowDown, IconArrowLeft, IconArrowNarrowLeft, IconArrowNarrowRight, IconArrowRight, IconArrowsSort, IconArrowUp, IconBell, IconBoxMargin, IconBraces, IconCalendar, IconCheck, IconChevronDown, IconChevronRight, IconChevronUp, IconCircleCheck, IconCircleDashed, IconCircleX, IconClock, IconCopy, IconDots, IconDownload, IconFile, IconFileText, IconFolderFilled, IconFolderOpenFilled, IconHeart, IconHome, IconInfoCircle, IconLayoutSidebar, IconLoader2, IconLogout, IconMail, IconMarkdown, IconMenu2, IconMinus, IconPaperclip, IconPlayerStopFilled, IconPlus, IconSearch, IconSettings, IconTrash, IconUpload, IconUser, IconUsers, IconX,
}
/** `arrow-narrow-left` pasa a `IconArrowNarrowLeft`. */
const component = (name: string) => `Icon${name.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase())}`

function Typography({ page }: { page: Page }) {
  const { body } = read(page)
  // La lista de iconos es la de la documentación. El aviso hace fallar `check:a11y` si aquí falta alguno.
  const names = body.match(/página `icons`[^:]*: ([^.]+)\./)?.[1].split(", ") ?? []
  const missing = names.filter((n) => !(component(n) in catalog))
  if (!names.length || missing.length) console.warn(`Iconos sin mostrar en el catálogo: ${missing.join(", ") || "todos"}`)
  return (
    <>
      <section aria-labelledby="familias" className="flex flex-col gap-4">
        <h2 id="familias" className={heading}>Familias</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {families.map(([name, sample]) => (
            <Card asChild key={name} className="gap-2">
              <li>
              <span aria-hidden className={`text-4xl ${sample}`}>Aa {sample === "font-sans" && <span className="font-medium">Aa </span>}<strong className="font-bold">Aa</strong></span>
              <span className="text-sm font-medium">{name}</span>
              <span className="font-mono text-sm text-foreground-subtle">{sample}</span>
              </li>
            </Card>
          ))}
        </ul>
      </section>
      <section aria-labelledby="estilos" className="flex flex-col gap-4">
        <h2 id="estilos" className={heading}>Estilos de texto</h2>
        <ul className="flex flex-col">
          {sizes.map(([name, sample]) => (
            <li key={name} className="flex min-w-0 items-baseline gap-4 border-b py-3">
              <span className="w-12 shrink-0 text-sm text-foreground-subtle">{name}</span>
              <span className={`truncate ${sample}`}>Aa <span className="font-medium">Aa</span> <strong className="font-bold">Aa</strong></span>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="catalogo-iconos" className="flex flex-col gap-4">
        <h2 id="catalogo-iconos" className={heading}>Iconos en Figma ({names.length})</h2>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {names.map((name) => {
            const Icon = catalog[component(name) as keyof typeof catalog]
            return (
              <Card asChild key={name} size="sm" className="min-w-0 items-center gap-2 text-center text-xs text-foreground-subtle">
              <li>
                {Icon && <Icon aria-hidden className="size-6 text-foreground" />}
                <span className="max-w-full wrap-break-word">{name}</span>
              </li>
            </Card>
            )
          })}
        </ul>
      </section>
      <Markdown file={page.file}>{body}</Markdown>
    </>
  )
}

/** Muestras de cada página de fundamentos, seguidas de su documentación. */
export const foundationViews: Record<string, React.ComponentType<{ page: Page; dark: boolean }>> = {
  "fundamentos/colores": Colors,
  "fundamentos/medidas": Measures,
  "fundamentos/tipografia-e-iconos": Typography,
}
