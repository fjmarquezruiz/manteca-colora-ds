import * as React from "react"
import { IconCheck, IconInfoCircle, IconMinus } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { PageHeader } from "@/components/ui/page-header"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Toaster, toast } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { AppShell } from "./app-shell"

type Value = number | string | boolean
type Oven = { name: string; values: Value[] }
/** `best`: qué número gana. `help` explica la característica. */
type Spec = { label: string; unit?: string; best?: "max" | "min"; help?: string }

const sections: { title: string; specs: Spec[] }[] = [
  { title: "Capacidad", specs: [
    { label: "Bandejas", best: "max" },
    { label: "Pan por hornada", unit: "kg", best: "max" },
    { label: "Cámaras independientes", best: "max", help: "Cada cámara hornea a su temperatura." },
  ] },
  { title: "Cocción", specs: [
    { label: "Temperatura máxima", unit: "°C", best: "max" },
    { label: "Inyección de vapor", help: "Vapor al empezar, para una corteza brillante." },
    { label: "Solera de piedra" },
    { label: "Programas guardados", best: "max" },
  ] },
  { title: "Consumo y coste", specs: [
    { label: "Potencia", unit: "kW", best: "min" },
    { label: "Precio", unit: "€", best: "min" },
    { label: "Garantía", unit: "años", best: "max" },
    { label: "Plazo de entrega", unit: "semanas", best: "min" },
  ] },
]
const specs = sections.flatMap((s) => s.specs)

const ovens: Oven[] = [
  { name: "Brasa 60", values: [6, 18, 1, 270, true, false, 20, 9.5, 4900, 2, 3] },
  { name: "Piedra Duo", values: [8, 32, 2, 300, true, true, 40, 16, 11800, 3, 6] },
  { name: "Aire Compact", values: [5, 14, 1, 260, false, false, 99, 7, 3200, 2, 1] },
  { name: "Torre 3", values: [12, 45, 3, 300, true, true, 60, 24, 17500, 5, 8] },
]

function show(value: Value, unit?: string) {
  if (typeof value === "boolean") {
    const Icon = value ? IconCheck : IconMinus
    return <><Icon aria-hidden className="ml-auto size-4" /><span className="sr-only">{value ? "Sí" : "No"}</span></>
  }
  return `${value.toLocaleString("es-ES")}${unit ? ` ${unit}` : ""}`
}

/** Plantilla de tabla comparativa: elige qué comparar, resalta lo mejor y muestra solo las diferencias. */
export default function TableComparisonTemplate() {
  const [chosen, setChosen] = React.useState([0, 1, 2])
  const [best, setBest] = React.useState(true)
  const [onlyDifferences, setOnlyDifferences] = React.useState(false)
  const columns = chosen.map((i) => ovens[i])

  return (
    <AppShell current="">
      <PageHeader title="Comparar hornos" description="Elige hasta tres modelos." actions={<Button onClick={() => toast.success("Presupuesto pedido")}>Pedir presupuesto</Button>} />
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <div className="flex items-center gap-2">
            <Switch id="mejor" checked={best} onCheckedChange={setBest} />
            <Label htmlFor="mejor">Resaltar lo mejor</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="diferencias" checked={onlyDifferences} onCheckedChange={setOnlyDifferences} />
            <Label htmlFor="diferencias">Solo diferencias</Label>
          </div>
        </div>
        <TooltipProvider>
          <Table label="Comparativa de hornos">
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/4">Característica</TableHead>
                {chosen.map((oven, column) => (
                  <TableHead key={column} className="w-1/4 py-2">
                    <Select value={String(oven)} onValueChange={(v) => setChosen((c) => c.map((x, i) => (i === column ? Number(v) : x)))}>
                      <SelectTrigger className="w-full min-w-40" aria-label={`Modelo ${column + 1}`}><SelectValue /></SelectTrigger>
                      <SelectContent>{ovens.map((o, i) => <SelectItem key={o.name} value={String(i)} disabled={i !== oven && chosen.includes(i)}>{o.name}</SelectItem>)}</SelectContent>
                    </Select>
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            {sections.map((section) => {
              const rows = section.specs.filter((s) => !onlyDifferences || new Set(columns.map((o) => o.values[specs.indexOf(s)])).size > 1)
              if (!rows.length) return null
              return (
                <TableBody key={section.title}>
                  <TableRow className="bg-layer-02">
                    <th scope="rowgroup" colSpan={columns.length + 1} className="h-10 px-3 text-left font-medium">{section.title}</th>
                  </TableRow>
                  {rows.map((s) => {
                    const at = specs.indexOf(s)
                    const numbers = columns.map((o) => Number(o.values[at]))
                    const winner = s.best && new Set(numbers).size > 1 ? Math[s.best](...numbers) : undefined
                    return (
                      <TableRow key={s.label}>
                        <th scope="row" className="px-3 text-left font-normal whitespace-nowrap">
                          <span className="inline-flex items-center gap-1">
                            {s.label}
                            {s.help && (
                              <Tooltip>
                                <TooltipTrigger asChild><Button variant="ghost" size="icon-sm" aria-label={`Qué es ${s.label.toLowerCase()}`}><IconInfoCircle aria-hidden /></Button></TooltipTrigger>
                                <TooltipContent>{s.help}</TooltipContent>
                              </Tooltip>
                            )}
                          </span>
                        </th>
                        {columns.map((o, i) => {
                          const wins = best && numbers[i] === winner
                          return (
                            <TableCell key={o.name} className={`text-right whitespace-nowrap tabular-nums ${wins ? "bg-success font-medium text-success-foreground" : ""}`}>
                              {show(o.values[at], s.unit)}
                              {wins && <span className="sr-only">, el mejor</span>}
                            </TableCell>
                          )
                        })}
                      </TableRow>
                    )
                  })}
                </TableBody>
              )
            })}
          </Table>
        </TooltipProvider>
      </div>
      <Toaster />
    </AppShell>
  )
}
