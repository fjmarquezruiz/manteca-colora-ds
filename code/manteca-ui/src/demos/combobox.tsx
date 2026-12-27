import { Combobox } from "@/components/ui/combobox"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const cities = ["Madrid", "Málaga", "Murcia", "Sevilla", "Valencia", "Zaragoza"].map((c) => ({ value: c.toLowerCase(), label: c }))

function Examples() {
  return (
    <>
      <Example title="Tamaños">
        <div className="flex w-full max-w-xs flex-col gap-4">
          {(["sm", "md", "lg"] as const).map((s) => <Combobox key={s} size={s} options={cities} aria-label={`Ciudad ${s}`} placeholder="Elige una ciudad…" />)}
        </div>
      </Example>
      <Example title="Estados">
        <div className="flex w-full max-w-xs flex-col gap-4">
          <Combobox options={cities} name="ciudad" defaultValue="madrid" aria-label="Con valor" />
          <Combobox options={cities} status="error" aria-label="Con error" placeholder="Con error" />
          <Combobox options={cities} disabled aria-label="Desactivado" placeholder="Desactivado" />
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Combobox"
        fixed='options={ciudades} aria-label="Ciudad"'
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, status: { options: ["default", "error", "success", "warning"], value: "default" }, disabled: false, placeholder: "Elige una opción…", searchPlaceholder: "Buscar…", emptyText: "Sin resultados" }}
        render={(args) => (
        <div className="w-72 max-w-full"><Combobox options={cities} aria-label="Ciudad de ejemplo" {...args} /></div>
        )}
      />
      <Examples />
    </>
  )
}
