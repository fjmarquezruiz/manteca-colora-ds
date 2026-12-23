import { Slider } from "@/components/ui/slider"

export default function Demo() {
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
