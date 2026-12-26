"use client"

import * as React from "react"
import { IconMenu2 } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuPanelLink, NavigationMenuTrigger } from "@/components/ui/navigation-menu"
import { Sheet, SheetBody, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

type NavLink = { label: string; href: string; active?: boolean; description?: string }
/** Un enlace, o un panel con enlaces si lleva `items`. */
export type AppHeaderNavItem = NavLink | { label: string; items: NavLink[] }

export interface AppHeaderProps extends React.ComponentProps<"header"> {
  /** Logotipo o nombre, con enlace al inicio. */
  brand: React.ReactNode
  /** Enlaces principales; con `items` abren un panel. */
  navigation?: AppHeaderNavItem[]
  /** Enlace del router, p. ej. `Link` de Next.js. */
  linkComponent?: React.ElementType
  /** Un Search Field. En estrecho pasa al menú. */
  search?: React.ReactNode
  /** IconButton, NotificationCenter y UserMenu. Se ven siempre: como mucho tres. */
  actions?: React.ReactNode
  /** `id` del contenido principal, para el enlace «Saltar al contenido». */
  contentId?: string
}

const row = "flex min-h-10 items-center rounded-lg px-3 text-base outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:relative focus-visible:z-10 aria-[current=page]:bg-accent aria-[current=page]:font-medium"

/** Cabecera de la aplicación, fija arriba. Por debajo de `lg`, la navegación y la búsqueda pasan a un Sheet. */
export function AppHeader({ className, brand, navigation = [], linkComponent: A = "a", search, actions, contentId, ...props }: AppHeaderProps) {
  const [open, setOpen] = React.useState(false)
  const mobileLink = (link: NavLink) => (
    <li key={link.href}>
      <A href={link.href} aria-current={link.active ? "page" : undefined} className={row} onClick={() => setOpen(false)}>{link.label}</A>
    </li>
  )
  return (
    <header data-slot="app-header" className={cn("sticky top-0 z-40 flex h-14 w-full min-w-0 items-center gap-2 border-b bg-background px-4 lg:gap-4", className)} {...props}>
      {contentId && (
        <a href={`#${contentId}`} className="sr-only rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground outline-none focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:px-3 focus:py-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Saltar al contenido
        </a>
      )}
      {(navigation.length > 0 || search) && (
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon-md" aria-label="Abrir menú" className="-ml-2 lg:hidden"><IconMenu2 aria-hidden /></Button>
          </SheetTrigger>
          <SheetContent side="left" aria-describedby={undefined} className="w-80">
            <SheetTitle>Menú</SheetTitle>
            {search}
            <SheetBody>
              <nav aria-label="Principal">
                <ul className="flex flex-col gap-1">
                  {navigation.map((item) =>
                    "items" in item ? (
                      <li key={item.label} className="flex flex-col gap-1 py-2">
                        <span className="px-3 text-sm text-foreground-subtle">{item.label}</span>
                        <ul aria-label={item.label} className="flex flex-col gap-1">{item.items.map(mobileLink)}</ul>
                      </li>
                    ) : (
                      mobileLink(item)
                    )
                  )}
                </ul>
              </nav>
            </SheetBody>
          </SheetContent>
        </Sheet>
      )}
      <div className="flex min-w-0 shrink items-center truncate font-medium">{brand}</div>
      {navigation.length > 0 && (
        <NavigationMenu aria-label="Principal" className="hidden lg:block">
          <NavigationMenuList className="flex-nowrap">
            {navigation.map((item) => (
              <NavigationMenuItem key={item.label}>
                {"items" in item ? (
                  <>
                    <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="flex flex-col gap-1">
                        {item.items.map((link) => (
                          <li key={link.href}>
                            <NavigationMenuPanelLink asChild active={link.active} title={link.label}><A href={link.href}>{link.description}</A></NavigationMenuPanelLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink asChild active={item.active}><A href={item.href}>{item.label}</A></NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      )}
      <div className="ml-auto flex min-w-0 shrink-0 items-center gap-1">
        {search && <div className="mr-1 hidden w-64 lg:block">{search}</div>}
        {actions}
      </div>
    </header>
  )
}
