# Time Picker

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2080-413) · [Código](../../code/manteca-ui/src/components/ui/time-picker.tsx) · shadcn: no tiene

Campo de hora sobre `<input type="time">`, con valor `"HH:mm"`. Un botón de reloj abre un panel propio de horas y minutos (`step`, en segundos, marca el salto de minutos). Para pocas franjas fijas, usa Select.

## Variantes (30)

| Propiedad | Valores |
| --- | --- |
| size | sm, md, lg |
| filled | false, true |
| state | default, hover, focus, error, disabled |

Textos: `placeholder`, `value`. En código hay además `readOnly`.

## Uso

- Para una hora, escrita o elegida en el panel.
- Para fecha y hora, combínalo con [Date Picker](date-picker.md).

## Sí y no

| Sí | No |
| --- | --- |
| Permite teclear la hora. | No obligues a usar el panel. |
| Ajusta `step` a las franjas válidas. | No lo uses para duraciones. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Campo | Sí | Horas y minutos. |
| Botón de reloj | Sí | IconButton. |
| Panel | No | Columnas de hora y minuto. |

## Ejemplo

```tsx
import { TimePicker } from "@/components/ui/time-picker"

<TimePicker aria-label="Hora de inicio" step={15 * 60} />
```

## Comportamiento y accesibilidad

- Tab pasa por horas, minutos y botón; flechas cambian el valor; se puede teclear.
- El reloj o Alt + ↓ abre el panel: flechas, Inicio y Fin eligen, Tab cambia de columna, Esc cierra y devuelve el foco al reloj.
- Necesita `aria-label` o una etiqueta con `htmlFor`.
- 12 o 24 horas según el idioma del navegador. El resaltado del segmento activo es el del navegador.

## Panel

| Set en Figma | Propiedad | Valores |
| --- | --- | --- |
| Time Picker Item (4) | state | default, hover, selected, focus |
| | value | texto |
| Time Picker Panel | — | dos columnas con Separator |

El panel usa siempre 24 h. En el campo, pulsar los segmentos en móvil sigue abriendo el selector del dispositivo.

## Composición

El botón de reloj es un IconButton ghost `field-*`, a 2 px del borde.

## Tokens

Campo: `field-*`. Panel: los de Popover, `primary` (seleccionado), `accent` (hover), `ring` (foco) y radio `md`. Sin tokens nuevos.
