import * as React from "react"
import { IconCheck, IconMinus } from "@tabler/icons-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"
import { contentId } from "./app-shell"
import { SiteHeader } from "./page-parts"

type Value = string | boolean
type Period = "month" | "year"

/** `price`: euros al mes según se pague cada mes o cada año. */
const plans = [
  { id: "taller", name: "Taller", description: "Para empezar a vender.", price: { month: 0, year: 0 }, action: "Crear tienda gratis", href: "?t=form-wizard", highlights: ["Hasta 20 productos", "Un usuario", "Cobro con tarjeta", "Ayuda por correo"] },
  { id: "tienda", name: "Tienda", description: "Para vender cada semana.", price: { month: 19, year: 15 }, action: "Elegir Tienda", href: "?t=payment-form", recommended: true, highlights: ["Productos sin límite", "3 usuarios", "Dominio propio", "Códigos de descuento"] },
  { id: "obrador", name: "Obrador", description: "Para equipos y mayoristas.", price: { month: 49, year: 39 }, action: "Elegir Obrador", href: "?t=payment-form", highlights: ["Todo lo de Tienda", "10 usuarios", "Precios para mayoristas", "Ayuda en menos de 4 horas"] },
]

/** Cada fila lleva un valor por plan, en el orden de `plans`. */
const groups: { id: string; title: string; rows: { label: string; values: Value[] }[] }[] = [
  { id: "catalogo", title: "Catálogo", rows: [
    { label: "Productos", values: ["20", "Sin límite", "Sin límite"] },
    { label: "Fotos por producto", values: ["3", "10", "30"] },
    { label: "Usuarios", values: ["1", "3", "10"] },
    { label: "Dominio propio", values: [false, true, true] },
  ] },
  { id: "ventas", title: "Ventas", rows: [
    { label: "Cobro con tarjeta", values: [true, true, true] },
    { label: "Comisión por venta", values: ["3 %", "1 %", "0 %"] },
    { label: "Códigos de descuento", values: [false, true, true] },
    { label: "Precios para mayoristas", values: [false, false, true] },
  ] },
  { id: "soporte", title: "Soporte", rows: [
    { label: "Ayuda por correo", values: [true, true, true] },
    { label: "Tiempo de respuesta", values: ["3 días", "1 día", "4 horas"] },
    { label: "Migración de tu catálogo", values: [false, false, true] },
  ] },
]

const faqs = [
  { question: "¿Puedo cambiar de plan más tarde?", answer: "Sí, cuando quieras. Al subir pagas solo la diferencia de los días que quedan. Al bajar, el cambio se aplica en la siguiente factura." },
  { question: "¿Hay permanencia?", answer: "No. El plan mensual se cancela en cualquier momento. El anual no se renueva si lo cancelas antes de la fecha de renovación." },
  { question: "¿Qué pasa si supero los 20 productos del plan Taller?", answer: "Los que ya tienes siguen a la venta. Para publicar más, pasa al plan Tienda." },
  { question: "¿Los precios incluyen IVA?", answer: "No. El IVA que corresponda se suma en la factura." },
  { question: "¿Cómo se paga?", answer: "Con tarjeta o domiciliación bancaria. Recibes la factura por correo." },
]

function show(value: Value) {
  if (typeof value !== "boolean") return value
  const Icon = value ? IconCheck : IconMinus
  return <><Icon aria-hidden className="ml-auto size-4" /><span className="sr-only">{value ? "Sí" : "No"}</span></>
}

/** Grupo de casillas unidas con su rótulo. Siempre queda al menos una marcada. */
function Choice({ label, options, value, onChange }: { label: string; options: { id: string; name: string }[]; value: string[]; onChange: (value: string[]) => void }) {
  const id = React.useId()
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <p id={id} className="text-sm font-medium">{label}</p>
      {/* Unido no parte en filas: si no cabe, se desplaza. -m-1 y p-1 dejan sitio al anillo de foco. */}
      <div className="-m-1 overflow-x-auto p-1">
        <ToggleGroup type="multiple" variant="outline" size="sm" aria-labelledby={id} value={value} onValueChange={(v) => v.length && onChange(v)}>
          {options.map((o) => <ToggleGroupItem key={o.id} value={o.id}>{o.name}</ToggleGroupItem>)}
        </ToggleGroup>
      </div>
    </div>
  )
}

