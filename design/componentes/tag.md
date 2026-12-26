# Tag

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2030-1441) · [Código](../../code/manteca-ui/src/components/ui/badge.tsx) · shadcn: Badge

Comunica estado, categoría o atributo. No sustituye a un botón.

## Variantes (72)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | primary, secondary, outline, brand, brand-secondary, success, warning, info, danger |
| size | sm 20 px (`xs/regular`, icono 14), md 24 px (`sm/regular`, icono 16) |
| state | default, hover, focus, disabled |

- Figma: `label`, `showIconLeft`, `showIconRight`, `iconLeft`, `iconRight`.
- Eliminable: en Figma, icono `x` en `iconRight`; en código, `onRemove` y `removeLabel` (p. ej. «Quitar React»).

## Uso

- Para estado, categoría o atributo. No sustituye a un botón.
- Una o dos palabras y, como máximo, tres juntos.

## Sí y no

| Sí | No |
| --- | --- |
| Usa una o dos palabras, sin puntuación. | No lo uses como botón. |
| Acompaña el color con texto. | No pongas más de tres juntos. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Contenedor | Forma de píldora. |
| Icono izquierdo | Opcional. |
| Label | Una o dos palabras. |
| Icono derecho | Opcional. |

## Ejemplo

```tsx
import { Badge } from "@/components/ui/badge"

<Badge variant="success">Publicado</Badge>
```

## Comportamiento y accesibilidad

- hover, focus y disabled solo si es interactivo (enlace, filtro o eliminable); entonces necesita un área táctil suficiente en móvil.
- `brand` (Untada, texto oscuro) y `brand-secondary` (azul, texto claro) son de identidad, no de estado.
- No depender solo del color. Una o dos palabras, máximo tres tags juntos.

## Tokens

primary, brand, brand-secondary, danger: `background/*` y `text/*`. secondary: `layer-04` (hover `layer-05`). outline: `outline/*`. success, warning, info: `background/*/default` y `hover`. Radio `full`.
