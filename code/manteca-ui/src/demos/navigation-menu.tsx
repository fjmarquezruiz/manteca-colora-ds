import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuPanelLink, NavigationMenuTrigger } from "@/components/ui/navigation-menu"
import { Playground } from "@/docs/playground"

function Examples() {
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

export default function Demo() {
  return (
    <>
      <Playground
        name="NavigationMenuLink"
        fixed='href="#ejemplo"'
        controls={{ active: false, children: "Precios" }}
        render={(args) => (
        <NavigationMenu aria-label="Navegación de ejemplo"><NavigationMenuList><NavigationMenuItem><NavigationMenuLink href="#ejemplo" {...args} /></NavigationMenuItem></NavigationMenuList></NavigationMenu>
        )}
      />
      <Examples />
    </>
  )
}
