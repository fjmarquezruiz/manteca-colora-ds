# Pie oscuro

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2376-12299) · [Código](../../code/manteca-ui/src/templates/footer-dark.tsx) · [Plan](../../inventario/plantillas.md)

El pie en columnas, oscuro también en modo claro. Para separar el final de la página sin añadir piezas.

## Piezas

Link, IconButton y Separator.

## Layout

Marca y tres columnas desde 1024 px. Por debajo, la marca va arriba y los grupos en dos columnas (tres desde 640 px). Sigue [layout.md](../layout.md).

## Modo oscuro

`ColumnsFooter` con `className="dark"` usa los tokens del modo oscuro solo en el pie. En Figma, el frame del pie fija el modo `dark` de la colección `color`.

## Comportamiento y accesibilidad

Cada grupo es un `nav` con su título. Los botones de redes llevan el nombre de la red.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/footer-dark
```

Los datos son de ejemplo: cámbialos por los tuyos. Los enlaces, grupos y redes compartidos están en `page-parts`.
