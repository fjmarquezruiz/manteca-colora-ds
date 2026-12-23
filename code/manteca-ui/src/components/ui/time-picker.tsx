import * as React from "react"
import { IconClock } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { InputGroup, InputGroupInput } from "./input-group"

/**
 * Campo de hora sobre `<input type="time">`: segmentos, teclado y selector nativos.
 * El valor es "HH:mm". Necesita `aria-label` o una etiqueta asociada por `id`.
 */
export function TimePicker({
  className,
  size,
  status,
  value,
  defaultValue = "",
  onChange,
  disabled,
  readOnly,
  buttonLabel = "Abrir selector de hora",
  ...props
}: Omit<React.ComponentProps<"input">, "size" | "type"> & Pick<React.ComponentProps<typeof InputGroup>, "size" | "status"> & { buttonLabel?: string }) {
  const [inner, setInner] = React.useState(defaultValue)
  const ref = React.useRef<HTMLInputElement>(null)
  const empty = !(value ?? inner)
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true"
  return (
    <InputGroup size={size} status={invalid ? "error" : status} className={cn("pr-1", className)}>
      <InputGroupInput
        ref={ref}
        type="time"
        value={value}
        defaultValue={value === undefined ? defaultValue : undefined}
        disabled={disabled}
        readOnly={readOnly}
        onChange={(e) => {
          setInner(e.target.value)
          onChange?.(e)
        }}
        className={cn(
          "appearance-none [&::-webkit-calendar-picker-indicator]:hidden",
          empty && !disabled && "text-field-placeholder"
        )}
        {...props}
      />
      <button
        type="button"
        aria-label={buttonLabel}
        disabled={disabled || readOnly}
        onClick={() => {
          try {
            ref.current?.showPicker()
          } catch {
            ref.current?.focus()
          }
        }}
        className="flex size-6 shrink-0 items-center justify-center rounded-md text-field-foreground-secondary outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:pointer-events-none disabled:text-field-foreground-disabled"
      >
        <IconClock aria-hidden className="size-4" />
      </button>
    </InputGroup>
  )
}
