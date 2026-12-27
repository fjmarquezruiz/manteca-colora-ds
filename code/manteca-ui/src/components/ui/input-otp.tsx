"use client"

import * as React from "react"
import { OTPInput, OTPInputContext } from "input-otp"
import { cn } from "@/lib/utils"
import { useFieldControl } from "./field-context"

const sizes = { sm: "size-8 text-xs pointer-coarse:text-base", md: "size-10 text-sm pointer-coarse:text-base", lg: "size-12 text-base" }
const Ctx = React.createContext<{ size: keyof typeof sizes; invalid: boolean; disabled: boolean }>({ size: "md", invalid: false, disabled: false })

/** Código de verificación. Un único input real; pinta las casillas con InputOTPSlot. */
// OTPInput acepta `render` o `children`: hay que omitir `size` en cada rama.
type OmitSize<T> = T extends unknown ? Omit<T, "size"> : never
export type InputOTPProps = OmitSize<React.ComponentProps<typeof OTPInput>> & {
  /** Lado de las casillas. */
  size?: keyof typeof sizes
}

export function InputOTP({ size = "md", containerClassName, className, ...own }: InputOTPProps) {
  const { status, ...linked } = useFieldControl(own)
  const props = { ...linked, "aria-invalid": own["aria-invalid"] ?? (status === "error" || undefined) }
  // input-otp siempre pasa `value` al input: `defaultValue` se resuelve aquí para no mezclar ambos.
  const { defaultValue, value, onChange, ...rest } = props
  const [inner, setInner] = React.useState(String(defaultValue ?? ""))
  return (
    <Ctx.Provider value={{ size, invalid: !!props["aria-invalid"] && props["aria-invalid"] !== "false", disabled: !!props.disabled }}>
      <OTPInput
        data-slot="input-otp"
        autoComplete="one-time-code"
        containerClassName={cn("flex max-w-full items-center gap-2", containerClassName)}
        className={cn("disabled:cursor-default", className)}
        {...(rest as React.ComponentProps<typeof OTPInput>)}
        value={value ?? inner}
        onChange={(next: string) => {
          setInner(next)
          onChange?.(next)
        }}
      />
    </Ctx.Provider>
  )
}
export function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex min-w-0 items-center gap-2", className)} {...props} />
}
export function InputOTPSlot({ index, className, ...props }: React.ComponentProps<"div"> & {
  /** Posición de la casilla, desde 0. */
  index: number
}) {
  const { slots } = React.useContext(OTPInputContext)
  const { size, invalid, disabled } = React.useContext(Ctx)
  const { char, hasFakeCaret, isActive } = slots[index] ?? {}
  return (
    <div
      data-active={isActive || undefined}
      className={cn(
        "relative flex min-w-0 items-center justify-center rounded-lg border border-input bg-field text-field-foreground",
        sizes[size],
        invalid && "border-field-border-error",
        disabled && "border-field-border-disabled bg-field-disabled text-field-foreground-disabled",
        isActive && "z-10 ring-2 ring-field-border-focus ring-offset-2 ring-offset-background",
        isActive && invalid && "border-field-border-error ring-field-border-error",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && <span aria-hidden className={cn("absolute w-px animate-caret-blink bg-field-foreground motion-reduce:animate-none", size === "lg" ? "h-5" : "h-4")} />}
    </div>
  )
}
export function InputOTPSeparator(props: React.ComponentProps<"div">) {
  return (
    <div aria-hidden {...props}>
      <div className="h-0.5 w-2 bg-input" />
    </div>
  )
}
