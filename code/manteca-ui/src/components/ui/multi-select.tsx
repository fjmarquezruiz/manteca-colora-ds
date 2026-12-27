"use client"

import * as React from "react"
import { IconCheck, IconChevronDown } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import type { ComboboxOption } from "@/components/ui/combobox"
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { useFieldControl } from "@/components/ui/field-context"
import { fieldVariants, type FieldOptions } from "@/components/ui/field-variants"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn, plain } from "@/lib/utils"

/** Con una sola fila de tags mide lo mismo que Input: 32, 40 o 48 px. */
const sizes = { sm: "min-h-8 py-1 pr-9 pl-3 text-xs pointer-coarse:text-base", md: "min-h-10 py-1.5 pr-9 pl-3 text-sm pointer-coarse:text-base", lg: "min-h-12 py-2 pr-11 pl-4 text-base" }

/**
 * Elegir varios valores de una lista con búsqueda. Cada valor se muestra como un tag que se puede quitar.
 * Nómbralo con un Field, `aria-label` o una etiqueta (`id`). Con `name`, envía un valor por opción elegida.
 */
export function MultiSelect({
  options,
  value,
  defaultValue = [],
  onValueChange,
  placeholder = "Elige opciones…",
  searchPlaceholder = "Buscar…",
  emptyText = "Sin resultados",
  size = "md",
  name,
  className,
  ...rest
}: Omit<React.ComponentProps<"button">, "value" | "defaultValue" | "children"> &
  FieldOptions & {
    /** Opciones: `value`, `label` y `disabled`. */
    options: ComboboxOption[]
    /** Valores elegidos, controlado. */
    value?: string[]
    /** Valores iniciales si no es controlado. */
    defaultValue?: string[]
    /** Al añadir o quitar un valor. */
    onValueChange?: (value: string[]) => void
    /** Texto sin nada elegido. */
    placeholder?: string
    /** Texto del buscador. */
    searchPlaceholder?: string
    /** Texto cuando la búsqueda no encuentra nada. */
    emptyText?: string
  }) {
  const { status = "default", disabled, "aria-describedby": describedBy, ...props } = useFieldControl(rest)
  const [open, setOpen] = React.useState(false)
  const [inner, setInner] = React.useState(defaultValue)
  const [notice, setNotice] = React.useState("")
  const root = React.useRef<HTMLDivElement>(null)
  const listId = React.useId()
  const summaryId = React.useId()
  const current = value ?? inner
  const label = (v: string) => options.find((o) => o.value === v)?.label ?? v

  function toggle(v: string) {
    const removing = current.includes(v)
    const next = removing ? current.filter((x) => x !== v) : [...current, v]
    setInner(next)
    onValueChange?.(next)
    setNotice(`${removing ? "Quitado" : "Añadido"}: ${label(v)}`)
  }

  return (
    <div ref={root} data-slot="multi-select" role={disabled ? "group" : undefined} aria-disabled={disabled || undefined} className={cn("relative flex w-full min-w-0 items-center", sizes[size], className)}>
      <Popover open={open} onOpenChange={setOpen}>
        {/* El botón ocupa todo el campo por debajo de los tags: así no hay botones dentro de otro. */}
        <PopoverTrigger asChild>
          <button
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            aria-invalid={status === "error" || undefined}
            aria-describedby={[current.length > 0 && summaryId, describedBy].filter(Boolean).join(" ") || undefined}
            disabled={disabled}
            className={cn(fieldVariants({ size, status: props["aria-invalid"] ? "error" : status }), "absolute inset-0 read-only:bg-field read-only:hover:bg-field-hover disabled:bg-field-disabled")}
            {...props}
          />
        </PopoverTrigger>
        <PopoverContent aria-label={searchPlaceholder} align="start" className="w-(--radix-popover-trigger-width) min-w-60 border-0 p-0">
          <Command size={size === "sm" ? "sm" : "md"} label={searchPlaceholder} filter={(_, search, keywords) => (plain(keywords?.join(" ") ?? "").includes(plain(search)) ? 1 : 0)}>
            <CommandInput placeholder={searchPlaceholder} />
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandList id={listId}>
              {options.map((o) => (
                <CommandItem key={o.value} value={o.value} keywords={[o.label]} disabled={o.disabled} onSelect={() => toggle(o.value)}>
                  <IconCheck aria-hidden className={cn(!current.includes(o.value) && "invisible")} />
                  <span className="truncate">{o.label}</span>
                  {current.includes(o.value) && <span className="sr-only">(seleccionado)</span>}
                </CommandItem>
              ))}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {current.length > 0 ? (
        <ul aria-label="Seleccionados" className="pointer-events-none relative flex min-w-0 flex-wrap gap-1">
          {current.map((v) => (
            <li key={v} className="flex max-w-full min-w-0">
              <Badge
                variant="secondary"
                size={size === "sm" ? "sm" : "md"}
                className={cn("max-w-full min-w-0 shrink [&>button]:pointer-events-auto", disabled && "text-field-foreground-disabled")}
                removeLabel={`Quitar ${label(v)}`}
                onRemove={
                  disabled
                    ? undefined
                    : () => {
                        toggle(v)
                        root.current?.querySelector<HTMLElement>("[role=combobox]")?.focus()
                      }
                }
              >
                <span className="truncate">{label(v)}</span>
              </Badge>
            </li>
          ))}
        </ul>
      ) : (
        <span aria-hidden className={cn("pointer-events-none relative truncate", disabled ? "text-field-foreground-disabled" : "text-field-placeholder")}>{placeholder}</span>
      )}
      <IconChevronDown aria-hidden className={cn("pointer-events-none absolute size-4 text-field-foreground-secondary", size === "lg" ? "right-4" : "right-3")} />
      <span id={summaryId} hidden>Seleccionados: {current.map(label).join(", ")}</span>
      <span role="status" className="sr-only">{notice}</span>
      {name && !disabled && current.map((v) => <input key={v} type="hidden" name={name} value={v} />)}
    </div>
  )
}
