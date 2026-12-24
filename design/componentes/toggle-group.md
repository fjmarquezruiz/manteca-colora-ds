# Toggle Group

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2065-339) · [Código](../../code/manteca-ui/src/components/ui/toggle-group.tsx) · shadcn: Toggle Group

Opciones siempre visibles, selección `single` o `multiple` (2 a 5).

## Variantes (24)

| Propiedad | Valores |
| --- | --- |
| orientation | horizontal, vertical |
| type (`variant`) | default, outline |
| size | sm, md, lg |
| state | default, disabled |

Elementos: instancias de Toggle (`selected`, hover, pressed, focus). En `outline` usan `type=joined` de Toggle: comparten borde, de un solo color en todos los estados. Hover y pressed cambian el fondo; el activado añade fondo `background/ghost/pressed` y una barra inferior `border/outline/pressed` (14:1 en claro, 9,5:1 en oscuro).

## Uso

- Para elegir entre pocas opciones a la vista, como alineación o vista.
- Para acciones sin estado, [Button Group](button-group.md).

## Ejemplo

```tsx
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

<ToggleGroup type="single" defaultValue="lista" aria-label="Vista">
  <ToggleGroupItem value="lista">Lista</ToggleGroupItem>
  <ToggleGroupItem value="tablero">Tablero</ToggleGroupItem>
</ToggleGroup>
```

## Comportamiento y accesibilidad

Un solo punto de Tab; flechas, Inicio y Fin; Espacio o Enter. `aria-label` en el grupo.

## Redimensionado (Figma)

En vertical, las opciones llenan el ancho. En horizontal conserva el ancho de su contenido.

## Tokens

Los de Toggle; `space/1` en default.
