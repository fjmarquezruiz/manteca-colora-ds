import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuPanelLink, NavigationMenuTrigger } from "@/components/ui/navigation-menu"
import { Example } from "@/docs/example"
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
        name="NavigationMenu"
        controls={{ item: { options: ["link", "panel"], value: "link" }, active: false, label: "Precios" }}
        code={({ item, active, label }) => {
          const current = active ? " active" : ""
          const inner = item === "link"
            ? `<NavigationMenuLink href="/precios"${current}>${label}</NavigationMenuLink>`
            : `<NavigationMenuTrigger>${label}</NavigationMenuTrigger>\n      <NavigationMenuContent>\n        <NavigationMenuPanelLink href="/planes" title="Planes"${current}>Compara lo que incluye cada uno.</NavigationMenuPanelLink>\n      </NavigationMenuContent>`
          return `<NavigationMenu aria-label="Principal">\n  <NavigationMenuList>\n    <NavigationMenuItem>\n      ${inner}\n    </NavigationMenuItem>\n  </NavigationMenuList>\n</NavigationMenu>`
        }}
        render={({ item, active, label }) => (
        <NavigationMenu aria-label="Navegación de ejemplo">
          <NavigationMenuList>
            <NavigationMenuItem>
              {item === "link" ? (
                <NavigationMenuLink href="#ejemplo" active={active}>{label}</NavigationMenuLink>
              ) : (
                <><NavigationMenuTrigger>{label}</NavigationMenuTrigger><NavigationMenuContent><NavigationMenuPanelLink href="#planes" title="Planes" active={active}>Compara lo que incluye cada uno.</NavigationMenuPanelLink></NavigationMenuContent></>
              )}
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        )}
      />
      <Example title="Con panel y enlaces"><Examples /></Example>
    </>
  )
}
