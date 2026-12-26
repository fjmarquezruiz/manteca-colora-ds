"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

/** Color del punto y del círculo con icono. */
const tones = {
  default: { dot: "bg-input", icon: "bg-muted text-foreground" },
  info: { dot: "bg-info-border", icon: "bg-info text-info-foreground" },
  success: { dot: "bg-success-border", icon: "bg-success text-success-foreground" },
  warning: { dot: "bg-warning-border", icon: "bg-warning text-warning-foreground" },
  danger: { dot: "bg-field-border-error", icon: "bg-destructive text-destructive-foreground" },
}

const Size = React.createContext<"sm" | "md">("md")

/** Historial de actividad. Nómbralo con `aria-label`. Para los pasos de un proceso, usa Stepper. */
export function Timeline({ className, size = "md", ...props }: React.ComponentProps<"ol"> & {
  /** Texto y espaciado. */
  size?: "sm" | "md"
}) {
  return (
    <Size.Provider value={size}>
      <ol data-slot="timeline" className={cn("flex w-full min-w-0 flex-col", className)} {...props} />
    </Size.Provider>
  )
}

export interface TimelineItemProps extends Omit<React.ComponentProps<"li">, "title"> {
  /** Qué ha pasado. */
  title: React.ReactNode
  /** Fecha visible, p. ej. «Hoy, 10:24». */
  time?: string
  /** Fecha para máquinas (ISO), p. ej. `2026-12-23T10:24`. */
  dateTime?: string
  /** Icono de Tabler o Avatar en lugar del punto. */
  icon?: React.ReactNode
  /** Color de la marca. No es la única señal: dilo también en `title`. */
  variant?: keyof typeof tones
  /** Descripción o detalle. */
  children?: React.ReactNode
}

/** Un suceso del historial, dentro de `Timeline`. */
export function TimelineItem({ className, title, time, dateTime, icon, variant = "default", children, ...props }: TimelineItemProps) {
  const sm = React.useContext(Size) === "sm"
  const box = sm ? "size-6" : "size-8"
  return (
    <li data-slot="timeline-item" className={cn("group/timeline flex min-w-0 gap-3", className)} {...props}>
      <span aria-hidden className="flex shrink-0 flex-col items-center">
        {icon ? (
          <span className={cn("flex shrink-0 items-center justify-center overflow-hidden rounded-full [&>svg]:size-4", box, tones[variant].icon)}>{icon}</span>
        ) : (
          <span className={cn("flex shrink-0 items-center justify-center", box)}><span className={cn("size-2 rounded-full", tones[variant].dot)} /></span>
        )}
        <span className="w-px flex-1 bg-border group-last/timeline:hidden" />
      </span>
      <div className={cn("flex min-w-0 flex-1 flex-col gap-0.5 group-last/timeline:pb-0", sm ? "pt-0.5 pb-4 text-sm" : "pt-1 pb-6 text-base")}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <p className="min-w-0 font-medium wrap-break-word">{title}</p>
          {time && <time dateTime={dateTime} className={cn("shrink-0 text-foreground-subtle", sm ? "text-xs" : "text-sm")}>{time}</time>}
        </div>
        {children && <div className={cn("wrap-break-word text-foreground-subtle", sm ? "text-xs" : "text-sm")}>{children}</div>}
      </div>
    </li>
  )
}
