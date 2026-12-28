# Pie sencillo

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2373-11662) · [Código](../../code/manteca-ui/src/templates/footer-simple.tsx) · [Plan](../../inventario/plantillas.md)

Marca, enlaces, aviso legal y redes en dos filas. Para productos con pocas páginas.

## Piezas

Link e IconButton.

## Layout

Dos filas en 1152 px como máximo; si no caben, se apilan. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Los enlaces van en un `nav` con nombre y los botones de redes llevan el nombre de la red.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/footer-simple
```

Los datos son de ejemplo: cámbialos por los tuyos. Los enlaces, grupos y redes compartidos están en `page-parts`.
