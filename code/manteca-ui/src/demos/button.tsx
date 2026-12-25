import * as React from "react"
import { IconDeviceFloppy, IconUpload, IconArrowRight } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Playground } from "@/docs/playground"

const variants = ["primary", "secondary", "ghost", "link", "destructive"] as const

export default function Demo() {
  const [saving, setSaving] = React.useState(false)
  return (
    <div className="flex w-full flex-col items-start gap-4">
      <Playground
        name="Button"
        controls={{ variant: { options: variants, value: "primary" }, size: { options: ["sm", "md", "lg"], value: "md" }, loading: false, disabled: false, label: "Guardar", showIconLeft: false, showIconRight: false }}
        slots={["label", "showIconLeft", "showIconRight"]}
        body={({ label, showIconLeft, showIconRight }) => [showIconLeft && "<IconDeviceFloppy aria-hidden />", label, showIconRight && "<IconArrowRight aria-hidden />"].filter(Boolean).join("\n  ")}
        render={({ label, showIconLeft, showIconRight, ...args }) => <Button {...args}>{showIconLeft && <IconDeviceFloppy aria-hidden />}{label}{showIconRight && <IconArrowRight aria-hidden />}</Button>}
      />
      {variants.map((v) => (
        <div key={v} className="flex flex-wrap items-center gap-3">
          <span className="w-24 text-sm text-foreground-subtle">{v}</span>
          <Button variant={v}>Guardar</Button>
          {(["sm", "md", "lg"] as const).map((s) => <Button key={s} variant={v} size={s} loading>Guardando…</Button>)}
          <Button variant={v} size="icon-md" loading aria-label="Subir archivo"><IconUpload aria-hidden /></Button>
          <Button variant={v} disabled>Guardar</Button>
        </div>
      ))}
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
    </div>
  )
}
