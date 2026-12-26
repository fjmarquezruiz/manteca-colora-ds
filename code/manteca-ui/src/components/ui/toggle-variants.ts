import { cva } from "class-variance-authority"

/** Estilos compartidos por Toggle y Toggle Group. */
export const toggleVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent font-medium whitespace-nowrap text-ghost-foreground outline-none transition-colors motion-reduce:transition-none hover:bg-accent active:bg-accent-pressed focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:text-ghost-foreground-disabled data-[state=on]:border-transparent data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:hover:bg-primary-hover data-[state=on]:active:bg-primary-pressed data-[state=on]:disabled:bg-primary-disabled data-[state=on]:disabled:text-primary-foreground-disabled [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "",
        outline:
          "border-outline-border hover:border-outline-border-hover active:border-outline-border-pressed disabled:border-outline-border-disabled",
      },
      size: {
        sm: "h-8 min-w-8 gap-1.5 px-2 text-sm [&_svg]:size-4",
        md: "h-10 min-w-10 gap-2 px-3 text-base [&_svg]:size-5",
        lg: "h-12 min-w-12 gap-2 px-4 text-lg [&_svg]:size-6",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
)

/** Dentro de Toggle Group o Toolbar el foco va por dentro; activado, deja un hueco para separarse del relleno. */
export const toggleInside =
  "focus-visible:ring-inset focus-visible:ring-offset-0 data-[state=on]:focus-visible:outline-2 data-[state=on]:focus-visible:outline-solid data-[state=on]:focus-visible:-outline-offset-4 data-[state=on]:focus-visible:outline-background data-[state=on]:focus-visible:border-ring"
