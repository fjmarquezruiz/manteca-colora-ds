import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuPanelLink, NavigationMenuTrigger } from "@/components/ui/navigation-menu"

export default function Demo() {
  return (
    <div className="min-h-64">
      <NavigationMenu aria-label="Principal">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Productos</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="flex flex-col gap-1">
                <li><NavigationMenuPanelLink href="#analitica" title="Analítica">Informes y métricas de uso.</NavigationMenuPanelLink></li>
                <li><NavigationMenuPanelLink href="#auto" title="Automatización">Flujos sin escribir código.</NavigationMenuPanelLink></li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem><NavigationMenuLink active href="#precios">Precios</NavigationMenuLink></NavigationMenuItem>
          <NavigationMenuItem><NavigationMenuLink href="#blog">Blog</NavigationMenuLink></NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
}
