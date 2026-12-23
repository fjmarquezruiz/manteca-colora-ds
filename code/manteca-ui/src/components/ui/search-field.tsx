import * as React from "react"
import { IconSearch, IconX } from "@tabler/icons-react"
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
  disabled,
  ...props
}: Omit<React.ComponentProps<"input">, "size" | "value" | "defaultValue" | "type"> & {
  size?: "sm" | "md" | "lg"
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onSearch?: (value: string) => void
  clearLabel?: string
}) {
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
      <InputGroup size={size} className={cn(current && !disabled && "pr-1")}>
        <IconSearch aria-hidden />
        <InputGroupInput
          ref={ref}
          type="search"
          enterKeyHint="search"
          value={current}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => set(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && current) {
              e.preventDefault()
              set("")
            }
          }}
          className="[&::-webkit-search-cancel-button]:appearance-none"
          {...props}
        />
        {current && !disabled && (
          <button
            type="button"
            aria-label={clearLabel}
            onClick={() => {
              set("")
              ref.current?.focus()
            }}
            className="flex size-6 shrink-0 items-center justify-center rounded-md text-field-foreground-secondary outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          >
            <IconX aria-hidden className="size-4" />
          </button>
        )}
      </InputGroup>
    </form>
  )
}
