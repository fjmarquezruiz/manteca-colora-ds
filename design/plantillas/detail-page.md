# Detalle de registro

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2280-3259) · [Código](../../code/manteca-ui/src/templates/detail-page.tsx) · [Plan](../../inventario/plantillas.md)

Un pedido con artículos, envío, factura y actividad. Al lado, su contexto: cliente, notas, pedidos anteriores y documentos.

## Piezas

App Header, Link, Page Header, Tag, Tabs, Item, Description List, Timeline, Field, Textarea, Button, Alert Dialog y Toast.

## Layout

`max-w-6xl`. Desde 1024 px, contenido en dos tercios y contexto en uno, separados por una línea; por debajo, el contexto va al final. Importes a la derecha y total al final. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

«Marcar enviado» cambia el estado, lo anota en Actividad y se puede deshacer. Cancelar el pedido pide confirmación en Alert Dialog. El estado se lee en el Tag, no solo por color. La actividad va de lo último a lo primero y permite añadir notas para el equipo. Crear la etiqueta da el número de seguimiento y la suma a Documentos.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/detail-page
```

Los datos son de ejemplo: cámbialos por los tuyos.
