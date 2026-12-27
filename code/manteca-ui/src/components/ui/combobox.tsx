"use client"

import * as React from "react"
import { IconCheck, IconChevronDown } from "@tabler/icons-react"
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { useFieldControl } from "@/components/ui/field-context"
import { fieldVariants, type FieldOptions } from "@/components/ui/field-variants"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn, plain } from "@/lib/utils"

const heights = { sm: "h-8", md: "h-10", lg: "h-12" }

export type ComboboxOption = { value: string; label: string; disabled?: boolean }

/**
 * Select con búsqueda. Nombra el disparador con `aria-label` o una etiqueta (`id`).
 * Para marcar un error usa `status="error"`. Con `name`, envía el `value` de la opción.
 */
export function Combobox({
  options,
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Elige una opción…",
  searchPlaceholder = "Buscar…",
  emptyText = "Sin resultados",
  size = "md",
  name,
  form,
  ...rest
}: Omit<React.ComponentProps<"button">, "value" | "defaultValue"> &
  FieldOptions & {
    /** Opciones: `value`, `label` y `disabled`. */
    options: ComboboxOption[]
    /** Valor elegido, controlado. */
    value?: string
    /** Valor inicial si no es controlado. */
    defaultValue?: string
    /** Al elegir una opción. */
    onValueChange?: (value: string) => void
    /** Texto sin nada elegido. */
    placeholder?: string
    /** Texto del buscador. */
    searchPlaceholder?: string
    /** Texto cuando la búsqueda no encuentra nada. */
    emptyText?: string
  }) {
  const { status = "default", className, ...props } = useFieldControl(rest)
  const [open, setOpen] = React.useState(false)
  const [inner, setInner] = React.useState(defaultValue)
  const listId = React.useId()
  const current = value ?? inner
  const selected = options.find((o) => o.value === current)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      {name && !props.disabled && <input type="hidden" name={name} form={form} value={current} />}
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-invalid={status === "error" || undefined}
          className={cn(fieldVariants({ size, status: props["aria-invalid"] ? "error" : status }), "group flex items-center justify-between gap-2 py-0 text-left read-only:bg-field read-only:hover:bg-field-hover disabled:bg-field-disabled", heights[size], className)}
          {...props}
        >
          <span className={cn("truncate", !selected && "text-field-placeholder group-disabled:text-field-foreground-disabled")}>{selected?.label ?? placeholder}</span>
          <IconChevronDown aria-hidden className="size-4 shrink-0 text-field-foreground-secondary" />
        </button>
      </PopoverTrigger>
      <PopoverContent aria-label={searchPlaceholder} align="start" className="w-(--radix-popover-trigger-width) min-w-60 border-0 p-0">
        <Command size={size === "sm" ? "sm" : "md"} label={searchPlaceholder} filter={(_, search, keywords) => (plain(keywords?.join(" ") ?? "").includes(plain(search)) ? 1 : 0)}>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandEmpty>{emptyText}</CommandEmpty>
          <CommandList id={listId}>
            {options.map((o) => (
              <CommandItem
                key={o.value}
                value={o.value}
                keywords={[o.label]}
                disabled={o.disabled}
                onSelect={() => {
                  setInner(o.value)
                  onValueChange?.(o.value)
                  setOpen(false)
                }}
              >
                <IconCheck aria-hidden className={cn(o.value !== current && "invisible")} />
                <span className="truncate">{o.label}</span>
                {o.value === current && <span className="sr-only">(seleccionado)</span>}
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
