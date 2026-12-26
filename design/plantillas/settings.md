# Ajustes

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2278-298) · [Código](../../code/manteca-ui/src/templates/settings.tsx) · [Plan](../../inventario/plantillas.md)

Menú de secciones y bloques de ajustes con su propio guardado.

## Piezas

App Header, Page Header, Search Field, Button, Form Section, Field, Checkbox y Toast.

## Layout

`max-w-6xl`. Menú lateral desde 1024 px (fila con scroll por debajo); cada bloque usa Form Section `aside` con separador. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El menú marca la sección actual. Cada bloque se guarda con su botón y lo confirma un Toast.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/settings
```

Los datos son de ejemplo: cámbialos por los tuyos.
