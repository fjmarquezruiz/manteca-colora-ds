import { Trace, TraceStep } from "@/components/ui/trace"

export default function Demo() {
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
