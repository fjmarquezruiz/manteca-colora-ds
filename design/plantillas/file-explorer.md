# Explorador de archivos

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-13009) · [Código](../../code/manteca-ui/src/templates/file-explorer.tsx) · [Plan](../../inventario/plantillas.md)

Carpetas en columnas o en lista, con los datos de lo elegido.

## Piezas

Item, Description List, Toggle Group, Button, Sheet, Empty y Toast.

## Layout

Columnas y panel de datos desde 768 px. En móvil, una carpeta cada vez y los datos en un Sheet. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Cada fila es un botón. El elemento elegido se marca y se anuncia como actual.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/file-explorer
```

Los datos son de ejemplo: cámbialos por los tuyos.
