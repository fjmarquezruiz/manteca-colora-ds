# Calendar

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2078-450) · [Código](../../code/manteca-ui/src/components/ui/calendar.tsx) · shadcn: [Calendar](https://ui.shadcn.com/docs/components/calendar)

Selección de una fecha o un intervalo. Basado en `react-day-picker` y `date-fns`, en español y con la semana en lunes. Para un campo de formulario, usa Date Picker.

## Variantes (8)

| Propiedad | Valores |
| --- | --- |
| size | sm, md |
| type | single, range |
| caption (`captionLayout`) | label, dropdown |

Con `captionLayout="dropdown"`, el mes y el año se eligen en dos Native Select sm. El rango va de hace 100 años a dentro de 10; acótalo con `startMonth` y `endMonth`. En sm el mes va abreviado.

Calendar Day (16): size sm/md × state default, hover, focus, selected, today, range, outside, disabled.

## Uso

- Para elegir fechas a la vista.
- En un formulario, [Date Picker](date-picker.md).

## Sí y no

| Sí | No |
| --- | --- |
| Deshabilita los días que no valen. | No lo uses para fechas muy lejanas sin desplegables. |
| Muestra dos meses para intervalos largos. | No marques la selección solo con color. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Cabecera | Sí | Mes y año. |
| Flechas | Sí | Cambian de mes. |
| Días de la semana | Sí | Empiezan en lunes. |
| Días | Sí | Fechas seleccionables. |
| Número de semana | No | Columna opcional. |

## Ejemplo

```tsx
import { Calendar } from "@/components/ui/calendar"

<Calendar mode="single" captionLayout="dropdown" />
```

## Comportamiento y accesibilidad

- Flechas mueven por días y semanas; Av Pág y Re Pág cambian de mes (con Mayús, de año); Enter selecciona. Los días deshabilitados se saltan.
- Deshabilitado: color y tachado. Hoy: borde `border/outline/hover`.
- Si hay varios calendarios en una vista, da a cada uno un nombre con `labels={{ labelNav }}`.
- El día en sm mide 32 px.
- Con `showWeekNumber`, el número de semana usa `text-xs` y `muted-foreground`. En Figma, propiedad booleana `showWeekNumber`.

## Redimensionado (Figma)

Las semanas reparten el ancho disponible.

## Composición

Las flechas son IconButton ghost sm y los desplegables, Native Select sm.

## Tokens

`background/default/layer-01`, `muted`, `primary`, `outline/border`, `ring`, radios y espaciados existentes. Sin tokens nuevos.
