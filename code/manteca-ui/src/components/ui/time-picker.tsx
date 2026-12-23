import * as React from "react"
import { IconClock } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"
import { useFieldState } from "./field-context"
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
  disabled: ownDisabled,
  readOnly,
  buttonLabel = "Abrir selector de hora",
  ...props
}: Omit<React.ComponentProps<"input">, "size" | "type"> & Pick<React.ComponentProps<typeof InputGroup>, "size" | "status"> & { buttonLabel?: string }) {
  const field = useFieldState()
  const disabled = ownDisabled ?? field.disabled
  const [inner, setInner] = React.useState(defaultValue)
  const ref = React.useRef<HTMLInputElement>(null)
  const empty = !(value ?? inner)
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true"
  return (
    <InputGroup size={size} status={invalid ? "error" : status} className={className}>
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
      <Button
        variant="ghost"
        size={`icon-field-${size ?? "md"}`}
        aria-label={buttonLabel}
        disabled={disabled || readOnly}
        onClick={() => {
          try {
            ref.current?.showPicker()
          } catch {
            ref.current?.focus()
          }
        }}
      >
        <IconClock aria-hidden />
      </Button>
    </InputGroup>
  )
}
