# Dashboard

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2280-1836) · [Código](../../code/manteca-ui/src/templates/dashboard.tsx) · [Plan](../../inventario/plantillas.md)

Cifras clave con tendencia, visitas del día, de dónde vienen y lo más vendido.

## Piezas

App Header, Page Header, Chart, Stat Card, Card, Table, Progress y Toast.

## Layout

`max-w-7xl` y container queries: cifras en 1, 2 o 4 columnas; gráficos y listas en 1 o 2. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Cada gráfico tiene título, periodo y «Ver datos» como alternativa en tabla.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/dashboard
```

Los datos son de ejemplo: cámbialos por los tuyos.
