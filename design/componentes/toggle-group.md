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

Elementos: instancias de Toggle (`selected`, hover, pressed, focus). En `outline` comparten borde, de un solo color en todos los estados. La opción activada va con relleno `background/primary/*` y texto `text/primary/*` en los dos tipos. En Figma son Toggle `type=grouped` (default) y `type=joined` (outline).

## Uso

- Para elegir entre pocas opciones a la vista, como alineación o vista.
- Para acciones sin estado, [Button Group](button-group.md).

## Sí y no

| Sí | No |
| --- | --- |
| Usa de 2 a 5 opciones. | No lo uses para ejecutar acciones. |
| Usa solo iconos o solo texto. | No dejes iconos sin nombre. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Grupo | outline une los elementos, con un solo color de borde; default los separa con `space/1`. En los dos, la opción activada va con relleno primary. |
| Elemento | Instancia de Toggle. selected indica la opción activa. |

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
