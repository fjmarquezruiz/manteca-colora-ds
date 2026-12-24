# Filter Bar

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-1231) · [Código](../../code/manteca-ui/src/components/ui/filter-bar.tsx) · shadcn no lo tiene

Búsqueda y filtros de una lista, con los que están aplicados debajo. Para un único filtro de texto, basta [Search Field](search-field.md).

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| applied (Figma) | false, true. En código, depende de `filters` |
| size | sm, md. En código, el de cada control |

- `filters`: `{ id, label, onRemove }`. La etiqueta dice campo y valor: «Estado: Pagado».
- `onClear` añade «Quitar todos». `results` muestra el recuento.

## Uso

- Sobre una lista: búsqueda, filtros y los que están aplicados.
- Si solo hay búsqueda, [Search Field](search-field.md).

## Ejemplo

```tsx
import { FilterBar } from "@/components/ui/filter-bar"
import { SearchField } from "@/components/ui/search-field"

<FilterBar filters={[{ id: "activo", label: "Activo", onRemove: () => {} }]} onClear={() => {}} results="8 resultados">
  <SearchField aria-label="Buscar" />
</FilterBar>
```

## Comportamiento y accesibilidad

- Grupo con nombre; los filtros aplicados son una lista y cada botón dice qué quita.
- Al quitar un filtro, el foco pasa al siguiente; si no quedan, a la barra.
- El recuento se anuncia al cambiar.
- En estrecho, cada control ocupa el ancho. Desde `sm`, dales uno: `sm:w-44`.

## Tokens

`foreground-subtle`, `ring` y los de Search Field, Select, Badge y Button. Sin tokens nuevos.
