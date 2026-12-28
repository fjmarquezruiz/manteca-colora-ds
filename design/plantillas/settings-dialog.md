# Ajustes en diálogo

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2359-3300) · [Código](../../code/manteca-ui/src/templates/settings-dialog.tsx) · [Plan](../../inventario/plantillas.md)

Ajustes cortos en un diálogo, sin salir de la página.

## Piezas

App Header, Page Header, Dialog, Tabs, Field, Input, Select, Switch, Settings Row, Choice Card, Radio Group y Toast.

## Layout

Dialog `xl` de 600 px de alto. Desde 768 px las secciones van a un lado; debajo, arriba. El contenido se desplaza y la cabecera se queda. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Las flechas cambian de sección. Al cerrar, el foco vuelve a «Abrir ajustes».

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/settings-dialog
```

Los datos son de ejemplo: cámbialos por los tuyos.
