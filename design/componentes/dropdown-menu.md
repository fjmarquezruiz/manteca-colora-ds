# Dropdown Menu

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2051-196) · [Código](../../code/manteca-ui/src/components/ui/dropdown-menu.tsx) · shadcn: Dropdown Menu

Menú de acciones.

## Variantes (2 (+16 de Menu Item))

| Propiedad | Valores |
| --- | --- |
| size | sm, md |
| Menu Item type | default, destructive |
| Menu Item state | default, hover, focus, disabled |

Las filas del menú llevan texto de 14 px en `sm` y `md`; cambia el alto. El atajo, 12 px.

## Uso

- Para acciones secundarias tras un botón.
- Para elegir un valor de formulario, [Select](select.md).

## Sí y no

| Sí | No |
| --- | --- |
| Ordena las acciones por frecuencia. | No lo uses para elegir un valor de formulario. |
| Deja las destructivas al final y separadas. | No anides más de un submenú. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Panel | Contiene los ítems. |
| Título de grupo | Nombra un bloque. |
| Menu Item | Icono, texto, atajo, check y flecha de submenú opcionales. |
| Separador | Agrupa. |

## Ejemplo

```tsx
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

<DropdownMenu>
  <DropdownMenuTrigger asChild><Button variant="secondary">Acciones</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Duplicar</DropdownMenuItem>
    <DropdownMenuItem variant="destructive">Borrar</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

## Comportamiento y accesibilidad

Ítems de 32 o 40 px (`menu-variants.ts`, compartido con Select). Flechas y Esc. Si no cabe en pantalla, se limita al espacio libre y se desplaza.

Con movimiento reducido no hay animación de entrada ni de salida.

## Opciones con marca

- Figma: `showCheck` en Menu Item.
- Código: `DropdownMenuCheckboxItem` (`checked`, `onCheckedChange`) y `DropdownMenuRadioItem` dentro de `DropdownMenuRadioGroup` (`value`, `onValueChange`, `aria-label`).
- Al elegir se cierra el menú; para evitarlo, `onSelect={(e) => e.preventDefault()}`.

## Submenús

- Figma: `showSubmenu` en Menu Item; con el submenú abierto, el ítem va en `hover`.
- Código: `DropdownMenuSub`, `DropdownMenuSubTrigger` y `DropdownMenuSubContent`. Un solo nivel.
- Flecha derecha abre y flecha izquierda cierra. Por debajo de 480 px se superpone, debajo del ítem que lo abre.

## Redimensionado (Figma)

Opciones y separador llenan el ancho del menú.

## Composición

En Figma, el divisor es una instancia de Separator. En código, el separador de Radix.

## Tokens

`background/default/floating`, `background/ghost/hover`, `text/default/danger`, `shadow/md`.
