# Input OTP

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2093-164) · [Código](../../code/manteca-ui/src/components/ui/input-otp.tsx) · shadcn: [Input OTP](https://ui.shadcn.com/docs/components/input-otp)

Código de verificación de longitud fija, sobre `input-otp`. Partes: Group, Slot, Separator.

## Variantes (15)

| Propiedad | Valores |
| --- | --- |
| size | sm (32 px), md (40 px), lg (48 px) |
| state | default, focus, filled, error, disabled |

Input OTP Slot: size × default, filled, focus, error, disabled.

## Uso

- Para códigos de verificación de longitud fija.
- No lo uses para contraseñas ni teléfonos.

## Sí y no

| Sí | No |
| --- | --- |
| Permite pegar el código. | No lo uses para contraseñas. |
| Explica dónde llega el código. | No borres todo al fallar. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Casillas | Sí | Un carácter por casilla (`InputOTPSlot`). |
| Grupo | Sí | `InputOTPGroup`. |
| Separador | No | Divide grupos. |

## Ejemplo

```tsx
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"

<InputOTP maxLength={4} aria-label="Código de verificación">
  <InputOTPGroup>
    {[0, 1, 2, 3].map((index) => <InputOTPSlot key={index} index={index} />)}
  </InputOTPGroup>
</InputOTP>
```

## Comportamiento y accesibilidad

- Es un único input: el lector no anuncia seis campos.
- Permite pegar y autorrellenar (`one-time-code`).
- El error necesita mensaje visible, `aria-invalid` y `aria-describedby`.

## Tokens

Los de campo (`field-*`), `input`. Sin tokens nuevos.
