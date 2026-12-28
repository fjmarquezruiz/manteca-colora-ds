# Cabecera de tienda

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2373-12821) · [Código](../../code/manteca-ui/src/templates/header-store.tsx) · [Plan](../../inventario/plantillas.md)

Búsqueda, cesta, cuenta y una fila de categorías. Cabecera sin portada.

## Piezas

App Header, Search Field, Badge, User Menu y Navigation Menu.

## Layout

Dos filas: App Header y las categorías, con un solo filete debajo. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

La categoría actual lleva `aria-current`. En estrecho la búsqueda pasa al menú y las categorías se desplazan en horizontal.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/header-store
```

Los datos son de ejemplo: cámbialos por los tuyos.
