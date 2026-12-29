# Pie en columnas

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2373-11790) · [Código](../../code/manteca-ui/src/templates/footer-columns.tsx) · [Plan](../../inventario/plantillas.md)

Marca con redes y tres grupos de enlaces. Para tiendas y sitios con muchas páginas.

## Piezas

Link, IconButton y Separator.

## Layout

Marca y tres columnas desde 1024 px. Por debajo, la marca va arriba y los grupos en dos columnas (tres desde 640 px). Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Cada grupo es un `nav` con su título. Los botones de redes llevan el nombre de la red.

## Opción: con suscripción

Un formulario de correo a la izquierda de `FooterColumns`. Valida el correo y confirma con `role="status"`. [Ejemplo completo](https://github.com/fjmarquezruiz/manteca-colora-ds/blob/2ada4f4f47dd4a1a767954362f6450fadbc94a7f/code/manteca-ui/src/templates/footer-newsletter.tsx).

```tsx
import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<form className="flex max-w-md flex-col gap-2 xs:flex-row xs:items-start">
  <div className="min-w-0 flex-1">
    <Field>
      <Label className="sr-only">Correo electrónico</Label>
      <Input name="email" type="email" required autoComplete="email" placeholder="tu@correo.com" />
    </Field>
  </div>
  <Button type="submit">Suscribirme</Button>
</form>
```

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/footer-columns
```

Los datos son de ejemplo: cámbialos por los tuyos. Los enlaces, grupos y redes compartidos están en `page-parts`.
