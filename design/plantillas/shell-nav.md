# Navegación combinada

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2357-3151) · [Código](../../code/manteca-ui/src/templates/shell-nav.tsx) · [Plan](../../inventario/plantillas.md)

Cabecera, árbol lateral y paleta de comandos para catálogos grandes.

## Piezas

App Header, Sidebar, Tree View, Command, Kbd, Breadcrumb, Page Header, Table, Tag, User Menu y Toast.

## Layout

La barra va bajo la cabecera. La tabla se desplaza en horizontal si no cabe. En móvil el árbol pasa a un panel y la búsqueda, a un botón de icono. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Ctrl o Cmd + K abre la paleta y Ctrl o Cmd + B pliega la barra. El árbol se recorre con las flechas.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/shell-nav
```

Los datos son de ejemplo: cámbialos por los tuyos.
