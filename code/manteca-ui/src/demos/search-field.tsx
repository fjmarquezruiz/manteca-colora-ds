import * as React from "react"
import { SearchField } from "@/components/ui/search-field"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  const [q, setQ] = React.useState("")
  return (
    <>
      <Example title="Tamaños">
        <div className="flex w-full max-w-sm flex-col gap-4">
          {(["sm", "md", "lg"] as const).map((s) => <SearchField key={s} size={s} aria-label={`Buscar ${s}`} onSearch={setQ} />)}
          <output className="text-sm">{q}</output>
        </div>
      </Example>
      <Example title="Con texto y desactivado">
        <div className="flex w-full max-w-sm flex-col gap-4">
          <SearchField aria-label="Buscar lleno" defaultValue="manteca" />
          <SearchField aria-label="Desactivado" disabled />
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="SearchField"
        fixed='aria-label="Buscar"'
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, disabled: false, placeholder: "Buscar…" }}
        render={(args) => (
        <SearchField className="max-w-sm" aria-label="Buscar en el ejemplo" {...args} />
        )}
      />
      <Examples />
    </>
  )
}
