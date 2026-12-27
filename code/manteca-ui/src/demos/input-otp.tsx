import { InputOTP, type InputOTPProps, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import { Example } from "@/docs/example"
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
    <>
      <Example title="Tamaños">
        <div className="flex w-full max-w-md flex-col gap-4">
          {(["sm", "md", "lg"] as const).map((size) => <Code key={size} size={size} aria-label={`Código ${size}`} />)}
        </div>
      </Example>
      <Example title="Con error y desactivado">
        <div className="flex w-full max-w-md flex-col gap-4">
          <Code aria-label="Código con error" aria-invalid aria-describedby="otp-error" defaultValue="481920" />
          <p id="otp-error" className="text-sm text-danger-link">El código no es correcto.</p>
          <Code aria-label="Código desactivado" disabled defaultValue="481920" />
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="InputOTP"
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, maxLength: { options: ["4", "6"], value: "6" }, separator: true, disabled: false, "aria-invalid": false }}
        slots={["maxLength", "separator"]}
        code={({ maxLength, separator }, props) => {
          const n = Number(maxLength)
          const group = (from: number, to: number) => `  <InputOTPGroup>\n${Array.from({ length: to - from }, (_, i) => `    <InputOTPSlot index={${from + i}} />`).join("\n")}\n  </InputOTPGroup>`
          const inner = separator ? [group(0, n / 2), "  <InputOTPSeparator />", group(n / 2, n)].join("\n") : group(0, n)
          return `<InputOTP maxLength={${n}} aria-label="Código"${props}>\n${inner}\n</InputOTP>`
        }}
        render={({ maxLength, separator, ...args }) => {
          const n = Number(maxLength)
          const group = (from: number, to: number) => <InputOTPGroup>{Array.from({ length: to - from }, (_, i) => <InputOTPSlot key={i} index={from + i} />)}</InputOTPGroup>
          return (
            <InputOTP key={`${n}${separator}`} maxLength={n} aria-label="Código de ejemplo" {...args}>
              {separator ? <>{group(0, n / 2)}<InputOTPSeparator />{group(n / 2, n)}</> : group(0, n)}
            </InputOTP>
          )
        }}
      />
      <Examples />
    </>
  )
}
