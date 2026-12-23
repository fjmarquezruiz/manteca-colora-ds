import { InputOTP, type InputOTPProps, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"

function Code(props: Partial<Pick<InputOTPProps, "aria-label" | "aria-invalid" | "aria-describedby" | "defaultValue" | "disabled" | "size">>) {
  return (
    <InputOTP maxLength={6} pattern="^[0-9]*$" inputMode="numeric" {...props}>
      <InputOTPGroup>{[0, 1, 2].map((i) => <InputOTPSlot key={i} index={i} />)}</InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>{[3, 4, 5].map((i) => <InputOTPSlot key={i} index={i} />)}</InputOTPGroup>
    </InputOTP>
  )
}

export default function Demo() {
  return (
    <div className="flex flex-col gap-4">
      <Code aria-label="Código sm" size="sm" />
      <Code aria-label="Código" />
      <Code aria-label="Código con error" aria-invalid aria-describedby="otp-error" defaultValue="481920" />
      <p id="otp-error" className="text-sm text-danger-link">El código no es correcto.</p>
      <Code aria-label="Código desactivado" disabled defaultValue="481920" />
    </div>
  )
}
