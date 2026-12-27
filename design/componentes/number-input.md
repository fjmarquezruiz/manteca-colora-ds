# Number Input

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2072-245) · [Código](../../code/manteca-ui/src/components/ui/number-input.tsx) · shadcn: no tiene

Cantidad con botones de restar y sumar.

## Variantes (15)

| Propiedad | Valores |
| --- | --- |
| size | sm, md, lg |
| state | default, hover, focus, error, disabled |

Figma: `value`. Código: `value`, `onValueChange`, `min`, `max`, `step`, `locale` (es-ES), `allowEmpty`, `name`.

## Uso

- Para cantidades que se suben o bajan.
- Códigos o teléfonos van en [Input](input.md); rangos aproximados, en [Slider](slider.md).

## Sí y no

| Sí | No |
| --- | --- |
| Define mínimo, máximo y paso. | No lo uses para códigos o teléfonos. |
| Usa `allowEmpty` si la cantidad es opcional. | No uses 0 para decir «sin dato». |
| Indica la unidad. | No cambies el valor con la rueda sin foco. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Restar y sumar | Botones cuadrados; se desactivan en el límite. |
| Valor | Editable, centrado, con formato local. |

## Ejemplo

```tsx
import { NumberInput } from "@/components/ui/number-input"

<NumberInput aria-label="Unidades" min={1} max={10} defaultValue={1} />
```

## Comportamiento y accesibilidad

`spinbutton`: flechas, Re/Av Pág (×10), Inicio y Fin. Botones fuera del Tab; se desactivan en el límite y con `readOnly`.

El valor escrito se ajusta al salir. El punto de miles solo cuenta si agrupa de tres en tres: en español, `1.5` es 1,5 y `1.500` es 1500. Lo que no es un número recupera el valor anterior, y también al borrarlo todo, salvo con `allowEmpty`: entonces el valor es `null`. `onChange`, `onBlur` y `onKeyDown` propios se suman a los del componente; `preventDefault()` en `onKeyDown` anula el suyo.

Con `name`, el formulario recibe el número sin formato (`1234.5`), o vacío.

## Composición

Restar y sumar son IconButton ghost `field-*`: 26, 34 y 42 px, a 2 px del borde, con icono de 16, 20 y 24 px.

## Tokens

form/\*, `border/radius/lg`, `icon/xs`. Añadido el icono `plus` (Tabler), que no existía.
