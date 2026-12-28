# Choice Card

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2289-665) · [Código](../../code/manteca-ui/src/components/ui/choice-card.tsx) · shadcn: Field (Choice Card)

Tarjeta que es una opción: elegir un plan, un método de pago o unos extras.

## Variantes (40)

| Propiedad | Valores |
| --- | --- |
| type | radio, checkbox |
| size | sm (12), md (16) |
| checked | false, true |
| state | default, hover, focus, disabled, error |

En Figma, `showDescription` muestra u oculta la descripción. En código, `type` es el control que va dentro.

Texto de 12 px en `sm` y 14 en `md`.

## Uso

- Para elegir entre pocas opciones que necesitan explicación.
- Una sola opción: `RadioGroupItem` dentro de [Radio Group](radio-group.md). Varias: [Checkbox](checkbox.md).
- Si la opción cabe en una línea, usa Radio Group o Checkbox sin tarjeta. Para contenido que no se elige, [Card](card.md).

## Sí y no

| Sí | No |
| --- | --- |
| Da a cada opción un título corto. | No pongas enlaces ni botones dentro. |
| Usa el mismo tamaño en todas. | No mezcles radio y checkbox en un grupo. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Tarjeta | Zona pulsable; el borde marca la elegida. |
| Control | Radio o Checkbox. |
| Título | Nombre de la opción. |
| Descripción | Contexto, opcional. |

## Ejemplo

```tsx
import { ChoiceCard, ChoiceCardContent, ChoiceCardDescription, ChoiceCardTitle } from "@/components/ui/choice-card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

<RadioGroup aria-label="Plan" defaultValue="equipo">
  <ChoiceCard>
    <RadioGroupItem value="equipo" />
    <ChoiceCardContent>
      <ChoiceCardTitle>Equipo</ChoiceCardTitle>
      <ChoiceCardDescription>Hasta diez personas.</ChoiceCardDescription>
    </ChoiceCardContent>
  </ChoiceCard>
</RadioGroup>
```

## Comportamiento y accesibilidad

Pulsar en cualquier punto elige la opción. El título y la descripción son el nombre del control. El teclado es el del control: flechas en Radio Group, Espacio en Checkbox. El foco rodea la tarjeta entera. La elegida se distingue por el control marcado y el borde, no solo por el color. El error se pone en el grupo (`aria-invalid`, o `status="error"` en su Field) y su mensaje va fuera de la tarjeta. Si el control o su grupo están `disabled`, la tarjeta se desactiva sola.

## Tokens

`background/default/layer-01`, `border/default/default`, `border/outline/*` (la elegida usa `pressed`), `border/form/error`, radio `lg`, `space/3` y `space/4`.
