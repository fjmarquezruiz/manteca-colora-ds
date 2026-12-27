# Pagination

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2082-156) · [Código](../../code/manteca-ui/src/components/ui/pagination.tsx) · shadcn: [Pagination](https://ui.shadcn.com/docs/components/pagination)

Paginación controlada: `page`, `pageCount`, `onPageChange`, o `getHref` para enlaces. Siempre cinco huecos desde cinco páginas. En móvil usa `layout="compact"`.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| size | sm (32 px), md (40 px) |
| layout | numbers, compact |

Pagination Item: size × type page, current, previous, next, ellipsis × state default, hover, focus, disabled.

Texto de 12 px en `sm` y 14 en `md`.

## Uso

- Para listas largas divididas en páginas.
- Si todo cabe en una, no la muestres.

## Sí y no

| Sí | No |
| --- | --- |
| Mantén la posición de los controles. | No la muestres con una sola página. |
| Usa la compacta en móvil. | No la mezcles con scroll infinito. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Anterior y siguiente | Flechas; desactivadas en los extremos. |
| Página | Número que lleva a esa página. |
| Página actual | Borde y peso medium. |
| Puntos | Páginas omitidas; no se pulsan. |

## Ejemplo

```tsx
import { Pagination } from "@/components/ui/pagination"

<Pagination page={1} pageCount={8} onPageChange={() => {}} />
```

## Comportamiento y accesibilidad

- `nav` con nombre; botones «Página anterior», «Página siguiente», «Página 3».
- Página actual con `aria-current="page"`, borde `border/outline/hover` y peso medium.
- En los extremos las flechas quedan desactivadas y fuera del tabulador.

## Tokens

`ghost-foreground`, `outline-*`, `accent`, `ring`. Sin tokens nuevos.
