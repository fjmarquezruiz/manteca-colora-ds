"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"
import { useFieldControl } from "./field-context"

const sizes = { sm: { track: "h-1", thumb: "size-5" }, md: { track: "h-2", thumb: "size-6" } }

/**
 * Valor (o intervalo, con dos valores) dentro de un rango.
 * Da nombre a cada tirador con `thumbLabels`. Con un solo valor basta la etiqueta de su Field.
 */
export function Slider({
  className,
  size = "md",
  value,
  defaultValue,
  min = 0,
  max = 100,
  thumbLabels = [],
  getValueText,
  ...rest
}: React.ComponentProps<typeof SliderPrimitive.Root> & {
  /** Grosor de la pista y tamaño del tirador. */
  size?: keyof typeof sizes
  /** Nombre accesible de cada tirador. */
  thumbLabels?: string[]
  /** Cómo se lee el valor, p. ej. «20 €». */
  getValueText?: (value: number) => string
}) {
  const { status: _, "aria-describedby": describedBy, "aria-labelledby": labelledBy, ...props } = useFieldControl(rest, { group: true })
  const [inner, setInner] = React.useState(defaultValue ?? [min])
  const values = value ?? inner
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      value={values}
      min={min}
      max={max}
      {...props}
      onValueChange={(v) => {
        setInner(v)
        props.onValueChange?.(v)
      }}
      className={cn("group/slider relative flex w-full touch-none items-center select-none", size === "sm" ? "h-5" : "h-6", className)}
    >
      <SliderPrimitive.Track className={cn("relative grow overflow-hidden rounded-full bg-layer-04", sizes[size].track)}>
        <SliderPrimitive.Range className="absolute h-full bg-primary group-data-disabled/slider:bg-primary-foreground-disabled" />
      </SliderPrimitive.Track>
      {values.map((v, i) => (
        <SliderPrimitive.Thumb
          key={i}
          aria-label={thumbLabels[i] ?? props["aria-label"]}
          aria-labelledby={thumbLabels[i] ? undefined : labelledBy}
          aria-describedby={describedBy}
          aria-valuetext={getValueText?.(v)}
          className={cn(
            "relative block shrink-0 rounded-full border-2 border-primary bg-background outline-none after:absolute after:top-1/2 after:left-1/2 after:size-11 after:-translate-1/2 hover:bg-muted focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-disabled:pointer-events-none data-disabled:border-primary-foreground-disabled",
            sizes[size].thumb
          )}
        />
      ))}
    </SliderPrimitive.Root>
  )
}
