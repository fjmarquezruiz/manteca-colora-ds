"use client"

import * as React from "react"
import { Slot } from "radix-ui"
import { IconChevronRight, IconLayoutSidebar, IconMenu2 } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { ScrollArea } from "./scroll-area"
import { Sheet, SheetContent, SheetTitle } from "./sheet"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip"

type Context = { collapsed: boolean; mobile: boolean; open: boolean; toggle: () => void; setMobileOpen: (v: boolean) => void }
const SidebarContext = React.createContext<Context | null>(null)

export function useSidebar() {
  const ctx = React.useContext(SidebarContext)
  if (!ctx) throw new Error("useSidebar necesita SidebarProvider")
  return ctx
}

const query = "(max-width: 767px)"
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(query)
  m.addEventListener("change", cb)
  return () => m.removeEventListener("change", cb)
}

/** Estado de la barra lateral. Ctrl/Cmd + B la pliega. Para recordar la preferencia, controla `collapsed`. */
export function SidebarProvider({
  collapsed: controlled,
  defaultCollapsed = false,
  onCollapsedChange,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  /** Plegada, controlado. */
  collapsed?: boolean
  /** Empieza plegada si no es controlado. */
  defaultCollapsed?: boolean
  /** Al plegar o desplegar. */
  onCollapsedChange?: (v: boolean) => void
}) {
  const [inner, setInner] = React.useState(defaultCollapsed)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const mobile = React.useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false)
  const collapsed = controlled ?? inner
  const toggle = React.useCallback(() => {
    if (mobile) return setMobileOpen((v) => !v)
    setInner(!collapsed)
    onCollapsedChange?.(!collapsed)
  }, [mobile, collapsed, onCollapsedChange])

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "b" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        toggle()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [toggle])

  return (
    <SidebarContext.Provider value={{ collapsed: !mobile && collapsed, mobile, open: mobileOpen, toggle, setMobileOpen }}>
      <TooltipProvider delayDuration={0}>
        <div className={cn("flex min-h-svh w-full", className)} {...props} />
      </TooltipProvider>
    </SidebarContext.Provider>
  )
}

/** En escritorio es una columna plegable; en móvil, un Sheet por la izquierda. */
export function Sidebar({ className, children, label = "Menú principal" }: {
  /** Clases adicionales. */
  className?: string
  /** Cabecera, contenido y pie de la barra. */
  children: React.ReactNode
  /** Nombre accesible de la barra. */
  label?: string
}) {
  const { collapsed, mobile, open, setMobileOpen } = useSidebar()
  // Se abre sin DialogTrigger: hay que recordar quién lo abrió para devolver el foco.
  const opener = React.useRef<HTMLElement | null>(null)
  if (mobile) {
    return (
      <Sheet open={open} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          aria-describedby={undefined}
          onOpenAutoFocus={() => (opener.current = document.activeElement as HTMLElement)}
          onCloseAutoFocus={(e) => {
            e.preventDefault()
            opener.current?.focus()
          }}
          className="w-72 bg-layer-02 p-4 pt-14">
          <SheetTitle className="sr-only">{label}</SheetTitle>
          <nav aria-label={label} className="flex min-h-0 flex-1 flex-col gap-1">{children}</nav>
        </SheetContent>
      </Sheet>
    )
  }
  return (
    <aside
      data-slot="sidebar"
      data-collapsed={collapsed || undefined}
      className={cn(
        "sticky top-0 flex h-svh shrink-0 flex-col gap-1 border-r bg-layer-02 py-4 transition-[width] duration-base motion-reduce:transition-none",
        collapsed ? "w-14 px-2" : "w-64 px-4",
        className
      )}
    >
      <nav aria-label={label} className="flex min-h-0 flex-1 flex-col gap-1">{children}</nav>
    </aside>
  )
}

export function SidebarTrigger({ className, ...props }: React.ComponentProps<"button">) {
  const { toggle, collapsed, mobile, open } = useSidebar()
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={mobile ? "Abrir menú" : "Plegar menú"}
      aria-expanded={mobile ? open : !collapsed}
      onClick={toggle}
      className={className}
      {...props}
    >
      {mobile ? <IconMenu2 aria-hidden /> : <IconLayoutSidebar aria-hidden />}
    </Button>
  )
}
/** Marca a la izquierda y botón de plegado. */
export function SidebarHeader({ className, children, ...props }: React.ComponentProps<"div">) {
  const { collapsed, mobile } = useSidebar()
  return (
    <div className={cn("flex h-10 shrink-0 items-center gap-2", collapsed ? "justify-center" : "justify-between", className)} {...props}>
      {!collapsed && <div className="truncate font-medium">{children}</div>}
      {!mobile && <SidebarTrigger />}
    </div>
  )
}
/** Zona central, con Scroll Area: la barra aparece al desplazar. `aria-label` la nombra. */
export function SidebarContent({ className, "aria-label": label = "Secciones", ...props }: React.ComponentProps<"div">) {
  return (
    // Radix envuelve el contenido en una tabla: como bloque, los nombres largos se pueden truncar.
    <ScrollArea aria-label={label} variant="soft" visibility="scroll" className="-m-1 min-h-0 flex-1" viewportProps={{ className: "[&>div]:block!" }}>
      <div className={cn("flex flex-col gap-4 p-1", className)} {...props} />
    </ScrollArea>
  )
}
export function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("shrink-0", className)} {...props} />
}
export function SidebarGroup({ label, children, className }: {
  /** Título del grupo. */
  label?: string
  /** Elementos del grupo. */
  children: React.ReactNode
  /** Clases adicionales. */
  className?: string
}) {
  const { collapsed } = useSidebar()
  const id = React.useId()
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {label && <div id={id} className={cn("text-xs text-muted-foreground", collapsed && "sr-only")}>{label}</div>}
      <ul aria-labelledby={label ? id : undefined} className="flex flex-col gap-1">{children}</ul>
    </div>
  )
}
const row = "flex h-10 w-full cursor-pointer items-center gap-3 rounded-lg text-sm text-foreground hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:relative focus-visible:z-10"

