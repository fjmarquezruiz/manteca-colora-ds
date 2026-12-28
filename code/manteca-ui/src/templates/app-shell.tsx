import * as React from "react"
import { IconSettings, IconUser } from "@tabler/icons-react"
import { AppHeader } from "@/components/ui/app-header"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { UserMenu } from "@/components/ui/user-menu"
import { cn } from "@/lib/utils"

/** `id` del contenido principal. */
export const contentId = "contenido-plantilla"

const links = [
  { label: "Resumen", href: "?t=dashboard" },
  { label: "Pedidos", href: "?t=table-filter" },
  { label: "Ajustes", href: "?t=settings" },
]

/** Marca: un punto naranja y el nombre. Cámbialo por tu logotipo. */
export function Brand() {
  return (
    <span className="flex items-center gap-2">
      <span aria-hidden className="size-3 shrink-0 rounded-full bg-brand" />
      Manteca
    </span>
  )
}

/** Fotos de Unsplash (licencia libre). Autores y enlaces, en la ficha de cada plantilla. */
const photos = {
  plate: "1550512358-5c497af22d15",
  stand: "1560607162-26b0344e6943",
  bowl: "1543788454-8f380ccd2bf8",
  vase: "1784651858801-668ee47e73d9",
  mug: "1581574313687-c8b70fcd663a",
  window: "1600586658949-df4dcc26e408",
  chair: "1561677978-583a8c7a4b43",
  mandarin: "1638443169031-4aa3aafdee5c",
  wallLamp: "1514185717947-d17d5f7a6263",
  pendant: "1755854080290-3288426ee819",
  stripes: "1519849968456-c4918b53e694",
  tangerine: "1570916517188-ab7edf943064",
  flowers: "1604435719097-7f73bfc6304a",
}

export type PhotoName = keyof typeof photos

/**
 * Foto de producto o de ambiente, que llena su caja. Sin `alt` es decorativa: el nombre va al lado.
 * `focus` acerca un punto (x, y de 0 a 1) con `zoom`. Sustitúyela por tus imágenes.
 */
export function Photo({ name, ratio = 4 / 3, focus, zoom = 1, alt = "", className }: { name: PhotoName; alt?: string; ratio?: number; focus?: [number, number]; zoom?: number; className?: string }) {
  const crop = focus ? `&crop=focalpoint&fp-x=${focus[0]}&fp-y=${focus[1]}&fp-z=${zoom}` : ""
  const src = `https://images.unsplash.com/photo-${photos[name]}?auto=format&fit=crop&q=75&w=1200&h=${Math.round(1200 / ratio)}${crop}`
  return <img src={src} alt={alt} loading="lazy" className={cn("size-full bg-muted object-cover", className)} />
}

/** Indica si la pantalla cumple la consulta. Las plantillas de aplicación cambian paneles fijos por paneles que se abren. */
export function useMedia(query: string) {
  const subscribe = React.useCallback((onChange: () => void) => {
    const media = window.matchMedia(query)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [query])
  return React.useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false)
}

/** Barra superior de una aplicación a pantalla completa: título a la izquierda y acciones a la derecha. */
export function TopBar({ title, level = 1, className, children }: { title: React.ReactNode; level?: 1 | 2; className?: string; children?: React.ReactNode }) {
  const Title = level === 1 ? "h1" : "h2"
  return (
    <header className={cn("flex min-h-14 shrink-0 flex-wrap items-center gap-2 border-b px-4 py-2", className)}>
      <Title className="mr-auto flex min-w-0 items-center gap-2 text-base font-bold">{title}</Title>
      {children}
    </header>
  )
}

/** Menú de cuenta que comparten las plantillas. */
export function AccountMenu() {
  return (
    <UserMenu name="Ana García" detail="ana@ejemplo.com" onSignOut={() => {}}>
      <DropdownMenuItem><IconUser aria-hidden />Mi perfil</DropdownMenuItem>
      <DropdownMenuItem><IconSettings aria-hidden />Ajustes</DropdownMenuItem>
    </UserMenu>
  )
}

/** Bloque de una página: título, acción opcional y línea encima desde el segundo. */
export function Section({ title, description, tag, actions, divider, className, children }: { title: string; description?: string; tag?: React.ReactNode; actions?: React.ReactNode; divider?: boolean; className?: string; children: React.ReactNode }) {
  const id = React.useId()
  return (
    <section aria-labelledby={id} className={cn("flex min-w-0 flex-col gap-4", divider && "border-t pt-8", className)}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id={id} className="text-base font-bold">{title}</h2>
            {tag}
          </div>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        {actions}
      </div>
      {children}
    </section>
  )
}

/**
 * Cabecera de aplicación y contenido principal. Cambia los enlaces por los de tu enrutador.
 * @param props.current Texto del enlace de la sección actual.
 */
export function AppShell({ current, wide, children }: { current: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader brand={<Brand />} contentId={contentId} navigation={links.map((l) => ({ ...l, active: l.label === current }))} actions={<AccountMenu />} />
      <main id={contentId} tabIndex={-1} className={cn("mx-auto flex w-full flex-col gap-8 p-4 outline-none md:p-8", wide ? "max-w-7xl" : "max-w-6xl")}>
        {children}
      </main>
    </div>
  )
}
