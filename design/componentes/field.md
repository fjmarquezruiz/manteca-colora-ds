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
- Código: `status`, `disabled` y `orientation` en `Field`; `FieldFooter` y `FieldCounter current max`.

## Uso

- Envuelve cualquier control que lleve etiqueta, ayuda o mensaje.
- En una fila de ajustes, [Settings Row](settings-row.md).

## Sí y no

| Sí | No |
| --- | --- |
| Pon la ayuda antes del control. | No muestres errores mientras se escribe la primera vez. |
| Un control por Field. | No sustituyas la etiqueta por el placeholder. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Label | Nombra el control. |
| Descripción | Cómo rellenar el dato. |
| Control | Input por defecto; se puede cambiar por Textarea, Input Group o Select. |
| Mensaje de validación | Error, éxito o aviso. |
| Contador | Opcional. |

## Ejemplo

```tsx
import { Field, FieldDescription, FieldMessage } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<Field>
  <Label>Correo</Label>
  <FieldDescription>Lo usaremos para avisarte</FieldDescription>
  <Input type="email" />
  <FieldMessage>Escribe un correo válido</FieldMessage>
</Field>
```

## Comportamiento y accesibilidad

Orden: etiqueta, ayuda, control, mensaje.

Las piezas se enlazan solas, sin escribir `id`.

- La etiqueta nombra al control; ayuda, mensaje y contador van en `aria-describedby`.
- `status` y `disabled` del Field llegan al control. Un `FieldMessage` también le pasa su estado (`error` por defecto).
- Funciona con todos los controles del sistema. Lo que se escriba en el control tiene prioridad.
- Un control por Field: si hay varios, solo se enlaza el primero. En un Slider de dos valores, usa `thumbLabels`.
- En un control propio, usa `useFieldControl` de `field-context.ts`.

Con `disabled`, ayuda, mensaje y contador usan `text/form/helper/disabled`.

`FieldCounter` se lee como "N de M caracteres" y avisa solo al superar el límite.

## Cambiar el control en Figma

No hay propiedad `control`. Elige `type` y `state` en el Field, selecciona la capa `control`, cambia el componente en el panel derecho (Textarea, Input Group o Select) y ponle el mismo `type` y `state`. Cambiar después el `type` del Field devuelve el control a Input.

## Tokens

`text/form/*`, `text/form/helper/*`, `space/*`.

## Pendientes

- En Figma el mensaje se edita en la capa de texto.
