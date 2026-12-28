import * as React from "react"
import { IconShoppingBag } from "@tabler/icons-react"
import { AppHeader } from "@/components/ui/app-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu"
import { SearchField } from "@/components/ui/search-field"
import { AccountMenu, Brand, contentId } from "./app-shell"
import { alignedHeader, ContentSlot } from "./page-parts"

const categories = ["Novedades", "Vajilla", "Jarrones", "Textil", "Iluminación", "Regalos", "Talleres"]

/** Plantilla de cabecera de tienda: búsqueda, cesta, cuenta y una fila de categorías. */
export default function HeaderStoreTemplate() {
  const [current, setCurrent] = React.useState(categories[0])
  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader
        className={`${alignedHeader} border-b-0`}
        brand={<Brand />}
        contentId={contentId}
        search={<SearchField size="sm" aria-label="Buscar en la tienda" placeholder="Buscar piezas…" />}
        actions={
          <>
            <Button variant="ghost" size="icon-md" className="relative" aria-label="Cesta, 2 artículos">
              <IconShoppingBag aria-hidden />
              <Badge aria-hidden className="absolute top-0 left-1/2 h-4 min-w-4 px-1 ring-2 ring-background">2</Badge>
            </Button>
            <AccountMenu />
          </>
        }
      />
      {/* En estrecho las categorías no se esconden: la fila se desplaza. py-1 deja sitio al anillo de foco. */}
      <div className="border-b">
        <NavigationMenu aria-label="Categorías" className="mx-auto w-full max-w-6xl px-1 md:px-5 [&>div]:overflow-x-auto">
          <NavigationMenuList className="w-max flex-nowrap p-1 text-sm">
            {categories.map((c) => (
              <NavigationMenuItem key={c}>
                <NavigationMenuLink href={`#${c.toLowerCase()}`} active={current === c} onClick={() => setCurrent(c)}>{c}</NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
      <ContentSlot title={current} />
    </div>
  )
}
