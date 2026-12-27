import { Input } from "@/components/ui/input"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const sizes = ["sm", "md", "lg"] as const
const statuses = ["default", "error", "success", "warning"] as const

export default function Demo() {
  return (
    <>
      <Playground
        name="Input"
        fixed='aria-label="Ejemplo"'
        controls={{ size: { options: sizes, value: "md" }, status: { options: statuses, value: "default" }, type: { options: ["text", "email", "password", "number"], value: "text" }, placeholder: "nombre@ejemplo.com", readOnly: false, disabled: false }}
        render={(args) => <Input aria-label="Ejemplo" className="max-w-sm" {...args} />}
      />
      <Example title="Tamaños">
        <div className="grid w-full max-w-3xl grid-cols-1 items-start gap-4 md:grid-cols-2">
          {sizes.map((s) => <Input key={s} size={s} placeholder={`Tamaño ${s}`} aria-label={`Tamaño ${s}`} />)}
        </div>
      </Example>
      <Example title="Estados">
        <div className="grid w-full max-w-3xl grid-cols-1 items-start gap-4 md:grid-cols-2">
          {statuses.map((s) => <Input key={s} status={s} defaultValue={`Estado ${s}`} aria-label={`Estado ${s}`} />)}
          <Input readOnly defaultValue="Solo lectura" aria-label="Solo lectura" />
          <Input disabled placeholder="Desactivado" aria-label="Desactivado" />
        </div>
      </Example>
    </>
  )
}
