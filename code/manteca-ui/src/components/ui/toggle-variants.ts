import { cva } from "class-variance-authority"

/** Estilos compartidos por Toggle y Toggle Group. */
export const toggleVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent font-medium whitespace-nowrap text-ghost-foreground outline-none transition-colors motion-reduce:transition-none hover:bg-accent active:bg-accent-pressed focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:text-ghost-foreground-disabled data-[state=on]:border-transparent data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:hover:bg-primary-hover data-[state=on]:active:bg-primary-pressed data-[state=on]:disabled:bg-primary-disabled data-[state=on]:disabled:text-primary-foreground-disabled [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      /** Sin borde o con borde. */
      variant: {
        default: "",
        outline:
          "border-outline-border hover:border-outline-border-hover active:border-outline-border-pressed disabled:border-outline-border-disabled",
      },
      /** Alto. `icon-*` para botones solo con icono. */
      size: {
        sm: "h-8 min-w-8 gap-1.5 px-3 text-xs [&_svg]:size-3.5",
        md: "h-10 min-w-10 gap-2 px-4 text-sm [&_svg]:size-4",
        lg: "h-12 min-w-12 gap-2 px-5 text-base [&_svg]:size-5",
        // Solo con icono: cuadrado, como IconButton.
        "icon-sm": "size-8 [&_svg]:size-4",
        "icon-md": "size-10 [&_svg]:size-5",
        "icon-lg": "size-12 [&_svg]:size-6",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
)
