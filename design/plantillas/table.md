# Tabla básica

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-4711) · [Código](../../code/manteca-ui/src/templates/table.tsx) · [Plan](../../inventario/plantillas.md)

Equipo de una tienda, con orden por columna y acciones por fila.

## Piezas

App Header, Page Header, Table, Avatar, Tag, Dropdown Menu, Alert Dialog y Toast.

## Layout

`max-w-6xl`. La tabla es la misma en todos los anchos: si no cabe, se desplaza en horizontal. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Las cabeceras ordenan y anuncian el sentido. Las acciones van en un menú por fila; quitar a alguien pide confirmación y devuelve el foco.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/table
```

Los datos son de ejemplo: cámbialos por los tuyos.
