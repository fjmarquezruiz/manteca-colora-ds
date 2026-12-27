import * as React from "react"
import { Banner, bannerActionClass } from "@/components/ui/banner"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  const [closed, setClosed] = React.useState<string[]>([])
  return (
    <>
      <Example title="Variantes">
        <div className="flex w-full max-w-3xl flex-col gap-2">
          {(["default", "info", "success", "warning", "danger"] as const).filter((v) => !closed.includes(v)).map((v) => (
            <Banner key={v} variant={v} aria-label={`Aviso ${v}`} onDismiss={() => setClosed((c) => [...c, v])} action={<a href="#detalles" className={bannerActionClass}>Ver detalles</a>}>
              Mantenimiento programado el sábado de 02:00 a 04:00.
            </Banner>
          ))}
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex w-full max-w-3xl flex-col gap-2">
          {(["sm", "md"] as const).map((s) => <Banner key={s} size={s} aria-label={`Aviso ${s}`}>Mantenimiento programado el sábado de 02:00 a 04:00.</Banner>)}
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Banner"
        controls={{ variant: { options: ["default", "info", "success", "warning", "danger"], value: "default" }, size: { options: ["sm", "md"], value: "md" }, showIcon: true, children: "Mantenimiento programado el sábado.", action: false, dismissible: true }}
        slots={["action", "dismissible"]}
        fixed={({ action, dismissible }) => [action && 'action={<a href="#estado" className={bannerActionClass}>Ver estado</a>}', dismissible && "onDismiss={cerrar}"].filter(Boolean).join(" ")}
        render={({ action, dismissible, ...args }) => (
        <Banner aria-label="Aviso de ejemplo" {...args} action={action && <a href="#estado" className={bannerActionClass}>Ver estado</a>} onDismiss={dismissible ? () => {} : undefined} />
        )}
      />
      <Examples />
    </>
  )
}
