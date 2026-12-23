import { IconAlertTriangle, IconCheck, IconFile, IconUser, IconX } from "@tabler/icons-react"
import { Timeline, TimelineItem } from "@/components/ui/timeline"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="grid w-full max-w-3xl gap-10 md:grid-cols-2">
      {(["md", "sm"] as const).map((size) => (
        <Timeline key={size} size={size} aria-label={`Actividad con iconos ${size}`}>
          <TimelineItem icon={<IconCheck />} variant="success" title="Pedido entregado" time="Hoy, 10:24" dateTime="2026-12-23T10:24">Lo recogió Ana García.</TimelineItem>
          <TimelineItem icon={<IconAlertTriangle />} variant="warning" title="Entrega con retraso" time="Ayer, 18:02" dateTime="2026-12-22T18:02">La dirección estaba incompleta y el reparto pasó al día siguiente.</TimelineItem>
          <TimelineItem icon={<IconX />} variant="danger" title="Pago rechazado" time="21 dic" dateTime="2026-12-21" />
          <TimelineItem icon={<IconFile />} variant="info" title="Factura creada" time="21 dic" dateTime="2026-12-21" />
          <TimelineItem icon={<IconUser />} title="Cuenta creada" time="20 dic" dateTime="2026-12-20" />
        </Timeline>
      ))}
      {(["md", "sm"] as const).map((size) => (
        <Timeline key={size} size={size} aria-label={`Actividad con puntos ${size}`}>
          {(["success", "warning", "danger", "info", "default"] as const).map((v) => (
            <TimelineItem key={v} variant={v} title={`Suceso ${v}`} time="Hoy, 10:24" dateTime="2026-12-23T10:24">Descripción breve</TimelineItem>
          ))}
        </Timeline>
      ))}
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="TimelineItem"
        controls={{ variant: { options: ["default", "success", "warning", "danger", "info"], value: "default" }, title: "Pedido entregado", time: "Hoy, 10:24", children: "Lo recogió Ana." }}
        render={(args) => (
        <Timeline aria-label="Actividad de ejemplo"><TimelineItem {...args} /></Timeline>
        )}
      />
      <Examples />
    </>
  )
}
