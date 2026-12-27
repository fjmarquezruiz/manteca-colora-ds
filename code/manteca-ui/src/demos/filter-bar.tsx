import * as React from "react"
import type { DateRange } from "react-day-picker"
import { DatePicker } from "@/components/ui/date-picker"
import { FilterBar, type ActiveFilter } from "@/components/ui/filter-bar"
import { SearchField } from "@/components/ui/search-field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const day = (d: Date) => d.toLocaleDateString("es-ES", { day: "numeric", month: "short" })

function Examples() {
  const [query, setQuery] = React.useState("")
  const [status, setStatus] = React.useState("Pagado")
  const [dates, setDates] = React.useState<DateRange | undefined>({ from: new Date(2026, 11, 1), to: new Date(2026, 11, 23) })
  const filters: ActiveFilter[] = []
  if (status) filters.push({ id: "status", label: `Estado: ${status}`, onRemove: () => setStatus("") })
  if (dates?.from) filters.push({ id: "dates", label: `Fecha: ${day(dates.from)}${dates.to ? ` – ${day(dates.to)}` : ""}`, onRemove: () => setDates(undefined) })
  return (
    <>
      <Example title="Con filtros aplicados">
        <FilterBar
          aria-label="Filtrar facturas"
          results={`${24 - filters.length * 6} resultados`}
          filters={filters}
          onClear={() => {
            setStatus("")
            setDates(undefined)
          }}
        >
          <SearchField className="sm:w-64" aria-label="Buscar facturas" value={query} onValueChange={setQuery} />
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="sm:w-44" aria-label="Estado"><SelectValue placeholder="Estado" /></SelectTrigger>
            <SelectContent><SelectItem value="Pagado">Pagado</SelectItem><SelectItem value="Pendiente">Pendiente</SelectItem></SelectContent>
          </Select>
          <DatePicker className="sm:w-72" aria-label="Fecha" mode="range" placeholder="Fecha" value={dates ?? { from: undefined }} onValueChange={setDates} />
        </FilterBar>
      </Example>
      <Example title="Solo búsqueda">
        <FilterBar aria-label="Filtrar clientes" results="1 resultado"><SearchField size="sm" className="sm:w-64" aria-label="Buscar clientes" /></FilterBar>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="FilterBar"
        controls={{ results: "24 resultados", filters: { value: 2, min: 0, max: 3 } }}
        code={({ results, filters }) => `<FilterBar results=${JSON.stringify(results)}${filters ? " filters={filtros} onClear={limpiar}" : ""}>\n  <SearchField aria-label="Buscar" />\n</FilterBar>`}
        render={(args) => (
        <FilterBar className="w-full" aria-label="Filtros de ejemplo" results={args.results} filters={["Estado: Pagado", "Mes: Diciembre", "Canal: Web"].slice(0, args.filters).map((label) => ({ id: label, label, onRemove: () => {} }))} onClear={() => {}}><SearchField className="sm:w-64" aria-label="Buscar en el ejemplo" /></FilterBar>
        )}
      />
      <Examples />
    </>
  )
}
