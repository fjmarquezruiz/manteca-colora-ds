# Field

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2049-251) · [Código](../../code/manteca-ui/src/components/ui/field.tsx) · shadcn: Field

Etiqueta, ayuda, control y mensaje de validación.

## Variantes (16)

| Propiedad | Valores |
| --- | --- |
| type | default, error, success, warning |
| orientation | vertical, horizontal |
| state | default, disabled |

- Figma: el control (Input por defecto) se cambia por Textarea, Input Group o Select; `showCounter` y `counter` (solo vertical).
- Con icono: Field → Input Group.
- Código: `FieldFooter` y `FieldCounter current max` (enlazar con `aria-describedby`).

## Comportamiento y accesibilidad

Orden: etiqueta, ayuda, control, mensaje. Enlazar con `aria-describedby`; `aria-invalid` en error.

`FieldCounter` se lee como "N de M caracteres" y avisa solo al superar el límite.

## Tokens

`text/form/*`, `text/form/helper/*`, `space/*`.

## Pendientes

- En Figma el mensaje se edita en la capa de texto.

## Cambiar el control en Figma

No hay propiedad `control`. Elige `type` y `state` en el Field, selecciona la capa `control`, cambia el componente en el panel derecho (Textarea, Input Group o Select) y ponle el mismo `type` y `state`. Cambiar después el `type` del Field devuelve el control a Input.
