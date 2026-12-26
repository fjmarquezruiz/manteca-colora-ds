# Detalle de registro

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2278-1396) · [Código](../../code/manteca-ui/src/templates/detail-page.tsx) · [Plan](../../inventario/plantillas.md)

Un pedido con artículos, factura y actividad, y su contexto al lado.

## Piezas

App Header, Link, Page Header, Avatar, Tag, Tabs, Item, Description List, Timeline, Collapsible, Progress, Alert Dialog y Toast.

## Layout

`max-w-6xl`. Desde 1024 px, contenido en dos tercios y contexto en uno. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Cancelar el pedido pide confirmación en Alert Dialog. El estado se lee en el Tag, no solo por color.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/detail-page
```

Los datos son de ejemplo: cámbialos por los tuyos.
