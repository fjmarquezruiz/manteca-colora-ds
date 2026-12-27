# Menubar

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2095-65) · [Código](../../code/manteca-ui/src/components/ui/menubar.tsx) · shadcn: [Menubar](https://ui.shadcn.com/docs/components/menubar)

Barra de menús de una aplicación de escritorio. Para navegar, Navigation Menu; para un solo menú, Dropdown Menu. No está adaptada a pantallas estrechas.

## Variantes (6)

| Propiedad | Valores |
| --- | --- |
| state | closed, open |
| size | sm (32 px), md (40 px), lg (48 px) |

Menubar Trigger: size × default, hover, focus, open. En código, `size` en `Menubar`; por defecto `sm`. Con `md` y `lg`, los ítems del menú pasan a `md`.

Las filas del menú llevan texto de 14 px en `sm` y `md`; cambia el alto. El atajo, 12 px.

Texto de los triggers: 12 / 14 / 16 px en `sm` / `md` / `lg`.

## Uso

- Barra de menús de una aplicación de escritorio, como un editor.
- Para navegar por un sitio, [Navigation Menu](navigation-menu.md).

## Sí y no

| Sí | No |
| --- | --- |
| Agrupa como en una aplicación de escritorio. | No la uses para navegar por un sitio. |
| Muestra los atajos. | No la uses en móvil. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Barra | Contiene los menús. |
| Disparador | Nombre del menú. |
| Menú | Los mismos ítems que Dropdown Menu, con check y submenús. |

## Ejemplo

```tsx
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/ui/menubar"

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>Archivo</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>Nuevo</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

## Comportamiento y accesibilidad

- Una sola parada de Tab; flechas entre menús, abajo abre, Escape devuelve el foco.
- Si no cabe en pantalla, se limita al espacio libre y se desplaza.

## Opciones con marca

- Figma: `showCheck` en Menu Item.
- Código: `MenubarCheckboxItem` (`checked`, `onCheckedChange`) y `MenubarRadioItem` dentro de `MenubarRadioGroup` (`value`, `onValueChange`, `aria-label`).
- Al elegir se cierra el menú; para evitarlo, `onSelect={(e) => e.preventDefault()}`.

## Submenús

- Figma: `showSubmenu` en Menu Item; con el submenú abierto, el ítem va en `hover`.
- Código: `MenubarSub`, `MenubarSubTrigger` y `MenubarSubContent`. Un solo nivel.
- Flecha derecha abre y flecha izquierda cierra. Por debajo de 480 px se superpone, debajo del ítem que lo abre.

## Redimensionado (Figma)

La barra llena el ancho.

## Tokens

`background` (barra), `popover` (menús), `border`, `accent`, `ghost-foreground`, `ring`. Sin tokens nuevos.
