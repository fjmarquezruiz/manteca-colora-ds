# Pagination

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2082-156) · [Código](../../code/manteca-ui/src/components/ui/pagination.tsx) · [shadcn](https://ui.shadcn.com/docs/components/pagination)

Paginación controlada: `page`, `pageCount`, `onPageChange`, o `getHref` para enlaces. Siempre cinco huecos desde cinco páginas. En móvil usa `layout="compact"`.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| size | sm (32 px), md (40 px) |
| layout | numbers, compact |

Pagination Item: size × type page, current, previous, next, ellipsis × state default, hover, focus, disabled.

## Accesibilidad

- `nav` con nombre; botones «Página anterior», «Página siguiente», «Página 3».
- Página actual con `aria-current="page"`, borde y peso medium.
- En los extremos las flechas quedan desactivadas y fuera del tabulador.

## Tokens

`ghost-foreground`, `outline-*`, `accent`, `ring`. Sin tokens nuevos.
