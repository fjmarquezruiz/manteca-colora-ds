# Login en tarjeta

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2356-2284) · [Código](../../code/manteca-ui/src/templates/login-card.tsx) · [Plan](../../inventario/plantillas.md)

Acceso en una tarjeta centrada, con Google o Apple, o con correo y contraseña.

## Piezas

Card, Button, Separator, Field, Input, Password Input, Link y Toast.

## Layout

Columna centrada sobre `layer-02`. La tarjeta mide 384 px como máximo; marca encima y texto legal debajo. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Al enviar con errores, el foco va al primer campo mal escrito.

## Opción: acceso de empresa (SSO)

Pide solo el correo de trabajo. Según su dominio, el segundo paso ofrece inicio único o contraseña, con «Usar otro correo» para volver. Al cambiar de paso, el foco va al título. [Ejemplo completo](https://github.com/fjmarquezruiz/manteca-colora-ds/blob/2ada4f4f47dd4a1a767954362f6450fadbc94a7f/code/manteca-ui/src/templates/login-sso.tsx).

```tsx
import { Button } from "@/components/ui/button"
import { Field, FieldDescription } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<form className="flex flex-col gap-4">
  <Field>
    <Label>Correo de trabajo</Label>
    <FieldDescription>Si tu empresa usa inicio único, te llevamos a él.</FieldDescription>
    <Input name="email" type="email" autoComplete="username" placeholder="nombre@tuempresa.com" />
  </Field>
  <Button type="submit">Continuar</Button>
</form>
```

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/login-card
```

Los datos son de ejemplo: cámbialos por los tuyos.
