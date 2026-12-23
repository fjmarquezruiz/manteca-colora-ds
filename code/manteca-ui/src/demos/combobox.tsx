import { Combobox } from "@/components/ui/combobox"

const cities = ["Madrid", "Málaga", "Murcia", "Sevilla", "Valencia", "Zaragoza"].map((c) => ({ value: c.toLowerCase(), label: c }))

export default function Demo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      {(["sm", "md", "lg"] as const).map((s) => <Combobox key={s} size={s} options={cities} aria-label={`Ciudad ${s}`} placeholder="Elige una ciudad…" />)}
      <Combobox options={cities} defaultValue="madrid" aria-label="Con valor" />
      <Combobox options={cities} status="error" aria-label="Con error" />
      <Combobox options={cities} disabled aria-label="Desactivado" />
    </div>
  )
}
