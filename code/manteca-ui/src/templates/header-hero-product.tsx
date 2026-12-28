import { AppHeader } from "@/components/ui/app-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Chart } from "@/components/ui/chart"
import { StatCard } from "@/components/ui/stat-card"
import { Brand, contentId } from "./app-shell"
import { alignedHeader } from "./page-parts"

const navigation = [
  { label: "Producto", href: "#producto" },
  { label: "Precios", href: "#precios" },
  { label: "Ayuda", href: "#ayuda" },
]

const sales = [
  { Mes: "Jul", ventas: 4200 }, { Mes: "Ago", ventas: 3900 }, { Mes: "Sep", ventas: 6100 },
  { Mes: "Oct", ventas: 7400 }, { Mes: "Nov", ventas: 9800 }, { Mes: "Dic", ventas: 12400 },
]

const stats = [
  { label: "Ventas", value: "12,4 mil €", trend: { value: "18 %", direction: "up" as const } },
  { label: "Pedidos", value: "214", trend: { value: "12 %", direction: "up" as const } },
  { label: "Devoluciones", value: "2,3 %", trend: { value: "9 %", direction: "down" as const, tone: "success" as const } },
]

/** Plantilla de cabecera de producto: titular, dos acciones y una vista del producto hecha con componentes. */
export default function HeaderHeroProductTemplate() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader
        className={alignedHeader}
        brand={<Brand />}
        contentId={contentId}
        navigation={navigation}
        actions={<Button asChild variant="ghost" size="sm"><a href="?t=login">Entrar</a></Button>}
      />
      <main id={contentId} tabIndex={-1} className="mx-auto flex w-full max-w-6xl flex-col gap-12 p-4 outline-none md:p-8">
        <div className="mx-auto flex max-w-prose flex-col items-center gap-6 pt-8 text-center md:pt-16">
          <Badge variant="secondary">Nuevo: informes de ventas</Badge>
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-bold text-balance">Tu tienda, en una sola pantalla</h1>
            <p className="text-base text-pretty text-muted-foreground">Pedidos, ventas y devoluciones al día, sin hojas de cálculo.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Button asChild><a href="?t=form-wizard">Empezar gratis</a></Button>
            <Button asChild variant="secondary"><a href="?t=dashboard">Ver la demo</a></Button>
          </div>
        </div>
        <div aria-label="Vista del panel" role="group" className="grid gap-4 rounded-2xl border bg-layer-02 p-4 md:grid-cols-3 md:p-8">
          {stats.map((s) => <StatCard key={s.label} size="sm" description="este mes" {...s} />)}
          <Card size="sm" className="min-w-0 md:col-span-3">
            <CardHeader><CardTitle>Ventas por mes</CardTitle></CardHeader>
            <Chart label="Ventas por mes" type="bar" category="Mes" data={sales} series={[{ key: "ventas", label: "Ventas (€)" }]} />
          </Card>
        </div>
      </main>
    </div>
  )
}
