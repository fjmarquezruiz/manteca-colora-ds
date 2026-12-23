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

## Accesibilidad

`slider` con nombre por tirador; flechas, Re/Av Pág, Inicio, Fin. Área táctil 44 px.

## Redimensionado (Figma)

Cada tirador va en una capa «thumb anchor» (restricción Scale) para seguir el extremo del rango.

## Tokens

layer-01, 03, 04, primary, icon/primary/disabled, border/focus.
