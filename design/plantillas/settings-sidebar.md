# Ajustes con menú lateral

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2359-2939) · [Código](../../code/manteca-ui/src/templates/settings-sidebar.tsx) · [Plan](../../inventario/plantillas.md)

Secciones en una barra lateral, datos que se editan en su sitio y opciones que se aplican al momento.

## Piezas

Sidebar, Page Header, Button, Field, Input, Tag, Settings Row, Switch, Card, Link y Toast.

## Layout

Columnas 8 + 4 desde 1024 px; la ayuda baja en estrecho. En móvil la barra es un panel. A diferencia de [Ajustes](settings.md), ocupa toda la aplicación y edita dato a dato. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Se edita un dato cada vez. Escape cancela. Al guardar o cancelar, el foco vuelve a «Editar».

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/settings-sidebar
```

Los datos son de ejemplo: cámbialos por los tuyos.
