import { Slider } from "@/components/ui/slider"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Un valor">
        <div className="flex w-full max-w-sm flex-col gap-8 px-3">
          {(["sm", "md"] as const).map((s) => <Slider key={s} size={s} defaultValue={[60]} thumbLabels={[`Volumen ${s}`]} getValueText={(v) => `${v} %`} />)}
        </div>
      </Example>
      <Example title="Intervalo">
        <div className="flex w-full max-w-sm flex-col gap-8 px-3">
          {(["sm", "md"] as const).map((s) => <Slider key={s} size={s} defaultValue={[25, 75]} thumbLabels={[`Mínimo ${s}`, `Máximo ${s}`]} />)}
        </div>
      </Example>
      <Example title="Desactivado">
        <div className="flex w-full max-w-sm flex-col gap-8 px-3">
          <Slider defaultValue={[60]} disabled thumbLabels={["Desactivado"]} />
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Slider"
        controls={{ size: { options: ["sm", "md"], value: "md" }, step: { value: 1, min: 1, max: 25 }, range: false, disabled: false }}
        slots={["range"]}
        fixed={({ range }) => (range ? 'defaultValue={[20, 60]} thumbLabels={["Mínimo", "Máximo"]}' : 'defaultValue={[40]} thumbLabels={["Nivel"]}')}
        render={({ range, ...args }) => (
        <Slider key={String(range)} className="max-w-xs" defaultValue={range ? [20, 60] : [40]} thumbLabels={range ? ["Mínimo de ejemplo", "Máximo de ejemplo"] : ["Nivel de ejemplo"]} {...args} />
        )}
      />
      <Examples />
    </>
  )
}
