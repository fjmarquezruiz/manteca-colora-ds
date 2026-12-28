# Consola de incidencias

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-13731) · [Código](../../code/manteca-ui/src/templates/incident-console.tsx) · [Plan](../../inventario/plantillas.md)

Lista de incidencias por estado y detalle con su cronología.

## Piezas

Item, Toggle Group, Search Field, Resizable, Description List, Timeline, Badge, Drawer, Empty y Toast.

## Layout

Lista y detalle redimensionables desde 1024 px; por debajo, el detalle sale en un Drawer. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El estado agrupa la lista y la gravedad va en texto dentro de su etiqueta. El tirador se mueve con las flechas.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/incident-console
```

Los datos son de ejemplo: cámbialos por los tuyos.
