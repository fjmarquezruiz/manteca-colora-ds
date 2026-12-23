# IconButton

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2016-737) · [Código](../../code/manteca-ui/src/components/ui/button.tsx) · shadcn: Button (icon)

Acción conocida y repetida (cerrar, editar) cuando hay poco espacio.

## Variantes (75)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | primary, secondary, ghost, link, destructive |
| size | sm 32, md 40, lg 48 px (`icon-sm`, `icon-md`, `icon-lg`) |
| state | default, hover, pressed, focus, disabled |
| icon | intercambio de instancia |

## Accesibilidad

- `aria-label` obligatorio.
- [Tooltip](tooltip.md) si el icono no es evidente.
- En móvil, preferir md o lg.

## Tokens

Los mismos que [Button](button.md), con `icon/*` para el icono.
