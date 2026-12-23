import * as React from "react"
import { SearchField } from "@/components/ui/search-field"

export default function Demo() {
  const [q, setQ] = React.useState("")
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {(["sm", "md", "lg"] as const).map((s) => (
        <React.Fragment key={s}>
          <SearchField size={s} aria-label={`Buscar ${s}`} onSearch={setQ} />
          <SearchField size={s} aria-label={`Buscar lleno ${s}`} defaultValue="manteca" />
        </React.Fragment>
      ))}
      <SearchField aria-label="Desactivado" disabled />
      <output>{q}</output>
    </div>
  )
}
