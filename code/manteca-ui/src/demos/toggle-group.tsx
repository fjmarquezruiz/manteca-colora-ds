import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const items = ["Día", "Semana", "Mes"]
const list = items.map((i) => <ToggleGroupItem key={i} value={i}>{i}</ToggleGroupItem>)

function Examples() {
  return (
    <>
      <Example title="Variantes">
        {(["outline", "default"] as const).map((v) => <ToggleGroup key={v} type="single" variant={v} defaultValue="Semana" aria-label={`Vista ${v}`}>{list}</ToggleGroup>)}
      </Example>
      <Example title="Tamaños">
        {(["sm", "md", "lg"] as const).map((s) => <ToggleGroup key={s} type="single" variant="outline" size={s} defaultValue="Semana" aria-label={`Vista ${s}`}>{list}</ToggleGroup>)}
      </Example>
      <Example title="Varias a la vez">
        <ToggleGroup type="multiple" variant="outline" defaultValue={["Día", "Semana"]} aria-label="Varios">{list}</ToggleGroup>
      </Example>
      <Example title="Vertical">
        <ToggleGroup type="multiple" variant="outline" orientation="vertical" defaultValue={["Día", "Mes"]} aria-label="Periodos">{list}</ToggleGroup>
      </Example>
      <Example title="Desactivado">
        <ToggleGroup type="single" variant="outline" disabled defaultValue="Semana" aria-label="Desactivado">{list}</ToggleGroup>
      </Example>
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
