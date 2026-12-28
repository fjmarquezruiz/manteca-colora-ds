# Precios

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2375-12147) · [Código](../../code/manteca-ui/src/templates/pricing.tsx) · [Plan](../../inventario/plantillas.md)

Planes con uno recomendado, comparativa configurable y preguntas frecuentes.

## Piezas

Toggle Group, Card, Tag, Button, Switch, Table, Accordion y Link.

## Layout

`max-w-6xl`, con los tres apartados alineados a la izquierda. Los planes van en una columna y en tres desde 768 px. La comparativa es una tabla en todos los anchos, con scroll horizontal si no cabe. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

- El pago anual o mensual cambia los precios de las tarjetas.
- Solo el plan recomendado lleva la acción `primary`; se marca además con un Tag y con su borde.
- En la comparativa se eligen los planes y los grupos de características. Siempre queda al menos uno de cada.
- «Solo diferencias» quita las filas iguales y se desactiva con un solo plan.
- Las preguntas se pueden abrir a la vez.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/pricing
```

Los datos son de ejemplo: cámbialos por los tuyos.
