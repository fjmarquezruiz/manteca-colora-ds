# Context Menu

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2094-109) · [Código](../../code/manteca-ui/src/components/ui/context-menu.tsx) · shadcn: [Context Menu](https://ui.shadcn.com/docs/components/context-menu)

Menú de clic derecho o pulsación larga. Es un atajo: cada acción debe tener otra vía. Para un botón visible, usa Dropdown Menu.

## Variantes (2)

| Propiedad | Valores |
| --- | --- |
| size | sm, md |

Las filas del menú llevan texto de 14 px en `sm` y `md`; cambia el alto. El atajo, 12 px.

## Uso

- Atajo con clic derecho sobre un elemento.
- Nunca como única vía: las mismas acciones deben estar visibles o en un [Dropdown Menu](dropdown-menu.md).

## Sí y no

| Sí | No |
| --- | --- |
| Repite sus acciones en un sitio visible. | No sea la única vía. |
| Deja las destructivas al final. | No anides más de un submenú. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Área | Zona que abre el menú. |
| Título | Opcional. |
| Item | Icono, texto, atajo, check y flecha de submenú (showSubmenu) opcionales. |
| Separador | Agrupa acciones. |

## Ejemplo

```tsx
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu"

<ContextMenu>
  <ContextMenuTrigger>informe.pdf</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Descargar</ContextMenuItem>
    <ContextMenuItem variant="destructive">Borrar</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

## Comportamiento y accesibilidad

- Con `tabIndex={0}` en el área, Shift + F10 lo abre; flechas, Enter y Escape.
- Si no cabe en pantalla, se limita al espacio libre y se desplaza.
- Como Dropdown Menu, al abrir oculta el resto de la página al lector (axe lo señala como `aria-hidden-focus`, comportamiento de Radix).

## Opciones con marca

- Figma: `showCheck` en Menu Item.
- Código: `ContextMenuCheckboxItem` (`checked`, `onCheckedChange`) y `ContextMenuRadioItem` dentro de `ContextMenuRadioGroup` (`value`, `onValueChange`, `aria-label`).
- Al elegir se cierra el menú; para evitarlo, `onSelect={(e) => e.preventDefault()}`.

## Submenús

- Figma: `showSubmenu` en Menu Item; con el submenú abierto, el ítem va en `hover`.
- Código: `ContextMenuSub`, `ContextMenuSubTrigger` y `ContextMenuSubContent`. Un solo nivel.
- Flecha derecha abre y flecha izquierda cierra. Por debajo de 480 px se superpone, debajo del ítem que lo abre.

## Redimensionado (Figma)

Opciones y separador llenan el ancho del menú.

## Composición

En Figma, el divisor es una instancia de Separator. En código, el separador de Radix.

## Tokens

Los de Dropdown Menu. Sin tokens nuevos.
