"use client"

import * as React from "react"
import { IconChevronDown, IconChevronRight, IconFile, IconFolderFilled, IconFolderOpenFilled } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

export type TreeNode = { id: string; label: string; icon?: React.ReactNode; children?: TreeNode[] }
type Row = { node: TreeNode; level: number; parent?: string; index: number; size: number; open: boolean; trail: boolean[] }

function visible(nodes: TreeNode[], expanded: Set<string>, level = 1, parent?: string, trail: boolean[] = []): Row[] {
  return nodes.flatMap((node, index) => {
    const open = !!node.children && expanded.has(node.id)
    // Por nivel (desde el 2), si la rama sigue hacia abajo; el primer nivel no lleva líneas.
    const own = level === 1 ? trail : [...trail, index < nodes.length - 1]
    const row = { node, level, parent, index: index + 1, size: nodes.length, open, trail: own }
    return open ? [row, ...visible(node.children!, expanded, level + 1, node.id, own)] : [row]
  })
}

const sizes = { sm: "h-7 text-sm", md: "h-8 text-sm", lg: "h-10 text-base" }

/**
 * Árbol con selección única (patrón ARIA tree, lista plana con aria-level).
 * Flechas, Inicio, Fin, Enter y Espacio. Necesita `aria-label`.
 * Carpetas y archivos llevan icono (`icons={false}` los oculta); `icon` lo sustituye por nodo.
 * `size`: filas de 28 (`sm`), 32 (`md`) o 40 px (`lg`).
 * `lines` dibuja las ramas que unen cada carpeta con su contenido.
 */
export function TreeView({
  nodes,
  defaultExpanded = [],
  selected,
  onSelect,
  lines = false,
  icons = true,
  size: rowSize = "md",
  className,
  ...props
}: Omit<React.ComponentProps<"ul">, "onSelect"> & {
  /** Árbol de carpetas y archivos. */
  nodes: TreeNode[]
  /** Carpetas abiertas al empezar. */
  defaultExpanded?: string[]
  /** Nodo seleccionado, controlado. */
  selected?: string
  /** Al elegir un nodo. */
  onSelect?: (node: TreeNode) => void
  /** Dibuja las ramas. */
  lines?: boolean
  /** Muestra los iconos de carpeta y archivo. */
  icons?: boolean
  /** Alto de las filas. */
  size?: keyof typeof sizes
  "aria-label": string
}) {
  const [expanded, setExpanded] = React.useState(() => new Set(defaultExpanded))
  const [inner, setInner] = React.useState<string>()
  const [active, setActive] = React.useState(nodes[0]?.id)
  const refs = React.useRef(new Map<string, HTMLLIElement>())
  const rows = visible(nodes, expanded)
  const current = selected ?? inner
  const tabbable = rows.some((r) => r.node.id === active) ? active : rows[0]?.node.id

  const focus = (id?: string) => {
    if (!id) return
    setActive(id)
    refs.current.get(id)?.focus()
  }
  const toggle = (id: string, open: boolean) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (open) next.add(id)
      else next.delete(id)
      return next
    })
  const select = (node: TreeNode) => {
    setInner(node.id)
    onSelect?.(node)
  }

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const { node, open, parent } = rows[i]
    const keys: Record<string, () => void> = {
      ArrowDown: () => focus(rows[i + 1]?.node.id),
      ArrowUp: () => focus(rows[i - 1]?.node.id),
      Home: () => focus(rows[0].node.id),
      End: () => focus(rows[rows.length - 1].node.id),
      ArrowRight: () => node.children && (open ? focus(rows[i + 1]?.node.id) : toggle(node.id, true)),
      ArrowLeft: () => (open ? toggle(node.id, false) : focus(parent)),
      Enter: () => select(node),
      " ": () => select(node),
    }
    if (!keys[e.key]) return
    e.preventDefault()
    keys[e.key]()
  }

  return (
    <ul role="tree" data-slot="tree-view" className={cn("flex w-full flex-col", className)} {...props}>
      {rows.map(({ node, level, index, size, open, trail }, i) => (
        <li
          key={node.id}
          ref={(el) => {
            if (el) refs.current.set(node.id, el)
            else refs.current.delete(node.id)
          }}
          role="treeitem"
          aria-level={level}
          aria-posinset={index}
          aria-setsize={size}
          aria-expanded={node.children ? open : undefined}
          aria-selected={current === node.id}
          tabIndex={node.id === tabbable ? 0 : -1}
          onKeyDown={(e) => onKeyDown(e, i)}
          onClick={() => {
            setActive(node.id)
            select(node)
            if (node.children) toggle(node.id, !open)
          }}
          style={{ paddingLeft: `calc(var(--spacing) * ${2 + (level - 1) * 6})` }}
          className={cn(
            "relative flex shrink-0 cursor-default items-center gap-2 rounded-md pr-2 text-ghost-foreground outline-none select-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:z-10",
            sizes[rowSize],
            current === node.id && "bg-accent font-medium"
          )}
        >
          {lines &&
            trail.map((continues, k) => {
              const own = k === trail.length - 1
              if (!own && !continues) return null
              // Los archivos no tienen chevron: su rama llega hasta el icono.
              const reach = node.children ? "w-3" : "w-9"
              return (
                <span key={k} aria-hidden className="pointer-events-none absolute inset-y-0 w-6" style={{ left: `calc(var(--spacing) * ${2 + k * 6})` }}>
                  {continues && <span className="absolute inset-y-0 left-2 border-l border-input" />}
                  {own && !continues && <span className={cn("absolute top-0 left-2 h-[calc(50%+1px)] rounded-bl-md border-b border-l border-input", reach)} />}
                  {own && continues && <span className={cn("absolute top-1/2 left-2 border-t border-input", reach)} />}
                </span>
              )
            })}
          <span aria-hidden className="flex size-4 shrink-0 text-muted-foreground">
            {node.children && (open ? <IconChevronDown className="size-4" /> : <IconChevronRight className="size-4" />)}
          </span>
          {icons && (
            <span aria-hidden className={cn("flex size-4 shrink-0 [&_svg]:size-4", "text-muted-foreground")}>
              {node.icon ?? (node.children ? open ? <IconFolderOpenFilled /> : <IconFolderFilled /> : <IconFile />)}
            </span>
          )}
          <span className="truncate">{node.label}</span>
        </li>
      ))}
    </ul>
  )
}
