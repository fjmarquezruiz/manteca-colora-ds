import { Textarea } from "@/components/ui/textarea"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const sizes = ["sm", "md", "lg"] as const
const statuses = ["default", "error", "success", "warning"] as const

export default function Demo() {
  return (
    <>
      <Playground
        name="Textarea"
        fixed='aria-label="Ejemplo"'
        controls={{ size: { options: sizes, value: "md" }, status: { options: statuses, value: "default" }, placeholder: "Escribe una descripción…", rows: { value: 3, min: 2, max: 8 }, readOnly: false, disabled: false }}
        render={(args) => <Textarea aria-label="Ejemplo" className="max-w-sm" {...args} />}
      />
      <Example title="Tamaños">
        <div className="grid w-full max-w-3xl grid-cols-1 items-start gap-4 md:grid-cols-2">
          {sizes.map((s) => <Textarea key={s} size={s} placeholder={`Tamaño ${s}`} aria-label={`Tamaño ${s}`} />)}
        </div>
      </Example>
      <Example title="Estados">
        <div className="grid w-full max-w-3xl grid-cols-1 items-start gap-4 md:grid-cols-2">
          {statuses.map((s) => <Textarea key={s} status={s} defaultValue={`Estado ${s}`} aria-label={`Estado ${s}`} />)}
          <Textarea readOnly defaultValue="Solo lectura" aria-label="Solo lectura" />
          <Textarea disabled placeholder="Desactivado" aria-label="Desactivado" />
        </div>
      </Example>
    </>
  )
}
