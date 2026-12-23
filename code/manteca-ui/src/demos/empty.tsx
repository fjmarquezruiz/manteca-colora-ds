import { IconSearch } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {(["default", "outline"] as const).map((v) =>
        (["sm", "md"] as const).map((s) => (
          <Empty key={v + s} variant={v} size={s}>
            <EmptyMedia><IconSearch /></EmptyMedia>
            <EmptyHeader>
              <EmptyTitle>Sin resultados</EmptyTitle>
              <EmptyDescription>Prueba con otras palabras o quita algún filtro.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button size={s}>Quitar filtros</Button>
              <Button variant="secondary" size={s}>Crear nuevo</Button>
            </EmptyContent>
          </Empty>
        ))
      )}
    </div>
  )
}
