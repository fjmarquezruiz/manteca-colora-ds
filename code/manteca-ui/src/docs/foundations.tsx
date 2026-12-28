import * as React from "react"
import {
  IconAlertTriangle, IconArrowDown, IconArrowLeft, IconArrowNarrowLeft, IconArrowNarrowRight, IconArrowRight, IconArrowsSort, IconArrowUp, IconBell, IconBoxMargin, IconBraces, IconCalendar, IconCheck, IconChevronDown, IconChevronRight, IconChevronUp, IconCircleCheck, IconCircleDashed, IconCircleX, IconClock, IconCopy, IconDots, IconDownload, IconExternalLink, IconEye, IconEyeOff, IconFile, IconFileText, IconFolderFilled, IconFolderOpenFilled, IconHeart, IconHome, IconInfoCircle, IconLayoutSidebar, IconLoader2, IconLogout, IconMail, IconMarkdown, IconMenu2, IconMinus, IconPackage, IconPaperclip, IconPhoto, IconPlayerStopFilled, IconPlus, IconSearch, IconSettings, IconTrash, IconUpload, IconUser, IconUsers, IconX, IconBrandGoogle, IconBrandApple, IconShieldLock, IconShieldCheck, IconPalette, IconBuildingStore, IconTruck, IconCreditCard, IconLock, IconReceipt, IconChartBar, IconHelp, IconShoppingBag, IconLayoutGridAdd, IconBowl, IconPlant, IconArchive, IconWorld, IconKeyboard, IconPlug, IconHash, IconMessage, IconPencilPlus, IconPencil, IconAdjustments, IconDeviceDesktop, IconDeviceTablet, IconDeviceMobile, IconPlayerPlay, IconAlignLeft, IconAlignCenter, IconAlignRight, IconStack2, IconChevronLeft, IconList, IconColumns3, IconArrowUpRight, IconFiles, IconLayoutGrid, IconSquare, IconTable, IconTypography, IconBrandInstagram, IconBrandPinterest, IconBrandYoutube,
} from "@tabler/icons-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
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

const heading = "scroll-mt-20 text-lg font-bold"

/** `#0C0C0D/0.5` separa la opacidad del color. */
function css(value: string) {
  const [color, opacity] = value.split("/")
  return opacity ? `rgb(from ${color} r g b / ${opacity})` : color
}
/** En las opacidades basta el porcentaje: el color es el de la escala. */
const short = (value: string) => (value.includes("/") ? `${Math.round(Number(value.split("/")[1]) * 100)} %` : value)
/** Ajedrezado para que se vean las transparencias. */
const checker = "bg-background bg-[conic-gradient(var(--layer-04)_25%,transparent_0_50%,var(--layer-04)_0_75%,transparent_0)] bg-size-[12px_12px]"
const tile = "flex w-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-md border bg-card text-left hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

/** Muestra y valor, para la tabla de semánticos. */
function Swatch({ value }: { value: string }) {
  return (
    <span className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-2">
      <span aria-hidden className="size-8 shrink-0 rounded-sm border" style={{ background: css(value) }} />
      <span className="font-mono text-xs">{value}</span>
    </span>
  )
}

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

/** Los de cada día, con su clase de Tailwind. El resto se busca cuando hace falta. */
const daily = [
  ["background/default/layer-01", "bg-background", "Fondo de la página y de Card"],
  ["background/default/layer-03", "bg-secondary", "Superficie que se distingue del fondo"],
  ["text/default/text-01", "text-foreground", "Títulos y contenido"],
  ["text/default/text-04", "text-muted-foreground", "Descripciones y celdas"],
  ["background/primary/default", "bg-primary", "Acción principal y selección"],
  ["border/default/default", "border-border", "Líneas y bordes de Card"],
  ["border/form/default", "border-input", "Borde de los campos"],
  ["border/focus", "outline-ring", "Anillo de foco"],
  ["text/link/default", "text-link", "Enlaces"],
  ["background/destructive/default", "bg-destructive", "Acciones que eliminan"],
] as const
const byToken = new Map(colors.map((c) => [c.token, c]))

/** Los nombres largos saltan de línea tras una barra, no a mitad de palabra. */
const Token = ({ children }: { children: string }) => children.split(/(?<=\/)/).map((part) => <React.Fragment key={part}>{part}<wbr /></React.Fragment>)

