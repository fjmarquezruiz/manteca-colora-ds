import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const choiceCardVariants = cva(
  cn(
    "group/choice flex w-full cursor-pointer items-start gap-2 rounded-xl border bg-card text-card-foreground transition-colors outline-none",
    // La elegida manda sobre hover y error; desactivada manda sobre todo.
    "not-has-data-[state=checked]:hover:border-outline-border-hover has-data-[state=checked]:border-outline-border-pressed",
    "not-has-data-[state=checked]:has-aria-invalid:border-field-border-error not-has-data-[state=checked]:in-aria-invalid:border-field-border-error",
    "has-disabled:pointer-events-none has-disabled:text-field-foreground-disabled has-disabled:not-has-data-[state=checked]:border-outline-border-disabled has-disabled:has-data-[state=checked]:border-outline-border-disabled",
    // El anillo de foco rodea la tarjeta, no el control.
    "has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background [&_[data-choice]]:mt-0.5 [&_[data-choice]]:focus-visible:ring-0 [&_[data-choice]]:focus-visible:ring-offset-0"
  ),
  {
    variants: {
      /** Espaciado y texto. */
      size: { sm: "p-3 text-xs", md: "p-4 text-sm" },
    },
    defaultVariants: { size: "md" },
  }
)

/**
 * Tarjeta que es una opción, p. ej. un plan. Dentro va un `RadioGroupItem` (una sola) o un `Checkbox` (varias)
 * y un `ChoiceCardContent`. Toda la tarjeta es pulsable. Si el control va `disabled`, pon también `aria-disabled` en la tarjeta.
 */
export function ChoiceCard({ className, size, ...props }: React.ComponentProps<"label"> & VariantProps<typeof choiceCardVariants>) {
  return <label data-slot="choice-card" data-size={size ?? "md"} className={cn(choiceCardVariants({ size }), className)} {...props} />
}

export function ChoiceCardContent({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="choice-card-content" className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)} {...props} />
}

export function ChoiceCardTitle({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="choice-card-title" className={cn("font-medium", className)} {...props} />
}

export function ChoiceCardDescription({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="choice-card-description" className={cn("text-sm text-field-helper group-has-disabled/choice:text-field-helper-disabled group-data-[size=sm]/choice:text-xs", className)} {...props} />
}