/** Plantilla de precios: planes con uno recomendado, comparativa configurable y preguntas frecuentes. */
export default function PricingTemplate() {
  const [period, setPeriod] = React.useState<Period>("year")
  const [chosenPlans, setChosenPlans] = React.useState(plans.map((p) => p.id))
  const [chosenGroups, setChosenGroups] = React.useState(groups.map((g) => g.id))
  const [onlyDifferences, setOnlyDifferences] = React.useState(false)

  const columns = plans.map((plan, at) => ({ ...plan, at })).filter((p) => chosenPlans.includes(p.id))
  const canCompare = columns.length > 1
  const sections = groups
    .filter((g) => chosenGroups.includes(g.id))
    .map((g) => ({ ...g, rows: g.rows.filter((r) => !(onlyDifferences && canCompare) || new Set(columns.map((c) => r.values[c.at])).size > 1) }))
    .filter((g) => g.rows.length)

  return (
    <div className="min-h-svh bg-background text-foreground">
      <SiteHeader />
      <main id={contentId} className="mx-auto flex w-full max-w-6xl flex-col gap-16 p-4 pb-16 md:px-8">
        <section aria-labelledby="precios" className="flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 id="precios" className="text-3xl font-bold text-balance">Precios</h1>
              <p className="text-base text-pretty text-muted-foreground">Empieza gratis y cambia de plan cuando lo necesites.</p>
            </div>
            <ToggleGroup type="single" variant="outline" size="sm" aria-label="Forma de pago" value={period} onValueChange={(v) => v && setPeriod(v as Period)}>
              <ToggleGroupItem value="month">Mensual</ToggleGroupItem>
              <ToggleGroupItem value="year">Anual, −20 %</ToggleGroupItem>
            </ToggleGroup>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {plans.map((plan) => (
              <li key={plan.id}>
                <Card className={cn("h-full", plan.recommended && "border-primary")}>
                  <CardHeader>
                    <div className="flex min-h-6 items-center justify-between gap-2">
                      <h2 className="text-base font-bold">{plan.name}</h2>
                      {plan.recommended && <Badge>Recomendado</Badge>}
                    </div>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-4">
                    <div>
                      <p><span className="text-3xl font-bold tabular-nums">{plan.price[period]} €</span> <span className="text-muted-foreground">al mes</span></p>
                      <p className="text-muted-foreground">
                        {plan.price[period] === 0 ? "Gratis para siempre" : period === "year" ? `${plan.price.year * 12} € al año` : "Se cobra cada mes"}
                      </p>
                    </div>
                    <ul className="flex flex-col gap-2">
                      {plan.highlights.map((text) => (
                        <li key={text} className="flex items-center gap-2"><IconCheck aria-hidden className="size-4 shrink-0" />{text}</li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant={plan.recommended ? "primary" : "secondary"} className="w-full"><a href={plan.href}>{plan.action}</a></Button>
                  </CardFooter>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="comparativa" className="flex min-w-0 flex-col gap-4">
          <h2 id="comparativa" className="text-xl font-bold">Compara los planes</h2>
          <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
            <Choice label="Planes" options={plans} value={chosenPlans} onChange={setChosenPlans} />
            <Choice label="Características" options={groups.map((g) => ({ id: g.id, name: g.title }))} value={chosenGroups} onChange={setChosenGroups} />
            <div className="flex min-h-8 items-center gap-2">
              <Switch id="diferencias" checked={onlyDifferences && canCompare} disabled={!canCompare} onCheckedChange={setOnlyDifferences} />
              <Label htmlFor="diferencias">Solo diferencias</Label>
            </div>
          </div>
          <Table label="Comparativa de planes">
            <TableHeader>
              <TableRow>
                <TableHead className="w-2/5">Característica</TableHead>
                {columns.map((p) => <TableHead key={p.id} className="text-right">{p.name}</TableHead>)}
              </TableRow>
            </TableHeader>
            {sections.map((section) => (
              <TableBody key={section.id}>
                <TableRow className="bg-layer-02">
                  <th scope="rowgroup" colSpan={columns.length + 1} className="h-10 px-3 text-left font-medium">{section.title}</th>
                </TableRow>
                {section.rows.map((row) => (
                  <TableRow key={row.label}>
                    <th scope="row" className="px-3 text-left font-normal whitespace-nowrap">{row.label}</th>
                    {columns.map((c) => <TableCell key={c.id} className="text-right whitespace-nowrap tabular-nums">{show(row.values[c.at])}</TableCell>)}
                  </TableRow>
                ))}
              </TableBody>
            ))}
            {!sections.length && (
              <TableBody>
                <TableRow><TableCell colSpan={columns.length + 1}>Los planes elegidos no se diferencian en estas características.</TableCell></TableRow>
              </TableBody>
            )}
          </Table>
        </section>

        <section aria-labelledby="preguntas" className="flex max-w-2xl flex-col gap-4">
          <h2 id="preguntas" className="text-xl font-bold">Preguntas frecuentes</h2>
          <Accordion type="multiple">
            {faqs.map((f) => (
              <AccordionItem key={f.question} value={f.question}>
                <AccordionTrigger>{f.question}</AccordionTrigger>
                <AccordionContent>{f.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="text-sm text-muted-foreground">¿No está tu duda? <Link href="?t=contact-form">Escríbenos</Link></p>
        </section>
      </main>
    </div>
  )
}
