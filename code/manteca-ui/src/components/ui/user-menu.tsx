import * as React from "react"
import { IconChevronDown, IconLogout } from "@tabler/icons-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { cn } from "@/lib/utils"

/** Iniciales de la primera y la última palabra: «Ana García» da «AG». */
const initials = (name: string) => {
  const words = name.trim().split(/\s+/)
  return [words[0], words.length > 1 ? words.at(-1) : ""].map((w) => w?.[0] ?? "").join("").toUpperCase()
}

export interface UserMenuProps extends Omit<React.ComponentProps<"button">, "name"> {
  /** Nombre de la persona. */
  name: string
  /** Correo, cargo o equipo. */
  detail?: string
  /** Foto; sin ella, las iniciales. */
  image?: string
  /** `avatar` para una cabecera; `full` añade nombre y detalle, para el pie de Sidebar. */
  variant?: "avatar" | "full"
  /** Con él aparece «Cerrar sesión». */
  onSignOut?: () => void
  /** Opciones del menú: `DropdownMenuItem` con icono. */
  children?: React.ReactNode
}

/** Cuenta de la persona: quién es, sus ajustes y cerrar sesión. */
export function UserMenu({ name, detail, image, variant = "avatar", onSignOut, children, className, ...props }: UserMenuProps) {
  const full = variant === "full"
  const avatar = (
    <Avatar size="sm">
      {image && <AvatarImage src={image} alt="" />}
      <AvatarFallback>{initials(name)}</AvatarFallback>
    </Avatar>
  )
  const person = (
    <>
      <ItemMedia aria-hidden>{avatar}</ItemMedia>
      <ItemContent>
        <ItemTitle className="truncate">{name}</ItemTitle>
        {detail && <ItemDescription className="truncate">{detail}</ItemDescription>}
      </ItemContent>
    </>
  )
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {full ? (
          <Item asChild size="sm" className={cn("gap-2 px-2 text-sm data-[state=open]:bg-accent data-[state=open]:active:bg-accent-pressed", className)}>
            <button type="button" data-slot="user-menu" {...props}>
              {person}
              <IconChevronDown aria-hidden className="size-4 shrink-0" />
            </button>
          </Item>
        ) : (
          <button type="button" data-slot="user-menu" className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-full outline-none hover:bg-accent active:bg-accent-pressed focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-[state=open]:bg-accent data-[state=open]:active:bg-accent-pressed", className)} {...props}>
            <span aria-hidden className="flex">{avatar}</span>
            <span className="sr-only">Cuenta de {name}</span>
          </button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align={full ? "start" : "end"} className="w-64">
        {!full && (
          <>
            <Item size="sm" className="gap-2 px-2 text-sm">{person}</Item>
            <DropdownMenuSeparator />
          </>
        )}
        {children}
        {onSignOut && (
          <>
            {children && <DropdownMenuSeparator />}
            <DropdownMenuItem onSelect={onSignOut}><IconLogout aria-hidden />Cerrar sesión</DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
