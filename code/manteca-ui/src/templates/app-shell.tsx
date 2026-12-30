import * as React from "react"
import { IconArrowDown, IconArrowUp, IconSettings, IconUser } from "@tabler/icons-react"
import { AppHeader } from "@/components/ui/app-header"
import { Badge } from "@/components/ui/badge"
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
export function Photo({ name, ratio = 4 / 3, focus, zoom = 1, width = 1200, alt = "", className }: { name: PhotoName; alt?: string; ratio?: number; width?: number; focus?: [number, number]; zoom?: number; className?: string }) {
  const crop = focus ? `&crop=focalpoint&fp-x=${focus[0]}&fp-y=${focus[1]}&fp-z=${zoom}` : ""
  const src = `https://images.unsplash.com/photo-${photos[name]}?auto=format&fit=crop&q=75&w=${width}&h=${Math.round(width / ratio)}${crop}`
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

/** Cambio de una cifra frente al periodo anterior. Subir es bueno salvo que `tone` diga otra cosa. */
export function TrendBadge({ value, direction, tone }: { value: string; direction: "up" | "down"; tone?: "success" | "danger" }) {
  const up = direction === "up"
  return (
    <Badge variant={tone ?? (up ? "success" : "danger")}>
      {up ? <IconArrowUp aria-hidden /> : <IconArrowDown aria-hidden />}
      <span className="sr-only">{up ? "Sube" : "Baja"} </span>
      {value}
    </Badge>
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

/**
 * Errores de un formulario a partir de las reglas nativas (`required`, `type`, `pattern`).
 * El mensaje de cada campo va en su `data-error`. `check` devuelve `true` si se puede seguir y, si no, enfoca el primer error.
 */
export function useFormErrors() {
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const check = (form: HTMLFormElement) => {
    const invalid = [...form.querySelectorAll<HTMLInputElement>("input[name], textarea[name]")].filter((field) => !field.validity.valid)
    setErrors(Object.fromEntries(invalid.map((field) => [field.name, field.dataset.error ?? field.validationMessage])))
    invalid[0]?.focus()
    return !invalid.length
  }
  const clear = () => setErrors({})
  return { errors, check, clear }
}

/** Cabecera de una pantalla sin navegación (formularios y compra): la marca y una salida. */
export function MinimalHeader({ children }: { children?: React.ReactNode }) {
  return (
    <header className="flex min-h-14 items-center justify-between gap-4 border-b px-4 py-2 md:px-8">
      <span className="text-sm font-bold"><Brand /></span>
      {children}
    </header>
  )
}

/** Pedido de ejemplo que comparten el pago y la compra por pasos. */
export const cart = [
  { id: "plato", name: "Plato de gres", detail: "22 cm, blanco", price: 18, units: 2, photo: "plate" },
  { id: "taza", name: "Taza del obrador", detail: "300 ml", price: 14, units: 1, photo: "mug" },
  { id: "cuenco", name: "Cuenco para masa", detail: "2 litros", price: 29, units: 1, photo: "bowl" },
] as const

export const euros = (n: number) => n.toLocaleString("es-ES", { style: "currency", currency: "EUR" })

/** Líneas del pedido y sus totales. `units` va por `id` de producto. */
export function OrderSummary({ units, shipping }: { units: Record<string, number>; shipping: number }) {
  const lines = cart.filter((p) => units[p.id] > 0)
  const subtotal = lines.reduce((sum, p) => sum + p.price * units[p.id], 0)
  return (
    <div className="flex flex-col gap-4 text-sm">
      <ul className="flex flex-col gap-3">
        {lines.map((p) => (
          <li key={p.id} className="flex items-center gap-3">
            <span className="size-12 shrink-0 overflow-hidden rounded-sm"><Photo name={p.photo} ratio={1} /></span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-medium">{p.name}</span>
              <span className="text-muted-foreground">{units[p.id]} × {euros(p.price)}</span>
            </span>
            <span className="tabular-nums">{euros(p.price * units[p.id])}</span>
          </li>
        ))}
      </ul>
      <dl className="grid grid-cols-[1fr_auto] gap-y-2 border-t pt-4 tabular-nums">
        <dt className="text-muted-foreground">Subtotal</dt>
        <dd className="text-right">{euros(subtotal)}</dd>
        <dt className="text-muted-foreground">Envío</dt>
        <dd className="text-right">{shipping ? euros(shipping) : "Gratis"}</dd>
        <dt className="text-base font-bold">Total</dt>
        <dd className="text-right text-base font-bold">{euros(subtotal + shipping)}</dd>
      </dl>
    </div>
  )
}