/** Elemento de navegación. `active` marca la página actual; plegado muestra el nombre en un Tooltip. */
export function SidebarItem({
  icon,
  label,
  active,
  asChild,
  children,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  /** Icono de Tabler; es lo que queda al plegar. */
  icon: React.ReactNode
  /** Nombre del elemento. */
  label: string
  /** Marca la página actual. */
  active?: boolean
  /** Usa el hijo como enlace, p. ej. el de tu router. */
  asChild?: boolean
}) {
  const { collapsed, mobile, setMobileOpen } = useSidebar()
  const Comp = asChild ? Slot.Root : "a"
  const content = (
    <>
      <span aria-hidden className="flex shrink-0 [&>svg]:size-4">{icon}</span>
      <span className={cn("truncate", collapsed && "sr-only")}>{label}</span>
    </>
  )
  const link = (
    <Comp
      aria-current={active ? "page" : undefined}
      className={cn(
        row,
        collapsed ? "justify-center" : "px-3",
        active && "bg-accent font-medium",
        className
      )}
      {...props}
      onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
        props.onClick?.(e)
        if (mobile) setMobileOpen(false)
      }}
    >
      {asChild ? React.cloneElement(children as React.ReactElement, {}, content) : content}
    </Comp>
  )
  if (!collapsed) return <li>{link}</li>
  return (
    <li>
      <Tooltip>
        <TooltipTrigger asChild>{link}</TooltipTrigger>
        <TooltipContent side="right">{label}</TooltipContent>
      </Tooltip>
    </li>
  )
}
/** Dentro de un submenú plegado, los elementos son opciones de menú. */
const SidebarFlyout = React.createContext(false)

/**
 * Destino con subelementos. Desplegada la barra, se abre debajo; plegada, el icono abre un menú al lado,
 * así que ningún destino se queda sin icono ni fuera de alcance.
 */
export function SidebarSubmenu({ icon, label, active, defaultOpen = false, children }: {
  /** Icono de Tabler; es lo que queda al plegar. */
  icon: React.ReactNode
  /** Nombre del grupo. */
  label: string
  /** Contiene la página actual: se marca cuando la barra está plegada. */
  active?: boolean
  /** Empieza abierto. */
  defaultOpen?: boolean
  /** Elementos `SidebarSubItem`. */
  children: React.ReactNode
}) {
  const { collapsed } = useSidebar()
  const [open, setOpen] = React.useState(defaultOpen)
  // Si la página actual pasa a estar dentro (p. ej. desde la paleta de comandos), se abre.
  const [wasActive, setWasActive] = React.useState(active)
  if (active !== wasActive) {
    setWasActive(active)
    if (active) setOpen(true)
  }
  const id = React.useId()
  const glyph = <span aria-hidden className="flex shrink-0 [&>svg]:size-4">{icon}</span>
  if (collapsed) {
    return (
      <li>
        <DropdownMenu>
          <Tooltip>
            <TooltipTrigger asChild>
              <DropdownMenuTrigger asChild>
                <button type="button" className={cn(row, "justify-center", active && "bg-accent")}>
                  {glyph}
                  <span className="sr-only">{label}</span>
                </button>
              </DropdownMenuTrigger>
            </TooltipTrigger>
            <TooltipContent side="right">{label}</TooltipContent>
          </Tooltip>
          <DropdownMenuContent side="right" sideOffset={12} className="min-w-48">
            <DropdownMenuLabel>{label}</DropdownMenuLabel>
            <SidebarFlyout.Provider value>{children}</SidebarFlyout.Provider>
          </DropdownMenuContent>
        </DropdownMenu>
      </li>
    )
  }
  return (
    <li>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className={cn(row, "px-3")}>
        {glyph}
        <span className="truncate">{label}</span>
        <IconChevronRight aria-hidden className={cn("ml-auto size-4 shrink-0 text-muted-foreground transition-transform duration-base motion-reduce:transition-none", open && "rotate-90")} />
      </button>
      <ul id={id} hidden={!open} className="ml-5 flex flex-col gap-1 border-l py-1 pl-3 [&[hidden]]:hidden">{children}</ul>
    </li>
  )
}

/** Destino dentro de `SidebarSubmenu`. `active` marca la página actual. */
export function SidebarSubItem({ active, className, children, onClick, ...props }: React.ComponentProps<"a"> & {
  /** Marca la página actual. */
  active?: boolean
}) {
  const flyout = React.useContext(SidebarFlyout)
  const { mobile, setMobileOpen } = useSidebar()
  const link = (
    <a
      aria-current={active ? "page" : undefined}
      onClick={(e) => {
        onClick?.(e)
        if (mobile) setMobileOpen(false)
      }}
      className={cn(!flyout && [row, "h-8 px-3"], active && "font-medium", active && !flyout && "bg-accent", className)}
      {...props}
    >
      <span className="truncate">{children}</span>
    </a>
  )
  if (flyout) return <DropdownMenuItem asChild>{link}</DropdownMenuItem>
  return <li>{link}</li>
}
export function SidebarInset({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("min-w-0 flex-1", className)} {...props} />
}
