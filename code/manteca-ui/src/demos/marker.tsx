import { IconCircleCheck } from "@tabler/icons-react"
import { Marker } from "@/components/ui/marker"
import { Spinner } from "@/components/ui/spinner"

export default function Demo() {
  return (
    <div className="flex w-[480px] max-w-full flex-col gap-4">
      <Marker variant="separator">Hoy</Marker>
      <Marker><IconCircleCheck aria-hidden />Informe guardado</Marker>
      <Marker role="status"><Spinner size="sm" aria-hidden />Buscando en tus documentos…</Marker>
      <Marker variant="border">Conversación resumida</Marker>
    </div>
  )
}
