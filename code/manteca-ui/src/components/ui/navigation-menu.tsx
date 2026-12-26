import * as React from "react"
import { NavigationMenu as Nav } from "radix-ui"
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

const item =
  "inline-flex h-10 items-center gap-1 rounded-lg px-3 text-ghost-foreground outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:relative focus-visible:z-10"

/** Navegación principal con paneles. Los paneles se alinean con el inicio del menú. */
export function NavigationMenu({ className, ...props }: React.ComponentProps<typeof Nav.Root>) {
  return <Nav.Root data-slot="navigation-menu" className={cn("relative max-w-full", className)} {...props} />
}
export function NavigationMenuList({ className, ...props }: React.ComponentProps<typeof Nav.List>) {
  return <Nav.List className={cn("flex flex-wrap items-center gap-1", className)} {...props} />
}
export const NavigationMenuItem = Nav.Item

export function NavigationMenuTrigger({ className, children, ...props }: React.ComponentProps<typeof Nav.Trigger>) {
  return (
    <Nav.Trigger className={cn(item, "group data-[state=open]:bg-accent", className)} {...props}>
      {children}
      <IconChevronDown aria-hidden className="size-4 group-data-[state=open]:hidden" />
      <IconChevronUp aria-hidden className="hidden size-4 group-data-[state=open]:block" />
    </Nav.Trigger>
  )
}
export function NavigationMenuContent({ className, ...props }: React.ComponentProps<typeof Nav.Content>) {
  return (
    <Nav.Content
      className={cn(
        "absolute top-full left-0 z-50 mt-1 w-80 max-w-[calc(100vw-2rem)] rounded-lg border bg-popover p-2 text-popover-foreground shadow-md duration-fast ease-enter animate-in fade-in-0 motion-reduce:animate-none!",
        className
      )}
      {...props}
    />
  )
}
/** Enlace de la barra. Con `active` es la página actual. */
export function NavigationMenuLink({ className, ...props }: React.ComponentProps<typeof Nav.Link>) {
  return <Nav.Link className={cn(item, "data-active:bg-accent data-active:font-medium", className)} {...props} />
}
/** Enlace con título y descripción, para dentro de un panel. Con `asChild`, el hijo es el enlace del router, con la descripción dentro. */
export function NavigationMenuPanelLink({ className, title, asChild, children, ...props }: React.ComponentProps<typeof Nav.Link> & {
  /** Título del enlace. */
  title: string
}) {
  const link = asChild ? (children as React.ReactElement<{ children?: React.ReactNode }>) : null
  const description = link ? link.props.children : children
  const content = (
    <>
      <span className="font-medium">{title}</span>
      {description && <span className="text-foreground-subtle">{description}</span>}
    </>
  )
  return (
    <Nav.Link asChild={asChild} className={cn("flex flex-col gap-0.5 rounded-md px-3 py-2 text-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:relative focus-visible:z-10", className)} {...props}>
      {link ? React.cloneElement(link, {}, content) : content}
    </Nav.Link>
  )
}
