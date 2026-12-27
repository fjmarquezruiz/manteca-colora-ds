import { IconSearch } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Variantes">
        <div className="flex w-full max-w-md flex-col gap-4">
          {(["default", "outline"] as const).map((v) => (
            <Empty key={v} variant={v}>
              <EmptyMedia><IconSearch /></EmptyMedia>
              <EmptyHeader>
                <EmptyTitle>Sin resultados</EmptyTitle>
                <EmptyDescription>Prueba con otras palabras o quita algún filtro.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button size="md">Quitar filtros</Button>
                <Button variant="secondary" size="md">Crear nuevo</Button>
              </EmptyContent>
            </Empty>
          ))}
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex w-full max-w-md flex-col gap-4">
          {(["sm", "md"] as const).map((s) => (
            <Empty key={s} size={s}>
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
          ))}
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Empty"
        controls={{ variant: { options: ["default", "outline"], value: "default" }, size: { options: ["sm", "md"], value: "md" }, media: true, action: true }}
        slots={["media", "action"]}
        body={({ size, media, action }) => [media && "<EmptyMedia><IconSearch /></EmptyMedia>", "<EmptyHeader>\n    <EmptyTitle>Nada por aquí</EmptyTitle>\n    <EmptyDescription>Crea tu primer proyecto.</EmptyDescription>\n  </EmptyHeader>", action && `<EmptyContent><Button${size === "sm" ? ' size="sm"' : ""}>Crear proyecto</Button></EmptyContent>`].filter(Boolean).join("\n  ")}
        render={({ media, action, ...args }) => (
        <Empty className="max-w-md" {...args}>{media && <EmptyMedia><IconSearch /></EmptyMedia>}<EmptyHeader><EmptyTitle>Nada por aquí</EmptyTitle><EmptyDescription>Crea tu primer proyecto.</EmptyDescription></EmptyHeader>{action && <EmptyContent><Button size={args.size}>Crear proyecto</Button></EmptyContent>}</Empty>
        )}
      />
      <Examples />
    </>
  )
}
