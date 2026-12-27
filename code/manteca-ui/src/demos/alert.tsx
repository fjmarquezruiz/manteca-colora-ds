import { Alert } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const variants = ["default", "info", "success", "warning", "danger"] as const

export default function Demo() {
  return (
    <>
      <Playground
        name="Alert"
        controls={{ variant: { options: variants, value: "default" }, title: "Hay una versión nueva", children: "Actualiza para ver los cambios.", action: false, closable: false }}
        slots={["action", "closable"]}
        fixed={({ action, closable }) => [action && 'action={<Button variant="secondary">Actualizar</Button>}', closable && "onClose={cerrar}"].filter(Boolean).join(" ")}
        render={({ action, closable, ...args }) => <Alert {...args} action={action && <Button variant="secondary">Actualizar</Button>} onClose={closable ? () => {} : undefined} />}
      />
      <Example title="Variantes">
        <div className="flex w-full max-w-xl flex-col gap-3">
          {variants.map((v) => <Alert key={v} variant={v} title={`Aviso ${v}`}>Explica qué ha pasado y qué hacer.</Alert>)}
        </div>
      </Example>
      <Example title="Con acción y cierre">
        <Alert className="max-w-xl" variant="warning" title="Tu plan caduca mañana" action={<Button variant="secondary">Renovar</Button>} onClose={() => {}}>Renuévalo para no perder el acceso.</Alert>
      </Example>
    </>
  )
}
