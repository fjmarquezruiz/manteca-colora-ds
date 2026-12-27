# Password Input

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2343-4382) · [Código](../../code/manteca-ui/src/components/ui/password-input.tsx) · shadcn: no tiene

Contraseña con un botón para mostrarla u ocultarla.

## Variantes (21)

| Propiedad | Valores |
| --- | --- |
| size | sm 32, md 40, lg 48 px |
| state | default, hover, focus, filled, visible, disabled, error |

Código: `size`, `status` y las props de un `<input>`, salvo `type`. Figma: `placeholder` y `value` son del Input Group que lleva dentro.

## Uso

- Para escribir una contraseña: entrar, registrarse o cambiarla.
- Códigos de un solo uso, [Input OTP](input-otp.md).

## Sí y no

| Sí | No |
| --- | --- |
| Usa el mismo campo en inicio de sesión, registro y ajustes. | No pidas la contraseña dos veces. |
| Di los requisitos antes de escribir, en la descripción. | No la muestres al abrir la pantalla. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Campo | El de [Input Group](input-group.md). |
| Botón | IconButton ghost: `eye` la muestra y `eye-off` la oculta. |

## Ejemplo

```tsx
import { Field, FieldDescription } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { PasswordInput } from "@/components/ui/password-input"

<Field>
  <Label>Contraseña nueva</Label>
  <FieldDescription>Al menos 8 caracteres.</FieldDescription>
  <PasswordInput autoComplete="new-password" />
</Field>
```

## Comportamiento y accesibilidad

- El botón cambia de nombre: «Mostrar contraseña» u «Ocultar contraseña».
- Al enviar el formulario se oculta sola, para que el navegador no la guarde como texto.
- Pon `autoComplete="current-password"` o `"new-password"` para que funcionen los gestores de contraseñas. Se puede pegar.
- Sin corrección ortográfica ni mayúscula automática.

## Tokens

Los de Input Group y Button. Sin tokens nuevos.