function Daily() {
  return (
    <section aria-labelledby="cada-dia" className="flex flex-col gap-4">
      <h2 id="cada-dia" className={heading}>Los de cada día</h2>
      <Table label="Los colores de cada día">
        <TableHeader>
          <TableRow><TableHead>Clase</TableHead><TableHead>Para qué</TableHead><TableHead>Claro</TableHead><TableHead>Oscuro</TableHead><TableHead>Token en Figma</TableHead></TableRow>
        </TableHeader>
        <TableBody>
          {daily.map(([token, name, use]) => (
            <TableRow key={token}>
              <TableCell className="py-2 font-mono whitespace-nowrap text-foreground">{name}</TableCell>
              <TableCell className="min-w-40">{use}</TableCell>
              <TableCell><Swatch value={byToken.get(token)!.light} /></TableCell>
              <TableCell><Swatch value={byToken.get(token)!.dark} /></TableCell>
              <TableCell className="whitespace-nowrap">{token}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  )
}

/** Todos los semánticos, plegados por tipo. `section` es el token que se busca: abre su tipo. */
function Semantics({ section }: { section?: string }) {
  const wanted = colors.find((c) => c.token === section)?.token.split("/")[0]
  const [open, setOpen] = React.useState<string[]>(wanted ? [wanted] : [])
  const [seen, setSeen] = React.useState(section)
  if (section !== seen) {
    setSeen(section)
    if (wanted && !open.includes(wanted)) setOpen([...open, wanted])
  }
  return (
    <>
      <Daily />
      <section aria-labelledby="todos" className="flex flex-col gap-4">
        <h2 id="todos" className={heading}>Todos los semánticos</h2>
        <Accordion type="multiple" value={open} onValueChange={setOpen}>
          {byKind.map(([kind, list]) => (
            <AccordionItem key={kind} value={kind}>
              <AccordionTrigger>{titles[kind] ?? kind} ({list.length})</AccordionTrigger>
              <AccordionContent>
                <Table label={titles[kind] ?? kind}>
                  <TableHeader>
                    <TableRow><TableHead>Token en Figma</TableHead><TableHead className="max-sm:hidden">Variable CSS</TableHead><TableHead>Claro</TableHead><TableHead>Oscuro</TableHead></TableRow>
                  </TableHeader>
                  <TableBody>
                    {list.map((c) => (
                      <TableRow key={c.token} id={c.token} className="scroll-mt-20">
                        <TableCell className="py-2 wrap-break-word text-foreground">
                          <Token>{c.token}</Token>
                          <span className="block font-mono text-xs text-muted-foreground sm:hidden">{c.name}</span>
                        </TableCell>
                        <TableCell className="font-mono whitespace-nowrap max-sm:hidden">{c.name}</TableCell>
                        <TableCell><Swatch value={c.light} /></TableCell>
                        <TableCell><Swatch value={c.dark} /></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  )
}

/** Las escalas de `color primitives`, de donde salen los semánticos. Tienen un solo modo. */
function Primitives({ copy: [copied, copy] }: { copy: Copy }) {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-base text-muted-foreground">Colección <code className="font-mono">color primitives</code> de Figma. No se aplican directamente: usa los colores semánticos. Pulsa uno para copiarlo.</p>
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
                    <span className="flex items-center justify-between text-xs font-medium">{step}{copied === value && <IconCheck aria-hidden className="size-4" />}</span>
                    <span className="truncate font-mono text-xs text-muted-foreground">{short(value)}</span>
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

function Colors({ page }: { page: Page }) {
  const isColor = (title: string) => /^(Colecciones|Color|Gráficos|Sintaxis)/.test(title)
  const { section } = useRoute()
  const [view, setView] = React.useState({ tab: "semanticos", section })
  // El buscador lleva a un token: hay que estar en la pestaña de semánticos antes de desplazarse a él.
  if (view.section !== section) setView({ tab: section ? "semanticos" : view.tab, section })
  const copy = useCopy()
  return (
    <>
      <Tabs variant="line" value={view.tab} onValueChange={(tab) => setView({ tab, section })} className="gap-10">
        <TabsList aria-label="Tipo de color">
          <TabsTrigger value="semanticos">Semánticos</TabsTrigger>
          <TabsTrigger value="primitivos">Primitivos</TabsTrigger>
        </TabsList>
        <TabsContent value="semanticos" className="flex flex-col gap-8"><Semantics section={section} /></TabsContent>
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
          <li key={name} className="flex flex-col items-center gap-2 text-xs">
            <span aria-hidden className={`size-20 ${className} ${sample}`} />
            <span className="font-medium">{token}{name}</span>
            <span className="font-mono text-muted-foreground">{sample}</span>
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
        <ul className="flex flex-col gap-2 text-xs">
          {spaces.map(([name, px, sample]) => (
            <li key={name} className="flex items-center gap-4">
              <span className="w-20 font-medium">space/{name}</span>
              <span className="w-14 text-muted-foreground">{px}</span>
              <span aria-hidden className={`h-4 bg-primary ${sample}`} />
            </li>
          ))}
        </ul>
      </section>
      <Samples id="radios" title="Radios" token="" list={radii} className="border border-outline-border bg-layer-03" />
      <Samples id="bordes" title="Bordes" token="" list={borders} className="border-outline-border" />
      <Samples id="sombras" title="Sombras" token="" list={shadows} className="rounded-md border bg-popover" />
      <Markdown file={page.file}>{sections(read(page).body, isMeasure)}</Markdown>
    </>
  )
}

const families = [["Sans", "font-sans"], ["Mono", "font-mono"]]
const sizes = [["xs", "text-xs"], ["sm", "text-sm"], ["base", "text-base"], ["lg", "text-lg"], ["xl", "text-xl"], ["2xl", "text-2xl"], ["3xl", "text-3xl"], ["4xl", "text-4xl"], ["5xl", "text-5xl"], ["6xl", "text-6xl"], ["7xl", "text-7xl"], ["8xl", "text-8xl"], ["9xl", "text-9xl"]]

const catalog = {
  IconAlertTriangle, IconArrowDown, IconArrowLeft, IconArrowNarrowLeft, IconArrowNarrowRight, IconArrowRight, IconArrowsSort, IconArrowUp, IconBell, IconBoxMargin, IconBraces, IconCalendar, IconCheck, IconChevronDown, IconChevronRight, IconChevronUp, IconCircleCheck, IconCircleDashed, IconCircleX, IconClock, IconCopy, IconDots, IconDownload, IconExternalLink, IconEye, IconEyeOff, IconFile, IconFileText, IconFolderFilled, IconFolderOpenFilled, IconHeart, IconHome, IconInfoCircle, IconLayoutSidebar, IconLoader2, IconLogout, IconMail, IconMarkdown, IconMenu2, IconMinus, IconPackage, IconPaperclip, IconPhoto, IconPlayerStopFilled, IconPlus, IconSearch, IconSettings, IconTrash, IconUpload, IconUser, IconUsers, IconX, IconBrandGoogle, IconBrandApple, IconShieldLock, IconShieldCheck, IconPalette, IconBuildingStore, IconTruck, IconCreditCard, IconLock, IconReceipt, IconChartBar, IconHelp, IconShoppingBag, IconLayoutGridAdd, IconBowl, IconPlant, IconArchive, IconWorld, IconKeyboard, IconPlug, IconHash, IconMessage, IconPencilPlus, IconPencil, IconAdjustments, IconDeviceDesktop, IconDeviceTablet, IconDeviceMobile, IconPlayerPlay, IconAlignLeft, IconAlignCenter, IconAlignRight, IconStack2, IconChevronLeft, IconList, IconColumns3, IconArrowUpRight, IconFiles, IconLayoutGrid, IconSquare, IconTable, IconTypography, IconBrandInstagram, IconBrandPinterest, IconBrandYoutube,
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
              <span className="text-xs font-medium">{name}</span>
              <span className="font-mono text-xs text-muted-foreground">{sample}</span>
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
              <span className="w-12 shrink-0 text-xs text-muted-foreground">{name}</span>
              {/* A partir de 6xl no caben los tres pesos en 360 px: en móvil queda el regular. */}
              <span className={`truncate ${sample}`}>Aa <span className={cn("font-medium", /^[6-9]/.test(name) && "max-sm:hidden")}>Aa</span> <strong className={cn("font-bold", /^[6-9]/.test(name) && "max-sm:hidden")}>Aa</strong></span>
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
              <Card asChild key={name} size="sm" className="min-w-0 items-center gap-2 text-center text-xs text-muted-foreground">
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

function Layout({ page }: { page: Page }) {
  const { body } = read(page)
  // La muestra va justo detrás de la sección «Cuadrícula».
  const cut = body.indexOf("## Alineación")
  return (
    <>
      <Markdown file={page.file}>{body.slice(0, cut)}</Markdown>
      <section aria-labelledby="columnas" className="flex flex-col gap-4">
        <h3 id="columnas" className="text-base font-bold">En esta pantalla</h3>
        <p className="text-base text-muted-foreground"><span className="md:hidden">4 columnas, gutter 16.</span><span className="hidden md:inline lg:hidden">8 columnas, gutter 32.</span><span className="hidden lg:inline">12 columnas, gutter 32.</span></p>
        <div aria-hidden className="grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-8 lg:grid-cols-12">
          {Array.from({ length: 12 }, (_, i) => <span key={i} className={cn("h-24 rounded-sm bg-layer-03", i >= 4 && "hidden md:block", i >= 8 && "md:hidden lg:block")} />)}
        </div>
      </section>
      <Markdown file={page.file}>{body.slice(cut)}</Markdown>
    </>
  )
}

/** Muestras de cada página de fundamentos, seguidas de su documentación. */
export const foundationViews: Record<string, React.ComponentType<{ page: Page }>> = {
  "fundamentos/colores": Colors,
  "fundamentos/medidas": Measures,
  "fundamentos/layout": Layout,
  "fundamentos/tipografia-e-iconos": Typography,
}
