# Date Picker

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2079-159) · [Código](../../code/manteca-ui/src/components/ui/date-picker.tsx) · shadcn: [Date Picker](https://ui.shadcn.com/docs/components/date-picker)

Campo que abre un Calendar en un Popover. `mode="single"` (por defecto) o `"range"`; `disabledDays` bloquea fechas.

Opciones del [Calendar](calendar.md): `calendarSize` (sm, md; `size` es el del campo), `captionLayout` (label, dropdown), `numberOfMonths`, `showOutsideDays`, `showWeekNumber`, `startMonth` y `endMonth`.

Si el calendario debe verse siempre, usa Calendar.

## Variantes (30)

| Propiedad | Valores |
| --- | --- |
| size | sm, md, lg |
| filled | false, true |
| state | default, hover, focus, error, disabled |

Textos: `placeholder`, `value`.

Margen lateral, también del icono: 12 px; 16 px en `lg`.

## Uso

- Para una fecha o un rango dentro de un formulario.
- Para fechas conocidas y lejanas, como un nacimiento, un [Input](input.md) puede ser más rápido.

## Sí y no

| Sí | No |
| --- | --- |
| Indica el formato o un ejemplo. | No la uses para fechas de nacimiento si basta un [Input](input.md). |
| Deshabilita fechas no válidas. | No uses el placeholder como etiqueta. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Disparador | Muestra la fecha con formato corto o el placeholder, con icono de calendario. |
| Panel | Popover con Calendar: fecha única o intervalo. En código admite sus opciones: calendarSize, captionLayout, numberOfMonths, showOutsideDays y showWeekNumber. |

## Ejemplo

```tsx
import { DatePicker } from "@/components/ui/date-picker"

<DatePicker aria-label="Fecha de entrega" />
```

## Comportamiento y accesibilidad

- Enter o Espacio abren con el foco en la fecha elegida; flechas, Av y Re Pág navegan; Enter elige y cierra; Escape cierra. El foco vuelve al campo.
- Necesita `aria-label` o una etiqueta con `htmlFor`. La fecha se anuncia en el nombre o en la descripción.
- Con `status="error"` (o `aria-invalid`), el lector anuncia «Con error» en la descripción: un botón no admite `aria-invalid`.
- Con `name`, el formulario recibe la fecha como `2026-12-27`, o vacío. Un intervalo envía dos valores con el mismo nombre: inicio y fin (`FormData.getAll`).
- El intervalo se cierra al elegir las dos fechas.
- Si el calendario no cabe en la pantalla (dos meses en móvil), el Popover hace scroll.

## Tokens

Los de campo (`field-*`), Popover y Calendar. Sin tokens nuevos.
