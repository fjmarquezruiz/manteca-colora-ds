import { Slider } from "@/components/ui/slider"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 px-3">
      {(["sm", "md"] as const).map((s) => (
        <Slider key={s} size={s} defaultValue={[60]} thumbLabels={[`Volumen ${s}`]} getValueText={(v) => `${v} %`} />
      ))}
      {(["sm", "md"] as const).map((s) => (
        <Slider key={s} size={s} defaultValue={[25, 75]} thumbLabels={[`Mínimo ${s}`, `Máximo ${s}`]} />
      ))}
      <Slider defaultValue={[60]} disabled thumbLabels={["Desactivado"]} />
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Slider"
        fixed='defaultValue={[40]} thumbLabels={["Nivel"]}'
        controls={{ size: { options: ["sm", "md"], value: "md" }, step: { value: 1, min: 1, max: 25 }, disabled: false }}
        render={(args) => (
        <Slider className="max-w-xs" defaultValue={[40]} thumbLabels={["Nivel de ejemplo"]} {...args} />
        )}
      />
      <Examples />
    </>
  )
}
