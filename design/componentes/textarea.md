# Textarea

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2041-2279) · [Código](../../code/manteca-ui/src/components/ui/textarea.tsx) · shadcn: Textarea

Caja de texto largo. Es solo el control. Altura mínima 80, 96 y 112 px.

## Variantes (72)

| Propiedad | Valores |
| --- | --- |
| type (`status`) | default, error, success, warning |
| size | sm, md, lg |
| state | default, hover, focus, filled, disabled, readonly |

- Figma: `placeholder`, `value`. Código: `<textarea>` con `size` y `status`.
- Etiqueta, mensaje y contador: [Field](field.md). Iconos y acciones: [Input Group](input-group.md).

## Uso

- Para texto de varias líneas.
- Para una línea, [Input](input.md).

## Sí y no

| Sí | No |
| --- | --- |
| Da altura según lo esperado. | No impidas pegar texto. |
| Muestra el límite de caracteres. | No lo uses para una línea. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Contenedor | Sí | La caja. |
| Valor o placeholder | No | El texto. |
| Tirador | No | Cambia el alto. |

## Ejemplo

```tsx
import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

<Field>
  <Label>Comentario</Label>
  <Textarea />
</Field>
```

## Comportamiento y accesibilidad

Dentro de un [Field](field.md) se enlaza solo con etiqueta, ayuda y error. Fuera, `<label>` asociado o `aria-label`. `aria-invalid` en error.

## Redimensionado (Figma)

El control sigue el alto (mínimo, el de su tamaño).

## Tokens

`background/form/*`, `text/form/*`, `border/form/*`, `border/radius/lg`, `border/width/1`, anillo de foco `border/width/2`, `space/*`.
