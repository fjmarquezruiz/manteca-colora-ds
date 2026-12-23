# Button

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2016-452) · [Código](../../code/manteca-ui/src/components/ui/button.tsx) · shadcn: Button

Dispara una acción. Etiquetas cortas que empiecen por verbo.

## Variantes (75)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | primary, secondary, ghost, link, destructive |
| size | sm 32, md 40, lg 48 px |
| state | default, hover, pressed, focus, disabled |

- Figma: `label`, `showIconLeft`, `showIconRight`, `iconLeft`, `iconRight`.
- Código: `default` y `outline` son alias de `primary` y `secondary`. Admite `asChild`.
- Texto `sm/bold`, `base/bold`, `lg/bold`. Iconos de 16, 20 y 24 px.

## Uso

- Un solo `primary` por vista.
- `destructive` solo para acciones que eliminan o no se pueden deshacer.

## Tokens

`primary`: primary/*. `secondary`: outline/*. `ghost`: ghost/*. `link`: brand link/*. `destructive`: danger/*. Radio `border/radius/lg`. Foco: `border/focus`, trazo interior de 2 px.
