import { StatCard } from "@/components/ui/stat-card"

const sales = [31, 34, 33, 38, 36, 41, 40, 46]

export default function Demo() {
  return (
    <div className="flex w-full max-w-4xl flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Ventas" value="12.480 €" trend={{ value: "12 %", direction: "up" }} description="frente a noviembre" series={sales} />
        <StatCard label="Bajas" value="18" trend={{ value: "3", direction: "up", tone: "danger" }} description="frente a noviembre" series={[12, 14, 13, 15, 18]} />
        <StatCard label="Pedidos" value="–" loading series={sales} />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard size="sm" variant="elevated" label="Tiempo de respuesta" value="1 h 20 min" trend={{ value: "8 %", direction: "down", tone: "success" }} />
        <StatCard size="sm" label="Pedidos" value="342" description="este mes" />
        <StatCard size="sm" label="Visitas" value="–" loading />
      </div>
    </div>
  )
}
