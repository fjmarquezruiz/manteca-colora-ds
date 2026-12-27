import { Button } from "@/components/ui/button"
import { toast, Toaster } from "@/components/ui/toast"
import { Example } from "@/docs/example"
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
        controls={{ variant: { options: ["default", "info", "success", "warning", "danger"], value: "default" }, title: "Cambios guardados", description: "Tu perfil está actualizado.", action: false }}
        code={({ title, variant, description, action }) => {
          const options = [description && `description: ${JSON.stringify(description)}`, action && 'action: { label: "Deshacer", altText: "Deshacer el cambio", onClick: deshacer }'].filter(Boolean).join(", ")
          return `toast${variant === "default" ? "" : `.${variant}`}(${JSON.stringify(title)}${options && `, { ${options} }`})`
        }}
        render={(args) => (
        <Button onClick={() => toast(args.title, { variant: args.variant, description: args.description, action: args.action ? { label: "Deshacer", altText: "Deshacer el cambio", onClick: () => {} } : undefined })}>Mostrar aviso</Button>
        )}
      />
      <Example title="Tipos"><Examples /></Example>
    </>
  )
}
