import { cva } from "class-variance-authority"

/**
 * Estilos compartidos por Input y Textarea.
 * El foco dibuja un anillo de 2 px por fuera, separado 2 px, del color del tipo.
 */
export const fieldVariants = cva(
  "w-full min-w-0 rounded-md border bg-field text-foreground transition-colors placeholder:text-field-placeholder hover:bg-field-hover focus-visible:outline-2 focus-visible:outline-offset-2 read-only:bg-muted read-only:placeholder:text-muted-foreground disabled:pointer-events-none disabled:border-border disabled:bg-disabled disabled:text-disabled-foreground disabled:placeholder:text-disabled-foreground",
  {
    variants: {
      status: {
        default: "border-input hover:border-field-border-hover focus-visible:outline-ring",
        error: "border-danger-border focus-visible:outline-danger-border",
        success: "border-success-border focus-visible:outline-success-border",
        warning: "border-warning-border focus-visible:outline-warning-border",
      },
      size: { sm: "px-3 py-1.5 text-xs pointer-coarse:text-base", md: "px-3 py-2 text-sm pointer-coarse:text-base", lg: "px-4 py-2.5 text-base" },
    },
    defaultVariants: { status: "default", size: "md" },
  }
)

export type FieldOptions = {
  /** Tamaño: sm, md (por defecto) o lg. */
  size?: "sm" | "md" | "lg"
  /** Resultado de la validación; equivale a `type` en Figma. */
  status?: "default" | "error" | "success" | "warning"
}
