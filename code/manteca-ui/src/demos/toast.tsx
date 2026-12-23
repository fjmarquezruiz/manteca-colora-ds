import { Button } from "@/components/ui/button"
import { toast, Toaster } from "@/components/ui/toast"
import { Playground } from "@/docs/playground"

function Examples() {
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

export default function Demo() {
  return (
    <>
      <Playground
        name="toast"
        controls={{ variant: { options: ["default", "info", "success", "warning", "danger"], value: "default" }, title: "Cambios guardados", description: "Tu perfil está actualizado." }}
        code={({ title, variant, description }) => `toast${variant === "default" ? "" : `.${variant}`}(${JSON.stringify(title)}${description && `, { description: ${JSON.stringify(description)} }`})`}
        render={(args) => (
        <Button onClick={() => toast(args.title, { variant: args.variant, description: args.description })}>Mostrar aviso</Button>
        )}
      />
      <Examples />
    </>
  )
}
