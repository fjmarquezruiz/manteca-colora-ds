"use client"

import * as React from "react"
import { Alert } from "@/components/ui/alert"
import { Link } from "@/components/ui/link"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

export interface FormSectionProps extends Omit<React.ComponentProps<"section">, "title"> {
  /** Título de la sección. */
  title: React.ReactNode
  /** Nivel del título según la página. */
  as?: "h2" | "h3"
  /** Explicación bajo el título. */
  description?: React.ReactNode
  /** `aside` pone el título a la izquierda de los campos cuando hay sitio. */
  layout?: "stacked" | "aside"
  /** Separator encima. Ponlo desde la segunda sección. */
  divider?: boolean
  /** Uno o más Field. */
  children: React.ReactNode
}

/** Grupo de campos con título dentro de un formulario. */
export function FormSection({ className, title, as: Title = "h2", description, layout = "stacked", divider, children, ...props }: FormSectionProps) {
  const id = React.useId()
  const aside = layout === "aside"
  return (
    <section data-slot="form-section" aria-labelledby={id} className={cn("@container flex w-full min-w-0 flex-col gap-8", className)} {...props}>
      {divider && <Separator />}
      <div className={cn("grid gap-6", aside && "@2xl:grid-cols-3 @2xl:gap-8")}>
        <div className="flex flex-col gap-1">
          <Title id={id} className="text-lg font-bold">{title}</Title>
          {description && <p className="max-w-prose text-sm text-foreground-subtle">{description}</p>}
        </div>
        <div className={cn("flex min-w-0 flex-col gap-5", aside && "@2xl:col-span-2")}>{children}</div>
      </div>
    </section>
  )
}

/** Botones del formulario: primero el principal. */
export function FormActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="form-actions" className={cn("flex flex-wrap items-center gap-2", className)} {...props} />
}

export interface FormError {
  /** `id` del control con el error. */
  field: string
  message: string
}

/** Lleva el foco al control o, si es un grupo, a su primer control. */
function goTo(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  const inner = target.matches("input, select, textarea, button, [tabindex]") ? target : target.querySelector<HTMLElement>("input, select, textarea, button, [tabindex='0']")
  const control = inner ?? target
  // Al centro, para que se vea también la etiqueta.
  control.scrollIntoView({ block: "center" })
  control.focus({ preventScroll: true })
}

/**
 * Resumen de errores, encima del formulario. Se muestra al enviar, no mientras se escribe, y toma el foco al aparecer.
 * Para que lo recupere en cada envío, cambia su `key`. Repite el mensaje de cada campo con las mismas palabras.
 */
export function ErrorSummary({ errors, title, autoFocus = true, className, ...props }: Omit<React.ComponentProps<typeof Alert>, "title" | "variant" | "children" | "action" | "onClose"> & {
  /** Errores: `id` del control y mensaje. */
  errors: FormError[]
  /** Título. Por defecto cuenta los errores. */
  title?: string
  /** Toma el foco al aparecer. */
  autoFocus?: boolean
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const id = React.useId()
  const shown = errors.length > 0
  React.useEffect(() => {
    if (shown && autoFocus) ref.current?.focus()
  }, [shown, autoFocus])
  if (!shown) return null
  return (
    <Alert
      ref={ref}
      // Con el foco ya se lee entero; sin él, hay que avisar.
      role={autoFocus ? "group" : "alert"}
      aria-labelledby={id}
      tabIndex={-1}
      data-slot="error-summary"
      variant="danger"
      title={<span id={id}>{title ?? (errors.length === 1 ? "Hay un error en el formulario" : `Hay ${errors.length} errores en el formulario`)}</span>}
      className={cn("outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)}
      {...props}
    >
      <ul className="flex flex-col">
        {errors.map((error) => (
          <li key={error.field}>
            <Link
              href={`#${error.field}`}
              size="sm"
              className="min-h-6 text-inherit hover:text-inherit active:text-inherit"
              onClick={(e) => {
                e.preventDefault()
                goTo(error.field)
              }}
            >
              {error.message}
            </Link>
          </li>
        ))}
      </ul>
    </Alert>
  )
}
