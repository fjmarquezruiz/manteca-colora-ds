import * as React from "react"
import { IconDeviceFloppy, IconUpload } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Playground } from "@/docs/playground"

const variants = ["primary", "secondary", "ghost", "link", "destructive"] as const

export default function Demo() {
  const [saving, setSaving] = React.useState(false)
  return (
    <div className="flex w-full flex-col items-start gap-4">
      <Playground
        name="Button"
        controls={{ variant: { options: variants, value: "primary" }, size: { options: ["sm", "md", "lg"], value: "md" }, loading: false, disabled: false, children: "Guardar" }}
        render={(args) => <Button {...args} />}
      />
      {variants.map((v) => (
        <div key={v} className="flex flex-wrap items-center gap-3">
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
