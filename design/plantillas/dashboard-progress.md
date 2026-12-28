# Progreso

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=PENDIENTE-dashboard-progress) · [Código](../../code/manteca-ui/src/templates/dashboard-progress.tsx) · [Plan](../../inventario/plantillas.md)

Seguimiento de un lanzamiento: avance, bloqueos, hitos y líneas de trabajo.

## Piezas

Page Header, Card, Chart, Hover Card, Item, Table, Progress, Avatar, Toggle Group y Toast.

## Layout

Tres tarjetas en paralelo desde 896 px de contenido; las dos tablas se desplazan en horizontal. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Los bloqueos son enlaces: la tarjeta flotante se abre al pasar o al enfocar y solo amplía lo que ya se lee.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/dashboard-progress
```

Los datos son de ejemplo: cámbialos por los tuyos.
