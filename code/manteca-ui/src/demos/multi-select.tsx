import { Field, FieldDescription, FieldMessage } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { MultiSelect } from "@/components/ui/multi-select"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const cities = ["Madrid", "Málaga", "Murcia", "San Cristóbal de La Laguna", "Sevilla", "Valencia", "Zaragoza"].map((c) => ({ value: c.toLowerCase(), label: c, disabled: c === "Murcia" }))

function Examples() {
  return (
    <>
      <Example title="Tamaños">
        <div className="flex w-full max-w-xs flex-col gap-4">
          {(["sm", "md", "lg"] as const).map((s) => <MultiSelect key={s} size={s} options={cities} defaultValue={["madrid"]} aria-label={`Ciudades ${s}`} />)}
        </div>
      </Example>
      <Example title="Varios valores">
        <div className="flex w-full max-w-xs flex-col gap-4">
          <Field>
            <Label>Ciudades</Label>
            <FieldDescription>Puedes elegir varias</FieldDescription>
            <MultiSelect name="ciudades" options={cities} defaultValue={["madrid", "málaga", "san cristóbal de la laguna", "sevilla"]} />
          </Field>
        </div>
      </Example>
      <Example title="Vacío, con error y desactivado">
        <div className="flex w-full max-w-xs flex-col gap-4">
          <MultiSelect options={cities} aria-label="Ciudades sin valor" placeholder="Elige ciudades…" />
          <Field status="error">
            <Label>Destinos</Label>
            <MultiSelect options={cities} placeholder="Elige ciudades…" />
            <FieldMessage>Elige al menos una ciudad</FieldMessage>
          </Field>
          <MultiSelect options={cities} disabled aria-label="Desactivado" />
          <MultiSelect options={cities} disabled defaultValue={["madrid", "sevilla"]} aria-label="Desactivado con valor" />
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="MultiSelect"
        fixed='options={ciudades} aria-label="Ciudades"'
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, status: { options: ["default", "error", "success", "warning"], value: "default" }, disabled: false, placeholder: "Elige opciones…", searchPlaceholder: "Buscar…", emptyText: "Sin resultados" }}
        render={(args) => (
        <div className="w-72 max-w-full"><MultiSelect options={cities} aria-label="Ciudades de ejemplo" {...args} /></div>
        )}
      />
      <Examples />
    </>
  )
}
