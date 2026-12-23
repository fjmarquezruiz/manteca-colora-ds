import * as React from "react"
import { IconMoon, IconSearch, IconSun } from "@tabler/icons-react"
import { AppHeader } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Item, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"
import { Kbd } from "@/components/ui/kbd"
import { PageHeader } from "@/components/ui/page-header"
import { Sidebar, SidebarContent, SidebarGroup, SidebarInset, SidebarItem, SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import { cn, plain } from "@/lib/utils"
import { groups, pages, read, type Page } from "./content"
import { colorNames, foundationViews } from "./foundations"
import { Home } from "./home"
import { Markdown } from "./markdown"
import { Preview } from "./preview"
import { useRoute } from "./router"
import { ToneProvider, useTone } from "./tone"

const contentId = "contenido"

/** Modo claro u oscuro: el de `?dark`, el último elegido o el del sistema. */
function useDark() {
  const [dark, setDark] = React.useState(() => {
    if (new URLSearchParams(location.search).has("dark")) return true
    const saved = localStorage.getItem("mode")
    return saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches
  })
  React.useLayoutEffect(() => void document.documentElement.classList.toggle("dark", dark), [dark])
  const toggle = () => {
    localStorage.setItem("mode", dark ? "light" : "dark")
    setDark(!dark)
  }
  return [dark, toggle] as const
}

function Search({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const go = (hash: string) => {
    onOpenChange(false)
    location.hash = hash
  }
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Buscar en el catálogo" description="Escribe el nombre de un componente, una guía o un token">
      <CommandInput placeholder="Componente, guía o token…" />
      <CommandEmpty>Sin resultados</CommandEmpty>
      <CommandList>
        {groups.map(([group, list]) => (
          <CommandGroup key={group} heading={group}>
            {list.map((p) => <CommandItem key={p.path} value={p.title} keywords={[plain(p.title)]} onSelect={() => go(`/${p.path}`)}>{p.title}</CommandItem>)}
          </CommandGroup>
        ))}
        <CommandGroup heading="Tokens de color">
          {colorNames.map(({ token, name }) => (
            <CommandItem key={token} value={token} keywords={[name]} onSelect={() => go(`/fundamentos/colores/${encodeURIComponent(token)}`)}>
              <span className="truncate">{token}</span>
              <CommandShortcut className="hidden font-mono text-sm text-foreground-subtle sm:flex">{name}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}

function Header({ dark, onToggleDark, onSearch }: { dark: boolean; onToggleDark: () => void; onSearch: () => void }) {
  const { mobile } = useSidebar()
  const { band } = useTone()
  return (
    <AppHeader
      contentId={contentId}
      brand={
        <div className="flex items-center gap-2">
          {mobile && <SidebarTrigger className="-ml-1" />}
          <a href="#/" className="flex items-center gap-2 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span aria-hidden className={cn("flex size-8 items-center justify-center rounded-lg text-sm tracking-tighter", band)}>MC</span>
            Manteca Colora
          </a>
        </div>
      }
      actions={
        <>
          {mobile ? (
            <Button variant="ghost" size="icon-md" aria-label="Buscar" onClick={onSearch}><IconSearch aria-hidden /></Button>
          ) : (
            <Button variant="secondary" size="sm" onClick={onSearch}><IconSearch aria-hidden />Buscar<Kbd size="sm">Ctrl K</Kbd></Button>
          )}
          <Button variant="ghost" size={mobile ? "icon-md" : "icon-sm"} aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"} onClick={onToggleDark}>
            {dark ? <IconSun aria-hidden /> : <IconMoon aria-hidden />}
          </Button>
        </>
      }
    />
  )
}

/** Deja a la vista la página actual al abrir el menú. */
const reveal = (el: HTMLElement | null) => el?.scrollIntoView({ block: "nearest" })

function Navigation({ path }: { path: string }) {
  const { item } = useTone()
  return (
    <Sidebar label="Catálogo" className="top-14 h-[calc(100svh-(--spacing(14)))]">
      <SidebarContent>
        {groups.map(([group, list]) => (
          <SidebarGroup key={group} label={group}>
            {list.map((p) => (
              <SidebarItem key={p.path} ref={p.path === path ? reveal : undefined} href={`#/${p.path}`} icon={null} label={p.title} active={p.path === path} className={cn("h-8", p.path === path && item)} />
            ))}
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  )
}

/** Los enlaces de la banda toman su color: `link` no contrasta en todos los tonos. */
const bandLinks = "[&_a]:text-inherit [&_a]:hover:text-inherit [&_a]:active:text-inherit [&_a]:focus-visible:ring-current"

/** Página anterior y siguiente, para recorrer el sistema seguido. */
function Pager({ page }: { page: Page }) {
  const i = pages.indexOf(page)
  const around = [["Anterior", pages[i - 1]], ["Siguiente", pages[i + 1]]] as const
  return (
    <nav aria-label="Páginas contiguas" className="mt-8 grid gap-4 border-t-2 border-foreground pt-4 sm:grid-cols-2">
      {around.map(([label, to]) => to && (
        <Item key={label} asChild className={label === "Siguiente" ? "text-right sm:col-start-2" : undefined}>
          <a href={`#/${to.path}`}><ItemContent><ItemDescription>{label}</ItemDescription><ItemTitle className="text-2xl">{to.title}</ItemTitle></ItemContent></a>
        </Item>
      ))}
    </nav>
  )
}

function Document({ page, dark }: { page: Page; dark: boolean }) {
  const { links, lead, body } = read(page)
  const { band } = useTone()
  const Foundation = foundationViews[page.path]
  return (
    <>
      <div className={cn("pt-10 pb-8 md:pt-16", bandLinks, band)}>
        <PageHeader
          className="mx-auto max-w-6xl border-b-0 px-4 pb-0 md:px-8 [&_h1]:text-4xl [&_h1]:tracking-tight [&_p]:text-inherit md:[&_h1]:text-6xl"
          title={page.title}
          description={
            lead ? (
              <>
                <Markdown inline file={page.file}>{lead}</Markdown>
                <span className="mt-4 block text-sm"><Markdown inline file={page.file}>{links!}</Markdown></span>
              </>
            ) : (
              page.summary
            )
          }
        />
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-8 p-4 md:p-8">
        {page.demo && <Preview demo={page.demo} title={page.title} dark={dark} />}
        {Foundation ? <Foundation page={page} /> : <Markdown file={page.file}>{body}</Markdown>}
        <Pager page={page} />
      </div>
    </>
  )
}

function NotFound() {
  return (
    <Empty className="py-24">
      <EmptyHeader><EmptyTitle as="h2">No existe esta página</EmptyTitle><EmptyDescription>Puede que el componente haya cambiado de nombre.</EmptyDescription></EmptyHeader>
      <EmptyContent><Button asChild><a href="#/">Ir al inicio</a></Button></EmptyContent>
    </Empty>
  )
}

/** Catálogo del sistema: tokens, componentes y guías, hecho con los propios componentes. */
export default function Catalog() {
  const { path, section } = useRoute()
  const [dark, toggleDark] = useDark()
  const [searching, setSearching] = React.useState(false)
  const main = React.useRef<HTMLElement>(null)
  const first = React.useRef(true)
  const page = pages.find((p) => p.path === path)

  React.useEffect(() => {
    document.title = page ? `${page.title} · Manteca Colora` : "Manteca Colora"
    const target = section ? document.getElementById(section) : null
    if (target) target.scrollIntoView()
    else if (!first.current) window.scrollTo(0, 0)
    // Al cambiar de página, el lector de pantalla y el teclado siguen en el contenido nuevo.
    if (!first.current) main.current?.focus({ preventScroll: true })
    first.current = false
  }, [page, section])

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey)) return
      e.preventDefault()
      setSearching((v) => !v)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <ToneProvider>
      {/* Sin iconos en el menú no tiene sentido plegarlo. */}
      <SidebarProvider collapsed={false} className="flex-col">
        <Header dark={dark} onToggleDark={toggleDark} onSearch={() => setSearching(true)} />
        <div className="flex">
          <Navigation path={path} />
          <SidebarInset>
            <main ref={main} id={contentId} tabIndex={-1} className="outline-none">
              {page ? <Document key={page.path} page={page} dark={dark} /> : path ? <NotFound /> : <Home />}
            </main>
          </SidebarInset>
        </div>
        <Search open={searching} onOpenChange={setSearching} />
      </SidebarProvider>
    </ToneProvider>
  )
}
