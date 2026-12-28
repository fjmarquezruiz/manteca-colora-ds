# Editor de lienzo

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-4525) · [Código](../../code/manteca-ui/src/templates/canvas-editor.tsx) · [Plan](../../inventario/plantillas.md)

Capas, mesa de trabajo y propiedades de la pieza elegida.

## Piezas

Tree View, Toolbar, Field, Input, Slider, Toggle Group, Drawer y Toast.

## Layout

Tres columnas desde 1024 px; por debajo, capas y propiedades se abren en un Drawer y la barra flota sobre el lienzo. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Las piezas del lienzo son botones: se eligen con el teclado. La barra es una sola parada de Tab. La posición libre de las piezas no está incluida: conecta aquí tu motor de lienzo.

## Fotos

De Unsplash, con [licencia libre](https://unsplash.com/license):

- [Cuenco con naranjas](https://unsplash.com/photos/orange-fruit-in-white-ceramic-bowl-LrfEWoFq6S8), de Alexander Grey.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/canvas-editor
```

Los datos son de ejemplo: cámbialos por los tuyos.
