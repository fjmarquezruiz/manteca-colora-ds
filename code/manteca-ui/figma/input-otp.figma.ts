// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2093-164
// source=src/components/ui/input-otp.tsx
// component=InputOtp
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "input-otp",
  example: figma.code`<InputOTP size="${vSize}" maxLength={4} aria-label="Código de verificación">
  <InputOTPGroup>
    {[0, 1, 2, 3].map((index) => <InputOTPSlot key={index} index={index} />)}
  </InputOTPGroup>
</InputOTP>`,
  imports: ["import { InputOTP, InputOTPGroup, InputOTPSlot } from \"@/components/ui/input-otp\""],
  metadata: { nestable: true },
}
