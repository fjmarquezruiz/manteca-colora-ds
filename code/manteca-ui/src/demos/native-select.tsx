import { NativeSelect } from "@/components/ui/native-select"

const options = (
  <>
    <option value="">Elige un país</option>
    <option value="es">España</option>
    <option value="pt">Portugal</option>
  </>
)

export default function Demo() {
  return (
    <div className="flex w-60 flex-col gap-4">
      {(["sm", "md", "lg"] as const).map((s) => <NativeSelect key={s} size={s} aria-label={`País ${s}`}>{options}</NativeSelect>)}
      <label htmlFor="pais" className="text-sm font-bold">País de envío</label>
      <NativeSelect id="pais" defaultValue="es">{options}</NativeSelect>
      <NativeSelect aria-label="País con error" aria-invalid>{options}</NativeSelect>
      <NativeSelect aria-label="País desactivado" disabled>{options}</NativeSelect>
      <NativeSelect aria-label="País desactivado con valor" disabled defaultValue="pt">{options}</NativeSelect>
    </div>
  )
}
