import { ScrollArea } from "@/components/ui/scroll-area"

export default function Demo() {
  return (
    <div className="flex w-[360px] max-w-full flex-col gap-4">
      <ScrollArea aria-label="Versiones" className="h-48 rounded-lg border">
        <ul className="px-4 py-2 text-sm">
          {Array.from({ length: 20 }, (_, i) => <li key={i} className="py-1">Versión 1.{20 - i}</li>)}
        </ul>
      </ScrollArea>
      <ScrollArea aria-label="Etiquetas" orientation="horizontal" className="rounded-lg border">
        <ul className="flex w-max gap-2 p-4 text-sm">
          {Array.from({ length: 12 }, (_, i) => <li key={i} className="rounded-md bg-layer-02 px-3 py-1">Etiqueta {i + 1}</li>)}
        </ul>
      </ScrollArea>
    </div>
  )
}
