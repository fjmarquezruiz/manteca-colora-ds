# Pie en columnas

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2373-11790) · [Código](../../code/manteca-ui/src/templates/footer-columns.tsx) · [Plan](../../inventario/plantillas.md)

Marca con redes y tres grupos de enlaces. Para tiendas y sitios con muchas páginas.

## Piezas

Link, IconButton y Separator.

## Layout

Marca y tres columnas desde 1024 px. Por debajo, la marca va arriba y los grupos en dos columnas (tres desde 640 px). Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Cada grupo es un `nav` con su título. Los botones de redes llevan el nombre de la red.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/footer-columns
```

Los datos son de ejemplo: cámbialos por los tuyos. Los enlaces, grupos y redes compartidos están en `page-parts`.
