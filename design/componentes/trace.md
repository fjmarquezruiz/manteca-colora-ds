# Trace

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2110-87) · [Código](../../code/manteca-ui/src/components/ui/trace.tsx) · shadcn (implementación propia)

Pasos de un agente: estado, dato breve y detalle desplegable.

## Variantes (8)

Trace Step: status: done, running, error, pending × expanded: false, true.

## Accesibilidad

Lista ordenada; estado leído en texto; filas con detalle son botones.

## Redimensionado (Figma)

La descripción ocupa el espacio libre y se trunca. La flecha queda siempre a la derecha, con o sin descripción (`lead` agrupa icono, título y descripción).

## Tokens

`foreground`, `foreground-subtle`, `field-helper-error`, `border`, iconos de 16 px (`icon/xs`). Sin tokens nuevos.
