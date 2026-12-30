# Alertas

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-14926) · [Código](../../code/manteca-ui/src/templates/dashboard-alert-rail.tsx) · [Plan](../../inventario/plantillas.md)

Estado de la tienda: cifras y gráficas, con los avisos siempre a la vista.

## Piezas

App Header, Page Header, Toggle Group, Description List, Card, Chart, Item, Badge, Empty y Toast.

## Layout

Dos tercios para cifras (en lista, sin tarjetas) y gráficas y un tercio para avisos y servicios desde 1024 px; debajo, los avisos van primero. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Los avisos se filtran y se resuelven. El estado va en texto, no solo en color. Si un filtro queda vacío, se dice.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/dashboard-alert-rail
```

Los datos son de ejemplo: cámbialos por los tuyos.
