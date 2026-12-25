import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Playground } from "@/docs/playground"

const items = ["Día", "Semana", "Mes"]
const list = items.map((i) => <ToggleGroupItem key={i} value={i}>{i}</ToggleGroupItem>)

function Examples() {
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

export default function Demo() {
  return (
    <>
      <Playground
        name="ToggleGroup"
        fixed={({ type }) => `type="${type}" aria-label="Vista"`}
        controls={{ type: { options: ["single", "multiple"], value: "single" }, variant: { options: ["default", "outline"], value: "default" }, size: { options: ["sm", "md", "lg"], value: "md" }, orientation: { options: ["horizontal", "vertical"], value: "horizontal" }, disabled: false }}
        slots={["type"]}
        body={'<ToggleGroupItem value="Día">Día</ToggleGroupItem>\n  <ToggleGroupItem value="Semana">Semana</ToggleGroupItem>'}
        render={({ type, ...args }) =>
          type === "single" ? (
            <ToggleGroup key="single" type="single" defaultValue="Día" aria-label="Vista de ejemplo" {...args}>{list}</ToggleGroup>
          ) : (
            <ToggleGroup key="multiple" type="multiple" defaultValue={["Día"]} aria-label="Vista de ejemplo" {...args}>{list}</ToggleGroup>
          )
        }
      />
      <Examples />
    </>
  )
}
