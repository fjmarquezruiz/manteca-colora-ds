# IDE

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-4358) · [Código](../../code/manteca-ui/src/templates/ide.tsx) · [Plan](../../inventario/plantillas.md)

Árbol de archivos, código, terminal y datos del archivo.

## Piezas

Tree View, Code Block, Resizable, Tabs, Description List, Sheet y Toast.

## Layout

Tres paneles redimensionables desde 1024 px; por debajo, el árbol y los datos se abren en un Sheet. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El árbol y los tiradores se manejan con las flechas. La terminal y el código reciben el foco para desplazarlos.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/ide
```

Los datos son de ejemplo: cámbialos por los tuyos.
