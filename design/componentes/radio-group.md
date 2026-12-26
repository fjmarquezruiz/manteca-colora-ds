# Radio Group

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2049-1714) · [Código](../../code/manteca-ui/src/components/ui/radio-group.tsx) · shadcn: Radio Group

Elegir una opción entre pocas.

## Variantes (30)

| Propiedad | Valores |
| --- | --- |
| checked | false, true |
| size | sm 16, md 20, lg 24 px |
| state | default, hover, focus, disabled, error |

## Uso

- Para elegir una sola opción entre pocas, todas a la vista.
- Con muchas, [Select](select.md).

## Sí y no

| Sí | No |
| --- | --- |
| Ordena las opciones con lógica. | No la uses con muchas opciones. |
| Deja una marcada si hay un valor habitual. | No permitas marcar dos. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Grupo | Sí | Con nombre. |
| Círculo | Sí | `RadioGroupItem`. |
| Etiqueta | Sí | `Label`. |

## Ejemplo

```tsx
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

<RadioGroup defaultValue="mensual" aria-label="Pago">
  <Label>
    <RadioGroupItem value="mensual" />
    Mensual
  </Label>
</RadioGroup>
```

## Comportamiento y accesibilidad

Sets «Radio Group Item» y «Radio Group» (`size` sm, md, lg). En código, `size` en `RadioGroup` llega a todas las opciones. `Label` deja 8 px (`space/2`) con el círculo. Flechas para mover; el grupo necesita nombre.

En código, el área táctil mide al menos 24 px de alto y ancho (`size-6` / `h-6` invisible); no cambia el diseño.

## Tokens

`background/primary/*`, `border/form/*`, radio `full`.
