# Embudo por cohortes

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=PENDIENTE-dashboard-cohort-funnel) · [Código](../../code/manteca-ui/src/templates/dashboard-cohort-funnel.tsx) · [Plan](../../inventario/plantillas.md)

Embudo de compra, conversión por semana y cuánta gente vuelve.

## Piezas

Page Header, Select, Stat Card, Card, Chart, Description List, Table y Badge.

## Layout

Cifras en 1, 2 o 4 columnas y dos gráficas en paralelo según el ancho. La tabla de retención se desplaza en horizontal si no cabe. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Cada casilla de retención lleva su porcentaje escrito; el color solo agrupa y hay leyenda. Las semanas sin datos se anuncian.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/dashboard-cohort-funnel
```

Los datos son de ejemplo: cámbialos por los tuyos.
