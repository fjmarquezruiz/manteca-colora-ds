"use client"

import * as React from "react"
import { Field, FieldDescription } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const Size = React.createContext<"sm" | "md">("md")

export interface SettingsGroupProps extends Omit<React.ComponentProps<"section">, "title"> {
  /** Título del grupo. */
  title?: React.ReactNode
  /** Nivel del título según la página. */
  as?: "h2" | "h3"
  /** Explicación bajo el título. */
  description?: React.ReactNode
  /** `outline` encierra las filas en un borde. */
  variant?: "default" | "outline"
  /** Espaciado de las filas. */
  size?: "sm" | "md"
}

/** Ajustes de un mismo tema, separados por líneas. */
export function SettingsGroup({ className, title, as: Title = "h2", description, variant = "outline", size = "md", children, ...props }: SettingsGroupProps) {
  const id = React.useId()
  return (
    <Size.Provider value={size}>
      <section data-slot="settings-group" aria-labelledby={title ? id : undefined} className={cn("flex w-full min-w-0 flex-col gap-3", className)} {...props}>
        {title && (
          <div className="flex flex-col gap-1">
            <Title id={id} className={cn("font-bold", size === "sm" ? "text-sm" : "text-base")}>{title}</Title>
            {description && <p className="text-sm text-foreground-subtle">{description}</p>}
          </div>
        )}
        <div className={cn("flex flex-col divide-y", variant === "outline" && cn("rounded-lg border", size === "sm" ? "*:px-3" : "*:px-4"))}>{children}</div>
      </section>
    </Size.Provider>
  )
}

export interface SettingsRowProps extends Omit<React.ComponentProps<typeof Field>, "title" | "orientation"> {
  /** Nombre del ajuste; es la etiqueta del control. */
  title: React.ReactNode
  /** Explicación del ajuste. */
  description?: React.ReactNode
  /** Icono de Tabler, decorativo. */
  icon?: React.ReactNode
  /** Un control: Switch, Select (con ancho, p. ej. `w-44`) o Button. Si no cabe al lado, baja. */
  children: React.ReactNode
}

/** Un ajuste con su control. El título es la etiqueta: se enlaza solo, como en Field. */
export function SettingsRow({ className, title, description, icon, disabled, children, ...props }: SettingsRowProps) {
  const sm = React.useContext(Size) === "sm"
  return (
    <Field data-slot="settings-row" orientation="horizontal" disabled={disabled} className={cn("w-full min-w-0 items-center gap-3", sm ? "py-2" : "py-4", className)} {...props}>
      {icon && <span aria-hidden className={cn("flex shrink-0 [&>svg]:size-5", disabled && "text-field-foreground-disabled")}>{icon}</span>}
      <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex min-w-0 flex-1 basis-40 flex-col gap-0.5">
          <Label size={sm ? "sm" : "md"}>{title}</Label>
          {description && <FieldDescription className={sm ? "text-xs" : undefined}>{description}</FieldDescription>}
        </div>
        <div className="flex max-w-full shrink-0 items-center gap-2">{children}</div>
      </div>
    </Field>
  )
}
