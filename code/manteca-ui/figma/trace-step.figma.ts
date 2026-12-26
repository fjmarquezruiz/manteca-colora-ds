// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2110-87
// source=src/components/ui/trace.tsx
// component=Trace
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vStatus = instance.getEnum("status", {"done":"done","running":"running","error":"error","pending":"pending"})

export default {
  id: "trace-step",
  example: figma.code`<Trace aria-label="Pasos del agente">
  <TraceStep status="${vStatus}" title="Buscar archivos" />
  <TraceStep title="Redactar respuesta" status="running" />
</Trace>`,
  imports: ["import { Trace, TraceStep } from \"@/components/ui/trace\""],
  metadata: { nestable: true },
}
