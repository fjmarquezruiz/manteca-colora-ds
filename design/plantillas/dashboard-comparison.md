# Comparativa

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=PENDIENTE-dashboard-comparison) · [Código](../../code/manteca-ui/src/templates/dashboard-comparison.tsx) · [Plan](../../inventario/plantillas.md)

Ocho cifras frente al día, la semana, el mes o el año anteriores, dispositivos, público y canales.

## Piezas

Page Header, Select, Stat Card, Chart, Card, Progress, Table y Badge.

## Layout

Cifras en 1, 2 o 4 columnas; público en 1 o 3. La tabla se desplaza en horizontal. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Al cambiar la comparación cambian las ocho cifras. Cada tendencia indica si sube o baja y se pinta según si es buena.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/dashboard-comparison
```

Los datos son de ejemplo: cámbialos por los tuyos.
