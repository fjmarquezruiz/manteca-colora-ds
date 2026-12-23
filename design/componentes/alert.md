# Alert

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-750) · [Código](../../code/manteca-ui/src/components/ui/alert.tsx) · shadcn: Alert

Mensaje en contexto.

## Variantes (5)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, info, success, warning, danger |

## Comportamiento y accesibilidad

`title`, `children`, `action`, `onClose`. Por defecto `role="status"`; pasar `role="alert"` si es urgente.

La acción queda a 12 px de la descripción (`space/1` + `space/2`).

## Tokens

`background|text|border/{info,success,warning}/default`; danger: `background/danger`, `border/form/error`.

## Pendientes

- No existe `border/danger/default`.
