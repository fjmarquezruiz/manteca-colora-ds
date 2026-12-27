import { StatCard } from "@/components/ui/stat-card"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const sales = [31, 34, 33, 38, 36, 41, 40, 46]

function Examples() {
  return (
    <>
      <Example title="Tamaño md, con tendencia y línea">
        <div className="grid w-full max-w-4xl gap-4 sm:grid-cols-3">
          <StatCard label="Ventas" value="12.480 €" trend={{ value: "12 %", direction: "up" }} description="frente a noviembre" series={sales} />
          <StatCard label="Bajas" value="18" trend={{ value: "3", direction: "up", tone: "danger" }} description="frente a noviembre" series={[12, 14, 13, 15, 18]} />
          <StatCard label="Pedidos" value="–" loading series={sales} />
        </div>
      </Example>
      <Example title="Tamaño sm">
        <div className="grid w-full max-w-4xl gap-4 sm:grid-cols-3">
          <StatCard size="sm" label="Tiempo de respuesta" value="1 h 20 min" trend={{ value: "8 %", direction: "down", tone: "success" }} />
          <StatCard size="sm" label="Pedidos" value="342" description="este mes" />
          <StatCard size="sm" label="Visitas" value="–" loading />
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="StatCard"
        controls={{ size: { options: ["sm", "md"], value: "md" }, label: "Desayunos", value: "1.248", description: "frente a ayer", trend: { options: ["up", "down", "none"], value: "up" }, tone: { options: ["auto", "success", "danger", "secondary"], value: "auto" }, series: true, loading: false }}
        slots={["trend", "tone", "series"]}
        fixed={({ trend, tone, series }) => [trend !== "none" && `trend={{ value: "12 %", direction: "${trend}"${tone === "auto" ? "" : `, tone: "${tone}"`} }}`, series && "series={ventas}"].filter(Boolean).join(" ")}
        render={({ trend, tone, series, ...args }) => (
        <StatCard className="w-full max-w-xs" trend={trend === "none" ? undefined : { value: "12 %", direction: trend, tone: tone === "auto" ? undefined : tone }} series={series ? sales : undefined} {...args} />
        )}
      />
      <Examples />
    </>
  )
}
