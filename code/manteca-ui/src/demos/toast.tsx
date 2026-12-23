import { Button } from "@/components/ui/button"
import { toast, Toaster } from "@/components/ui/toast"

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="secondary" onClick={() => toast("Enlace copiado")}>Básico</Button>
      <Button variant="secondary" onClick={() => toast.success("Cambios guardados", { description: "Tu perfil está actualizado." })}>Correcto</Button>
      <Button variant="secondary" onClick={() => toast.danger("No se ha guardado", { description: "Comprueba la conexión." })}>Error</Button>
      <Button variant="secondary" onClick={() => toast("Mensaje archivado", { action: { label: "Deshacer", altText: "Deshacer el archivado", onClick: () => toast.success("Mensaje recuperado") } })}>Con acción</Button>
      <Button
        variant="secondary"
        onClick={() => {
          const id = toast.info("Subiendo informe…", { duration: Infinity })
          setTimeout(() => toast.success("Informe subido", { id }), 1500)
        }}
      >
        Actualizable
      </Button>
      <Button variant="ghost" onClick={() => toast.dismiss()}>Cerrar todos</Button>
      <Toaster />
    </div>
  )
}
