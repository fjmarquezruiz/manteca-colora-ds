import { Chart } from "@/components/ui/chart"

const data = [
  { Mes: "Ene", web: 120, app: 80, tienda: 40 },
  { Mes: "Feb", web: 180, app: 110, tienda: 60 },
  { Mes: "Mar", web: 150, app: 130, tienda: 50 },
  { Mes: "Abr", web: 210, app: 100, tienda: 80 },
]
const series = [{ key: "web", label: "Web" }, { key: "app", label: "App" }, { key: "tienda", label: "Tienda" }] as const

const five = [...series, { key: "tel", label: "Teléfono" }, { key: "otros", label: "Otros" }] as [typeof series[0], typeof series[1], typeof series[2], { key: string; label: string }, { key: string; label: string }]
const more = data.map((d, i) => ({ ...d, tel: [60, 80, 90, 70][i], otros: [30, 50, 40, 60][i] }))

export default function Demo() {
  return (
    <div className="flex w-[480px] max-w-full flex-col gap-8">
      <Chart label="Pedidos por canal" data={data} category="Mes" series={[...series] as [typeof series[0], typeof series[1], typeof series[2]]} />
      <Chart label="Evolución web y app" type="line" data={data} category="Mes" series={[series[0], series[1]]} />
      <Chart label="Cinco canales" data={more} category="Mes" series={five} />
    </div>
  )
}
