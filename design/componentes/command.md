# Command

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2076-110) · [Código](../../code/manteca-ui/src/components/ui/command.tsx) · shadcn: Command (librería `cmdk`)

Paleta de comandos con búsqueda, en línea o en `CommandDialog`.

## Variantes

| Set | Propiedad | Valores |
| --- | --- | --- |
| Command (6) | size | sm, md |
| | state | results, empty, focus |
| Command Item (6) | size | sm, md |
| | state | default, selected, disabled |

## Accesibilidad

combobox + listbox; flechas, Enter, Escape. `label` obligatorio. `CommandDialog` devuelve el foco a quien lo abrió. Con foco, la línea bajo la búsqueda pasa a `ring` (`border/form/focus`).

## Composición

En Figma, los divisores son instancias de Separator. En código, el separador de cmdk.

## Tokens

`background/default/floating`, border/default, border/form/focus, ghost/hover, shadow/md, `border/radius/lg` y `md`.
