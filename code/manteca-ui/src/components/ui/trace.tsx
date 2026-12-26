import * as React from "react"
import { IconCircleCheck, IconCircleDashed, IconCircleX, IconLoader2, IconChevronDown } from "@tabler/icons-react"
import { Collapsible as Primitive } from "radix-ui"
import { cn } from "@/lib/utils"

const states = {
  pending: { icon: IconCircleDashed, label: "Pendiente", tone: "text-foreground-subtle" },
  running: { icon: IconLoader2, label: "En curso", tone: "animate-spin motion-reduce:animate-none" },
  done: { icon: IconCircleCheck, label: "Hecho", tone: "" },
  error: { icon: IconCircleX, label: "Error", tone: "text-field-helper-error" },
}

/** Pasos de un agente. `aria-label` nombra la traza. */
export function Trace({ className, children, ...props }: React.ComponentProps<"ol"> & { "aria-label": string }) {
  return (
    <ol data-slot="trace" className={cn("flex w-full min-w-0 flex-col gap-1", className)} {...props}>
      {React.Children.map(children, (child) => child && <li>{child}</li>)}
    </ol>
  )
}

export interface TraceStepProps extends React.ComponentProps<"div"> {
  /** Qué hace el paso. */
  title: string
  /** Dato breve: duración, resultado o motivo del error. */
  description?: string
  /** Pendiente, en curso, hecho o con error. */
  status?: keyof typeof states
  /** Empieza desplegado. */
  defaultOpen?: boolean
  /** Detalle desplegable. Sin él la fila no es interactiva. */
  children?: React.ReactNode
}

/** Un paso de la traza. */
export function TraceStep({ title, description, status = "done", defaultOpen, children, className, ...props }: TraceStepProps) {
  const { icon: Icon, label, tone } = states[status]
  const row = (
    <>
      <Icon aria-hidden className={cn("size-4 shrink-0", tone)} />
      <span className="sr-only">{label}: </span>
      <span className={cn("min-w-0 truncate", status === "pending" && "text-foreground-subtle")}>{title}</span>
      {description && <span className={cn("min-w-0 truncate", status === "error" ? "text-field-helper-error" : "text-foreground-subtle")}>{description}</span>}
    </>
  )
  const rowClass = "flex min-h-8 w-full items-center gap-2 rounded-md px-2 text-left text-sm"

  if (!children)
    return (
      <div data-slot="trace-step" data-status={status} className={cn(rowClass, className)} {...props}>
        {row}
      </div>
    )

  return (
    <Primitive.Root data-slot="trace-step" data-status={status} defaultOpen={defaultOpen} className={className} {...props}>
      <Primitive.Trigger className={cn(rowClass, "group outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:relative focus-visible:z-10")}>
        {row}
        <IconChevronDown aria-hidden className="ml-auto size-4 shrink-0 transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none" />
      </Primitive.Trigger>
      <Primitive.Content className="overflow-hidden">
        <div className="ml-4 border-l py-1 pl-4 text-sm text-foreground-subtle">{children}</div>
      </Primitive.Content>
    </Primitive.Root>
  )
}
