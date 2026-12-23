import * as React from "react"
import { Banner, bannerActionClass } from "@/components/ui/banner"
import { Playground } from "@/docs/playground"

function Examples() {
  const [closed, setClosed] = React.useState<string[]>([])
  return (
    <div className="flex w-full max-w-3xl flex-col gap-2">
      {(["default", "info", "success", "warning", "danger"] as const).map((v) =>
        (["sm", "md"] as const).map((s) =>
          closed.includes(v + s) ? null : (
            <Banner key={v + s} variant={v} size={s} aria-label={`Aviso ${v} ${s}`} onDismiss={() => setClosed((c) => [...c, v + s])}
              action={<a href="#detalles" className={bannerActionClass}>Ver detalles</a>}>
              Mantenimiento programado el sábado de 02:00 a 04:00.
            </Banner>
          )
        )
      )}
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Banner"
        fixed='onDismiss={cerrar}'
        controls={{ variant: { options: ["default", "info", "success", "warning", "danger"], value: "default" }, size: { options: ["sm", "md"], value: "md" }, showIcon: true, children: "Mantenimiento programado el sábado." }}
        render={(args) => (
        <Banner aria-label="Aviso de ejemplo" onDismiss={() => {}} {...args} />
        )}
      />
      <Examples />
    </>
  )
}
