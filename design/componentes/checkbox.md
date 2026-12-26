# Checkbox

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2049-1350) · [Código](../../code/manteca-ui/src/components/ui/checkbox.tsx) · shadcn: Checkbox

Selección múltiple o confirmación.

## Variantes (45)

| Propiedad | Valores |
| --- | --- |
| checked | false, true, indeterminate |
| size | sm 16, md 20, lg 24 px |
| state | default, hover, focus, disabled, error |

## Uso

- Para elegir varias opciones o aceptar una condición.
- Si el cambio se aplica al momento, [Switch](switch.md). Si solo vale una opción, [Radio Group](radio-group.md).

## Sí y no

| Sí | No |
| --- | --- |
| Redacta la etiqueta en positivo. | No la uses para un cambio inmediato. |
| Agrupa las opciones con un título. | No dejes la casilla sin etiqueta. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Caja | Sí | Marcada, vacía o parcial. |
| Etiqueta | Sí | Texto de la opción (`Label`). |

## Ejemplo

```tsx
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

<Label>
  <Checkbox />
  Acepto las condiciones
</Label>
```

## Comportamiento y accesibilidad

Espacio para marcar. Desactivado se ve gris en los tres valores, también en indeterminate. En grupos, `fieldset` y `legend`. En código, la etiqueta se compone con `Label`, que deja 8 px (`space/2`) con la caja y sube el texto a `base` en `lg`.

En código, el área táctil mide al menos 24 px de alto y ancho (`size-6` / `h-6` invisible); no cambia el diseño.

## Tokens

`background/primary/*`, `border/form/*`, radio `sm`.

## Pendientes

- En código, `size` por defecto es md.
