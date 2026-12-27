import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Variantes">
        <div className="flex w-full max-w-xl flex-col gap-10">
          {(["default", "divided"] as const).map((variant) => (
            <DescriptionList key={variant} variant={variant}>
              <DescriptionItem term="Nombre">Ana García</DescriptionItem>
              <DescriptionItem term="Correo electrónico" action={variant === "divided" && <Button variant="link" size="sm" aria-label="Cambiar correo electrónico" className="h-auto">Cambiar</Button>}>
                nombre-de-usuario-muy-largo@departamento.ejemplo.com
              </DescriptionItem>
              <DescriptionItem term="Estado"><Badge variant="success">Activo</Badge></DescriptionItem>
              <DescriptionItem term="Teléfono" />
            </DescriptionList>
          ))}
        </div>
      </Example>
      <Example title="Vertical">
        <div className="flex w-full max-w-xl flex-col gap-10">
          {(["default", "divided"] as const).map((variant) => (
            <DescriptionList key={variant} variant={variant} orientation="vertical">
              <DescriptionItem term="Nombre">Ana García</DescriptionItem>
              <DescriptionItem term="Correo electrónico" action={variant === "divided" && <Button variant="link" size="sm" aria-label="Cambiar correo electrónico" className="h-auto">Cambiar</Button>}>
                nombre-de-usuario-muy-largo@departamento.ejemplo.com
              </DescriptionItem>
              <DescriptionItem term="Estado"><Badge variant="success">Activo</Badge></DescriptionItem>
              <DescriptionItem term="Teléfono" />
            </DescriptionList>
          ))}
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex w-full max-w-xl flex-col gap-10">
          {(["md", "sm"] as const).map((size) => (
            <DescriptionList key={size} size={size}>
              <DescriptionItem term="Nombre">Ana García</DescriptionItem>
              <DescriptionItem term="Correo electrónico">
                nombre-de-usuario-muy-largo@departamento.ejemplo.com
              </DescriptionItem>
              <DescriptionItem term="Estado"><Badge variant="success">Activo</Badge></DescriptionItem>
              <DescriptionItem term="Teléfono" />
            </DescriptionList>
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
