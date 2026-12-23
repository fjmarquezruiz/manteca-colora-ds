# Chart

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2098-190) · [Código](../../code/manteca-ui/src/components/ui/chart.tsx) · shadcn/Recharts

Barras (comparar) o líneas (evolución). Un eje Y y de una a cinco series; con más, «Otros» o varios gráficos.

## Variantes (10)

type: bar, line × series: 1, 2, 3, 4, 5.

## Accesibilidad

- Flechas recorren los puntos y muestran el tooltip.
- Leyenda con 2 o más series y tabla en «Ver datos»: el color nunca va solo.
- Series validadas para daltonismo (vecinas) y 3:1 en claro y oscuro.

## Redimensionado (Figma)

Sigue ancho y alto. Dentro de `plot`, la capa `area` llega hasta la línea base; rejilla, etiquetas del eje Y y puntos van en capas «anchor» (restricción Scale) para no deformarse.

## Tokens

`chart-1` a `chart-5` (ver tokens.md).
