import * as React from "react"
import { IconSettings, IconUser } from "@tabler/icons-react"
import { AppHeader } from "@/components/ui/app-header"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { UserMenu } from "@/components/ui/user-menu"

const contentId = "contenido-plantilla"

const links = [
  { label: "Inicio", href: "?t=dashboard" },
  { label: "Pedidos", href: "?t=table-filter" },
  { label: "Ajustes", href: "?t=settings" },
]

/** Menú de cuenta que comparten las plantillas. */
export function AccountMenu() {
  return (
    <UserMenu name="Ana García" detail="ana@ejemplo.com" onSignOut={() => {}}>
      <DropdownMenuItem><IconUser aria-hidden />Mi perfil</DropdownMenuItem>
      <DropdownMenuItem><IconSettings aria-hidden />Ajustes</DropdownMenuItem>
    </UserMenu>
  )
}

/**
 * Cabecera de aplicación y contenido principal. Cambia los enlaces por los de tu enrutador.
 * @param props.current Texto del enlace de la sección actual.
 */
export function AppShell({ current, children }: { current: string; children: React.ReactNode }) {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader brand="Manteca" contentId={contentId} navigation={links.map((l) => ({ ...l, active: l.label === current }))} actions={<AccountMenu />} />
      <main id={contentId} tabIndex={-1} className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-4 outline-none md:p-8">
        {children}
      </main>
    </div>
  )
}
