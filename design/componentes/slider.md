# Slider

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2073-79) · [Código](../../code/manteca-ui/src/components/ui/slider.tsx) · shadcn: Slider

Valor aproximado o intervalo dentro de un rango.

## Variantes (16)

| Propiedad | Valores |
| --- | --- |
| type | single, range (dos valores) |
| size | sm (tirador 20, pista 4), md (24, 8) |
| state | default, hover, focus, disabled |

Código: `thumbLabels`, `getValueText`.

## Uso

- Para un valor aproximado dentro de un rango.
- Si importa la cifra exacta, [Number Input](number-input.md).

## Sí y no

| Sí | No |
| --- | --- |
| Muestra el valor elegido. | No lo uses si importa la cifra exacta. |
| Indica mínimo y máximo. | No uses rangos enormes. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Pista | Sí | El rango. |
| Tramo | Sí | Lo seleccionado. |
| Tirador | Sí | Uno o dos. |

## Ejemplo

```tsx
import { Slider } from "@/components/ui/slider"

<Slider defaultValue={[40]} thumbLabels={["Volumen"]} />
```

## Comportamiento y accesibilidad

`slider` con nombre por tirador; flechas, Re/Av Pág, Inicio, Fin. Área táctil 44 px.

## Redimensionado (Figma)

Cada tirador va en una capa «thumb anchor» (restricción Scale) para seguir el extremo del rango.

## Tokens

layer-01, 03, 04, primary, icon/primary/disabled, border/focus.
