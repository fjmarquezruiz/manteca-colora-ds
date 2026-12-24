import { InputOTP, type InputOTPProps, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import { Playground } from "@/docs/playground"

function Code(props: Partial<Pick<InputOTPProps, "aria-label" | "aria-invalid" | "aria-describedby" | "defaultValue" | "disabled" | "size">>) {
  return (
    <InputOTP maxLength={6} pattern="^[0-9]*$" inputMode="numeric" {...props}>
      <InputOTPGroup>{[0, 1, 2].map((i) => <InputOTPSlot key={i} index={i} />)}</InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>{[3, 4, 5].map((i) => <InputOTPSlot key={i} index={i} />)}</InputOTPGroup>
    </InputOTP>
  )
}

function Examples() {
  return (
    <div className="flex flex-col gap-4">
      <Code aria-label="Código sm" size="sm" />
      <Code aria-label="Código" />
      <Code aria-label="Código lg" size="lg" />
      <Code aria-label="Código con error" aria-invalid aria-describedby="otp-error" defaultValue="481920" />
      <p id="otp-error" className="text-sm text-danger-link">El código no es correcto.</p>
      <Code aria-label="Código desactivado" disabled defaultValue="481920" />
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="InputOTP"
        fixed='maxLength={6} aria-label="Código"'
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, disabled: false, "aria-invalid": false }}
        body={'<InputOTPGroup>…</InputOTPGroup>'}
        render={(args) => (
        <Code aria-label="Código de ejemplo" {...args} />
        )}
      />
      <Examples />
    </>
  )
}
