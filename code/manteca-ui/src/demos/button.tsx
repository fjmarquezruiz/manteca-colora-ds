import * as React from "react"
import { IconDeviceFloppy, IconUpload, IconArrowRight } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const variants = ["primary", "secondary", "ghost", "link", "destructive"] as const

export default function Demo() {
  const [saving, setSaving] = React.useState(false)
  return (
    <>
      <Playground
        name="Button"
        controls={{ variant: { options: variants, value: "primary" }, size: { options: ["sm", "md", "lg"], value: "md" }, loading: false, disabled: false, label: "Guardar", showIconLeft: false, showIconRight: false }}
        slots={["label", "showIconLeft", "showIconRight"]}
        body={({ label, showIconLeft, showIconRight }) => [showIconLeft && "<IconDeviceFloppy aria-hidden />", label, showIconRight && "<IconArrowRight aria-hidden />"].filter(Boolean).join("\n  ")}
        render={({ label, showIconLeft, showIconRight, ...args }) => <Button {...args}>{showIconLeft && <IconDeviceFloppy aria-hidden />}{label}{showIconRight && <IconArrowRight aria-hidden />}</Button>}
      />
      <Example title="Variantes">
        <div className="flex flex-wrap items-center gap-3">
          {variants.map((v) => <Button key={v} variant={v}>{v}</Button>)}
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex flex-wrap items-center gap-3">
          {(["sm", "md", "lg"] as const).map((s) => <Button key={s} size={s}><IconUpload aria-hidden />Subir archivo ({s})</Button>)}
        </div>
      </Example>
      <Example title="Cargando">
        <div className="flex flex-wrap items-center gap-3">
          {variants.map((v) => <Button key={v} variant={v} loading>Guardando…</Button>)}
        </div>
        <Button
          id="save"
          loading={saving}
          onClick={() => {
            setSaving(true)
            setTimeout(() => setSaving(false), 2000)
          }}
        >
          <IconDeviceFloppy aria-hidden />
          {saving ? "Guardando…" : "Guardar cambios"}
        </Button>
      </Example>
      <Example title="Desactivado">
        <div className="flex flex-wrap items-center gap-3">
          {variants.map((v) => <Button key={v} variant={v} disabled>{v}</Button>)}
        </div>
      </Example>
    </>
  )
}
