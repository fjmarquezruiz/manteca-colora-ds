# Empty

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2069-91) · [Código](../../code/manteca-ui/src/components/ui/empty.tsx) · shadcn: Empty

Estado sin contenido: qué pasa y qué hacer.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, outline |
| size | sm, md |

Figma: `title`, `description`, `showMedia`, `showDescription`, `showActions`, `icon`. Código: `EmptyMedia`, `EmptyHeader`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`.

## Accesibilidad

Título como encabezado (`as`). Icono decorativo. Tras filtrar, anunciar con `role="status"`.

## Tokens

layer-03, border/default, text-01 y 04, `border/radius/xl`.
