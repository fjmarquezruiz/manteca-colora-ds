import * as React from "react"
import { IconAlertTriangle, IconCheck } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

export type Step = { label: string; description?: string; error?: boolean }

const dot = "flex shrink-0 items-center justify-center rounded-full"
const sizes = {
  sm: { dot: "size-6 text-xs", icon: "size-3", line: "top-8 left-[11px]", lineHz: "@lg:top-[11px] @lg:left-8", label: "text-xs", description: "text-xs" },
  md: { dot: "size-8 text-sm", icon: "size-4", line: "top-10 left-[15px]", lineHz: "@lg:top-[15px] @lg:left-10", label: "text-sm", description: "text-sm" },
}

/**
 * Pasos de un proceso lineal. `current` es el índice (desde 0); con `current === steps.length` todo está completado.
 * Con `onStepClick`, los pasos completados son botones. La versión horizontal pasa a vertical si su hueco mide menos de 512 px (`@lg`): dale un contenedor con ancho propio.
 */
export function Stepper({
  steps,
  current,
  orientation = "horizontal",
  onStepClick,
  size = "md",
  className,
  ...props
}: React.ComponentProps<"ol"> & {
  /** Pasos del proceso. */
  steps: Step[]
  /** Paso actual, desde 0. */
  current: number
  /** En fila o en columna. */
  orientation?: "horizontal" | "vertical"
  /** Con él, los pasos completados se pueden pulsar. */
  onStepClick?: (index: number) => void
  /** Tamaño del marcador y del texto. */
  size?: keyof typeof sizes
}) {
  const s = sizes[size]
  const hz = orientation === "horizontal"
  return (
    <div className={cn("w-full", hz && "@container", className)}>
      <ol data-slot="stepper" className={cn("flex w-full flex-col", hz && "@lg:flex-row @lg:gap-2")} {...props}>
        {steps.map((step, i) => {
          const status = step.error ? "error" : i < current ? "complete" : i === current ? "current" : "upcoming"
          const clickable = onStepClick && status === "complete"
          const Body = clickable ? "button" : "div"
          return (
            <li key={step.label} aria-current={i === current ? "step" : undefined} className={cn("relative flex", hz && "@lg:flex-1")}>
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className={cn(
                    "absolute bottom-2 w-0.5",
                    s.line,
                    hz && "@lg:right-0 @lg:bottom-auto @lg:h-0.5 @lg:w-auto",
                    hz && s.lineHz,
                    i < current ? "bg-primary" : "bg-border"
                  )}
                />
              )}
              <Body
                {...(clickable ? { type: "button" as const, onClick: () => onStepClick(i) } : {})}
                className={cn(
                  "group flex min-w-0 gap-3 text-left outline-none",
                  hz && "@lg:flex-col @lg:gap-2",
                  i < steps.length - 1 && "pb-4",
                  hz && "@lg:pb-0"
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    dot,
                    s.dot,
                    status === "complete" && "bg-primary text-primary-foreground group-hover:group-[button]:bg-primary-hover",
                    status === "current" && "border-2 border-primary font-medium",
                    status === "upcoming" && "border border-input text-foreground-subtle",
                    status === "error" && "border-2 border-field-border-error text-field-helper-error",
                    "group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-ring"
                  )}
                >
                  {status === "complete" ? <IconCheck className={s.icon} /> : status === "error" ? <IconAlertTriangle className={s.icon} /> : i + 1}
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className={cn(s.label, status === "current" && "font-medium", status === "upcoming" && "text-foreground-subtle", status === "error" && "text-field-helper-error", clickable && "group-hover:underline")}>
                    {step.label}
                    <span className="sr-only">{status === "complete" ? ", completado" : status === "error" ? ", con error" : ""}</span>
                  </span>
                  {step.description && <span className={cn(s.description, status === "error" ? "text-field-helper-error" : "text-foreground-subtle")}>{step.description}</span>}
                </span>
              </Body>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
