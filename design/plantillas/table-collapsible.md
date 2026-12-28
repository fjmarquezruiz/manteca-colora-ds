# Tabla desplegable

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-9371) · [Código](../../code/manteca-ui/src/templates/table-collapsible.tsx) · [Plan](../../inventario/plantillas.md)

Presupuesto por grupos, con sus partidas al abrirlos.

## Piezas

App Header, Page Header, Table, Progress, Tag y Toast.

## Layout

`max-w-6xl`. Importes a la derecha. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Cada grupo es un botón con `aria-expanded`. El exceso se dice con texto, no solo con color.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/table-collapsible
```

Los datos son de ejemplo: cámbialos por los tuyos.
