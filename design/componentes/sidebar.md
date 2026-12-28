# Sidebar

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2088-234) · [Código](../../code/manteca-ui/src/components/ui/sidebar.tsx) · shadcn: [Sidebar](https://ui.shadcn.com/docs/components/sidebar)

Navegación lateral de una aplicación. Partes: Provider, Sidebar, Header, Content, Group, Item, Submenu, SubItem, Footer, Inset, Trigger. Versión reducida de la de shadcn (un solo nivel de submenú y sin cookie: controla `collapsed` para recordar la preferencia).

## Variantes (2)

| Propiedad | Valores |
| --- | --- |
| collapsed | false (256 px), true (56 px) |

Sidebar Item: collapsed × state default, hover, focus, active. Propiedades `label`, `icon`.

Sidebar Submenu: collapsed × open. Sidebar Sub Item: state default, hover, focus, active; propiedad `label`.

## Uso

- Navegación lateral de una aplicación con varias secciones.
- Con tres o cuatro destinos, [App Header](app-header.md) o [Tabs](tabs.md).

## Sí y no

| Sí | No |
| --- | --- |
| Agrupa los destinos por tema. | No lo uses con tres o cuatro destinos. |
| Marca la página actual. | No dejes iconos sin nombre al plegar. |
| Usa `SidebarSubmenu` para un segundo nivel. | No metas [Tree View](tree-view.md) en la barra: plegada se queda sin iconos. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Cabecera | Marca y botón para plegar. |
| Grupo | Título opcional de un bloque. |
| Elemento | Icono y etiqueta; la página actual en medium. |
| Submenú | Destino con hijos, en un solo nivel. Plegada, el icono abre un menú al lado. |
| Pie | Cuenta o ajustes, opcional. |

## Ejemplo

```tsx
import { IconHome } from "@tabler/icons-react"
import { Sidebar, SidebarContent, SidebarGroup, SidebarInset, SidebarItem, SidebarProvider } from "@/components/ui/sidebar"

<SidebarProvider>
  <Sidebar>
    <SidebarContent>
      <SidebarGroup label="General">
        <SidebarItem href="/" icon={<IconHome aria-hidden />} label="Inicio" active />
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
  <SidebarInset>Contenido</SidebarInset>
</SidebarProvider>
```

## Comportamiento y accesibilidad

- `SidebarContent` usa [Scroll Area](scroll-area.md) con la barra suave, que aparece al desplazar. `aria-label` nombra la zona.
- Ctrl o Cmd + B pliega. Plegada, cada icono conserva su nombre y muestra Tooltip.
- El submenú usa `aria-expanded`; se abre solo si la página actual pasa a estar dentro.
- Página actual con `aria-current="page"`, peso medium y fondo.
- Por debajo de 768 px es un Sheet izquierdo; al cerrar, el foco vuelve a quien lo abrió.

## Redimensionado (Figma)

Las opciones llenan el ancho al expandir.

## Composición

El botón es un IconButton ghost sm: `layout-sidebar` para plegar y `menu-2` para abrir el menú en móvil, como en [App Header](app-header.md).

## Tokens

`layer-02`, `border`, `accent`, `foreground`, `ring`. No necesita tokens propios.
