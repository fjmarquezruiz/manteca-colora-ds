import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-10">
      {(["horizontal", "vertical"] as const).map((orientation) =>
        (["default", "divided"] as const).map((variant) =>
          (["md", "sm"] as const).map((size) => (
            <DescriptionList key={orientation + variant + size} orientation={orientation} variant={variant} size={size}>
              <DescriptionItem term="Nombre">Ana García</DescriptionItem>
              <DescriptionItem term="Correo electrónico" action={variant === "divided" && <Button variant="link" size="sm" aria-label="Cambiar correo electrónico" className="h-auto">Cambiar</Button>}>
                nombre-de-usuario-muy-largo@departamento.ejemplo.com
              </DescriptionItem>
              <DescriptionItem term="Estado"><Badge variant="success">Activo</Badge></DescriptionItem>
              <DescriptionItem term="Teléfono" />
            </DescriptionList>
          ))
        )
      )}
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="DescriptionList"
        controls={{ orientation: { options: ["horizontal", "vertical"], value: "horizontal" }, variant: { options: ["default", "divided"], value: "default" }, size: { options: ["sm", "md"], value: "md" }, action: false }}
        slots={["action"]}
        body={({ action }) => `<DescriptionItem term="Nombre"${action ? ' action={<Button variant="link" size="sm">Cambiar nombre</Button>}' : ""}>Ana García</DescriptionItem>`}
        render={({ action, ...args }) => (
        <DescriptionList className="w-full max-w-md" {...args}><DescriptionItem term="Nombre" action={action && <Button variant="link" size="sm">Cambiar nombre</Button>}>Ana García</DescriptionItem><DescriptionItem term="Ciudad">Málaga</DescriptionItem></DescriptionList>
        )}
      />
      <Examples />
    </>
  )
}
