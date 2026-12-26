"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"
import { useFieldControl } from "./field-context"

const sizes = {
  sm: ["h-4 w-7", "size-3 data-[state=checked]:translate-x-3"],
  md: ["h-5 w-9", "size-4 data-[state=checked]:translate-x-4"],
  lg: ["h-6 w-11", "size-5 data-[state=checked]:translate-x-5"],
}

/** Ajuste con efecto inmediato. */
export function Switch(input: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  /** Tamaño del interruptor. */
  size?: "sm" | "md" | "lg"
}) {
  const { className, size = "md", status, ...props } = useFieldControl(input)
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-choice={size}
      aria-invalid={status === "error" || undefined}
      className={cn(
        "peer group relative after:absolute after:inset-x-0 after:top-1/2 after:h-6 after:-translate-y-1/2 inline-flex shrink-0 items-center rounded-full bg-input px-0.5 outline-none transition-colors hover:bg-field-border-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:bg-layer-04 data-[state=checked]:bg-primary data-[state=checked]:hover:bg-primary-hover disabled:data-[state=checked]:bg-primary-disabled",
        sizes[size][0],
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "block rounded-full bg-background transition-transform group-disabled:data-[state=checked]:bg-primary-foreground-disabled",
          sizes[size][1]
        )}
      />
    </SwitchPrimitive.Root>
  )
}
