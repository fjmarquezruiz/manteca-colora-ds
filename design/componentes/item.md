# Item

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2066-397) · [Código](../../code/manteca-ui/src/components/ui/item.tsx) · shadcn: Item

Fila de lista: media, título, descripción y acciones.

## Variantes (30)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, outline, muted |
| size | sm, md |
| state | default, hover, pressed, focus, disabled |

- Figma: `title`, `description`, `showMedia`, `showDescription`, `showActions`, `media`.
- Código: `ItemGroup` (lista), `Item`, `ItemMedia`, `ItemContent`, `ItemTitle`, `ItemDescription`, `ItemActions`.

## Accesibilidad

Fila pulsable con `asChild` sobre `a` o `button`, sin controles dentro. Anillo interior de 2 px.

## Tokens

ghost/\*, layer-03 y 05 (muted), text-01 y text-04, border/default, `border/radius/lg`.
