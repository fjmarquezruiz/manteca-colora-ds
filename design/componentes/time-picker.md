# Time Picker

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2080-413) · [Código](../../code/manteca-ui/src/components/ui/time-picker.tsx) · shadcn no lo tiene

Campo de hora sobre `<input type="time">`, con valor `"HH:mm"`. Un botón de reloj abre el selector del dispositivo. Para pocas franjas fijas, usa Select.

## Variantes (30)

| Propiedad | Valores |
| --- | --- |
| size | sm, md, lg |
| filled | false, true |
| state | default, hover, focus, error, disabled |

Textos: `placeholder`, `value`. En código hay además `readOnly`.

## Accesibilidad

- Tab pasa por horas, minutos y botón; flechas cambian el valor; se puede teclear.
- Necesita `aria-label` o una etiqueta con `htmlFor`.
- 12 o 24 horas según el idioma del navegador. El resaltado del segmento activo es el del navegador.

## Composición

Excepción: el botón de reloj mide 24 px y no usa IconButton, que empieza en 32 (no cabe en el campo sm).

## Tokens

Los de campo (`field-*`). Sin tokens nuevos.
