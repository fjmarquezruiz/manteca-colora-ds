import * as React from "react"
import { IconChevronDown, IconChevronRight, IconDownload } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/ui/page-header"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell } from "./app-shell"

type Line = { name: string; detail: string; budget: number; spent: number }
const line = (name: string, detail: string, budget: number, spent: number): Line => ({ name, detail, budget, spent })

const groups = [
  { id: "materia", name: "Materia prima", lines: [
    line("Harinas", "Molino del Norte", 4200, 3870),
    line("Mantequilla y lácteos", "Granja La Vega", 3100, 3340),
    line("Huevos", "Granja La Vega", 900, 640),
    line("Chocolate y frutos secos", "Varios", 1400, 1180),
  ] },
  { id: "personal", name: "Personal", lines: [
    line("Obrador", "5 personas", 11200, 11200),
    line("Tienda", "4 personas", 7600, 7480),
    line("Refuerzo de Navidad", "2 personas", 1800, 2050),
  ] },
  { id: "local", name: "Local y suministros", lines: [
    line("Alquiler", "Calle Mayor, 12", 2400, 2400),
    line("Electricidad", "Hornos y cámaras", 1900, 1720),
    line("Agua", "Consumo mensual", 180, 134),
  ] },
  { id: "reparto", name: "Reparto y embalaje", lines: [
    line("Furgoneta", "Gasoil y seguro", 620, 410),
    line("Cajas y bolsas", "Compostables", 480, 505),
  ] },
]

const euros = (n: number) => n.toLocaleString("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })
const sum = (lines: Line[], key: "budget" | "spent") => lines.reduce((total, l) => total + l[key], 0)
const all = groups.flatMap((g) => g.lines)

function Usage({ spent, budget, name }: { spent: number; budget: number; name: string }) {
  const percent = Math.round((spent / budget) * 100)
  return (
    <span className="flex items-center gap-3">
      <Progress size="sm" className="w-24" value={Math.min(percent, 100)} variant={percent > 100 ? "danger" : "default"} aria-label={`Gastado en ${name}`} />
      <span className="w-12 text-right tabular-nums">{percent} %</span>
    </span>
  )
}

function Difference({ spent, budget }: { spent: number; budget: number }) {
  const left = budget - spent
  return left < 0 ? <Badge variant="danger" className="whitespace-nowrap">{euros(-left)} de más</Badge> : <span className="whitespace-nowrap tabular-nums">{euros(left)}</span>
}

/** Plantilla de tabla desplegable: totales por grupo y, al abrirlos, sus partidas. */
export default function TableCollapsibleTemplate() {
  const [open, setOpen] = React.useState(["materia"])
  const full = open.length === groups.length
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]))
  return (
    <AppShell current="">
      <PageHeader
        title="Presupuesto de diciembre"
        description={`${euros(sum(all, "spent"))} gastados de ${euros(sum(all, "budget"))}`}
        actions={
          <>
            <Button variant="secondary" onClick={() => setOpen(full ? [] : groups.map((g) => g.id))}>{full ? "Plegar todo" : "Desplegar todo"}</Button>
            <Button onClick={() => toast.success("Informe descargado")}><IconDownload aria-hidden />Descargar informe</Button>
          </>
        }
      />
      <Table label="Presupuesto por partidas">
        <TableHeader>
          <TableRow>
            <TableHead>Partida</TableHead>
            <TableHead>Consumo</TableHead>
            <TableHead className="text-right">Presupuesto</TableHead>
            <TableHead className="text-right">Gastado</TableHead>
            <TableHead className="text-right">Queda</TableHead>
          </TableRow>
        </TableHeader>
        {groups.map((g) => {
          const expanded = open.includes(g.id)
          const Icon = expanded ? IconChevronDown : IconChevronRight
          return (
            <TableBody key={g.id}>
              <TableRow>
                <TableCell>
                  <button type="button" aria-expanded={expanded} onClick={() => toggle(g.id)} className="inline-flex min-h-8 items-center gap-2 rounded-sm font-medium whitespace-nowrap text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    <Icon aria-hidden className="size-4" />
                    {g.name}
                  </button>
                </TableCell>
                <TableCell><Usage name={g.name} spent={sum(g.lines, "spent")} budget={sum(g.lines, "budget")} /></TableCell>
                <TableCell className="text-right font-medium whitespace-nowrap text-foreground tabular-nums">{euros(sum(g.lines, "budget"))}</TableCell>
                <TableCell className="text-right font-medium whitespace-nowrap text-foreground tabular-nums">{euros(sum(g.lines, "spent"))}</TableCell>
                <TableCell className="text-right"><Difference spent={sum(g.lines, "spent")} budget={sum(g.lines, "budget")} /></TableCell>
              </TableRow>
              {expanded && g.lines.map((l) => (
                <TableRow key={l.name}>
                  <TableCell>
                    <span className="flex flex-col py-2 pl-6 whitespace-nowrap">
                      <span className="text-foreground">{l.name}</span>
                      <span>{l.detail}</span>
                    </span>
                  </TableCell>
                  <TableCell><Usage name={l.name} spent={l.spent} budget={l.budget} /></TableCell>
                  <TableCell className="text-right whitespace-nowrap tabular-nums">{euros(l.budget)}</TableCell>
                  <TableCell className="text-right whitespace-nowrap tabular-nums">{euros(l.spent)}</TableCell>
                  <TableCell className="text-right"><Difference spent={l.spent} budget={l.budget} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          )
        })}
      </Table>
      <Toaster />
    </AppShell>
  )
}
