# Dashboard

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2278-604) · [Código](../../code/manteca-ui/src/templates/dashboard.tsx) · [Plan](../../inventario/plantillas.md)

Cifras clave, evolución por canal y últimos pedidos.

## Piezas

App Header, Sidebar, Page Header, Stat Card, Chart, Card, Table y Tag.

## Layout

`max-w-7xl`. Con container queries: cifras en tres columnas desde 576 px del área de contenido; gráfico y tabla en dos desde 896 px. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El menú lateral pasa a Sheet por debajo de 768 px. El gráfico tiene «Ver datos» como alternativa en tabla.

En Figma, la columna Estado es texto: Table Cell no admite Tag.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/dashboard
```

Los datos son de ejemplo: cámbialos por los tuyos.
