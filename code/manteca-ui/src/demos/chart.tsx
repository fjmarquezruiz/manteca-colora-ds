import { Chart } from "@/components/ui/chart"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const data = [
  { Mes: "Ene", web: 120, app: 80, tienda: 40 },
  { Mes: "Feb", web: 180, app: 110, tienda: 60 },
  { Mes: "Mar", web: 150, app: 130, tienda: 50 },
  { Mes: "Abr", web: 210, app: 100, tienda: 80 },
]
const series = [{ key: "web", label: "Web" }, { key: "app", label: "App" }, { key: "tienda", label: "Tienda" }] as const

const five = [...series, { key: "tel", label: "Teléfono" }, { key: "otros", label: "Otros" }] as [typeof series[0], typeof series[1], typeof series[2], { key: string; label: string }, { key: string; label: string }]
const more = data.map((d, i) => ({ ...d, tel: [60, 80, 90, 70][i], otros: [30, 50, 40, 60][i] }))

const euros = (n: number) => n.toLocaleString("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: "always" })
const share = [{ Canal: "Web", n: 660 }, { Canal: "App", n: 420 }, { Canal: "Tienda", n: 230 }]

function Examples() {
  return (
    <>
      <Example title="Barras">
        <div className="w-[480px] max-w-full">
          <Chart label="Pedidos por canal" showLabel data={data} category="Mes" series={[...series] as [typeof series[0], typeof series[1], typeof series[2]]} />
        </div>
      </Example>
      <Example title="Líneas">
        <div className="w-[480px] max-w-full">
          <Chart label="Evolución web y app" type="line" data={data} category="Mes" series={[series[0], series[1]]} />
        </div>
      </Example>
      <Example title="Barras horizontales">
        <div className="w-[480px] max-w-full">
          <Chart label="Canales en horizontal" type="bar-horizontal" data={data} category="Mes" series={[series[0], series[1]]} />
        </div>
      </Example>
      <Example title="Sectores">
        <div className="w-[480px] max-w-full">
          <Chart label="Reparto de pedidos" type="pie" data={share} category="Canal" series={[{ key: "n", label: "Pedidos" }]} />
        </div>
      </Example>
      <Example title="Dónut">
        <div className="w-[480px] max-w-full">
          <Chart label="Reparto de pedidos en dónut" type="donut" data={share} category="Canal" series={[{ key: "n", label: "Pedidos" }]} />
        </div>
      </Example>
      <Example title="Con unidad">
        <div className="w-[480px] max-w-full">
          <Chart label="Ingresos por mes, en euros" showLabel type="line" format={euros} data={data.map((d) => ({ Mes: d.Mes, web: d.web * 125 }))} category="Mes" series={[series[0]]} />
        </div>
      </Example>
      <Example title="Cinco series">
        <div className="w-[480px] max-w-full">
          <Chart label="Cinco canales" data={more} category="Mes" series={five} />
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Chart"
        controls={{ type: { options: ["bar", "bar-horizontal", "line", "pie", "donut"], value: "bar" }, label: "Pedidos de ejemplo", showLabel: true, series: { value: 2, min: 1, max: 5 } }}
        code={({ type, label, showLabel, series }) => `<Chart${type !== "bar" ? ` type="${type}"` : ""} label=${JSON.stringify(label)}${showLabel ? " showLabel" : ""} data={datos} category="Mes" series={${JSON.stringify(five.slice(0, series))}} />`}
        render={(args) => (
        args.type === "pie" || args.type === "donut" ? (
          <Chart className="w-full max-w-md" data={five.slice(0, Math.max(args.series, 2)).map((s, i) => ({ Canal: s.label, n: [660, 420, 230, 180, 90][i] }))} category="Canal" type={args.type} label={args.label} showLabel={args.showLabel} series={[{ key: "n", label: "Pedidos" }]} />
        ) : (
          <Chart className="w-full max-w-md" data={more} category="Mes" type={args.type} label={args.label} showLabel={args.showLabel} series={five.slice(0, args.series) as unknown as typeof five} />
        )
        )}
      />
      <Examples />
    </>
  )
}
