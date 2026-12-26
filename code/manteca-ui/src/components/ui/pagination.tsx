import * as React from "react"
import { IconArrowLeft, IconArrowRight, IconDots } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

const sizes = { sm: "h-8 min-w-8 text-sm", md: "h-10 min-w-10 text-base" }

const base =
  "inline-flex items-center justify-center rounded-lg px-1 text-ghost-foreground outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:relative focus-visible:z-10 disabled:pointer-events-none disabled:text-ghost-foreground-disabled aria-disabled:pointer-events-none aria-disabled:text-ghost-foreground-disabled"

/** Siempre cinco huecos a partir de cinco páginas, para que los botones no se muevan. */
function slots(page: number, count: number): (number | "…")[] {
  if (count <= 5) return Array.from({ length: count }, (_, i) => i + 1)
  if (page <= 2) return [1, 2, 3, "…", count]
  if (page >= count - 1) return [1, "…", count - 2, count - 1, count]
  return [1, "…", page, "…", count]
}

/**
 * Paginación controlada. Con `getHref` pinta enlaces; sin él, botones.
 * `layout="compact"` muestra solo las flechas y «Página x de y».
 */
export function Pagination({
  page,
  pageCount,
  onPageChange,
  getHref,
  size = "md",
  layout = "numbers",
  className,
  ...props
}: React.ComponentProps<"nav"> & {
  /** Página actual, desde 1. */
  page: number
  /** Total de páginas. */
  pageCount: number
  /** Al cambiar de página. */
  onPageChange?: (page: number) => void
  /** Dirección de cada página; con él se pintan enlaces. */
  getHref?: (page: number) => string
  /** Tamaño de los botones. */
  size?: keyof typeof sizes
  /** Con números, o solo flechas y «Página x de y». */
  layout?: "numbers" | "compact"
}) {
  const item = (to: number, content: React.ReactNode, label: string) => {
    const current = typeof content === "number" && to === page
    const disabled = to < 1 || to > pageCount
    const shared = {
      "aria-label": label,
      "aria-current": current ? ("page" as const) : undefined,
      className: cn(base, sizes[size], current && "border border-outline-border-hover font-medium text-outline-foreground hover:border-outline-border-hover hover:bg-outline-hover"),
      onClick: () => !current && onPageChange?.(to),
    }
    if (!getHref) return <button type="button" disabled={disabled} {...shared}>{content}</button>
    return <a role={disabled ? "link" : undefined} href={disabled ? undefined : getHref(to)} aria-disabled={disabled || undefined} {...shared}>{content}</a>
  }
  const list = slots(page, pageCount)
  return (
    <nav aria-label="Paginación" data-slot="pagination" className={className} {...props}>
      <ul className="flex items-center gap-1">
        <li>{item(page - 1, <IconArrowLeft aria-hidden className="size-4" />, "Página anterior")}</li>
        {layout === "compact" ? (
          <li className={cn("px-2 text-foreground-subtle", size === "sm" ? "text-sm" : "text-base")} aria-live="polite">
            Página {page} de {pageCount}
          </li>
        ) : (
          list.map((n, i) => (
            <li key={n === "…" ? `gap${i}` : n}>
              {n === "…" ? (
                <span className={cn("inline-flex items-center justify-center text-ghost-foreground", sizes[size])}>
                  <IconDots aria-hidden className="size-4" />
                  <span className="sr-only">Páginas omitidas</span>
                </span>
              ) : (
                item(n, n, `Página ${n}`)
              )}
            </li>
          ))
        )}
        <li>{item(page + 1, <IconArrowRight aria-hidden className="size-4" />, "Página siguiente")}</li>
      </ul>
    </nav>
  )
}
