"use client"

import * as React from "react"
import { IconSearch, IconX } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { useFieldState } from "@/components/ui/field-context"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { cn } from "@/lib/utils"

/**
 * Campo de búsqueda. Enter envía (`onSearch`), Escape y el botón limpian.
 * Pasa `aria-label` si no hay etiqueta visible.
 */
export function SearchField({
  className,
  size,
  value,
  defaultValue = "",
  onValueChange,
  onSearch,
  placeholder = "Buscar…",
  clearLabel = "Limpiar búsqueda",
  disabled: ownDisabled,
  onChange,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<"input">, "size" | "value" | "defaultValue" | "type"> & {
  /** Alto del campo. */
  size?: "sm" | "md" | "lg"
  /** Texto controlado. */
  value?: string
  /** Texto inicial si no es controlado. */
  defaultValue?: string
  /** Al cambiar el texto. */
  onValueChange?: (value: string) => void
  /** Al pulsar Enter. */
  onSearch?: (value: string) => void
  /** Nombre accesible del botón de limpiar. */
  clearLabel?: string
}) {
  const field = useFieldState()
  const disabled = ownDisabled ?? field.disabled
  const [inner, setInner] = React.useState(defaultValue)
  const ref = React.useRef<HTMLInputElement>(null)
  const current = value ?? inner
  const set = (v: string) => {
    setInner(v)
    onValueChange?.(v)
  }
  return (
    <form
      role="search"
      aria-label={props["aria-label"]}
      className={cn("w-full", className)}
      onSubmit={(e) => {
        e.preventDefault()
        onSearch?.(current)
      }}
    >
      <InputGroup size={size}>
        <IconSearch aria-hidden />
        <InputGroupInput
          ref={ref}
          type="search"
          enterKeyHint="search"
          value={current}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => {
            onChange?.(e)
            set(e.target.value)
          }}
          onKeyDown={(e) => {
            onKeyDown?.(e)
            if (!e.defaultPrevented && e.key === "Escape" && current) {
              e.preventDefault()
              set("")
            }
          }}
          className="[&::-webkit-search-cancel-button]:appearance-none"
          {...props}
        />
        {current && !disabled && (
          <Button
            variant="ghost"
            size={`icon-field-${size ?? "md"}`}
            aria-label={clearLabel}
            onClick={() => {
              set("")
              ref.current?.focus()
            }}
          >
            <IconX aria-hidden />
          </Button>
        )}
      </InputGroup>
    </form>
  )
}
