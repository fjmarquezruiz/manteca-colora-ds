# Detalle de registro

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2278-1396) · [Código](../../code/manteca-ui/src/templates/detail-page.tsx) · [Plan](../../inventario/plantillas.md)

Un pedido con sus datos, su actividad y sus acciones.

## Piezas

App Header, Breadcrumb, Page Header, Tag, Tabs, Description List, Timeline, Alert Dialog y Toast.

## Layout

`max-w-6xl`; datos y actividad a `max-w-2xl`. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Cancelar el pedido pide confirmación en Alert Dialog. El estado se lee en el Tag, no solo por color.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/detail-page
```

Los datos son de ejemplo: cámbialos por los tuyos.
