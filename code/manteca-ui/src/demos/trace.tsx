import { Trace, TraceStep } from "@/components/ui/trace"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <Trace aria-label="Pasos del asistente" className="w-[480px] max-w-full">
      <TraceStep title="Buscó en tus documentos" description="3 resultados">ventas-t3.pdf, ventas-t2.pdf, canales.csv</TraceStep>
      <TraceStep title="Leyó ventas-t3.pdf" description="2 s" />
      <TraceStep title="Consultar CRM" description="Sin permiso" status="error">La cuenta no tiene acceso de lectura.</TraceStep>
      <TraceStep title="Redactando el resumen" status="running" />
      <TraceStep title="Crear gráfico" status="pending" />
    </Trace>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="TraceStep"
        controls={{ status: { options: ["done", "running", "pending", "error"], value: "done" }, title: "Buscó en tus documentos", description: "3 resultados", children: "ventas.pdf" }}
        render={(args) => (
        <Trace aria-label="Paso de ejemplo" className="w-full max-w-md"><TraceStep {...args} /></Trace>
        )}
      />
      <Examples />
    </>
  )
}
