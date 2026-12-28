# Tabla comparativa

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2371-9738) · [Código](../../code/manteca-ui/src/templates/table-comparison.tsx) · [Plan](../../inventario/plantillas.md)

Comparación de hasta tres hornos.

## Piezas

App Header, Page Header, Switch, Table, Select, Tooltip y Toast.

## Layout

`max-w-6xl`. Una columna por modelo. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Cada columna se elige con un Select. «Resaltar lo mejor» pinta la celda y lo anuncia como «el mejor». «Solo diferencias» quita las filas iguales.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/table-comparison
```

Los datos son de ejemplo: cámbialos por los tuyos.
