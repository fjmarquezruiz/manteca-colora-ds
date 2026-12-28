# Ajustes en diálogo

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2359-3300) · [Código](../../code/manteca-ui/src/templates/settings-dialog.tsx) · [Plan](../../inventario/plantillas.md)

Ajustes en un diálogo, con buscador y secciones por grupos, sin salir de la página.

## Piezas

App Header, Page Header, Dialog, Search Field, Button, Native Select, Field, Input, Select, Switch, Settings Row, Choice Card, Radio Group, Kbd y Toast.

## Layout

Dialog `xl` de 600 px de alto. Desde 768 px, buscador y secciones a un lado; debajo, la sección se elige en un Native Select. El contenido se desplaza y la cabecera se queda. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El buscador encuentra secciones por su nombre o por lo que ajustan, sin distinguir tildes; Enter abre la primera. La actual lleva `aria-current`. Al cerrar, el foco vuelve a «Abrir ajustes».

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/settings-dialog
```

Los datos son de ejemplo: cámbialos por los tuyos.
