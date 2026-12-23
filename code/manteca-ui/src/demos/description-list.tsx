import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"

export default function Demo() {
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
