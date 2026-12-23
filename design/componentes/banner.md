# Banner

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2070-83) · [Código](../../code/manteca-ui/src/components/ui/banner.tsx) · sin equivalente en shadcn

Aviso global a todo el ancho. Para una zona, Alert; breve y temporal, Toast.

## Variantes (10)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, info, success, warning, danger |
| size | sm, md |

Figma: `message`, `actionLabel`, `showIcon`, `showAction`, `dismissible`. Código: `action` (usa `bannerActionClass`), `onDismiss`, `dismissLabel`, `showIcon`.

## Accesibilidad

`region` con nombre; danger es `alert`. Anillo del color del texto. Cerrar 32 px.

## Composición

Cerrar es un IconButton ghost sm, con el color del texto en código.

## Tokens

info/success/warning/danger (background, hover, text, icon), layer-03.
