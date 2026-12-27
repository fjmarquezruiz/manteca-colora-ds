# Chart

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2098-190) · [Código](../../code/manteca-ui/src/components/ui/chart.tsx) · shadcn: Chart (Recharts)

Barras (comparar; horizontales si los nombres son largos), líneas (evolución), y sectores o dónut (reparto de un total). Un eje y de una a cinco series o sectores; con más, «Otros» o varios gráficos.

## Variantes (23)

type: bar, line, bar-horizontal × series: 1, 2, 3, 4, 5. type: pie, donut × series: 2, 3, 4, 5.

En `pie` y `donut`, cada fila de `data` es un sector y solo se usa la primera serie (`series` en Figma es el número de sectores). Con más de cinco filas, se muestran las cuatro primeras y «Otros»; la tabla conserva todas las filas. La leyenda lleva el porcentaje y el dónut, el total en el centro.

## Uso

- Para comparar cifras o ver su evolución.
- Para una sola cifra, [Stat Card](stat-card.md). Para valores exactos, [Table](table.md).

## Sí y no

| Sí | No |
| --- | --- |
| Titula diciendo qué se mide y en qué unidad. | No uses más de cinco series. |
| Ofrece los datos en tabla. | No distingas series solo por el color. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Título | Opcional, con `showLabel`: enseña `label`. No lo actives dentro de una Card que ya lo diga. |
| Ejes y rejilla | Barras y líneas: discretos, para leer valores. Sectores y dónut no los llevan. |
| Marcas | Barras con 2 px de separación, líneas de 2 px y sectores separados 2 px. El dónut muestra el total en el centro. |
| Leyenda | Con dos o más series. En sectores y dónut siempre, con el porcentaje. |
| Tabla | En código, «Ver datos» muestra los mismos valores. |

## Ejemplo

```tsx
import { Chart } from "@/components/ui/chart"

<Chart
  label="Ventas por mes"
  category="mes"
  series={[{ key: "ventas", label: "Ventas" }]}
  data={[{ mes: "Ene", ventas: 120 }, { mes: "Feb", ventas: 180 }]}
/>
```

## Comportamiento y accesibilidad

Ejes, ayuda, tabla y total usan formato español con separador de miles. Para otra unidad, `format={(n) => …}`, p. ej. con moneda.

- Las series entran en 300 ms (`slow`); sin animación con movimiento reducido.
- Flechas recorren los puntos y muestran el tooltip.
- Leyenda con 2 o más series y tabla en «Ver datos»: el color nunca va solo.
- Series validadas para daltonismo (vecinas) y 3:1 en claro y oscuro.

## Redimensionado (Figma)

Sigue ancho y alto; en pie y donut el círculo mantiene su tamaño y se centra. Dentro de `plot`, la capa `area` llega hasta la línea base; rejilla, etiquetas del eje Y y puntos van en capas «anchor» (restricción Scale) para no deformarse.

En el set, `showLabel` y `label` ponen el título y `showData` enseña el texto «Ver datos».

## Tokens

`chart-1` a `chart-5` (ver tokens.md). Los sectores se separan con 2 px de `background`.
