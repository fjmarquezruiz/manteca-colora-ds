# Input

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2041-1774) · [Código](../../code/manteca-ui/src/components/ui/input.tsx) · shadcn: Input

Caja de una línea. Es solo el control.

## Variantes (72)

| Propiedad | Valores |
| --- | --- |
| type (`status`) | default, error, success, warning |
| size | sm, md, lg |
| state | default, hover, focus, filled, disabled, readonly |

- Figma: `placeholder`, `value`. Código: `<input>` con `size` y `status`.
- Etiqueta, mensaje y contador: [Field](field.md). Iconos y acciones: [Input Group](input-group.md).

- Texto de 12, 14 y 16 px. En pantallas táctiles (`pointer-coarse`) es de 16 en todos los tamaños para que iOS no haga zoom; vale igual para el resto de campos.

## Uso

- Para texto de una línea.
- Varias líneas, [Textarea](textarea.md). Cantidades, [Number Input](number-input.md). Contraseñas, [Password Input](password-input.md).

## Sí y no

| Sí | No |
| --- | --- |
| Ajusta el ancho al dato esperado. | No uses el placeholder como etiqueta. |
| Usa el `type` correcto en HTML. | No lo uses para varias líneas. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Control | Contenedor con borde. |
| Placeholder o valor | El texto. |

## Ejemplo

```tsx
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<Field>
  <Label>Nombre</Label>
  <Input />
</Field>
```

## Comportamiento y accesibilidad

Dentro de un [Field](field.md) se enlaza solo con etiqueta, ayuda y error. Fuera, `<label>` asociado o `aria-label`. `aria-invalid` en error.

## Tokens

`background/form/*`, `text/form/*`, `border/form/*`, `border/radius/lg`, `border/width/1`, anillo de foco `border/width/2`, `space/*`.
