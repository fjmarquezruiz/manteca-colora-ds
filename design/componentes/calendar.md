# Calendar

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2078-450) · [Código](../../code/manteca-ui/src/components/ui/calendar.tsx) · [shadcn](https://ui.shadcn.com/docs/components/calendar)

Selección de una fecha o un intervalo. Basado en `react-day-picker` y `date-fns`, en español y con la semana en lunes. Para un campo de formulario, usa Date Picker.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| size | sm, md |
| type | single, range |

Calendar Day (16): size sm/md × state default, hover, focus, selected, today, range, outside, disabled.

## Accesibilidad

- Flechas mueven por días y semanas; Av Pág y Re Pág cambian de mes; Enter selecciona. Los días deshabilitados se saltan.
- Deshabilitado: color y tachado. Hoy: borde.
- Si hay varios calendarios en una vista, da a cada uno un nombre con `labels={{ labelNav }}`.
- El día en sm mide 32 px.

## Redimensionado (Figma)

Las semanas reparten el ancho disponible.

## Composición

Las flechas son IconButton ghost sm.

## Tokens

`background/default/layer-01`, `muted`, `primary`, `outline/border`, `ring`, radios y espaciados existentes. Sin tokens nuevos.
