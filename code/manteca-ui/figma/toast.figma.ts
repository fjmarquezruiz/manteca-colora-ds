// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-1404
// source=src/components/ui/toast.tsx
// component=Toast
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"


export default {
  id: "toast",
  example: figma.code`toast.success("Cambios guardados", { description: "Tu perfil está actualizado." })

const id = toast.info("Subiendo…", { duration: Infinity })
toast.success("Informe subido", { id }) // actualiza el mismo aviso
toast.dismiss(id)                       // sin id, cierra todos`,
  imports: ["import { toast } from \"@/components/ui/toast\""],
  metadata: { nestable: true },
}
