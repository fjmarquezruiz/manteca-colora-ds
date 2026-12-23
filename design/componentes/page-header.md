# Page Header

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-520) · [Código](../../code/manteca-ui/src/components/ui/page-header.tsx) · shadcn no lo tiene

Primera pieza del contenido: dónde estás, qué es y qué puedes hacer. Una por página. Para la barra de la aplicación, [App Header](app-header.md).

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| type (Figma) | line, tabs. En código, `tabs` es pasar `TabsList` como hijo |
| size | sm (título de 20 px), md (24 px) |

- Partes opcionales: `breadcrumb`, `tag`, `description`, `actions`.
- `as`: `h1` por defecto; `h2` dentro de un panel.

## Comportamiento y accesibilidad

- Un solo `h1` por página.
- Como mucho una acción `primary`. En estrecho, las acciones bajan de línea.
- Con pestañas, `PageHeader` va dentro de `Tabs` y `TabsList` usa `variant="line"`.

## Tokens

`foreground`, `foreground-subtle`, `border` y los de Breadcrumb, Badge, Button y Tabs. Sin tokens nuevos.
