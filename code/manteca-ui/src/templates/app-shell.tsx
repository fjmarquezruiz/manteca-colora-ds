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

const shapes = {
  bowl: (
    <>
      <path className="fill-brand" d="M50 62h60a30 26 0 0 1-60 0Z" />
      <rect className="fill-foreground" x="68" y="88" width="24" height="4" rx="2" />
    </>
  ),
  vase: (
    <>
      <path className="fill-foreground" d="M72 28h16v14c14 8 20 20 20 30 0 14-12 20-28 20s-28-6-28-20c0-10 6-22 20-30Z" />
      <rect className="fill-brand" x="69" y="24" width="22" height="6" rx="3" />
    </>
  ),
  cup: (
    <>
      <rect className="fill-muted-foreground" x="58" y="52" width="38" height="40" rx="8" />
      <path className="fill-none stroke-muted-foreground" strokeWidth="6" d="M96 62h4a10 10 0 0 1 0 20h-4" />
    </>
  ),
  plate: (
    <>
      <ellipse className="fill-foreground" cx="80" cy="84" rx="46" ry="8" />
      <circle className="fill-brand" cx="80" cy="56" r="14" />
    </>
  ),
}

/** Dibujo de una pieza, en lugar de la foto del producto. Sustitúyelo por tus imágenes. */
export function Piece({ shape, className }: { shape: keyof typeof shapes; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 160 120" className={cn("size-full bg-muted", className)}>
      {shapes[shape]}
    </svg>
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
