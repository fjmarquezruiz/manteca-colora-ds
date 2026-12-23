import { NumberInput } from "@/components/ui/number-input"

export default function Demo() {
  return (
    <>
      {(["sm", "md", "lg"] as const).map((s) => <NumberInput key={s} size={s} defaultValue={12} min={0} max={20} aria-label={`Unidades ${s}`} />)}
      <NumberInput aria-label="Importe" defaultValue={1234.5} step={0.5} />
      <NumberInput aria-label="Con error" defaultValue={3} aria-invalid />
      <NumberInput aria-label="Desactivado" defaultValue={3} disabled />
    </>
  )
}
