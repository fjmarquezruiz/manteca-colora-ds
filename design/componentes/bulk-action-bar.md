# Bulk Action Bar

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-4295) · [Código](../../code/manteca-ui/src/components/ui/bulk-action-bar.tsx) · shadcn: no tiene

Acciones sobre varios elementos seleccionados. En [Data Table](data-table.md) sustituye al filtro con `bulkActions`. Para una sola fila, usa Dropdown Menu en la fila.

## Variantes (2)

| Propiedad | Valores |
| --- | --- |
| selection (Figma) | some, all. En código, sale de `count` y `total` |

- `children`: dos o tres botones `ghost` `sm` y un Dropdown Menu para el resto.
- `label` cambia el recuento: «3 facturas seleccionadas».

## Uso

- Aparece al seleccionar varios elementos.
- Para acciones sobre uno solo, ponlas en su fila.

## Sí y no

| Sí | No |
| --- | --- |
| Di cuántos elementos hay seleccionados. | No la muestres sin selección. |
| Confirma antes de borrar. | No pongas acciones de un solo elemento. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Checkbox | Parcial: selecciona todo. Marcada: quita la selección. |
| Recuento | Cuántas hay seleccionadas del total. |
| Acciones | Button ghost sm. Dos o tres. |
| Más | IconButton con Dropdown Menu para el resto. |
| Quitar selección | IconButton, siempre a la derecha. |

## Ejemplo

```tsx
import { BulkActionBar } from "@/components/ui/bulk-action-bar"
import { Button } from "@/components/ui/button"

<BulkActionBar count={2} total={10} onSelectAll={() => {}} onClear={() => {}}>
  <Button size="sm" variant="secondary">Archivar</Button>
</BulkActionBar>
```

## Comportamiento y accesibilidad

- Con `count` 0 no se muestra. Mide lo mismo que el filtro, así que la tabla no se mueve.
- Casilla parcial: selecciona todo. Marcada: quita la selección.
- El recuento se anuncia. Al quitar la selección, el foco vuelve a la casilla general de la tabla.
- Eliminar pide confirmación con Alert Dialog y dice cuántos son.
- En estrecho, las acciones bajan a una segunda línea.

## Tokens

`muted`, `accent-pressed`, `layer-05` y los de Checkbox y Button. Radio `lg`. Sin tokens nuevos.
