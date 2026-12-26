// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-1231
// source=src/components/ui/filter-bar.tsx
// component=FilterBar
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"


export default {
  id: "filter-bar",
  example: figma.code`<FilterBar filters={[{ id: "activo", label: "Activo", onRemove: () => {} }]} onClear={() => {}} results="8 resultados">
  <SearchField aria-label="Buscar" />
</FilterBar>`,
  imports: ["import { FilterBar } from \"@/components/ui/filter-bar\"","import { SearchField } from \"@/components/ui/search-field\""],
  metadata: { nestable: true },
}
