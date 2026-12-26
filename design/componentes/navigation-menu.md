# Navigation Menu

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2084-110) · [Código](../../code/manteca-ui/src/components/ui/navigation-menu.tsx) · shadcn: [Navigation Menu](https://ui.shadcn.com/docs/components/navigation-menu)

Navegación principal de un sitio. Partes: Trigger, Content, Link y PanelLink. En móvil con muchos elementos, usa Sheet.

## Variantes (2)

| Propiedad | Valores |
| --- | --- |
| state | closed, open |

Item: type trigger, link × state default, hover, focus, open o active. Link de panel: state default, hover, focus.

`NavigationMenuLink` y `NavigationMenuPanelLink` admiten `asChild` para el enlace del router; en el segundo, el hijo es la descripción.

## Uso

- Navegación principal de un sitio, con paneles de enlaces.
- Navegación lateral de una aplicación, [Sidebar](sidebar.md).

## Sí y no

| Sí | No |
| --- | --- |
| Limita los destinos principales. | No lo uses para acciones. |
| Marca la página actual. | No abras paneles solo al pasar el ratón. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Lista | Sí | Elementos. |
| Disparador | No | Abre un panel. |
| Enlace | Sí | Destino. |
| Panel | No | Enlaces con descripción. |

## Ejemplo

```tsx
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu"

<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuLink href="/precios">Precios</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
```

## Comportamiento y accesibilidad

- Enter o Espacio abren; Tab entra en el panel; Escape cierra y devuelve el foco; flechas entre elementos.
- La página actual lleva `aria-current="page"` y peso medium.
- Limitación conocida: con el panel abierto, axe marca `aria-hidden-focus` en el elemento auxiliar que Radix usa para ordenar el foco.

## Redimensionado (Figma)

Barra, panel y enlaces llenan el ancho.

## Tokens

`ghost-foreground`, `accent`, `popover`, `border`, `ring`, `shadow-md`. Sin tokens nuevos.
