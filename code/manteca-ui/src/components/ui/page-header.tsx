import * as React from "react"
import { cn } from "@/lib/utils"

export interface PageHeaderProps extends Omit<React.ComponentProps<"header">, "title"> {
  /** Título de la página. */
  title: React.ReactNode
  /** Nivel del título. Una página tiene un solo `h1`. */
  as?: "h1" | "h2"
  /** Tamaño del título y espaciado. */
  size?: "sm" | "md"
  /** Un Breadcrumb. */
  breadcrumb?: React.ReactNode
  /** Estado de la página: un Badge junto al título. */
  tag?: React.ReactNode
  /** Explicación bajo el título. */
  description?: React.ReactNode
  /** Botones; como mucho uno `primary`. En estrecho bajan de línea. */
  actions?: React.ReactNode
  /** `TabsList` con `variant="line"`. Sustituye a la línea inferior. */
  children?: React.ReactNode
}

/** Cabecera de página: dónde estás, qué es y qué puedes hacer. */
export function PageHeader({ className, title, as: Title = "h1", size = "md", breadcrumb, tag, description, actions, children, ...props }: PageHeaderProps) {
  const sm = size === "sm"
  return (
    <header data-slot="page-header" className={cn("flex w-full min-w-0 flex-col", sm ? "gap-3" : "gap-4", !children && (sm ? "border-b pb-3" : "border-b pb-4"), className)} {...props}>
      {breadcrumb}
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="flex min-w-0 flex-1 basis-64 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Title className={cn("min-w-0 font-bold wrap-break-word", sm ? "text-xl" : "text-2xl")}>{title}</Title>
            {tag}
          </div>
          {description && <p className={cn("max-w-prose text-foreground-subtle", sm ? "text-sm" : "text-base")}>{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {children}
    </header>
  )
}
