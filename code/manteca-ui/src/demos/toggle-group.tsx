import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const items = ["Día", "Semana", "Mes"]
const list = items.map((i) => <ToggleGroupItem key={i} value={i}>{i}</ToggleGroupItem>)

export default function Demo() {
  return (
    <>
      {(["outline", "default"] as const).map((v) =>
        (["sm", "md", "lg"] as const).map((s) => (
          <ToggleGroup key={v + s} type="single" variant={v} size={s} defaultValue="Semana" aria-label={`Vista ${v} ${s}`}>{list}</ToggleGroup>
        ))
      )}
      <ToggleGroup type="multiple" variant="outline" orientation="vertical" defaultValue={["Día", "Mes"]} aria-label="Periodos">{list}</ToggleGroup>
      <ToggleGroup type="single" variant="outline" disabled defaultValue="Semana" aria-label="Desactivado">{list}</ToggleGroup>
      <ToggleGroup type="multiple" variant="outline" defaultValue={["Día", "Semana"]} aria-label="Varios">{list}</ToggleGroup>
    </>
  )
}
