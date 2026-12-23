import { cva } from "class-variance-authority"

/**
 * Estilos compartidos por Input y Textarea.
 * El foco suma un anillo interior de 1 px al borde (2 px visibles) y conserva el color del tipo.
 */
export const fieldVariants = cva(
  "w-full min-w-0 rounded-lg border bg-field text-field-foreground outline-none transition-colors placeholder:text-field-placeholder hover:bg-field-hover focus-visible:ring-1 focus-visible:ring-inset read-only:bg-field-readonly read-only:placeholder:text-field-foreground-secondary disabled:pointer-events-none disabled:border-field-border-disabled disabled:bg-field-disabled disabled:text-field-foreground-disabled disabled:placeholder:text-field-foreground-disabled",
  {
    variants: {
      status: {
        default: "border-input hover:border-field-border-hover focus-visible:border-field-border-focus focus-visible:ring-field-border-focus",
        error: "border-field-border-error focus-visible:ring-field-border-error",
        success: "border-field-border-success focus-visible:ring-field-border-success",
        warning: "border-field-border-warning focus-visible:ring-field-border-warning",
      },
      size: { sm: "px-3 py-1.5 text-sm", md: "px-3 py-2 text-base", lg: "px-4 py-2.5 text-lg" },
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
