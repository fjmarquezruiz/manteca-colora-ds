# Tabla en árbol

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-8501) · [Código](../../code/manteca-ui/src/templates/table-tree.tsx) · [Plan](../../inventario/plantillas.md)

Recetario por carpetas, con su último cambio.

## Piezas

App Header, Page Header, Tree View, Breadcrumb, Table, Empty y Toast.

## Layout

`max-w-7xl`. Desde 1024 px, árbol a la izquierda; debajo, solo la ruta y la tabla. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Se navega desde el árbol, la tabla o la ruta. Al entrar en una carpeta, el foco va a la ruta.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/table-tree
```

Los datos son de ejemplo: cámbialos por los tuyos.
