# Ajustes

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2280-1337) · [Código](../../code/manteca-ui/src/templates/settings.tsx) · [Plan](../../inventario/plantillas.md)

Menú de secciones; cada una es un formulario o ajustes que se aplican al momento.

Seis secciones: Perfil, Tienda, Equipo, Seguridad, Avisos y Facturación. Quita las que no uses.

## Piezas

App Header, Page Header, Button, Form Section, Field, Input, Password Input, Textarea, Settings Row, Switch, Select, Avatar, Tag, Alert Dialog y Toast.

## Layout

`max-w-6xl`. Menú lateral desde 1024 px (fila con scroll por debajo). Cada bloque usa Form Section `aside`: título a un lado y campos al otro; en estrecho, uno debajo del otro. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El menú marca la sección actual. Una sola acción principal por sección, que dice qué guarda («Guardar perfil») y lo confirma con un Toast. Los Switch se aplican al momento, sin botón. Cerrar una sesión lleva el foco a su bloque. Cerrar la tienda pide confirmación.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/settings
```

Los datos son de ejemplo: cámbialos por los tuyos.
